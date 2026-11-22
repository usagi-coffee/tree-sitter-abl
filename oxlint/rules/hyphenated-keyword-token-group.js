import { readFileSync } from "node:fs";
import { resolve } from "node:path";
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
import { projectGrammarFiles, usedOutsideFile } from "../helpers/project-metadata.js";
import {
  enclosingCall,
  indexStaticGrammarProject,
  isArgument,
} from "../helpers/static-grammar-project.js";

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

function mappedSpellings(context, body, isKeywordBinding) {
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
    !isKeywordBinding(callback.body.callee)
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

  if ([body, mapping, callback.body].some((node) => isRuleDisabled(context, node))) return null;
  return staticSpellings(context, callee.object);
}

function mappedKeywordCount(context, property) {
  const words = mappedSpellings(context, property.value.body, (callee) =>
    factoryKeyword(context, callee, property.parent.parent),
  );
  if (!words) return null;
  const hyphenated = words.filter((word) => word.includes("-")).length;
  return hyphenated >= 6 && hyphenated < words.length ? hyphenated : null;
}

function importedKeyword(context, callee) {
  const variable = resolveBinding(context, callee);
  if (variable?.defs.length !== 1 || variable.references.some((reference) => reference.isWrite()))
    return false;
  const [{ type, node, parent }] = variable.defs;
  return (
    type === "ImportBinding" &&
    node.type === "ImportSpecifier" &&
    node.imported.name === "kw" &&
    parent.source.value === "./grammar/helpers/keywords.js"
  );
}

function rootRuleMap(context, map) {
  let property = map.parent;
  if (property.type === "ReturnStatement") {
    const block = property.parent;
    const factory = block.parent;
    const call = factory.parent;
    if (
      block.type !== "BlockStatement" ||
      block.body.at(-1) !== property ||
      !block.body
        .slice(0, -1)
        .every((entry) => entry.type === "VariableDeclaration" && entry.kind === "const") ||
      factory.type !== "ArrowFunctionExpression" ||
      factory.async ||
      factory.params.length !== 0 ||
      call.type !== "CallExpression" ||
      call.callee !== factory ||
      call.arguments.length !== 0
    )
      return false;
    property = call.parent;
  }
  const config = property.parent;
  const grammar = config.parent;
  return (
    property.type === "Property" &&
    !property.computed &&
    ruleName(property) === "rules" &&
    config.type === "ObjectExpression" &&
    config.properties.every(
      (entry) =>
        entry === property ||
        (entry.type === "Property" && !entry.computed && ruleName(entry) !== "rules"),
    ) &&
    callName(grammar) === "grammar" &&
    grammar.arguments.length === 1 &&
    grammar.parent.type === "ExportDefaultDeclaration" &&
    isGlobalDsl(context, grammar)
  );
}

function repeatedSuffixCount(words) {
  const suffixCounts = new Map();
  for (const word of words) {
    const hyphen = word.lastIndexOf("-");
    if (hyphen < 0) continue;
    const suffix = word.slice(hyphen + 1).toUpperCase();
    suffixCounts.set(suffix, (suffixCounts.get(suffix) ?? 0) + 1);
  }
  const repeated = [...suffixCounts.values()].filter((count) => count >= 2);
  const covered = repeated.reduce((sum, count) => sum + count, 0);
  return repeated.length >= 2 && covered >= 5 && covered < words.length ? repeated.length : 0;
}

function directKeywordGroup(context, node) {
  const alias = node.value.body;
  if (
    node.value.async ||
    node.value.params.length !== 1 ||
    callName(alias) !== "alias" ||
    alias.arguments.length !== 2 ||
    !isGlobalDsl(context, alias) ||
    isRuleDisabled(context, alias) ||
    !rootRuleMap(context, node.parent)
  )
    return null;
  const [choice, targetNode] = alias.arguments;
  const target = memberName(targetNode);
  if (!target || target.startsWith("_") || target === ruleName(node) || targetNode.optional)
    return null;
  const words = mappedSpellings(context, choice, (callee) => importedKeyword(context, callee));
  const suffixCount = words ? repeatedSuffixCount(words) : 0;
  return suffixCount ? { node, target, suffixCount } : null;
}

function directRuleUses(context, filename) {
  try {
    const files = new Map(
      [...projectGrammarFiles(context).add(filename)].map((file) => [
        file,
        file === filename ? context.sourceCode.getText() : readFileSync(file, "utf8"),
      ]),
    );
    return indexStaticGrammarProject(context, files);
  } catch {
    return null;
  }
}

function preservesDirectBoundaries(use, filename, structures) {
  if (!use.plain) return false;
  const source = structures.get(use.file);
  const { code, parents, ends } = source;
  if (!use.owner) {
    // The same rule and alias remain at the same inline boundary.
    const array = parents[use.index];
    return (
      use.file === filename &&
      code[array] === "[" &&
      (code.slice(array - 6, array).join(" ") === "inline : ( $ ) =>" ||
        code.slice(array - 4, array).join(" ") === "inline : $ =>")
    );
  }
  let start = use.index;
  let end = start + 3;
  while (start !== use.owner.start || end !== use.owner.end) {
    const call = enclosingCall(source, start);
    if (!call || !isArgument(source, start, end, call.open)) return false;
    if (call.name === "field") {
      const fieldName = code[call.open + 1];
      if (
        !/^["']/.test(fieldName) ||
        start !== call.open + 3 ||
        (end !== ends[call.open] && end + 1 !== ends[call.open])
      )
        return false;
    } else if (!syntaxWrappers.includes(call.name)) {
      return false;
    }
    start = call.start;
    end = ends[call.open] + 1;
  }
  return true;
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
  const directCandidates = [];
  const uses = new Map();
  const filename = resolve(context.cwd, context.filename);
  const root = resolve(context.cwd, "grammar.js");
  let dynamicReference = false;
  return {
    Property(node) {
      if (!isRuleProperty(node) || node.computed || isRuleDisabled(context, node)) return;
      if (ruleName(node).startsWith("__")) {
        const count = mappedKeywordCount(context, node);
        if (count !== null) candidates.push({ node, count });
      } else if (filename === root && !ruleName(node).startsWith("_")) {
        const candidate = directKeywordGroup(context, node);
        if (candidate) directCandidates.push(candidate);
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
      if (directCandidates.length) {
        const project = directRuleUses(context, filename);
        for (const { node, target, suffixCount } of directCandidates) {
          const name = ruleName(node);
          if (
            project?.definitions.get(name)?.file !== filename ||
            !(project.references.get(name) ?? []).every((use) =>
              preservesDirectBoundaries(use, filename, project.structures),
            )
          )
            continue;
          report(
            context,
            node,
            "hyphenated-keyword-token-group",
            `${name} has ${suffixCount} repeated hyphenated suffixes among full keyword spellings under the named alias ${target}. Evaluate grouping a measured subset at its existing lexical precedence, preserving the other alternatives, the alias, caller fields, and grammar metadata. Compare parser costs and complete valid and error-recovery trees.`,
          );
        }
      }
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
