import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  callName,
  directiveTargetsRule,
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
  staticSourceTokens,
} from "../helpers/project-metadata.js";

const ordinaryCalls = new Set([
  "seq",
  "choice",
  "optional",
  "repeat",
  "repeat1",
  "prec",
  "prec.left",
  "prec.right",
  "prec.dynamic",
]);
const closing = { "(": ")", "[": "]", "{": "}" };
const metadata = ["conflicts", "precedences", "supertypes", "externals", "extras", "word"];
const identifier = /^[$A-Z_a-z][$\w]*$/;

function ruleMapStart(tokens) {
  const exported = tokens.findIndex(
    (token, index) => token === "export" && tokens[index + 1] === "default",
  );
  if (exported < 0) return -1;
  const first = exported + 2;
  if (tokens.slice(first, first + 3).join(" ") === "grammar ( {") {
    const rules = tokens.findIndex(
      (token, index) => index > first && token === "rules" && tokens[index + 1] === ":",
    );
    if (rules < 0) return -1;
    if (tokens[rules + 2] === "{") return rules + 2;
    if (tokens.slice(rules + 2, rules + 8).join(" ") === "( $ ) => ( {") return rules + 7;
    return -1;
  }
  const arrow = tokens.indexOf("=>", first);
  return arrow >= 0 && tokens[arrow + 1] === "(" && tokens[arrow + 2] === "{" ? arrow + 2 : -1;
}

// Read rule-map expressions without loading or executing grammar modules. A reference
// outside a recognized production and DSL call path disqualifies the wrapper.
function ordinaryReferences(tokens, names) {
  const positions = new Set();
  const start = ruleMapStart(tokens);
  if (start < 0) return positions;
  const stack = [];
  let body = -1;
  for (let index = start + 1; index < tokens.length; index++) {
    const token = tokens[index];
    if (stack.length === 0) {
      if (token === "}") break;
      if (token === ",") body = -1;
      if (
        [",", "{"].includes(tokens[index - 1]) &&
        identifier.test(token) &&
        tokens.slice(index + 1, index + 6).join(" ") === ": ( $ ) =>"
      ) {
        body = index + 6;
        index = body - 1;
        continue;
      }
    }
    if (Object.hasOwn(closing, token)) {
      const previous = tokens[index - 1];
      const call = tokens[index - 2] === "." ? `${tokens[index - 3]}.${previous}` : previous;
      const ordinary =
        token === "(" && (ordinaryCalls.has(call) || ["=>", "(", ","].includes(previous));
      stack.push({ end: closing[token], ordinary: ordinary && (stack.at(-1)?.ordinary ?? true) });
    } else if (token === stack.at(-1)?.end) {
      stack.pop();
    } else if (
      body >= 0 &&
      (stack.at(-1)?.ordinary ?? true) &&
      token === "$" &&
      tokens[index + 1] === "." &&
      names.has(tokens[index + 2]) &&
      (index === body || ["(", ","].includes(tokens[index - 1])) &&
      [")", ",", "}"].includes(tokens[index + 3])
    ) {
      positions.add(index);
    }
  }
  return positions;
}

