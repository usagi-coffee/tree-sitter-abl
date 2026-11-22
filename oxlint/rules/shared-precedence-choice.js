import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  callName,
  collectRules,
  directiveTargetsRule,
  isRuleDisabled,
  memberName,
  report,
  rule,
  ruleName,
} from "../helpers.js";
import {
  projectGrammarFiles,
  rootInlineSymbols,
  rootMetadataSymbols,
  staticSourceTokens,
} from "../helpers/project-metadata.js";

const ruleId = "shared-precedence-choice";
const metadata = new Set([
  "inline",
  "conflicts",
  "precedences",
  "supertypes",
  "externals",
  "extras",
  "word",
  "reserved",
]);
const callers = new Set([
  "seq",
  "choice",
  "optional",
  "repeat",
  "repeat1",
  "prec",
  "prec.left",
  "prec.right",
]);
const identifier = /^[$A-Z_a-z][$\w]*$/;
function orderedPair(node) {
  if (callName(node) !== "choice" || node.arguments.length !== 2) return null;
  const [pair, fallback] = node.arguments;
  if (callName(pair) !== "seq" || pair.arguments.length !== 2) return null;
  const [head, tail] = pair.arguments;
  const first = memberName(head);
  const second = memberName(fallback);
  if (
    !first ||
    !second ||
    first === second ||
    callName(tail) !== "optional" ||
    tail.arguments.length !== 1 ||
    memberName(tail.arguments[0]) !== second
  )
    return null;
  return [first, second];
}

function countLines(text) {
  return text.includes("\n") ? text.split("\n").length - 1 : 0;
}

function tokenize(source, directiveId) {
  const tokens = [];
  const disabledLines = new Set();
  let line = 1;
  let disabled = false;
  let offset = 0;
  for (const token of staticSourceTokens(source, { includeComments: true })) {
    const { value, comment } = token;
    line += countLines(source.slice(offset, token.offset));
    offset = token.offset + value.length;
    if (comment) {
      const directive = value.match(
        /^\/(?:\/|\*)\s*oxlint-(disable-next-line|disable-line|disable|enable)\b([^\n]*)/,
      );
      if (
        directive &&
        directiveTargetsRule({ value: directive[2].replace(/\*\/\s*$/, "") }, directiveId)
      ) {
        const type = directive[1];
        if (type === "disable-next-line") disabledLines.add(line + 1);
        else if (type === "disable-line") disabledLines.add(line);
        else disabled = type === "disable";
      }
    } else {
      tokens.push({ value, line, disabled });
    }
    line += countLines(value);
  }
  return tokens.map(({ value, line, disabled }) => ({
    value,
    disabled: disabled || disabledLines.has(line),
  }));
}

