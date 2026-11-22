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
} from "../helpers.js";
import { usedOutsideFile } from "../helpers/project-metadata.js";

const nonemptyString = (node) =>
  node?.type === "Literal" && typeof node.value === "string" && node.value.length > 0;

const terminal = (node) =>
  nonemptyString(node) || (isStaticKeywordCall(node) && nonemptyString(node.arguments[0]));

function externalTerminal(context, name) {
  const names = new Set([name, `"${name}"`, `'${name}'`]);
  const string = (value) => /^("[\s\S]+"|'[\s\S]+')$/.test(value ?? "");
  const propertyEnd = (token) => token === "," || token === "}";
  // A read error in usedOutsideFile means possible use, so require a matching definition.
  let found = false;
  usedOutsideFile(context, (tokens) => {
    found = tokens.some((token, index) => {
      if (!names.has(token) || tokens[index + 1] !== ":" || tokens[index + 2] !== "(") return false;
      const close = tokens[index + 3] === "$" ? index + 4 : index + 3;
      if (tokens[close] !== ")" || tokens[close + 1] !== "=>") return false;

      const [head, open, argument, end, next] = tokens.slice(close + 2, close + 7);
      return (
        (string(head) && propertyEnd(open)) ||
        (head === "kw" && open === "(" && string(argument) && end === ")" && propertyEnd(next))
      );
    });
    return found;
  });
  return found;
}

export const leftRecursiveList = rule((context) => {
  const properties = [];
  const metadata = new Set();
  const restricted = new Set();
  let dynamicReference = false;
  const item = (node) => {
    if (memberName(node)) return true;
    if (callName(node) === "field")
      return (
        node.arguments.length === 2 &&
        node.arguments[0].type === "Literal" &&
        typeof node.arguments[0].value === "string" &&
        item(node.arguments[1])
      );
    if (callName(node) === "alias")
      return (
        node.arguments.length === 2 &&
        memberName(node.arguments[0]) &&
        memberName(node.arguments[1])
      );
    return false;
  };
  const suppressed = (node) =>
    isRuleDisabled(context, node) ||
    (node.type === "CallExpression" && node.arguments.some(suppressed));
  const signature = (node) =>
    JSON.stringify(context.sourceCode.getTokens(node).map(({ type, value }) => [type, value]));
  return {
    Property(node) {
      if (isRuleProperty(node)) properties.push(node);
    },
    MemberExpression(node) {
      if (node.object.type !== "Identifier" || node.object.name !== "$") return;
      const name =
        memberName(node) ??
        (node.computed &&
        node.property.type === "Literal" &&
        typeof node.property.value === "string"
          ? node.property.value
          : null);
      if (name === null) {
        dynamicReference = true;
        return;
      }
      const owner = enclosingRule(node);
      if (!owner) metadata.add(name);
      if (node.computed) restricted.add(name);
      for (let parent = node.parent; owner && parent !== owner; parent = parent.parent) {
        if (["alias", "token", "token.immediate"].includes(callName(parent))) {
          restricted.add(name);
          break;
        }
      }
    },
    "Program:exit"() {
      for (const property of properties) {
        const name = ruleName(property),
          body = property.value.body;
        if (
          !name.startsWith("_") ||
          metadata.has(name) ||
          isRuleDisabled(context, property) ||
          isRuleDisabled(context, body)
        )
          continue;
        if (callName(body) !== "seq" || body.arguments.length !== 2 || !isStaticDsl(body)) continue;
        const [head, continuation] = body.arguments;
        if (
          !item(head) ||
          referencedSymbols(head).includes(name) ||
          continuation.type !== "CallExpression" ||
          continuation.arguments.length !== 1 ||
          isRuleDisabled(context, continuation)
        )
          continue;
        const tail = continuation.arguments[0];
        if (callName(tail) !== "seq" || tail.arguments.length !== 2) continue;

        if (callName(continuation) === "optional") {
          const [separator, self] = tail.arguments;
          if (
            memberName(self) !== name ||
            dynamicReference ||
            property.value.async ||
            restricted.has(name) ||
            suppressed(body) ||
            property.parent.properties.some((entry) => entry.type !== "Property" || entry.computed)
          )
            continue;

          const definitions = new Map(
            property.parent.properties.map((entry) => [ruleName(entry), entry]),
          );
          if (definitions.size !== property.parent.properties.length) continue;
          const separatorName = memberName(separator);
          const separatorRule = definitions.get(separatorName);
          if (
            !terminal(separator) &&
            !(separatorRule
              ? separatorRule.value.type === "ArrowFunctionExpression" &&
                !separatorRule.value.async &&
                terminal(separatorRule.value.body)
              : separatorName && externalTerminal(context, separatorName))
          )
            continue;

          const seen = new Set();
          const unsafeDependency = (symbol) => {
            if (symbol === name) return true;
            const dependency = definitions.get(symbol);
            if (!dependency || seen.has(symbol)) return false;
            seen.add(symbol);
            const value = dependency.value;
            return (
              value.type !== "ArrowFunctionExpression" ||
              value.async ||
              !isStaticDsl(value.body) ||
              referencedSymbols(value.body).some(unsafeDependency)
            );
          };
          if (
            referencedSymbols(head).some(unsafeDependency) ||
            usedOutsideFile(context, name, { wholeName: true })
          )
            continue;

          const separatorText = context.sourceCode.getText(separator);
          const itemText = context.sourceCode.getText(head);
          report(
            context,
            property,
            "left-recursive-list",
            `${name} is a hidden right-recursive separated list; try seq(optional(seq($.${name}, ${separatorText})), ${itemText}). Preserve the one-item minimum, item fields, aliases and order, then compare parser metrics and complete valid and recovery trees.`,
          );
          continue;
        }

        if (
          callName(continuation) !== "repeat" ||
          tail.arguments[0].type !== "Literal" ||
          tail.arguments[0].value !== "," ||
          !item(tail.arguments[1]) ||
          signature(head) !== signature(tail.arguments[1]) ||
          isRuleDisabled(context, tail)
        )
          continue;
        report(
          context,
          property,
          "left-recursive-list",
          `${name} uses an item followed by repeated comma/item pairs; try a hidden left-recursive sequence with optional previous-list-plus-comma followed by the same item. Preserve the one-item minimum, fields, aliases and order, check metadata and attachment behavior, then measure parser size and validate trees.`,
        );
      }
    },
  };
}, "Suggest explicit left recursion for non-empty hidden separated lists");