function projectKeywordUses(context, names) {
  const filename = resolve(context.cwd, context.filename);
  const modules = new Map();
  const restricted = rootMetadataSymbols(context, metadata);
  for (const name of keywordInlineSymbols(context)) restricted.add(name);
  for (const name of projectPrecedenceSymbols(context)) restricted.add(name);

  try {
    for (const file of projectGrammarFiles(context)) {
      if (file === filename) continue;
      const source = readFileSync(file, "utf8");
      const sourceTokens = staticSourceTokens(source, { includeComments: true });
      const suppressed = sourceTokens.some(({ value, comment }) => {
        const directive =
          comment &&
          value.match(
            /^(?:\/\/|\/\*)\s*(?:oxlint|eslint)-disable(?:-next-line|-line)?\b([^\r\n*]*)/,
          );
        return directive && directiveTargetsRule({ value: directive[1] }, context.id);
      });
      const tokens = sourceTokens.filter(({ comment }) => !comment).map(({ value }) => value);
      const ordinary = suppressed ? new Set() : ordinaryReferences(tokens, names);
      for (let index = 0; index < tokens.length; index++) {
        if (tokens[index] !== "$") continue;
        let access = index + 1;
        const optional = tokens[access] === "?";
        if (optional && tokens[++access] !== ".") continue;
        if (optional && tokens[access + 1] === "[") access++;
        if (tokens[access] === "[") {
          const literal = tokens[access + 1];
          const matched = literal?.match(/^(["'])([$A-Z_a-z][$\w]*)\1$/);
          if (!matched || tokens[access + 2] !== "]") return null;
          restricted.add(matched[2]);
          continue;
        }
        if (tokens[access] !== ".") continue;
        const name = tokens[access + 1];
        if (!names.has(name)) continue;
        if (!ordinary.has(index)) restricted.add(name);
        else {
          const files = modules.get(name) ?? new Set();
          files.add(file);
          modules.set(name, files);
        }
      }
    }
  } catch {
    return null;
  }
  return { modules, restricted };
}

function ordinaryLocalUse(context, use, owner) {
  if (!owner || isRuleDisabled(context, owner)) return false;
  const body = owner.value.body;
  for (let current = use; current !== owner; current = current.parent) {
    if (isRuleDisabled(context, current)) return false;
    if (current === body) return true;
    const parent = current.parent;
    if (!ordinaryCalls.has(callName(parent)) || !parent.arguments.includes(current)) return false;
  }
  return false;
}

export const sharedKeywordInline = rule((context) => {
  const properties = [];
  const references = new Map();
  const keywordModule =
    resolve(context.cwd, context.filename) === resolve(context.cwd, "grammar", "keywords.js");
  let dynamicReference = false;
  return {
    Property(node) {
      if (isRuleProperty(node)) properties.push(node);
    },
    MemberExpression(node) {
      let name = memberName(node);
      if (keywordModule && !name && node.object.type === "Identifier" && node.object.name === "$") {
        if (
          node.computed &&
          node.property.type === "Literal" &&
          typeof node.property.value === "string"
        )
          name = node.property.value;
        else dynamicReference = true;
      }
      if (!name) return;
      const uses = references.get(name) ?? [];
      uses.push(node);
      references.set(name, uses);
    },
    "Program:exit"() {
      const candidates = properties.filter((property) => {
        const name = ruleName(property);
        return (
          name.startsWith("_") && !name.startsWith("__") && isStaticKeywordCall(property.value.body)
        );
      });
      const project =
        keywordModule && candidates.length && !dynamicReference
          ? projectKeywordUses(context, new Set(candidates.map(ruleName)))
          : null;
      for (const property of candidates) {
        const name = ruleName(property);
        if (isRuleDisabled(context, property)) continue;
        const uses = references.get(name) ?? [];
        const local = uses.some((use) => enclosingRule(use)?.parent === property.parent);
        if (keywordModule) {
          if (
            !project ||
            property.computed ||
            project.restricted.has(name) ||
            isRuleDisabled(context, property.value.body) ||
            (!local && (project.modules.get(name)?.size ?? 0) < 2) ||
            uses.some(
              (use) =>
                use.computed || use.optional || !ordinaryLocalUse(context, use, enclosingRule(use)),
            )
          )
            continue;
        } else if (!local || uses.some((use) => !enclosingRule(use))) continue;
        report(
          context,
          property,
          "shared-keyword-inline",
          `${name} wraps one static keyword; try adding it to grammar.inline. Check cross-file uses, aliases, and grammar metadata, then measure parser size and validate trees.`,
        );
      }
    },
  };
}, "Suggest measuring grammar.inline for shared static keyword wrappers");
