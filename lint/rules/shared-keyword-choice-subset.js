import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { callName, collectRules, memberName, report, rule, ruleName } from "../helpers.js";
import { projectGrammarFiles, staticSourceTokens } from "../helpers/project-metadata.js";
import {
  enclosingCall,
  indexStaticGrammarProject,
  isArgument,
} from "../helpers/static-grammar-project.js";

const ruleId = "shared-keyword-choice-subset";
const quotedWord = /^(["'])([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)\1$/;
const symbol = (node) => (!node.optional ? memberName(node) : null);
const call = (node, name, count) =>
  callName(node) === name && !node.optional && node.arguments.length === count;
const shared = (name) => name?.startsWith("_") && !name.startsWith("__");

function keywordAlias(node) {
  if (!call(node, "alias", 2)) return null;
  const [source, target] = node.arguments;
  const name = symbol(target);
  if (!name || name.startsWith("_")) return null;
  if (call(source, "kw", 1)) {
    const literal = source.arguments[0];
    const word = literal.raw?.match(quotedWord)?.[2];
    return word ? { word, name } : null;
  }
  const reference = symbol(source);
  return shared(reference) ? { reference, name } : null;
}

function boundedChoice(body) {
  if (!call(body, "choice", 4)) return null;
  const [pair, standalone, modified, qualifier] = body.arguments;
  if (!call(pair, "seq", 2) || !call(modified, "seq", 3)) return null;
  const prefix = keywordAlias(pair.arguments[0]);
  const common = keywordAlias(pair.arguments[1]);
  const repeated = keywordAlias(standalone);
  const [access, flag, tail] = modified.arguments;
  if (
    !prefix ||
    !common?.word ||
    common.word !== repeated?.word ||
    common.name !== repeated.name ||
    !call(access, "choice", 2) ||
    !call(flag, "optional", 1) ||
    !call(tail, "optional", 1)
  )
    return null;
  const [covered, remaining] = access.arguments.map(keywordAlias);
  const optionalFlag = keywordAlias(flag.arguments[0]);
  const qualifierName = symbol(qualifier);
  if (
    !covered?.word ||
    !remaining?.word ||
    remaining.name !== covered.name ||
    !optionalFlag?.word ||
    !shared(qualifierName) ||
    symbol(tail.arguments[0]) !== qualifierName
  )
    return null;
  return {
    prefix,
    keywords: [common.word, covered.word, remaining.word, optionalFlag.word],
    covered: [pair, standalone, access.arguments[0]],
    qualifier: qualifierName,
  };
}

function signature(tokens) {
  return tokens.filter((token, index) => token !== "," || tokens[index + 1] !== ")").join(" ");
}

// The indexed source includes cross-file definitions without executing the grammar.
function sourceBody(definition) {
  if (!definition) return null;
  const { source, key, start, end } = definition;
  if (end === undefined || source.suppressed(key)) return null;
  if (source.code.slice(start, end).some((_, offset) => source.suppressed(start + offset)))
    return null;
  return signature(source.code.slice(start, end));
}

function hasStaticBindings({ source, key, name }) {
  const { code, parents, ends } = source;
  const map = parents[key];
  const rootMap = code.slice(map - 2, map).join(" ") === "rules :";
  for (let index = map + 1; index < ends[map]; index++) {
    if (index === key || parents[index] !== map || !["{", ","].includes(code[index - 1])) continue;
    if (code[index] === "[" || (code[index] === "." && !rootMap)) return false;
    if ([name, JSON.stringify(name), "'" + name + "'"].includes(code[index])) return false;
    if (["get", "set", "async", "*"].includes(code[index]) && code[index + 1] === name)
      return false;
  }
  return !code.some((token, index) => {
    if (!["kw", "seq", "choice", "alias", "optional"].includes(token)) return false;
    if (code[index + 1] === ":" && ["{", ","].includes(code[index - 1])) return false;
    if (
      token === "kw" &&
      code.slice(index - 4, index + 4).join(" ") === "export default ( { kw } ) =>"
    )
      return false;
    if (token === "kw" && code.slice(index - 2, index + 3).join(" ") === "import { kw } from")
      return false;
    return (
      code[index + 1] !== "(" ||
      ["function", "*"].includes(code[index - 1]) ||
      ["{", "=>"].includes(code[ends[index + 1] + 1])
    );
  });
}

function keywordWord(definition) {
  if (!definition || !hasStaticBindings(definition)) return null;
  return sourceBody(definition)
    ?.match(/^kw \( (.+) \)$/)?.[1]
    .match(quotedWord)?.[2];
}

function qualifierWords(definition) {
  const alternatives = sourceBody(definition)
    ?.match(/^choice \( (.+) \)$/)?.[1]
    .split(" , ");
  if (!alternatives || alternatives.length !== 4) return null;
  const pattern = /^alias \( kw \( (.+) \)$/;
  const target = /^\$ \. ([A-Za-z][$\w]*) \)$/;
  const [first, firstTarget, second, secondTarget] = alternatives;
  if (firstTarget !== secondTarget || !target.test(firstTarget)) return null;
  const words = [first, second].map((part) => part.match(pattern)?.[1].match(quotedWord)?.[2]);
  return words.every(Boolean) ? words : null;
}

function ordinaryUse(use) {
  const { owner, index, plain } = use;
  if (!plain || !owner || owner.source.suppressed(owner.key) || owner.source.suppressed(index))
    return false;
  let start = index;
  let end = index + 3;
  while (start !== owner.start || end !== owner.end) {
    const caller = enclosingCall(owner.source, start);
    if (
      !caller ||
      !["optional", "seq", "choice"].includes(caller.name) ||
      !isArgument(owner.source, start, end, caller.open)
    )
      return false;
    start = caller.start;
    end = owner.source.ends[caller.open] + 1;
  }
  return true;
}

function retainedConflict(use, root, structure) {
  if (!use.plain || use.owner || use.file !== root || !structure) return false;
  const { code, parents, ends } = structure;
  const group = parents[use.index];
  const end = use.index + 3;
  const conflicts = parents[group];
  const config = parents[conflicts];
  return (
    code[group] === "[" &&
    code[conflicts] === "[" &&
    code.slice(config - 4, config + 1).join(" ") === "export default grammar ( {" &&
    ["conflicts : ( $ ) =>", "conflicts : $ =>"].some(
      (header) => code.slice(conflicts - header.split(" ").length, conflicts).join(" ") === header,
    ) &&
    (use.index === group + 1 ||
      (code[use.index - 1] === "," && parents[use.index - 1] === group)) &&
    (end === ends[group] || (code[end] === "," && parents[end] === group))
  );
}

export const sharedKeywordChoiceSubset = rule(
  collectRules((context, properties) => {
    const candidates = properties.flatMap((property) => {
      const name = ruleName(property);
      if (
        !name.startsWith("__") ||
        property.computed ||
        property.value.async ||
        property.value.params.length !== 1
      )
        return [];
      const shape = boundedChoice(property.value.body);
      return shape ? [{ name, property, ...shape }] : [];
    });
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
    for (const { name, property, prefix, keywords, covered, qualifier } of candidates) {
      const owner = definitions.get(name);
      const uses = references.get(name) ?? [];
      if (
        owner?.file !== current ||
        !sourceBody(owner) ||
        !hasStaticBindings(owner) ||
        !uses.some(ordinaryUse) ||
        !uses.every((use) => ordinaryUse(use) || retainedConflict(use, root, structures.get(root)))
      )
        continue;

      const prefixWord = prefix.reference
        ? keywordWord(definitions.get(prefix.reference))
        : prefix.word;
      const qualifierDefinition = definitions.get(qualifier);
      const terminalWords = qualifierWords(qualifierDefinition);
      const words = [prefixWord, ...keywords, ...(terminalWords ?? [])];
      if (
        !prefixWord ||
        !terminalWords ||
        new Set(words).size !== words.length ||
        !hasStaticBindings(qualifierDefinition)
      )
        continue;
      if ((references.get(qualifier) ?? []).some((use) => !ordinaryUse(use))) continue;

      const coveredSignature = signature(
        staticSourceTokens(
          `choice(${covered.map((node) => context.sourceCode.getText(node)).join(",")})`,
        ),
      );
      const helpers = [...definitions].filter(
        ([helper, definition]) =>
          shared(helper) &&
          helper !== qualifier &&
          (references.get(helper) ?? []).length > 0 &&
          references.get(helper).every(ordinaryUse) &&
          sourceBody(definition) === coveredSignature &&
          hasStaticBindings(definition),
      );
      if (helpers.length !== 1) continue;
      const [[helper]] = helpers;
      report(
        context,
        property,
        ruleId,
        `Try reusing ${helper} for the covered keyword aliases in ${name}. Keep the qualified alternative nonempty, preserve the remaining alternatives and metadata, and compare parser costs and complete trees including recovery.`,
      );
    }
  }),
  "Suggest reusing a retained keyword-alias choice with a bounded qualifier tail",
);