// Index static rule callbacks and direct DSL references across the usual grammar modules.
function scanProject(context) {
  const current = resolve(context.cwd, context.filename);
  const root = resolve(context.cwd, "grammar.js");
  const files = projectGrammarFiles(context).add(current);
  const definitions = new Map();
  const references = new Map();
  for (const file of files) {
    const source = file === current ? context.sourceCode.getText() : readFileSync(file, "utf8");
    const records = tokenize(source, context.id);
    const tokens = records.map(({ value }) => value);
    const stack = [];
    let owner;

    for (let index = 0; index < tokens.length; index++) {
      const value = tokens[index];
      const next = tokens[index + 1];
      const previous = tokens[index - 1];

      if (owner && stack.length === owner.depth && [",", "}"].includes(value)) {
        owner.signature = tokens
          .slice(owner.start, index)
          .filter((part, offset, body) => part !== "," || body[offset + 1] !== ")")
          .join(" ");
        owner.forwarding = /^\$ \. [$\w]+$/.test(owner.signature);
        owner.suppressed =
          records.slice(owner.start, index).some(({ disabled }) => disabled) || owner.suppressed;
        owner = undefined;
      }

      if (!owner && next === ":" && ["{", ","].includes(previous)) {
        const name = /^["']/.test(value) ? value.slice(1, -1) : value;
        const header = tokens.slice(index + 2, index + 6).join(" ");
        const parameters = header === "( $ ) =>" ? 4 : header.startsWith("$ => ") ? 2 : 0;
        if (identifier.test(name) && parameters) {
          owner = {
            name,
            depth: stack.length,
            start: index + 2 + parameters,
            dependencies: [],
            suppressed: records[index].disabled,
            isMetadata: metadata.has(name),
          };
          if (!owner.isMetadata) {
            if (definitions.has(name)) definitions.set(name, null);
            else definitions.set(name, owner);
          }
        }
      }

      if (["(", "{", "["].includes(value)) {
        const callee =
          tokens[index - 2] === "." ? tokens.slice(index - 3, index).join("") : previous;
        const direct = value === "(" && callers.has(callee) && !records[index - 1].disabled;
        stack.push(direct);
      } else if ([")", "}", "]"].includes(value)) {
        stack.pop();
      }

      if (value !== "$") continue;
      if (next === "[" || (next === "?" && tokens[index + 2] === ".")) return null;
      const name = tokens[index + 2];
      if (next !== "." || !identifier.test(name ?? "")) continue;
      const after = tokens[index + 3];
      const inline =
        file === root &&
        owner?.name === "inline" &&
        tokens[owner.start] === "[" &&
        stack.length === owner.depth + 1 &&
        ["[", ","].includes(previous) &&
        [",", "]"].includes(after);
      const direct =
        owner &&
        !owner.isMetadata &&
        !owner.suppressed &&
        !records[index].disabled &&
        ["=>", "(", ","].includes(previous) &&
        [",", ")", "}"].includes(after) &&
        stack.slice(owner.depth).every(Boolean);
      const uses = references.get(name) ?? [];
      uses.push({ direct, inline });
      references.set(name, uses);
      if (owner && !owner.isMetadata) owner.dependencies.push(name);
    }
  }
  return { definitions, references };
}

// Follow the ordered pair's symbols and helper chains without expanding whole subgrammars.
function dependsOnHelper(symbols, helpers, definitions, seen = new Set()) {
  return symbols.some((name) => {
    if (helpers.has(name)) return true;
    if (seen.has(name)) return false;
    seen.add(name);
    const definition = definitions.get(name);
    if (definition === null) return true;
    return definition?.dependencies.some(
      (child) =>
        helpers.has(child) ||
        ((child.startsWith("__") || definitions.get(child)?.forwarding) &&
          dependsOnHelper([child], helpers, definitions, seen)),
    );
  });
}

export const sharedPrecedenceChoice = rule(
  collectRules((context, properties) => {
    const wrappedPairs = properties.flatMap((property) => {
      const name = ruleName(property);
      const body = property.value.body;
      if (
        !name.startsWith("__") ||
        property.computed ||
        property.value.async ||
        property.value.params.length !== 1 ||
        isRuleDisabled(context, property) ||
        callName(body) !== "prec.right" ||
        body.arguments.length !== 1
      )
        return [];
      const symbols = orderedPair(body.arguments[0]);
      return symbols ? [{ property, name, symbols }] : [];
    });
    if (wrappedPairs.length === 0) return;

    const inline = rootInlineSymbols(context);
    const restricted = rootMetadataSymbols(
      context,
      [...metadata].filter((key) => key !== "inline"),
    );
    const candidates = wrappedPairs.filter(({ name }) => inline.has(name) && !restricted.has(name));
    if (candidates.length === 0) return;

    let project;
    try {
      project = scanProject(context);
    } catch {
      return;
    }
    if (!project) return;

    const { definitions, references } = project;
    for (const { property, name, symbols } of candidates) {
      const [first, second] = symbols;
      const signature = `choice ( seq ( $ . ${first} , optional ( $ . ${second} ) ) , $ . ${second} )`;
      const wrapped = definitions.get(name);
      const uses = references.get(name) ?? [];
      if (
        !wrapped ||
        wrapped.suppressed ||
        wrapped.signature !== `prec . right ( ${signature} )` ||
        uses.filter(({ inline }) => inline).length !== 1 ||
        uses.filter(({ direct }) => direct).length < 2 ||
        !uses.every(({ inline, direct }) => inline || direct)
      )
        continue;

      const bare = [...definitions.values()].filter(
        (definition) =>
          definition?.name.startsWith("__") &&
          !definition.suppressed &&
          definition.signature === signature,
      );
      if (bare.length !== 1) continue;
      const [sibling] = bare;
      const siblingUses = references.get(sibling.name) ?? [];
      if (
        inline.has(sibling.name) ||
        restricted.has(sibling.name) ||
        siblingUses.length < 2 ||
        !siblingUses.every(({ direct }) => direct) ||
        dependsOnHelper(symbols, new Set([name, sibling.name]), definitions)
      )
        continue;

      report(
        context,
        property,
        ruleId,
        `${name} and ${sibling.name} define identical ordered choices. Try sharing one hidden helper, retain the static prec.right wrapper, and remove the original inline entry. Preserve all caller wrappers and alternative order. Compare parser costs and complete valid and recovery trees before retaining the change.`,
      );
    }
  }),
  "Suggest sharing identical private ordered choices with one inline precedence wrapper",
);
