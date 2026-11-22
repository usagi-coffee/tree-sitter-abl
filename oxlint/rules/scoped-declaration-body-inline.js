import { readFileSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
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
import {
  keywordInlineSymbols,
  projectGrammarFiles,
  projectPrecedenceSymbols,
  rootMetadataSymbols,
} from "../helpers/project-metadata.js";
import { indexStaticGrammarProject } from "../helpers/static-grammar-project.js";

const id = "scoped-declaration-body-inline";
const word = /^[A-Za-z][A-Za-z0-9]*(?:[-_][A-Za-z0-9]+)*$/;
const closer = new Set([";", "."]);
const blockDelimiter = new Set([":", ".", "{"]);
const isCall = (node, name, arity) =>
  callName(node) === name && !node.optional && node.arguments.length === arity;
const bare = (node) => (node?.optional ? null : memberName(node));
const shared = (name) => name?.startsWith("_") && !name.startsWith("__");
const visible = (name) => name && !name.startsWith("_");
const staticKeyword = (node) =>
  !node?.optional &&
  ((typeof node?.value === "string" && word.test(node.value)) ||
    (isStaticKeywordCall(node) && word.test(node.arguments[0].value)));
const suppressed = (context, node) =>
  isRuleDisabled(context, node) ||
  (node.type === "CallExpression" && node.arguments.some((part) => suppressed(context, part)));

function sourceCall(source, start, end, name) {
  const { code, parents, ends } = source;
  const open = start + (name.includes(".") ? 3 : 1);
  if (code.slice(start, open).join("") !== name || code[open] !== "(" || ends[open] !== end - 1)
    return null;
  const args = [];
  let first = open + 1;
  for (let next = first; next < end; next++) {
    if (next !== end - 1 && (code[next] !== "," || parents[next] !== open)) continue;
    if (first < next) args.push([first, next]);
    first = next + 1;
  }
  return args;
}

function sourceSymbol({ code }, [start, end]) {
  return end === start + 3 && code[start] === "$" && code[start + 1] === "."
    ? code[start + 2]
    : null;
}

function keywordRule(definition) {
  if (!definition) return false;
  const { source, start, end } = definition;
  const args = sourceCall(source, start, end, "kw");
  const [first, last] = args?.[0] ?? [start, end];
  const token = source.code[first];
  return (
    last === first + 1 &&
    /^(["']).+\1$/.test(token) &&
    word.test(token.slice(1, -1)) &&
    (!args || args.length === 1 || (args.length === 2 && staticKeywordOptions(source, args[1])))
  );
}

function staticKeywordOptions({ code, ends }, [start, end]) {
  if (code[start] !== "{" || ends[start] !== end - 1) return false;
  for (let key = start + 1; key < end - 1; key += 4) {
    if (
      !/^[$A-Z_a-z][$\w]*$/.test(code[key]) ||
      code[key + 1] !== ":" ||
      !/^(?:(["']).*\1|[0-9]+)$/.test(code[key + 2]) ||
      ![",", "}"].includes(code[key + 3])
    )
      return false;
  }
  return true;
}

function isScopeOpener(definition, definitions) {
  if (!definition) return false;
  const { source, start, end } = definition;
  const args = sourceCall(source, start, end, "seq");
  if (args?.length !== 2) return false;
  const scope = sourceCall(source, ...args[1], "optional");
  if (scope?.length !== 1) return false;
  const symbol = sourceSymbol(source, args[0]);
  const [first, last] = args[0];
  const modifier = sourceCall(source, ...scope[0], "alias");
  return (
    keywordRule(symbol ? definitions.get(symbol) : { source, start: first, end: last }) &&
    (sourceSymbol(source, scope[0]) ||
      (modifier?.length === 2 &&
        keywordRule({ source, start: modifier[0][0], end: modifier[0][1] }) &&
        sourceSymbol(source, modifier[1])))
  );
}

function isTerminator(definition) {
  if (!definition) return false;
  const { source, start, end } = definition;
  const args = sourceCall(source, start, end, "choice") ?? [[start, end]];
  return args.some(([first, last]) => {
    const token = source.code[first];
    return last === first + 1 && /^(["']).\1$/.test(token) && closer.has(token.slice(1, -1));
  });
}

function isNonemptyFieldValue(definition) {
  if (!definition) return false;
  const { source, start, end } = definition;
  const args = sourceCall(source, start, end, "token") ?? [[start, end]];
  if (args.length !== 1) return false;
  const [[first, last]] = args;
  if (last !== first + 1) return false;
  const atom = source.code[first];
  if (/^(["']).+\1$/.test(atom)) return true;
  const regex = atom.match(/^\/(.+)\/([a-z]*)$/);
  if (!regex) return false;
  try {
    return !new RegExp(regex[1], regex[2]).test("");
  } catch {
    return false;
  }
}

function isOptionSequence(definition) {
  if (!definition) return false;
  const { source, start, end } = definition;
  const node = sourceCall(source, start, end, "prec.right");
  const range = node?.length === 1 ? node[0] : [start, end];
  const parts = sourceCall(source, ...range, "seq");
  if (parts?.length !== 2) return false;
  const option = sourceSymbol(source, parts[0]);
  const rest = sourceCall(source, ...parts[1], "optional");
  return (
    option &&
    option !== definition.name &&
    rest?.length === 1 &&
    sourceSymbol(source, rest[0]) === definition.name
  );
}

function fieldName(node) {
  if (!isCall(node, "field", 2)) return null;
  const [label] = node.arguments;
  return typeof label.value === "string" && label.value ? label.value : null;
}

function requiredSymbolField(node) {
  return fieldName(node) ? bare(node.arguments[1]) : null;
}

function optionalTailBody(body) {
  if (!isCall(body, "seq", 2)) return null;
  const [field, tail] = body.arguments;
  const value = requiredSymbolField(field);
  const options = isCall(tail, "optional", 1) ? bare(tail.arguments[0]) : null;
  return visible(value) && options?.startsWith("_") ? { value, options } : null;
}

function repeatedOptionsBody(body) {
  if (!isCall(body, "seq", 5)) return null;
  const [name, link, marker, target, tail] = body.arguments;
  const value = requiredSymbolField(name);
  const connector = bare(link);
  const targetValue = requiredSymbolField(target);
  const markerField = isCall(marker, "optional", 1) ? marker.arguments[0] : null;
  if (
    !visible(value) ||
    !shared(connector) ||
    !(shared(targetValue) || visible(targetValue)) ||
    !fieldName(markerField) ||
    !staticKeyword(markerField.arguments[1]) ||
    !isCall(tail, "repeat", 1)
  )
    return null;

  const [choice] = tail.arguments;
  if (callName(choice) !== "choice" || choice.optional || choice.arguments.length < 2) return null;
  const fields = new Set([name, markerField, target].map(fieldName));
  if (fields.size !== 3) return null;

  const optionKeywords = [];
  const optionValues = [];
  for (const option of choice.arguments) {
    if (isCall(option, "alias", 2)) {
      if (!staticKeyword(option.arguments[0]) || !visible(bare(option.arguments[1]))) return null;
      continue;
    }
    if (!isCall(option, "seq", 2)) return null;
    const [keyword, field] = option.arguments;
    const keywordName = bare(keyword);
    const optionValue = requiredSymbolField(field);
    if (
      !(shared(keywordName) || staticKeyword(keyword)) ||
      !(shared(optionValue) || visible(optionValue)) ||
      fields.has(fieldName(field))
    )
      return null;
    if (keywordName) optionKeywords.push(keywordName);
    optionValues.push(optionValue);
  }
  return optionValues.length
    ? { value, connector, targetValue, optionKeywords, optionValues }
    : null;
}

function optionalArgument(node) {
  return isCall(node, "optional", 1) ? node.arguments[0] : null;
}

function usableRule(context, property) {
  return (
    property &&
    !property.computed &&
    !property.value.async &&
    property.value.params.length === 1 &&
    !suppressed(context, property) &&
    !suppressed(context, property.value.body)
  );
}

function inheritedCompoundBody(context, body, keyword, local) {
  if (!isCall(body, "seq", 3)) return null;
  const [declared, optionalInheritance, block] = body.arguments;
  const value = requiredSymbolField(declared);
  const inheritance = optionalArgument(optionalInheritance);
  const compound = bare(block);
  if (
    !(visible(value) || shared(value)) ||
    !isCall(inheritance, "seq", 3) ||
    !compound?.startsWith("__")
  )
    return null;

  const [inheritanceKeyword, parent, optionalContinuation] = inheritance.arguments;
  const continuation = bare(optionalArgument(optionalContinuation));
  const continuationRule = local.get(continuation);
  const compoundRule = local.get(compound);
  if (
    !(shared(bare(inheritanceKeyword)) || staticKeyword(inheritanceKeyword)) ||
    requiredSymbolField(parent) !== value ||
    fieldName(parent) === fieldName(declared) ||
    !continuation?.startsWith("__") ||
    !usableRule(context, continuationRule) ||
    !usableRule(context, compoundRule)
  )
    return null;

  const continuationBody = continuationRule.value.body;
  const compoundBody = compoundRule.value.body;
  if (!isCall(continuationBody, "seq", 3) || !isCall(compoundBody, "seq", 4)) return null;
  const [separator, sibling, rest] = continuationBody.arguments;
  const [opening, optionalItems, closingKeyword, optionalQualifier] = compoundBody.arguments;
  const items = bare(optionalArgument(optionalItems));
  const qualifier = optionalArgument(optionalQualifier);
  if (
    separator.value !== "," ||
    requiredSymbolField(sibling) !== value ||
    fieldName(sibling) !== fieldName(parent) ||
    bare(optionalArgument(rest)) !== continuation ||
    !items?.startsWith("__") ||
    !(shared(bare(closingKeyword)) || staticKeyword(closingKeyword)) ||
    !qualifier ||
    context.sourceCode.getText(qualifier) !== context.sourceCode.getText(keyword)
  )
    return null;

  return { value, inheritanceKeyword, continuation, compound, opening, items, closingKeyword };
}

function isDeclarationType(definition, definitions) {
  if (!definition) return false;
  if (isNonemptyFieldValue(definition)) return true;
  const { source, start, end } = definition;
  const alternatives = sourceCall(source, start, end, "choice");
  return (
    alternatives?.length >= 2 &&
    alternatives.every((part) => {
      const symbol = sourceSymbol(source, part);
      return (visible(symbol) || shared(symbol)) && definitions.get(symbol);
    })
  );
}

function isCompoundOpener(node, externals) {
  const parts = callName(node) === "choice" && !node.optional ? node.arguments : [node];
  return (
    parts.length > 0 &&
    parts.every(
      (part) =>
        blockDelimiter.has(part.value) ||
        externals.has(bare(part)) ||
        (isCall(part, "alias", 2) &&
          externals.has(bare(part.arguments[0])) &&
          blockDelimiter.has(part.arguments[1].value)),
    )
  );
}

function isTargetCategory(name, definitions, unretained, externals) {
  if (unretained.has(name)) return false;
  const definition = definitions.get(name);
  if (visible(name)) return isNonemptyFieldValue(definition);
  if (!definition) return false;
  const { source, start, end } = definition;
  const parts = sourceCall(source, start, end, "choice");
  return (
    parts?.length >= 2 &&
    parts.every((part) => {
      const symbol = sourceSymbol(source, part);
      if (symbol) return visible(symbol) && !unretained.has(symbol) && definitions.get(symbol);
      const alias = sourceCall(source, ...part, "alias");
      if (alias?.length !== 2) return false;
      const keyword = sourceSymbol(source, alias[0]);
      return (
        shared(keyword) &&
        !externals.has(keyword) &&
        keywordRule(definitions.get(keyword)) &&
        visible(sourceSymbol(source, alias[1]))
      );
    })
  );
}

function candidate(context, owner, local) {
  const wrapper = owner.value.body;
  const right = isCall(wrapper, "prec.right", 1);
  const outer = right ? wrapper.arguments[0] : wrapper;
  if (ruleName(owner).startsWith("_") || !isCall(outer, "seq", 2)) return null;
  const [prefixUse, end] = outer.arguments;
  const prefix = bare(prefixUse);
  const prefixRule = local.get(prefix);
  const sequence = prefixRule?.value.body;
  const keywordScoped = !right && isCall(sequence, "seq", 2);
  if (!prefix?.startsWith("__") || !(keywordScoped || isCall(sequence, "seq", 3))) return null;
  const [keyword, use] = sequence.arguments.slice(-2);
  const scopeName = keywordScoped ? null : bare(sequence.arguments[0]);
  const keywordName = bare(keyword);
  const name = bare(use);
  const bodyRule = local.get(name);
  const body = bodyRule?.value.body;
  const parts = keywordScoped
    ? inheritedCompoundBody(context, body, keyword, local)
    : right
      ? repeatedOptionsBody(body)
      : optionalTailBody(body);
  if (
    (!keywordScoped && !shared(scopeName)) ||
    !(keywordName || staticKeyword(keyword)) ||
    keyword.optional ||
    !name?.startsWith("__") ||
    !parts ||
    !(bare(end)?.startsWith("_") || closer.has(end.value)) ||
    [owner, prefixRule, bodyRule].some((property) => !usableRule(context, property))
  )
    return null;

  return {
    owner: ruleName(owner),
    prefix,
    bodyRule,
    name,
    scopeName,
    keywordName,
    end,
    ...parts,
  };
}

function singleUseIn(references, symbol, owner) {
  const uses = references.get(symbol);
  return uses?.length === 1 && uses[0].plain && uses[0].owner?.name === owner;
}

function safeOwnerUse({ plain, owner, index }) {
  if (!plain || !owner) return false;
  const { code, parents } = owner.source;
  for (let parent = parents[index]; parent >= owner.start; parent = parents[parent]) {
    if (code[parent] !== "(") continue;
    if (["alias", "token", "field"].includes(code[parent - 1])) return false;
    if (code.slice(parent - 3, parent).join("") === "token.immediate") return false;
  }
  return true;
}

export const scopedDeclarationBodyInline = rule(
  collectRules((context, properties) => {
    const local = new Map(properties.map((property) => [ruleName(property), property]));
    if (local.size !== properties.length) return;
    const candidates = properties.map((owner) => candidate(context, owner, local)).filter(Boolean);
    if (!candidates.length) return;

    const current = resolve(context.cwd, context.filename);
    const [directory, ...file] = relative(context.cwd, current).split(sep);
    const sourceDirectories = file.length > 0 && directory !== ".." ? [directory] : [];
    let project;
    try {
      const files = new Map(
        [...projectGrammarFiles(context, sourceDirectories).add(current)].map((path) => [
          path,
          path === current ? context.sourceCode.getText() : readFileSync(path, "utf8"),
        ]),
      );
      project = indexStaticGrammarProject(context, files);
    } catch {
      return;
    }
    if (!project) return;

    const { definitions, references } = project;
    const inline = keywordInlineSymbols(context);
    const externals = rootMetadataSymbols(context, ["externals"]);
    const unretained = new Set([...inline, ...externals]);
    const restricted = new Set([
      ...unretained,
      ...rootMetadataSymbols(context, ["conflicts", "supertypes", "extras", "word", "reserved"]),
      ...projectPrecedenceSymbols(context),
    ]);
    for (const {
      owner,
      prefix,
      bodyRule,
      name,
      scopeName,
      keywordName,
      value,
      options,
      connector,
      targetValue,
      optionKeywords,
      optionValues,
      inheritanceKeyword,
      continuation,
      compound,
      opening,
      items,
      closingKeyword,
      end,
    } of candidates) {
      if (
        [owner, prefix, name].some(
          (symbol) => restricted.has(symbol) || definitions.get(symbol)?.file !== current,
        ) ||
        [scopeName, options, value, bare(end)].some((symbol) => unretained.has(symbol)) ||
        !singleUseIn(references, name, prefix) ||
        !singleUseIn(references, prefix, owner) ||
        references.get(owner)?.some((use) => !safeOwnerUse(use)) ||
        (scopeName && !isScopeOpener(definitions.get(scopeName), definitions)) ||
        (keywordName && !keywordRule(definitions.get(keywordName))) ||
        (bare(end) && !isTerminator(definitions.get(bare(end))))
      )
        continue;

      let shape;
      if (compound) {
        const markers = [keywordName, bare(inheritanceKeyword), bare(closingKeyword)].filter(
          Boolean,
        );
        if (
          [continuation, compound, items].some(
            (symbol) =>
              restricted.has(symbol) ||
              definitions.get(symbol)?.file !== current ||
              references.get(symbol)?.some((use) => !use.owner),
          ) ||
          markers.some(
            (symbol) => externals.has(symbol) || !keywordRule(definitions.get(symbol)),
          ) ||
          !isDeclarationType(definitions.get(value), definitions) ||
          !isCompoundOpener(opening, externals)
        )
          continue;
        shape = "a required type, optional inheritance, and a retained compound body";
      } else if (!isNonemptyFieldValue(definitions.get(value))) {
        continue;
      } else if (connector) {
        if (
          [connector, ...optionKeywords].some(
            (symbol) => externals.has(symbol) || !keywordRule(definitions.get(symbol)),
          ) ||
          !isTargetCategory(targetValue, definitions, unretained, externals) ||
          optionValues.some(
            (symbol) =>
              inline.has(symbol) ||
              !(definitions.get(symbol) || (visible(symbol) && externals.has(symbol))),
          )
        )
          continue;
        shape = "a linked target and repeated options";
      } else if (!isOptionSequence(definitions.get(options))) {
        continue;
      } else {
        shape = "a required field and optional tail";
      }

      report(
        context,
        bodyRule,
        id,
        `${name} supplies ${shape} to ${prefix}. Try adding ${name} to grammar.inline while preserving the scope opener, declaration keyword, prefix, and terminator. Compare parser metrics and complete valid and recovery trees.`,
      );
    }
  }),
  "Suggest inlining a hidden body within a retained scoped declaration",
);
