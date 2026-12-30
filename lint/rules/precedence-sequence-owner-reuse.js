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

const id = "precedence-sequence-owner-reuse";
const plainCallers = ["seq", "choice", "optional", "repeat", "repeat1"];

function call(node, name, arity) {
  return callName(node) === name && !node.optional && node.arguments.length === arity;
}

function symbol(node) {
  return !node.optional && memberName(node);
}

function text(node) {
  return node.type === "Literal" && typeof node.value === "string" && node.value.length > 0;
}

function keyword(node) {
  return (
    symbol(node)?.startsWith("_kw_") ||
    (!node.optional && isStaticKeywordCall(node)) ||
    (text(node) && /^[A-Za-z]/.test(node.value))
  );
}

function namedField(node) {
  return call(node, "field", 2) && text(node.arguments[0]) && symbol(node.arguments[1]);
}

function keywordWithOptionalField(node) {
  if (!call(node, "seq", 2)) return false;
  const [head, tail] = node.arguments;
  return keyword(head) && call(tail, "optional", 1) && namedField(tail.arguments[0]);
}

function branchSuffix(branch) {
  if (!call(branch, "seq", 3)) return null;
  const [head, value, suffix] = branch.arguments;
  if (!keyword(head) || (!symbol(value) && !namedField(value)) || !call(suffix, "optional", 1))
    return null;
  const [precedence] = suffix.arguments;
  const associativity = callName(precedence);
  if (!["prec.left", "prec.right"].includes(associativity) || !call(precedence, associativity, 2))
    return null;
  const [level, payload] = precedence.arguments;
  if (!text(level) || !keywordWithOptionalField(payload)) return null;
  return { head, precedence, payload };
}

function suppressed(context, node) {
  return (
    isRuleDisabled(context, node) ||
    (node.type === "CallExpression" && node.arguments.some((part) => suppressed(context, part)))
  );
}

function plainLocalUse({ plain, owner, index }, current) {
  if (!plain || owner?.file !== current) return false;
  const { source } = owner;
  if (source.suppressed(owner.key) || source.suppressed(index)) return false;
  let start = index;
  let end = index + 3;
  while (start !== owner.start || end !== owner.end) {
    const caller = enclosingCall(source, start);
    if (
      !caller ||
      !plainCallers.includes(caller.name) ||
      !isArgument(source, start, end, caller.open)
    )
      return false;
    start = caller.start;
    end = source.ends[caller.open] + 1;
  }
  return true;
}

function singletonConflict({ plain, owner, index }, { code, parents, ends }) {
  if (!plain || owner) return false;
  const group = parents[index];
  const conflicts = parents[group];
  const config = parents[conflicts];
  const header = (length) => code.slice(conflicts - length, conflicts).join(" ");
  const nextGroup = ends[group] + 1;
  const nextProperty = ends[conflicts] + 1;
  return (
    code[group] === "[" &&
    code[conflicts] === "[" &&
    code.slice(config - 4, config + 1).join(" ") === "export default grammar ( {" &&
    (header(6) === "conflicts : ( $ ) =>" || header(4) === "conflicts : $ =>") &&
    (group === conflicts + 1 || (code[group - 1] === "," && parents[group - 1] === conflicts)) &&
    (nextGroup === ends[conflicts] ||
      (code[nextGroup] === "," && parents[nextGroup] === conflicts)) &&
    (nextProperty === ends[config] ||
      (code[nextProperty] === "," && parents[nextProperty] === config)) &&
    index === group + 1 &&
    (ends[group] === index + 3 || (ends[group] === index + 4 && code[index + 3] === ","))
  );
}

function reachesBoundary(symbol, boundaries, definitions, seen = new Set()) {
  if (boundaries.has(symbol)) return true;
  if (seen.has(symbol)) return false;
  seen.add(symbol);
  const definition = definitions.get(symbol);
  return (
    definition === null ||
    Array.from(definition?.dependencies ?? []).some((child) =>
      reachesBoundary(child, boundaries, definitions, seen),
    )
  );
}

export const precedenceSequenceOwnerReuse = rule(
  collectRules((context, properties) => {
    const signature = (node) => {
      const tokens = context.sourceCode.getTokens(node);
      return JSON.stringify(
        tokens
          .filter(({ value }, index) => value !== "," || tokens[index + 1]?.value !== ")")
          .map(({ type, value }) => [type, value]),
      );
    };
    const hidden = properties.filter(
      (property) =>
        ruleName(property).startsWith("_") &&
        !property.computed &&
        !property.value.async &&
        property.value.params.length === 1,
    );
    const candidates = [];
    for (const property of hidden) {
      const name = ruleName(property);
      const body = property.value.body;
      if (!name.startsWith("__") || !call(body, "choice", 2)) continue;
      const [left, right] = body.arguments.map(branchSuffix);
      if (
        !left ||
        !right ||
        signature(left.head) === signature(right.head) ||
        signature(left.precedence) !== signature(right.precedence) ||
        isRuleDisabled(context, property) ||
        suppressed(context, body)
      )
        continue;
      const payload = signature(left.payload);
      const providers = hidden.filter(
        (other) =>
          other.parent === property.parent &&
          keywordWithOptionalField(other.value.body) &&
          signature(other.value.body) === payload,
      );
      if (providers.length !== 1) continue;
      const [provider] = providers;
      const helper = ruleName(provider);
      if (
        helper.startsWith("__") &&
        !isRuleDisabled(context, provider) &&
        !suppressed(context, provider.value.body)
      )
        candidates.push({ property, name, helper });
    }
    if (!candidates.length) return;

    const current = resolve(context.cwd, context.filename);
    const root = resolve(context.cwd, "grammar.js");
    let project;
    try {
      const files = new Map(
        [...projectGrammarFiles(context).add(current)].map((file) => [
          file,
          file === current ? context.sourceCode.getText() : readFileSync(file, "utf8"),
        ]),
      );
      project = indexStaticGrammarProject(context, files);
    } catch {
      return;
    }
    if (!project) return;
    const { definitions, references, structures } = project;
    const rootConflicts = structures.get(root);

    for (const { property, name, helper } of candidates) {
      if ([name, helper].some((symbol) => definitions.get(symbol)?.file !== current)) continue;
      if (references.get(name)?.some((use) => !plainLocalUse(use, current))) continue;
      const uses = references.get(helper) ?? [];
      const localUses = uses.filter((use) => plainLocalUse(use, current));
      if (
        !localUses.length ||
        !uses.every(
          (use) =>
            localUses.includes(use) ||
            (use.file === root && rootConflicts && singletonConflict(use, rootConflicts)),
        ) ||
        Array.from(definitions.get(helper).dependencies ?? []).some((symbol) =>
          reachesBoundary(symbol, new Set([name, helper]), definitions),
        )
      )
        continue;

      report(
        context,
        property,
        id,
        `${name} repeats the same sequence under two identical named precedence wrappers. Try replacing both sequence payloads with $.${helper}, keeping each optional and precedence wrapper, existing uses, and conflicts. Compare parser metrics and complete valid and recovery trees.`,
      );
    }
  }),
  "Suggest reusing a retained private sequence within identical named precedence wrappers",
);
