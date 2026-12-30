import { writeFileSync } from "node:fs";
import { RuleTester } from "./rule_tester.js";
import { isRuleDisabled } from "../lint/helpers.js";

const sources = new Map();
const results = [];

RuleTester.check = ({ name, rule, code, cwd, filename }) => {
  const { sourceCode, events } = sources.get(code);
  const messages = [];
  const context = {
    id: "rule-to-test/" + name,
    cwd,
    filename,
    sourceCode,
    report({ node, message }) {
      if (isRuleDisabled(context, node)) return;
      const { start, end } = node.loc;
      messages.push({
        message,
        line: start.line,
        column: start.column + 1,
        endLine: end.line,
        endColumn: end.column + 1,
      });
    },
  };
  const visitors = rule.create(context);
  for (const [event, node] of events) visitors[event]?.(node);
  results.push(messages.sort((a, b) => a.line - b.line || a.column - b.column));
};

// Bun can lint files in any order. Replay its events in fixture order so
// multi-file rules see the expected project files and shared state.
const fixture = {
  create({ sourceCode: source }) {
    const events = [];
    return {
      "*"(node) {
        // Bun resolves locations lazily against the current file.
        void node.loc;
        events.push([node.type, node]);
      },
      "*:exit"(node) {
        events.push([node.type + ":exit", node]);
        if (node.type !== "Program") return;
        const code = source.getText();
        const tokens = node.tokens.map(({ type, value, range }) => ({ type, value, range }));
        const disabled = source.getDisableDirectives();
        for (const directive of disabled.directives) void directive.node.loc;
        const sourceCode = {
          getDisableDirectives: () => disabled,
          getRange: (n) => n.range,
          getText: (n) => (n ? code.slice(...n.range) : code),
          getTokens: (n) => tokens.filter((t) => t.range[0] >= n.start && t.range[1] <= n.end),
        };
        sources.set(code, { sourceCode, events });
        if (sources.size === Number(process.env.FIXTURES)) {
          require("./test_lint_plugin.js");
          writeFileSync("results.json", JSON.stringify(results));
        }
      },
    };
  },
};
export default [
  { plugins: { fixtures: { rules: { fixture } } }, rules: { "fixtures/fixture": "error" } },
];
