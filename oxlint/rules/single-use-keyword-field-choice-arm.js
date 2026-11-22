import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  callName,
  collectRules,
  isRuleDisabled,
  isStaticKeywordCall,
  memberName,
  report,
  rule,
  ruleName,
} from "../helpers.js";
import { projectGrammarFiles } from "../helpers/project-metadata.js";
import {
  enclosingCall,
  indexStaticGrammarProject,
  isArgument,
} from "../helpers/static-grammar-project.js";

const ruleId = "single-use-keyword-field-choice-arm";

function isPlainRulePath(owner, start, end) {
  const { source } = owner;
  while (start !== owner.start || end !== owner.end) {
    const call = enclosingCall(source, start);
    if (
      !call ||
      !["seq", "choice"].includes(call.name) ||
      !isArgument(source, start, end, call.open)
    )
      return false;
    start = call.start;
    end = source.ends[call.open] + 1;
  }
  return !source.suppressed(owner.key);
}

function repeatedChoiceOwner(use) {
  const { owner, index } = use;
  if (!use.plain || !owner?.name.startsWith("_") || owner.name.startsWith("__")) return null;
  const { source } = owner;
  const choice = enclosingCall(source, index);
  if (
    choice?.name !== "choice" ||
    !isArgument(source, index, index + 3, choice.open) ||
    source.suppressed(index)
  )
    return null;
  const choiceEnd = source.ends[choice.open];
  const siblings = source.code.some(
    (token, i) =>
      i > choice.open && i < choiceEnd - 1 && source.parents[i] === choice.open && token === ",",
  );
  const repetition = enclosingCall(source, choice.start);
  if (
    !siblings ||
    !repetition ||
    !["repeat", "repeat1"].includes(repetition.name) ||
    !isOnlyArgument(source, choice.start, choiceEnd + 1, repetition.open)
  )
    return null;
  return isPlainRulePath(owner, repetition.start, source.ends[repetition.open] + 1) ? owner : null;
}

function isOnlyArgument(source, start, end, open) {
  const close = source.ends[open];
  return start === open + 1 && (end === close || (end === close - 1 && source.code[end] === ","));
}

function isOptionalTailUse(use) {
  const { owner, index } = use;
  if (!use.plain || !owner || owner.source.suppressed(index)) return false;
  const optional = enclosingCall(owner.source, index);
  return (
    optional?.name === "optional" &&
    isOnlyArgument(owner.source, index, index + 3, optional.open) &&
    isPlainRulePath(owner, optional.start, owner.source.ends[optional.open] + 1)
  );
}

function reachesRule(symbol, target, definitions, seen = new Set()) {
  if (symbol === target) return true;
  if (seen.has(symbol)) return false;
  seen.add(symbol);
  const definition = definitions.get(symbol);
  return (
    definition === null ||
    [...(definition?.dependencies ?? [])].some((child) =>
      reachesRule(child, target, definitions, seen),
    )
  );
}

function candidate(context, property) {
  const name = ruleName(property);
  const body = property.value.body;
  if (
    !name.startsWith("__") ||
    property.computed ||
    property.value.async ||
    property.value.params.length !== 1 ||
    callName(body) !== "seq" ||
    body.optional ||
    body.arguments.length !== 2
  )
    return null;
  const [keyword, field] = body.arguments;
  if (
    !isStaticKeywordCall(keyword) ||
    keyword.optional ||
    callName(field) !== "field" ||
    field.optional ||
    field.arguments.length !== 2
  )
    return null;
  const [label, value] = field.arguments;
  const leaf = memberName(value);
  if (
    label.type !== "Literal" ||
    typeof label.value !== "string" ||
    !label.value ||
    !leaf ||
    leaf.startsWith("_") ||
    value.optional ||
    [property, body, keyword, ...keyword.arguments, field, label, value].some((node) =>
      isRuleDisabled(context, node),
    )
  )
    return null;
  return { name, property, leaf };
}

export const singleUseKeywordFieldChoiceArm = rule(
  collectRules((context, properties) => {
    const candidates = properties.map((entry) => candidate(context, entry)).filter(Boolean);
    if (candidates.length === 0) return;
    const current = resolve(context.cwd, context.filename);
    let project;
    try {
      const files = new Map(
        [...projectGrammarFiles(context).add(current)].map((file) => [
          file,
          file === current ? context.sourceCode.getText() : readFileSync(file, "utf8"),
        ]),
      );
      if (
        ![...files].some(
          ([file, source]) =>
            file !== current && candidates.some(({ name }) => source.includes(name)),
        )
      )
        return;
      project = indexStaticGrammarProject(context, files);
    } catch {
      return;
    }
    if (!project) return;

    const { definitions, references } = project;
    for (const { name, property, leaf } of candidates) {
      const uses = references.get(name);
      if (definitions.get(name)?.file !== current || uses?.length !== 1) continue;
      const tail = repeatedChoiceOwner(uses[0]);
      if (!tail || tail.file === current || definitions.get(tail.name) !== tail) continue;
      const tailUses = references.get(tail.name);
      if (!tailUses?.length || !tailUses.every(isOptionalTailUse)) continue;
      if (reachesRule(leaf, name, definitions)) continue;
      report(
        context,
        property,
        ruleId,
        `${name} is a private keyword-plus-field sequence used only in a repeated choice under optional ${tail.name}. Try adding it to grammar.inline. Preserve the field, keyword, alternative order and tail optionality, then measure parser costs and compare complete valid and recovery CSTs.`,
      );
    }
  }),
  "Suggest inlining a private keyword-plus-field sequence in an optional shared tail",
);
