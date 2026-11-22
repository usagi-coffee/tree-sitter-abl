import {
  callName,
  dslSignature,
  enclosingRule,
  isRuleDisabled,
  isRuleProperty,
  isStaticDsl,
  memberName,
  referencedSymbols,
  report,
  rule,
  ruleName,
} from "../helpers.js";
import {
  projectPrecedenceSymbols,
  rootMetadataSymbols,
  usedOutsideFile,
} from "../helpers/project-metadata.js";

const metadata = [
  "inline",
  "conflicts",
  "precedences",
  "supertypes",
  "externals",
  "extras",
  "word",
];
const isCall = (node, name, arity) => callName(node) === name && node.arguments.length === arity;
const isPrivate = (name) => name?.startsWith("__");
const isPublicSymbol = (node) => {
  const name = memberName(node);
  return name && !name.startsWith("_");
};

function choiceParts(body) {
  if (!isCall(body, "choice", 2)) return null;
  const [branch, bareTail] = body.arguments;
  if (!isCall(branch, "seq", 2)) return null;
  const [head, optionalTail] = branch.arguments;
  if (!isPublicSymbol(head) || !isCall(optionalTail, "optional", 1)) return null;
  return { head, optionalTail: optionalTail.arguments[0], bareTail };
}

export const nestedOptionalTailChoiceInline = rule((context) => {
  const definitions = new Map();
  const references = new Map();
  const overrides = new Set();
  const restricted = rootMetadataSymbols(context, metadata);
  for (const name of projectPrecedenceSymbols(context)) restricted.add(name);
  const lexical = rootMetadataSymbols(context, ["inline", "externals"]);
  let dynamicReference = false;

  const suppressed = (node) =>
    isRuleDisabled(context, node) ||
    (node.type === "CallExpression" && node.arguments.some(suppressed));

  return {
    Property(node) {
      if (!isRuleProperty(node)) return;
      const name = ruleName(node);
      if (definitions.has(name)) overrides.add(name);
      definitions.set(name, node);
    },
    MemberExpression(node) {
      if (node.object.type !== "Identifier" || node.object.name !== "$") return;
      const name = memberName(node) ?? (node.computed ? node.property.value : null);
      if (typeof name !== "string") {
        dynamicReference = true;
        return;
      }
      if (!enclosingRule(node)) restricted.add(name);
      const uses = references.get(name) ?? [];
      uses.push(node);
      references.set(name, uses);
    },
    "Program:exit"() {
      if (dynamicReference) return;
      for (const [ownerName, owner] of definitions) {
        if (!isPrivate(ownerName) || restricted.has(ownerName)) continue;
        const outer = choiceParts(owner.value.body);
        if (!outer) continue;
        const { optionalTail: optionalUse, bareTail: bareUse } = outer;
        const name = memberName(bareUse);
        if (!isPrivate(name) || name === ownerName || memberName(optionalUse) !== name) continue;

        const uses = references.get(name);
        if (uses?.length !== 2 || !uses.includes(optionalUse) || !uses.includes(bareUse)) continue;
        const continuation = definitions.get(name);
        if (continuation?.parent !== owner.parent || restricted.has(name)) continue;
        const inner = choiceParts(continuation.value.body);
        if (!inner) continue;
        const { optionalTail: optionalAlias, bareTail: bareAlias } = inner;
        if (
          !isCall(optionalAlias, "alias", 2) ||
          !isCall(bareAlias, "alias", 2) ||
          !isPrivate(memberName(bareAlias.arguments[0])) ||
          !isPublicSymbol(bareAlias.arguments[1]) ||
          dslSignature(optionalAlias) !== dslSignature(bareAlias)
        )
          continue;

        const sourceName = memberName(bareAlias.arguments[0]);
        const source = definitions.get(sourceName);
        const sourceBody = source?.value.body;
        if (
          source?.parent !== owner.parent ||
          lexical.has(sourceName) ||
          callName(sourceBody) !== "seq" ||
          sourceBody.arguments.length < 2 ||
          !isStaticDsl(sourceBody) ||
          owner.parent.properties.some(
            (entry) => entry.type === "SpreadElement" || entry.computed,
          ) ||
          [owner, continuation, source].some((entry) => {
            const entryName = ruleName(entry);
            return (
              overrides.has(entryName) ||
              entry.value.async ||
              entry.value.params.length !== 1 ||
              owner.parent.properties.filter((other) => ruleName(other) === entryName).length !==
                1 ||
              suppressed(entry) ||
              suppressed(entry.value.body)
            );
          })
        )
          continue;

        const localUses = new Set([ownerName, name]);
        const names = new Set([...localUses, sourceName]);
        const seen = new Set();
        const recursiveOrDynamic = (symbol) => {
          if (names.has(symbol)) return true;
          if (seen.has(symbol)) return false;
          seen.add(symbol);
          const dependency = definitions.get(symbol);
          return (
            dependency?.parent === owner.parent &&
            (!isStaticDsl(dependency.value.body) ||
              referencedSymbols(dependency.value.body).some(recursiveOrDynamic))
          );
        };
        if (
          [memberName(outer.head), memberName(inner.head), ...referencedSymbols(sourceBody)].some(
            recursiveOrDynamic,
          ) ||
          usedOutsideFile(context, (tokens) =>
            tokens.some((token, index) => {
              const symbol = /^["'`]/.test(token) ? token.slice(1, -1) : token;
              return localUses.has(symbol) || (symbol === sourceName && tokens[index + 1] === ":");
            }),
          )
        )
          continue;

        report(
          context,
          continuation,
          "nested-optional-tail-choice-inline",
          `${name} is the optional and bare continuation of ${ownerName} and repeats the same named rule alias in its own alternatives. Try adding ${name} to grammar.inline. Preserve choice order and alias identity, then measure parser counts and Wasm size and compare complete valid and recovery trees.`,
        );
      }
    },
  };
}, "Suggest inlining private continuations in nested optional-and-bare choices");
