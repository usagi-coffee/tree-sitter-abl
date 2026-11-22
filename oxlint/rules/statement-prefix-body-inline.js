import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  callName,
  enclosingRule,
  isRuleDisabled,
  isRuleProperty,
  isStaticDsl,
  isStaticKeywordCall,
  memberName,
  referencedSymbols,
  report,
  rule,
  ruleName,
  unwrap,
} from "../helpers.js";
import {
  keywordInlineSymbols,
  projectPrecedenceSymbols,
  rootMetadataSymbols,
  staticSourceTokens,
  usedOutsideFile,
} from "../helpers/project-metadata.js";

const terminators = new Set(["_terminator", "_no_error_terminator"]);
const metadata = ["inline", "conflicts", "supertypes", "externals", "extras", "word"];

const isCall = (node, name, length) => callName(node) === name && node.arguments.length === length;

function hasKeywordPrefix(node) {
  if (callName(node) !== "seq" || node.arguments.length < 2 || !isStaticDsl(node)) return false;
  const [keyword] = node.arguments;
  return isStaticKeywordCall(keyword) || memberName(keyword)?.startsWith("_kw_");
}

function hasLocalDependencyBackToWrapper(local, dependencies, wrapperName, ownerName) {
  const visited = new Set();
  const reachesWrapper = (name) => {
    if (name === wrapperName || name === ownerName) return true;
    if (visited.has(name)) return false;
    visited.add(name);
    const dependency = local.get(name)?.value.body;
    return (
      dependency && (!isStaticDsl(dependency) || referencedSymbols(dependency).some(reachesWrapper))
    );
  };
  return dependencies.some(reachesWrapper);
}

function hasDisabledPart(context, node) {
  return (
    isRuleDisabled(context, node) ||
    (node.type === "CallExpression" &&
      node.arguments.some((part) => hasDisabledPart(context, part)))
  );
}

function hasLexicalOrDynamicBoundary(node) {
  return (
    node.optional ||
    ["token", "token.immediate", "prec.dynamic"].includes(callName(node)) ||
    (node.type === "CallExpression" && node.arguments.some(hasLexicalOrDynamicBoundary))
  );
}

function localBareClose(body) {
  if (callName(body) !== "seq" || body.arguments.length < 2 || !isStaticDsl(body)) return null;
  const bare = memberName(body.arguments.at(-1));
  if (!bare || hasLexicalOrDynamicBoundary(body)) return null;
  const modifiers = body.arguments.slice(0, -1);
  return modifiers.every((part) => {
    const modifier = isCall(part, "optional", 1) && memberName(part.arguments[0]);
    return modifier && modifier !== bare;
  })
    ? bare
    : null;
}

function rootBareClose(tokens, name) {
  const keys = new Set([name, JSON.stringify(name), `'${name}'`]);
  const definitions = tokens.flatMap((token, index) =>
    keys.has(token) && [",", "{"].includes(tokens[index - 1]) && tokens[index + 1] === ":"
      ? [index + 2]
      : [],
  );
  if (definitions.length !== 1) return null;
  let [start] = definitions;
  if (tokens.slice(start, start + 4).join(" ") === "( $ ) =>") start += 4;
  else if (tokens.slice(start, start + 2).join(" ") === "$ =>") start += 2;
  else return null;
  if (tokens[start] !== "seq" || tokens[start + 1] !== "(") return null;

  const symbolAt = (index) =>
    tokens[index] === "$" &&
    tokens[index + 1] === "." &&
    /^[$A-Z_a-z][$\w]*$/.test(tokens[index + 2] ?? "")
      ? tokens[index + 2]
      : null;
  const modifiers = new Set();
  let next = start + 2;
  while (
    tokens[next] === "optional" &&
    tokens[next + 1] === "(" &&
    symbolAt(next + 2) &&
    tokens[next + 5] === ")" &&
    tokens[next + 6] === ","
  ) {
    modifiers.add(symbolAt(next + 2));
    next += 7;
  }
  const bare = symbolAt(next);
  if (!modifiers.size || modifiers.has(bare)) return null;
  next += tokens[next + 3] === "," ? 4 : 3;
  return tokens[next] === ")" && [",", "}"].includes(tokens[next + 1]) ? bare : null;
}

function findClosingChoiceArm(choice, local, references, rootTokens) {
  const matches = [];
  for (const use of choice.arguments) {
    const name = memberName(use);
    if (!name?.startsWith("__") || references.get(name)?.length !== 1) continue;
    const property = local.get(name);
    if (!property || property.value.async || property.value.params.length !== 1) continue;
    const body = property.value.body;
    if (!isCall(body, "seq", 2) || !isStaticDsl(body) || hasLexicalOrDynamicBoundary(body))
      continue;

    const [options, end] = body.arguments;
    const close = memberName(end);
    if (callName(options) !== "choice" || options.arguments.length < 2 || !close?.startsWith("_"))
      continue;
    const siblings = choice.arguments.filter((part) => part !== use);
    if (
      !siblings.some((sibling) => {
        const sequence = local.get(memberName(sibling))?.value.body ?? sibling;
        return (
          callName(sequence) === "seq" &&
          sequence.arguments.length >= 2 &&
          isStaticDsl(sequence) &&
          !sequence.optional &&
          memberName(sequence.arguments.at(-1)) === close
        );
      })
    )
      continue;

    const closeRule = local.get(close);
    const bare = closeRule
      ? localBareClose(closeRule.value.body)
      : rootBareClose(rootTokens(), close);
    if (!bare?.startsWith("_") || bare === close) continue;
    if (siblings.some((sibling) => memberName(sibling) === bare)) matches.push({ property, use });
  }
  return matches.length === 1 ? matches[0] : null;
}

