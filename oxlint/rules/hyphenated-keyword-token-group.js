import {
  callName,
  enclosingRule,
  isRuleDisabled,
  isRuleProperty,
  memberName,
  report,
  rule,
  ruleName,
} from "../helpers.js";
import { usedOutsideFile } from "../helpers/project-metadata.js";

const spelling = /^[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*$/i;
const syntaxWrappers = ["seq", "choice", "optional", "repeat", "repeat1"];
const parsePrecedence = ["prec", "prec.left", "prec.right"];

function resolveBinding(context, node) {
  const references = context.sourceCode.getScope(node).references;
  return references.find(({ identifier }) => identifier === node)?.resolved;
}

function isGlobalDsl(context, call) {
  const callee = call.callee.type === "MemberExpression" ? call.callee.object : call.callee;
  return !resolveBinding(context, callee)?.defs.length;
}

function staticSpellings(context, receiver) {
  const variable = resolveBinding(context, receiver);
  if (variable?.defs.length !== 1) return null;
  const [{ node, parent }] = variable.defs;
  if (
    node.type !== "VariableDeclarator" ||
    node.id.type !== "Identifier" ||
    parent?.kind !== "const" ||
    parent.parent.type !== "Program" ||
    node.init?.type !== "ArrayExpression" ||
    variable.references.some((reference) => !reference.init && reference.identifier !== receiver)
  )
    return null;
  const words = node.init.elements.map((element) =>
    element?.type === "Literal" && typeof element.value === "string" ? element.value : "",
  );
  if (!words.every((word) => spelling.test(word))) return null;
  if (new Set(words.map((word) => word.toUpperCase())).size !== words.length) return null;
  return words;
}

function factoryKeyword(context, callee, factory) {
  if (
    factory.type !== "ArrowFunctionExpression" ||
    factory.parent.type !== "ExportDefaultDeclaration"
  )
    return false;
  const variable = resolveBinding(context, callee);
  if (variable?.defs.length !== 1 || variable.references.some((reference) => reference.isWrite()))
    return false;
  const [definition] = variable.defs;
  const binding = definition.name.parent;
  return (
    definition.type === "Parameter" &&
    definition.node === factory &&
    binding.type === "Property" &&
    !binding.computed &&
    ruleName(binding) === "kw" &&
    binding.value === definition.name &&
    binding.parent.type === "ObjectPattern" &&
    factory.params.includes(binding.parent)
  );
}

function mappedKeywordCount(context, property) {
  const body = property.value.body;
  if (callName(body) !== "choice" || body.arguments.length !== 1 || !isGlobalDsl(context, body))
    return null;
  const [spread] = body.arguments;
  if (spread.type !== "SpreadElement" || spread.argument.type !== "CallExpression") return null;
  const mapping = spread.argument;
  const { callee } = mapping;
  if (
    callee.type !== "MemberExpression" ||
    callee.computed ||
    callee.property.name !== "map" ||
    callee.object.type !== "Identifier" ||
    mapping.arguments.length !== 1
  )
    return null;
  const [callback] = mapping.arguments;
  if (
    callback.type !== "ArrowFunctionExpression" ||
    callback.async ||
    callback.params.length !== 1 ||
    callback.params[0].type !== "Identifier" ||
    callName(callback.body) !== "kw" ||
    callback.body.arguments.length !== 2 ||
    !factoryKeyword(context, callback.body.callee, property.parent.parent)
  )
    return null;
  const [word, options] = callback.body.arguments;
  if (
    word.type !== "Identifier" ||
    word.name !== callback.params[0].name ||
    options.type !== "ObjectExpression" ||
    options.properties.length !== 2
  )
    return null;
  const literals = new Map();
  for (const option of options.properties) {
    if (option.type !== "Property" || option.computed || option.value.type !== "Literal")
      return null;
    literals.set(ruleName(option), option.value.value);
  }
  const priority = literals.get("precedence");
  if (literals.get("alias") !== false || typeof priority !== "string" || priority.length === 0)
    return null;

  const words = staticSpellings(context, callee.object);
  if (!words || [body, mapping, callback.body].some((node) => isRuleDisabled(context, node)))
    return null;
  const hyphenated = words.filter((word) => word.includes("-")).length;
  return hyphenated >= 6 && hyphenated < words.length ? hyphenated : null;
}

function namedAlias(context, property, use) {
  const owner = enclosingRule(use);
  if (!owner || owner === property || owner.parent !== property.parent || !memberName(use))
    return null;
  const alias = use.parent;
  if (
    callName(alias) !== "alias" ||
    alias.arguments.length !== 2 ||
    alias.arguments[0] !== use ||
    !isGlobalDsl(context, alias)
  )
    return null;
  const target = memberName(alias.arguments[1]);
  if (
    !target ||
    target.startsWith("_") ||
    [use, alias].some((node) => isRuleDisabled(context, node))
  )
    return null;
  for (let child = alias; child !== owner.value.body;) {
    const parent = child.parent;
    const name = callName(parent);
    if (name === "field" && parent.arguments.length === 2 && parent.arguments[1] === child) {
      const [field] = parent.arguments;
      if (field.type !== "Literal" || typeof field.value !== "string") return null;
    } else if (parsePrecedence.includes(name)) {
      if (parent.arguments.at(-1) !== child) return null;
    } else if (!syntaxWrappers.includes(name) || !parent.arguments.includes(child)) {
      return null;
    }
    if (!isGlobalDsl(context, parent) || isRuleDisabled(context, parent)) return null;
    child = parent;
  }
  return target;
}

function hasExternalUse(context, name) {
  return usedOutsideFile(context, (tokens) =>
    tokens.some(
      (token, index) =>
        token === name ||
        token === `"${name}"` ||
        token === `'${name}'` ||
        (token === "$" &&
          (tokens[index + 1] === "[" || (tokens[index + 1] === "?" && tokens[index + 3] === "["))),
    ),
  );
}

export const hyphenatedKeywordTokenGroup = rule((context) => {
  const candidates = [];
  const uses = new Map();
  let dynamicReference = false;
  return {
    Property(node) {
      if (isRuleProperty(node) && !node.computed && ruleName(node).startsWith("__")) {
        const count = mappedKeywordCount(context, node);
        if (count !== null && !isRuleDisabled(context, node)) candidates.push({ node, count });
      }
    },
    MemberExpression(node) {
      if (node.object.type !== "Identifier" || node.object.name !== "$") return;
      const name = memberName(node) ?? node.property.value;
      if (typeof name !== "string" || node.optional) {
        dynamicReference = true;
        return;
      }
      const references = uses.get(name) ?? [];
      references.push(node);
      uses.set(name, references);
    },
    "Program:exit"() {
      if (dynamicReference) return;
      for (const { node, count } of candidates) {
        const name = ruleName(node);
        if (
          node.parent.properties.some(
            (entry) =>
              entry !== node &&
              (entry.type !== "Property" || entry.computed || ruleName(entry) === name),
          )
        )
          continue;
        const references = uses.get(name);
        if (references?.length !== 1) continue;
        const target = namedAlias(context, node, references[0]);
        if (!target || hasExternalUse(context, name)) continue;
        report(
          context,
          node,
          "hyphenated-keyword-token-group",
          `${name} maps ${count} hyphenated full spellings to raw keyword tokens under the named alias ${target}. Evaluate grouping the hyphenated subset at its existing lexical precedence, keeping other alternatives separate and preserving the alias and caller fields. Measure parser cost and compare complete valid and error-recovery trees, including unrelated malformed input.`,
        );
      }
    },
  };
}, "Suggest evaluating a token group for a hyphenated subset of an aliased static keyword family");
