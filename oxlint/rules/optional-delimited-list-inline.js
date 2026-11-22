import { readFileSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import {
  callName,
  collectRules,
  isRuleDisabled,
  isStaticDsl,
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
import {
  enclosingCall,
  indexStaticGrammarProject,
  isArgument,
} from "../helpers/static-grammar-project.js";

const id = "optional-delimited-list-inline";
const pairs = { "(": ")", "[": "]", "{": "}" };
const keyword = /^[A-Za-z][A-Za-z0-9]*(?:[-_][A-Za-z0-9]+)*$/;
const visibleName = /^[A-Za-z][\w$]*$/;
const separator = /^[,:;|]$/;

function call(node, name, arity) {
  return callName(node) === name && !node.optional && node.arguments.length === arity;
}

function literal(node) {
  return node.type === "Literal" && typeof node.value === "string" ? node.value : "";
}

function symbol(node) {
  return node.optional ? null : memberName(node);
}

function privateRule(property) {
  return (
    ruleName(property).startsWith("__") &&
    !property.computed &&
    !property.value.async &&
    property.value.params.length === 1
  );
}

function delimitedList(body) {
  if (!call(body, "seq", 4)) return null;
  const [head, open, list, close] = body.arguments;
  const word = call(head, "kw", 1) ? literal(head.arguments[0]) : literal(head);
  const opener = literal(open);
  return keyword.test(word) && Object.hasOwn(pairs, opener) && pairs[opener] === literal(close)
    ? symbol(list)
    : null;
}

function fieldedItem(body, list) {
  if (!call(body, "seq", 2)) return null;
  const [field, tail] = body.arguments;
  if (!call(field, "field", 2) || !literal(field.arguments[0]) || !call(tail, "optional", 1))
    return null;
  const [continuation] = tail.arguments;
  if (
    !call(continuation, "seq", 2) ||
    !separator.test(literal(continuation.arguments[0])) ||
    symbol(continuation.arguments[1]) !== list
  )
    return null;
  return symbol(field.arguments[1]);
}

function suppressed(context, node) {
  return (
    isRuleDisabled(context, node) ||
    (node.type === "CallExpression" && node.arguments.some((part) => suppressed(context, part)))
  );
}

function reachesBoundary(name, boundaries, definitions, seen = new Set()) {
  if (boundaries.has(name)) return true;
  if (seen.has(name)) return false;
  seen.add(name);
  const definition = definitions.get(name);
  return (
    definition === null ||
    [...(definition?.dependencies ?? [])].some((next) =>
      reachesBoundary(next, boundaries, definitions, seen),
    )
  );
}

function enclosingSequence(source, start, end) {
  const { code, parents, ends } = source;
  const call = enclosingCall(source, start);
  if (
    call &&
    ["seq", "choice", "optional", "repeat", "repeat1"].includes(call.name) &&
    isArgument(source, start, end, call.open)
  )
    return { start: call.start, end: ends[call.open] + 1 };

  const open = parents[start];
  const precedence = open - 3;
  if (
    code[precedence] !== "prec" ||
    code[precedence + 1] !== "." ||
    !["left", "right"].includes(code[precedence + 2]) ||
    source.suppressed(precedence) ||
    !isArgument(source, start, end, open) ||
    (end !== ends[open] && end + 1 !== ends[open])
  )
    return null;
  const level = code.slice(open + 1, start).join("");
  if (level && !/^(-?\d+|"[^"]+"|'[^']+'),$/.test(level)) return null;
  return { start: precedence, end: ends[open] + 1 };
}

// The alias applies to a retained sequence. Inlining the sequence itself would
// distribute the alias over its children.
function retainedAlias(use, definitions, references, restricted) {
  if (!use?.plain || !use.owner) return false;
  const { owner, index } = use;
  const { source, key } = owner;
  const { code, ends } = source;
  const alias = enclosingCall(source, index);
  const target = index + 4;
  if (
    definitions.get(owner.name) !== owner ||
    restricted.has(owner.name) ||
    references.get(owner.name)?.some((reference) => !reference.owner) ||
    source.suppressed(key) ||
    source.suppressed(index) ||
    alias?.name !== "alias" ||
    index !== alias.open + 1 ||
    !isArgument(source, index, index + 3, alias.open) ||
    code[target] !== "$" ||
    code[target + 1] !== "." ||
    !visibleName.test(code[target + 2] ?? "") ||
    restricted.has(code[target + 2]) ||
    source.suppressed(target) ||
    (ends[alias.open] !== target + 3 &&
      !(ends[alias.open] === target + 4 && code[target + 3] === ","))
  )
    return false;

  let boundary = { start: alias.start, end: ends[alias.open] + 1 };
  while (boundary.start !== owner.start || boundary.end !== owner.end) {
    boundary = enclosingSequence(source, boundary.start, boundary.end);
    if (!boundary) return false;
  }
  return true;
}

export const optionalDelimitedListInline = rule(
  collectRules((context, properties) => {
    const local = new Map(properties.filter(privateRule).map((entry) => [ruleName(entry), entry]));
    const candidates = [];
    for (const [name, property] of local) {
      const body = property.value.body;
      const list = delimitedList(body);
      const entry = local.get(list);
      if (!entry || entry.parent !== property.parent) continue;
      const item = fieldedItem(entry.value.body, list);
      if (
        !item ||
        item.startsWith("_") ||
        [property, body, entry, entry.value.body].some((node) => suppressed(context, node))
      )
        continue;
      candidates.push({ name, property, list, item });
    }
    if (!candidates.length) return;

    const current = resolve(context.cwd, context.filename);
    const [directory, ...rest] = relative(context.cwd, current).split(sep);
    const sourceDirectories = rest.length && directory !== ".." ? [directory] : [];
    let project;
    try {
      const files = new Map(
        [...projectGrammarFiles(context, sourceDirectories).add(current)].map((file) => [
          file,
          file === current ? context.sourceCode.getText() : readFileSync(file, "utf8"),
        ]),
      );
      project = indexStaticGrammarProject(context, files);
    } catch {
      return;
    }
    if (!project) return;

    const { definitions, references } = project;
    const restricted = new Set([
      ...keywordInlineSymbols(context),
      ...rootMetadataSymbols(context, [
        "conflicts",
        "precedences",
        "supertypes",
        "externals",
        "extras",
        "word",
        "reserved",
      ]),
      ...projectPrecedenceSymbols(context),
    ]);

    for (const { name, property, list, item } of candidates) {
      const uses = references.get(name) ?? [];
      const [use] = uses;
      if (uses.length !== 1 || !use.plain || use.owner?.file !== current) continue;

      const ownerName = use.owner.name;
      const owner = local.get(ownerName);
      const body = owner?.value.body;
      if (
        !owner ||
        owner.parent !== property.parent ||
        callName(body) !== "seq" ||
        body.optional ||
        body.arguments.length < 2 ||
        !isStaticDsl(body) ||
        !body.arguments.some(
          (part) => call(part, "optional", 1) && symbol(part.arguments[0]) === name,
        ) ||
        suppressed(context, owner) ||
        suppressed(context, body)
      )
        continue;

      const boundaries = new Set([name, ownerName, list]);
      const listUses = references.get(list) ?? [];
      const ownerUses = references.get(ownerName) ?? [];
      if (
        [...boundaries].some(
          (symbol) => restricted.has(symbol) || definitions.get(symbol)?.file !== current,
        ) ||
        listUses.length !== 2 ||
        !listUses.every(
          (reference) =>
            reference.plain &&
            reference.owner?.file === current &&
            [name, list].includes(reference.owner.name),
        ) ||
        ownerUses.length !== 1 ||
        !retainedAlias(ownerUses[0], definitions, references, restricted) ||
        reachesBoundary(item, boundaries, definitions)
      )
        continue;

      report(
        context,
        property,
        id,
        `${name} wraps a required separated field list and has one bare optional use in ${ownerName}. Try adding the wrapper to grammar.inline. Keep the delimited list, surrounding sequence and its alias intact, then compare parser costs and complete valid and recovery trees.`,
      );
    }
  }),
  "Suggest inlining private optional keyword wrappers around retained delimited field lists",
);
