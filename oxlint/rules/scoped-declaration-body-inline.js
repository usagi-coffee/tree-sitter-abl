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
const isCall = (node, name, arity) =>
  callName(node) === name && !node.optional && node.arguments.length === arity;
const bare = (node) => (node?.optional ? null : memberName(node));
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
    (!args ||
      args.length === 1 ||
      (args.length === 2 &&
        source.ends[args[1][0]] === args[1][1] - 1 &&
        source.code[args[1][0]] === "{"))
  );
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

function candidate(context, owner, local) {
  const outer = owner.value.body;
  if (ruleName(owner).startsWith("_") || !isCall(outer, "seq", 2)) return null;
  const [prefixUse, end] = outer.arguments;
  const prefix = bare(prefixUse);
  const prefixRule = local.get(prefix);
  const sequence = prefixRule?.value.body;
  if (!prefix?.startsWith("__") || !isCall(sequence, "seq", 3)) return null;
  const [scope, keyword, use] = sequence.arguments;
  const scopeName = bare(scope);
  const keywordName = bare(keyword);
  const name = bare(use);
  const bodyRule = local.get(name);
  const body = bodyRule?.value.body;
  if (
    !scopeName?.startsWith("_") ||
    scopeName.startsWith("__") ||
    !(
      keywordName ||
      isStaticKeywordCall(keyword) ||
      (typeof keyword.value === "string" && word.test(keyword.value))
    ) ||
    keyword.optional ||
    !name?.startsWith("__") ||
    !isCall(body, "seq", 2)
  )
    return null;

  const [field, tail] = body.arguments;
  const value = isCall(field, "field", 2) && bare(field.arguments[1]);
  const options = isCall(tail, "optional", 1) ? bare(tail.arguments[0]) : null;
  if (
    !value ||
    value.startsWith("_") ||
    typeof field.arguments[0].value !== "string" ||
    !field.arguments[0].value ||
    !options?.startsWith("_") ||
    !(bare(end)?.startsWith("_") || closer.has(end.value)) ||
    [owner, prefixRule, bodyRule].some(
      (property) =>
        property.computed ||
        property.value.async ||
        property.value.params.length !== 1 ||
        suppressed(context, property) ||
        suppressed(context, property.value.body),
    )
  )
    return null;

  return {
    owner: ruleName(owner),
    prefix,
    bodyRule,
    name,
    scopeName,
    keywordName,
    value,
    options,
    end,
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
    const unretained = new Set([
      ...keywordInlineSymbols(context),
      ...rootMetadataSymbols(context, ["externals"]),
    ]);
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
        !isScopeOpener(definitions.get(scopeName), definitions) ||
        (keywordName && !keywordRule(definitions.get(keywordName))) ||
        (bare(end) && !isTerminator(definitions.get(bare(end)))) ||
        !isNonemptyFieldValue(definitions.get(value)) ||
        !isOptionSequence(definitions.get(options))
      )
        continue;

      report(
        context,
        bodyRule,
        id,
        `${name} supplies a required field and optional tail to ${prefix}. Try adding ${name} to grammar.inline while preserving the scope opener, declaration keyword, prefix, and terminator. Compare parser metrics and complete valid and recovery trees.`,
      );
    }
  }),
  "Suggest inlining a hidden field and optional tail within a retained scoped declaration",
);