export const statementPrefixBodyInline = rule((context) => {
  const properties = [];
  const references = new Map();
  let dynamicReference = false;
  let passedRuleObject = false;

  return {
    Property(node) {
      if (isRuleProperty(node)) properties.push(node);
    },
    Identifier(node) {
      if (node.name !== "$") return;
      const parent = node.parent;
      if (parent.params?.includes(node)) return;
      if (
        parent.type === "MemberExpression" &&
        (parent.object === node || (!parent.computed && parent.property === node))
      )
        return;
      passedRuleObject = true;
    },
    MemberExpression(node) {
      if (node.object.type !== "Identifier" || node.object.name !== "$") return;
      const name = memberName(node) ?? (node.computed ? node.property.value : null);
      if (typeof name !== "string") {
        dynamicReference = true;
        return;
      }
      const uses = references.get(name) ?? [];
      uses.push(node);
      references.set(name, uses);
    },
    "Program:exit"() {
      if (dynamicReference) return;
      let restricted;
      const restrictedSymbols = () =>
        (restricted ??= new Set([
          ...rootMetadataSymbols(context, metadata),
          ...keywordInlineSymbols(context),
          ...projectPrecedenceSymbols(context),
        ]));
      let tokens;
      const rootTokens = () => {
        if (tokens) return tokens;
        const root = resolve(context.cwd, "grammar.js");
        try {
          const source =
            resolve(context.cwd, context.filename) === root
              ? context.sourceCode.getText()
              : readFileSync(root, "utf8");
          tokens = staticSourceTokens(source, { regexLiterals: true });
        } catch {
          tokens = [];
        }
        return tokens;
      };
      for (const owner of properties) {
        const ownerName = ruleName(owner);
        const statement = owner.value.body;
        if (ownerName.startsWith("_")) continue;
        const sequence = unwrap(statement);
        const alternatives = isCall(sequence, "seq", 2) ? sequence.arguments[1] : null;
        const closingChoice =
          !passedRuleObject &&
          !owner.value.async &&
          owner.value.params.length === 1 &&
          isCall(alternatives, "choice", 3) &&
          hasKeywordPrefix(sequence) &&
          isStaticDsl(statement) &&
          !hasLexicalOrDynamicBoundary(statement);
        const prefixBody = ownerName.endsWith("_statement") && isCall(statement, "seq", 2);
        if (
          (!closingChoice && !prefixBody) ||
          isRuleDisabled(context, owner) ||
          (references.get(ownerName) ?? []).some((reference) => !enclosingRule(reference))
        )
          continue;

        const entries = owner.parent.properties;
        if (entries.some((entry) => !isRuleProperty(entry) || entry.computed)) continue;
        const local = new Map(entries.map((entry) => [ruleName(entry), entry]));
        if (local.size !== entries.length) continue;

        if (closingChoice) {
          const arm = findClosingChoiceArm(alternatives, local, references, rootTokens);
          if (arm) {
            const { property, use } = arm;
            const name = ruleName(property);
            const body = property.value.body;
            if (
              !isRuleDisabled(context, property) &&
              !hasDisabledPart(context, statement) &&
              !hasDisabledPart(context, body) &&
              !restrictedSymbols().has(name) &&
              !restrictedSymbols().has(ownerName) &&
              !usedOutsideFile(context, name, { wholeName: true }) &&
              !hasLocalDependencyBackToWrapper(local, referencedSymbols(body), name, ownerName)
            )
              report(
                context,
                use,
                "statement-prefix-body-inline",
                `Try adding ${name} to grammar.inline for its direct choice arm in ${ownerName}. Preserve the shared closing rule, bare terminator, alternative order, and owner precedence. Compare parser metrics, parsing speed, and complete valid and recovery trees.`,
              );
          }
        }

        if (!prefixBody) continue;
        const [use, terminator] = statement.arguments;
        const wrapperName = memberName(use);
        if (
          wrapperName !== `__${ownerName}_body` ||
          !terminators.has(memberName(terminator)) ||
          references.get(wrapperName)?.length !== 1
        )
          continue;

        const wrapper = local.get(wrapperName);
        const wrapperSequence = wrapper?.value.body;
        if (!isCall(wrapperSequence, "seq", 2)) continue;
        const [prefix, body] = wrapperSequence.arguments;
        const stem = ownerName.slice(0, -"_statement".length);
        const prefixName = memberName(prefix);
        const bodyName = memberName(body);
        if (
          prefixName !== `__${stem}_prefix` ||
          bodyName !== `__${stem}_body` ||
          !hasKeywordPrefix(local.get(prefixName)?.value.body)
        )
          continue;
        const choice = local.get(bodyName)?.value.body;
        if (
          !isCall(choice, "choice", 2) ||
          !choice.arguments.every((branch) => memberName(branch)?.startsWith("_"))
        )
          continue;

        if (
          [statement, use, wrapper, wrapperSequence, prefix, body].some((node) =>
            isRuleDisabled(context, node),
          )
        )
          continue;

        if (
          restrictedSymbols().has(wrapperName) ||
          restrictedSymbols().has(ownerName) ||
          usedOutsideFile(context, wrapperName, { wholeName: true }) ||
          hasLocalDependencyBackToWrapper(local, [prefixName, bodyName], wrapperName, ownerName)
        )
          continue;

        report(
          context,
          use,
          "statement-prefix-body-inline",
          `Try inlining ${wrapperName} into ${ownerName} before its terminator. Preserve the prefix and body rules, option order, and precedence. Compare parser metrics, parsing speed, and complete valid and recovery trees.`,
        );
      }
    },
  };
}, "Suggest inlining private sequences in keyword-led statements");
