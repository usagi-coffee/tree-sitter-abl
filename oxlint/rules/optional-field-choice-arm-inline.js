import { readFileSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import {
  callName,
  enclosingRule,
  isNullable,
  isRuleDisabled,
  isRuleProperty,
  isStaticDsl,
  isStaticKeywordCall,
  memberName,
  report,
  rule,
  ruleName,
} from "../helpers.js";
import { projectGrammarFiles } from "../helpers/project-metadata.js";
import { indexStaticGrammarProject } from "../helpers/static-grammar-project.js";

const id = "optional-field-choice-arm-inline";
const keyword = /^[A-Za-z][A-Za-z0-9]*(?:[-_][A-Za-z0-9]+)*$/;
const isCall = (node, name, arity) =>
  callName(node) === name && !node.optional && node.arguments.length === arity;
const bare = (node) => (node?.optional ? null : memberName(node));
const optionalPart = (node) => (isCall(node, "optional", 1) ? node.arguments[0] : null);
const staticKeyword = (node) =>
  !node?.optional &&
  ((node?.type === "Literal" && typeof node.value === "string" && keyword.test(node.value)) ||
    (isStaticKeywordCall(node) && keyword.test(node.arguments[0].value)));
const requiredChoice = (node) =>
  callName(node) === "choice" &&
  !node.optional &&
  node.arguments.length >= 2 &&
  !node.arguments.some((part) => isNullable(part));

function fieldValue(body) {
  if (!isCall(body, "seq", 2) || !staticKeyword(body.arguments[0])) return null;
  const group = optionalPart(body.arguments[1]);
  if (!isCall(group, "seq", 2)) return null;
  const [field, flag] = group.arguments;
  const namedFlag = optionalPart(flag);
  if (!isCall(field, "field", 2) || !isCall(namedFlag, "alias", 2)) return null;
  const [label, value] = field.arguments;
  const [word, target] = namedFlag.arguments;
  const alias = bare(target);
  return label.type === "Literal" &&
    typeof label.value === "string" &&
    label.value &&
    staticKeyword(word) &&
    alias &&
    !alias.startsWith("_")
    ? bare(value)
    : null;
}

function sharedTrailer(use, owner) {
  const choice = use.parent;
  const sequence = choice.parent;
  const outer = owner.value.body;
  if (
    !requiredChoice(choice) ||
    !choice.arguments.includes(use) ||
    !isCall(sequence, "seq", 2) ||
    sequence.arguments[0] !== choice ||
    !requiredChoice(outer) ||
    !outer.arguments.includes(sequence) ||
    !isStaticDsl(outer)
  )
    return null;
  const trailer = bare(optionalPart(sequence.arguments[1]));
  return trailer?.startsWith("_") ? trailer : null;
}

function suppressed(context, node) {
  return (
    isRuleDisabled(context, node) ||
    (node.type === "CallExpression" && node.arguments.some((part) => suppressed(context, part)))
  );
}

function reachesBoundary(symbol, boundaries, definitions, seen = new Set()) {
  if (boundaries.has(symbol)) return true;
  if (seen.has(symbol)) return false;
  seen.add(symbol);
  const definition = definitions.get(symbol);
  return (
    definition === null ||
    [...(definition?.dependencies ?? [])].some((child) =>
      reachesBoundary(child, boundaries, definitions, seen),
    )
  );
}

export const optionalFieldChoiceArmInline = rule((context) => {
  const candidates = [];
  const references = new Map();
  let dynamicReference = false;

  return {
    Identifier(node) {
      if (node.name !== "$") return;
      const parent = node.parent;
      if (parent.params?.includes(node)) return;
      if (parent.type === "MemberExpression" && parent.object === node) return;
      dynamicReference = true;
    },
    Property(node) {
      if (!isRuleProperty(node) || !ruleName(node).startsWith("__")) return;
      const value = fieldValue(node.value.body);
      if (value) candidates.push({ property: node, value });
    },
    MemberExpression(node) {
      const name = bare(node);
      if (!name) return;
      const uses = references.get(name) ?? [];
      uses.push(node);
      references.set(name, uses);
    },
    "Program:exit"() {
      if (dynamicReference || !candidates.length) return;
      const matches = [];
      for (const { property, value } of candidates) {
        const name = ruleName(property);
        const uses = references.get(name);
        if (uses?.length !== 1) continue;
        const [use] = uses;
        const owner = enclosingRule(use);
        if (
          !owner ||
          owner === property ||
          owner.parent !== property.parent ||
          !ruleName(owner).startsWith("__") ||
          [property, owner].some(
            (entry) =>
              entry.computed ||
              entry.value.async ||
              entry.value.params.length !== 1 ||
              isRuleDisabled(context, entry) ||
              suppressed(context, entry.value.body),
          ) ||
          property.parent.properties.some((entry) => entry.type !== "Property" || entry.computed)
        )
          continue;
        const trailer = sharedTrailer(use, owner);
        if (trailer) matches.push({ name, property, ownerName: ruleName(owner), value, trailer });
      }
      if (!matches.length) return;

      const current = resolve(context.cwd, context.filename);
      const [directory, ...rest] = relative(context.cwd, current).split(sep);
      const directories = rest.length && directory !== ".." ? [directory] : [];
      let project;
      try {
        const files = new Map(
          [...projectGrammarFiles(context, directories).add(current)].map((file) => [
            file,
            file === current ? context.sourceCode.getText() : readFileSync(file, "utf8"),
          ]),
        );
        project = indexStaticGrammarProject(context, files);
      } catch {
        return;
      }
      if (!project) return;

      const { definitions, references: projectReferences } = project;
      for (const { name, property, ownerName, value, trailer } of matches) {
        const definition = definitions.get(name);
        const owner = definitions.get(ownerName);
        const tail = definitions.get(trailer);
        const uses = projectReferences.get(name);
        if (
          definition?.file !== current ||
          owner?.file !== current ||
          !tail ||
          !definitions.get(value) ||
          uses?.length !== 1 ||
          !uses[0].plain ||
          uses[0].owner !== owner ||
          [ownerName, trailer].some((symbol) =>
            projectReferences.get(symbol)?.some((use) => !use.owner),
          ) ||
          tail.source.suppressed(tail.key)
        )
          continue;

        const boundaries = new Set([name, ownerName]);
        if ([value, trailer].some((symbol) => reachesBoundary(symbol, boundaries, definitions)))
          continue;
        report(
          context,
          property,
          id,
          `${name} has one bare arm in the required choice in ${ownerName} before a shared optional trailer. Try adding it to grammar.inline. Preserve the optional field group, named keyword flag and alternative order, then compare parser costs and complete valid and recovery trees.`,
        );
      }
    },
  };
}, "Suggest inlining private keyword arms with an optional field group before a shared trailer");
