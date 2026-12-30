import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  callName,
  enclosingRule,
  isRuleDisabled,
  isRuleProperty,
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
import {
  enclosingCall,
  indexStaticGrammarProject,
  isArgument,
} from "../helpers/static-grammar-project.js";

const ruleId = "shared-closing-delimiter-inline";
const metadata = [
  "inline",
  "conflicts",
  "precedences",
  "supertypes",
  "externals",
  "extras",
  "word",
  "reserved",
];
const word = /^[A-Za-z][A-Za-z0-9]*(?:[-_][A-Za-z0-9]+)*$/;
const quotedWord = /^(["'])([A-Za-z][A-Za-z0-9]*(?:[-_][A-Za-z0-9]+)*)\1$/;

function plainMember(node) {
  return node.optional ? null : memberName(node);
}

function hasDslBinding({ code, ends }, name) {
  return code.some((token, index) => {
    if (token !== name) return false;
    if (
      name === "kw" &&
      code.slice(index - 4, index + 4).join(" ") === "export default ( { kw } ) =>"
    )
      return false;
    if (name === "kw" && code.slice(index - 2, index + 3).join(" ") === "import { kw } from")
      return false;
    return (
      code[index + 1] !== "(" ||
      ["function", "*"].includes(code[index - 1]) ||
      ["{", "=>"].includes(code[ends[index + 1] + 1])
    );
  });
}

function callParts(source, start, end) {
  const { code, parents, ends } = source;
  const open = start + (code[start + 1] === "." ? 3 : 1);
  if (code[open] !== "(" || ends[open] !== end - 1) return null;
  const args = [];
  let first = open + 1;
  for (let next = first; next < end; next++) {
    if (next !== end - 1 && (code[next] !== "," || parents[next] !== open)) continue;
    if (first < next) args.push([first, next]);
    first = next + 1;
  }
  return { name: code.slice(start, open).join(""), args };
}

function isCompoundBody(owner) {
  const { source, start, end } = owner;
  let call = callParts(source, start, end);
  while (["prec", "prec.left", "prec.right"].includes(call?.name)) {
    const { args, name } = call;
    if (args.length === 2) {
      const [[first, last]] = args;
      if (!/^(?:-?\d+|["'][^"'\\]+["'])$/.test(source.code.slice(first, last).join("")))
        return false;
    } else if (args.length !== 1 || name === "prec") return false;
    call = callParts(source, ...args.at(-1));
  }
  return (
    ["seq", "choice"].includes(call?.name) &&
    call.args.length >= 2 &&
    !source.suppressed(owner.key) &&
    !hasDslBinding(source, call.name)
  );
}

function standaloneKeyword(owner) {
  if (!owner || hasDslBinding(owner.source, "kw")) return null;
  const { source, start, end, key } = owner;
  const call = callParts(source, start, end);
  if (
    call?.name !== "kw" ||
    call.args.length !== 1 ||
    [key, start, call.args[0][0]].some(source.suppressed)
  )
    return null;
  const [first, last] = call.args[0];
  return last === first + 1 ? source.code[first].match(quotedWord)?.[2] : null;
}

function plainSequenceUse(use, definitions, restricted) {
  const { owner, index, plain } = use;
  if (!plain || !owner || definitions.get(owner.name) !== owner || restricted.has(owner.name))
    return false;
  const { source, start, end, key } = owner;
  const call = enclosingCall(source, index);
  return (
    call?.name === "seq" &&
    call.start === start &&
    source.ends[call.open] + 1 === end &&
    isArgument(source, index, index + 3, call.open) &&
    ![index, key].some(source.suppressed) &&
    !hasDslBinding(source, "seq")
  );
}

// Stop at retained production boundaries. A visible body may contain another
// complete instance of a block. Reject paths back to the wrapper through inline
// or forwarding rules.
function expandsTo(owner, target, definitions, inline, visited = new Set()) {
  if (visited.has(owner.name)) return false;
  visited.add(owner.name);
  return [...(owner.dependencies ?? [])].some((name) => {
    if (name === target) return true;
    const definition = definitions.get(name);
    if (definition === null) return true;
    return (
      definition &&
      (inline.has(name) ||
        (definition.end - definition.start === 3 &&
          definition.source.code[definition.start] === "$")) &&
      expandsTo(definition, target, definitions, inline, visited)
    );
  });
}

function keywordCandidate(context, property) {
  const name = ruleName(property);
  const body = property.value.body;
  if (
    property.computed ||
    property.value.async ||
    property.value.params.length !== 1 ||
    body.optional ||
    callName(body) !== "seq" ||
    body.arguments.length !== 2
  )
    return null;

  const [value, close] = body.arguments;
  const visible = plainMember(value);
  if (!visible || visible.startsWith("_")) return null;
  const keywordRule = plainMember(close);
  const direct =
    !close.optional && isStaticKeywordCall(close) && close.arguments.length === 1
      ? close.arguments[0]
      : null;
  const keyword = direct && word.test(direct.value) ? direct.value : null;
  if (
    !(keywordRule?.startsWith("_") || keyword) ||
    [property, body, value, close, ...(direct ? [direct] : [])].some((node) =>
      isRuleDisabled(context, node),
    )
  )
    return null;
  return { name, property, visible, keywordRule, keyword };
}

function reportKeywordCandidates(context, candidates) {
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
    project = indexStaticGrammarProject(context, files);
  } catch {
    return;
  }
  if (!project) return;
  const { definitions, references, structures } = project;
  if (
    [...structures.values()].some(({ code }) =>
      code.some((token) => token.startsWith("`") && /\$\{[\s\S]*?\$\s*(?:\?\.|\.|\[)/.test(token)),
    )
  )
    return;

  const inline = keywordInlineSymbols(context);
  const restricted = new Set([
    ...inline,
    ...rootMetadataSymbols(context, metadata),
    ...projectPrecedenceSymbols(context),
  ]);
  for (const { name, property, visible, keywordRule, keyword } of candidates) {
    const owner = definitions.get(name);
    const body = definitions.get(visible);
    const uses = references.get(name) ?? [];
    if (
      owner?.file !== current ||
      !body ||
      !isCompoundBody(body) ||
      hasDslBinding(owner.source, "seq") ||
      restricted.has(name) ||
      restricted.has(visible) ||
      (keywordRule && restricted.has(keywordRule)) ||
      new Set(uses.map((use) => use.owner?.file)).size < 2 ||
      !uses.every((use) => plainSequenceUse(use, definitions, restricted)) ||
      expandsTo(body, name, definitions, inline)
    )
      continue;
    const closing = keywordRule
      ? standaloneKeyword(definitions.get(keywordRule))
      : !hasDslBinding(owner.source, "kw") && keyword;
    if (!closing) continue;

    report(
      context,
      property,
      ruleId,
      `${name} appends standalone keyword ${JSON.stringify(closing)} to visible rule ${visible} across sequence callers. Try adding this shared wrapper to grammar.inline. Preserve the visible rule, keyword token and caller structure, then measure parser costs and compare complete valid and recovery trees.`,
    );
  }
}

export const sharedClosingDelimiterInline = rule((context) => {
  const properties = [],
    localMetadata = new Set();
  return {
    Property(node) {
      if (isRuleProperty(node)) properties.push(node);
    },
    MemberExpression(node) {
      const name = memberName(node);
      if (name && !enclosingRule(node)) localMetadata.add(name);
    },
    "Program:exit"() {
      const candidates = [];
      for (const property of properties) {
        const name = ruleName(property),
          body = property.value.body;
        if (!name.startsWith("_") || name.startsWith("__") || localMetadata.has(name)) continue;
        if (callName(body) !== "seq" || body.arguments.length !== 2) continue;
        const [prefix, close] = body.arguments,
          prefixName = memberName(prefix);
        if (!prefixName?.startsWith("_")) {
          const candidate = keywordCandidate(context, property);
          if (candidate) candidates.push(candidate);
          continue;
        }
        if (
          !prefixName.endsWith("_prefix") ||
          prefixName === name ||
          close.type !== "Literal" ||
          ![")", "]", "}", ">"].includes(close.value) ||
          isRuleDisabled(context, property)
        )
          continue;
        report(
          context,
          property,
          ruleId,
          `${name} appends ${JSON.stringify(close.value)} to hidden prefix ${prefixName}; try adding this shared wrapper to grammar.inline. Check cross-file uses and metadata, preserve caller fields, aliases and delimiter tokens, then measure parser size and validate trees.`,
        );
      }
      reportKeywordCandidates(context, candidates);
    },
  };
}, "Suggest metadata inlining of shared wrappers with a fixed closing delimiter or keyword");
