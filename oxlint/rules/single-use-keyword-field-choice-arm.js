import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  callName,
  collectRules,
  directiveTargetsRule,
  isRuleDisabled,
  isStaticKeywordCall,
  memberName,
  report,
  rule,
  ruleName,
} from "../helpers.js";
import { projectGrammarFiles, staticSourceTokens } from "../helpers/project-metadata.js";

const ruleId = "single-use-keyword-field-choice-arm";
const identifier = /^[$A-Z_a-z][$\w]*$/;
const delimiters = { "(": ")", "[": "]", "{": "}" };
const closingDelimiters = new Set(Object.values(delimiters));
const quotedIdentifier = /^(["'])([$A-Z_a-z][$\w]*)\1$/;

function sourceStructure(source, id) {
  const tokens = [];
  const parents = [];
  const ends = [];
  const disabled = new Set();
  const stack = [];
  let line = 1;
  let offset = 0;
  let blockDisabled = false;
  for (const token of staticSourceTokens(source, { includeComments: true, regexLiterals: true })) {
    const { value, comment } = token;
    line += source.slice(offset, token.offset).split("\n").length - 1;
    offset = token.offset + value.length;
    if (comment) {
      const directive = value.match(
        /^(?:\/\/|\/\*)\s*(?:oxlint|eslint)-(disable-next-line|disable-line|disable|enable)\b([^\r\n]*)/,
      );
      if (directive && directiveTargetsRule({ value: directive[2].replace(/\*\/$/, "") }, id)) {
        const type = directive[1];
        if (type === "disable-next-line") disabled.add(line + 1);
        else if (type === "disable-line") disabled.add(line);
        else blockDisabled = type === "disable";
      }
    } else {
      const index = tokens.length;
      tokens.push({ value, line, blockDisabled });
      parents.push(stack.at(-1));
      if (Object.hasOwn(delimiters, value)) stack.push(index);
      else if (closingDelimiters.has(value)) {
        const open = stack.pop();
        if (delimiters[tokens[open]?.value] !== value) return null;
        ends[open] = index;
      }
    }
    line += value.split("\n").length - 1;
  }
  return stack.length
    ? null
    : {
        code: tokens.map(({ value }) => value),
        parents,
        ends,
        suppressed: (index) => tokens[index].blockDisabled || disabled.has(tokens[index].line),
      };
}

function ruleMapStart({ code, parents, ends }) {
  const exported = code.findIndex(
    (token, index) =>
      token === "export" && code[index + 1] === "default" && parents[index] === undefined,
  );
  if (exported < 0) return -1;

  const first = exported + 2;
  let value = first;
  if (code.slice(first, first + 3).join(" ") === "grammar ( {") {
    const config = first + 2;
    const rules = code.findIndex(
      (token, index) => token === "rules" && parents[index] === config && code[index + 1] === ":",
    );
    if (rules < 0) return -1;
    value = rules + 2;
    if (code[value] === "{") return value;
  }

  const callbackBody = (start) => {
    const arrow = (code[start] === "(" ? ends[start] : start) + 1;
    return code[arrow] === "=>" ? arrow + 1 : undefined;
  };
  const body = callbackBody(value) ?? callbackBody(value + 1);
  if (code[body] === "(" && code[body + 1] === "{") return body + 1;
  if (code[body] !== "{") return -1;
  const returns = code.flatMap((token, index) =>
    token === "return" && parents[index] === body ? [index + 1] : [],
  );
  return returns.length === 1 && code[returns[0]] === "{" ? returns[0] : -1;
}

function referenceAt(code, index) {
  if (code[index] !== "$") return undefined;
  const optional = code[index + 1] === "?" && code[index + 2] === ".";
  const member = optional ? index + 3 : index + 1;
  if (code[member] === "[") {
    const name = code[member + 1]?.match(quotedIdentifier)?.[2];
    return code[member + 2] === "]" && name ? { name } : {};
  }
  if (optional && identifier.test(code[member] ?? "")) return { name: code[member] };
  if (code[member] === "." && identifier.test(code[member + 1] ?? ""))
    return { name: code[member + 1], plain: true };
  return undefined;
}

// Count every symbol use, including metadata. Only static grammar callbacks
// can own the repeated arm or any of the tail's optional uses.
function indexProject(context, files) {
  const definitions = new Map();
  const references = new Map();
  for (const [file, source] of files) {
    const structure = sourceStructure(source, context.id);
    if (!structure) return null;
    const { code, parents, ends } = structure;
    const map = ruleMapStart(structure);
    let owner;

    for (let index = 0; index < code.length; index++) {
      if (parents[index] === map && code[index] === ",") {
        if (owner) owner.end = index;
        owner = undefined;
      }
      if (index === ends[map] && owner) {
        owner.end = index;
        owner = undefined;
      }
      if (parents[index] === map && ["{", ","].includes(code[index - 1])) {
        const computed = code[index] === "[";
        const keyEnd = computed ? ends[index] : index;
        if (code[keyEnd + 1] === ":") {
          const name = computed
            ? code[index + 1].match(quotedIdentifier)?.[2]
            : (code[index].match(quotedIdentifier)?.[2] ?? code[index]);
          if (computed && (!name || keyEnd !== index + 2)) return null;
          const header = code.slice(keyEnd + 2, keyEnd + 6).join(" ");
          const parameters = header === "( $ ) =>" ? 4 : header.startsWith("$ => ") ? 2 : 0;
          if (identifier.test(name)) {
            if (parameters && !computed) {
              owner = { name, source: structure, key: index, start: keyEnd + 2 + parameters, file };
            }
            definitions.set(name, definitions.has(name) ? null : (owner ?? null));
          }
        }
      }
      const reference = referenceAt(code, index);
      if (!reference) continue;
      if (!reference.name) return null;
      const use = { ...reference, owner, index };
      const occurrences = references.get(use.name) ?? [];
      occurrences.push(use);
      references.set(use.name, occurrences);
      if (owner && index >= owner.start) (owner.dependencies ??= new Set()).add(use.name);
    }
  }
  return { references, definitions };
}

function isArgument({ code, parents, ends }, start, end, open) {
  return (
    code[open] === "(" &&
    parents[start] === open &&
    (start === open + 1 || code[start - 1] === ",") &&
    (end === ends[open] || (code[end] === "," && parents[end] === open))
  );
}

function enclosingCall({ code, parents, suppressed }, position) {
  const open = parents[position];
  const start = open - 1;
  const name = code[start];
  if (
    code[open] !== "(" ||
    !identifier.test(name ?? "") ||
    [".", "?", "new"].includes(code[start - 1]) ||
    suppressed(start)
  )
    return null;
  return { name, start, open };
}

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
      project = indexProject(context, files);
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
