import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { singleUseSequence } from "../oxlint/index.js";

const arm = "$.__route_options";
const list = "$.__hops";
const alternative = "$.automatic";
const branches = `choice(${alternative}, ${arm})`;
const prefix = `seq("route", ${branches})`;
const marker = 'optional(alias("direct", $.direct))';
const phrase = "optional(alias($._constraint, $.constraint))";
const options = `seq(${marker}, ${list}, ${phrase}, optional($.timing))`;
const definition = `__route_options: ($) => ${options},`;
const listItem = 'field("hop", $.address)';
const continuation = `optional(${list})`;
const recursiveList = `seq(${listItem}, ${continuation})`;
const repetition = `prec.right(${recursiveList})`;
const ruleMap = `
  document: ($) => seq($.__route_head, ";"),
  __route_head: ($) => ${prefix},
  ${definition}
  __hops: ($) => ${repetition},
  automatic: ($) => "auto",
  address: ($) => /[a-z0-9]+/,
  _constraint: ($) => seq("through", $.address),
  timing: ($) => seq("before", $.address),
`;
const standalone = (rules = ruleMap, metadata = "") =>
  `export default grammar({ name: "routing", ${metadata} rules: { ${rules} } });`;
const modular = `export default ({ kw }) => ({
  brush_command: ($) => seq($.__brush_prefix, ";"),
  __brush_prefix: ($) => seq($._kw_brush, choice($.__brush_body, $.predefined)),
  __brush_body: ($) =>
    seq(
      optional(alias(kw("SMOOTH", { offset: 4 }), $.smooth)),
      $.__brush_strokes,
      optional($._strength),
      optional($.color),
      optional($.spacing),
    ),
  __brush_strokes: ($) =>
    prec.right("brush", seq(alias($.__brush_stroke, $.stroke), optional($.__brush_strokes))),
  __brush_stroke: ($) => /[0-9]+/,
  predefined: ($) => "preset",
});`;
const directory = mkdtempSync(join(tmpdir(), "keyword-list-choice-arm-"));
const root = join(directory, "grammar.js");
const grammar = join(directory, "grammar");
const module = join(grammar, "brush.js");
const fixture = (name, rules, metadata) => ({
  name,
  code: standalone(rules, metadata),
  filename: root,
  cwd: directory,
});
const moduleFixture = (name) => ({ name, code: modular, filename: module, cwd: directory });
const suppression = "// oxlint-disable-next-line rule-to-test/single-use-sequence";
const message = /unaliased arm in the required choice.*keyword alias, recursive list, phrase order/;

try {
  mkdirSync(join(grammar, "precedences"), { recursive: true });
  new RuleTester().run("single-use-sequence", singleUseSequence, {
    valid: [
      fixture("inlined branch", ruleMap.replace(arm, options).replace(definition, "")),
      fixture("optional choice", ruleMap.replace(branches, `optional(${branches})`)),
      fixture("nested choice", ruleMap.replace(arm, `choice(${arm}, $.detour)`)),
      fixture("keyword is computed", ruleMap.replace('"route"', "kw(commandName)")),
      fixture("alias around arm", ruleMap.replace(arm, `alias(${arm}, $.routes)`)),
      fixture("field around arm", ruleMap.replace(arm, `field("routes", ${arm})`)),
      fixture("lexical arm", ruleMap.replace(arm, `token(${arm})`)),
      fixture("precedence around choice", ruleMap.replace(branches, `prec.right(${branches})`)),
      fixture("precedence around body", ruleMap.replace(options, `prec.right(${options})`)),
      fixture("unaliased marker", ruleMap.replace(marker, 'optional("direct")')),
      fixture("late marker", ruleMap.replace(`${marker}, ${list}`, `${list}, ${marker}`)),
      fixture(
        "optional list",
        ruleMap.replace(options, options.replace(list, `optional(${list})`)),
      ),
      fixture("public list", ruleMap.replaceAll("__hops", "hops")),
      fixture("nonrecursive list", ruleMap.replace(continuation, "optional($.address)")),
      fixture("list requires itself", ruleMap.replace(listItem, list)),
      fixture("asynchronous list rule", ruleMap.replace("__hops: ($)", "__hops: async ($)")),
      fixture(
        "list wrapped in dynamic precedence",
        ruleMap.replace("prec.right(", "prec.dynamic(1, "),
      ),
      fixture("compound phrase", ruleMap.replace(phrase, 'optional(seq("via", $.address))')),
      fixture("only one optional phrase", ruleMap.replace(`, ${phrase}`, "")),
      fixture("required phrase", ruleMap.replace("optional($.timing)", "$.timing")),
      fixture("multiple uses", ruleMap + ` other: ($) => ${arm},`),
      fixture("computed use", ruleMap + ' other: ($) => $["__route_options"],'),
      fixture("dynamic use", ruleMap + " other: ($) => $[variant],"),
      fixture("spread in rule map", ruleMap + " ...otherRules,"),
      fixture("duplicate body", ruleMap + ' __route_options: ($) => "?",'),
      fixture(
        "indirect recursion from list item",
        ruleMap.replace("/[a-z0-9]+/", "$.__route_head"),
      ),
      fixture("indirect recursion from sibling arm", ruleMap.replace('"auto"', "$.__route_head")),
      fixture("body listed in metadata", ruleMap, `inline: ($) => [${arm}],`),
      fixture("prefix listed in metadata", ruleMap, "conflicts: ($) => [[$.__route_head]],"),
      fixture(
        "definition suppression",
        ruleMap.replace(definition, `${suppression}\n  ${definition}`),
      ),
      fixture("choice arm suppression", ruleMap.replace(arm, `\n  ${suppression}\n  ${arm}\n`)),
      fixture("phrase suppression", ruleMap.replace(phrase, `\n  ${suppression}\n  ${phrase}`)),
    ],
    invalid: [
      { ...fixture("routing grammar", ruleMap), errors: [{ message }] },
      {
        ...fixture("unwrapped right-recursive list", ruleMap.replace(repetition, recursiveList)),
        errors: [{ message }],
      },
      { ...moduleFixture("brush module"), errors: [{ message }] },
    ],
  });

  const external = join(grammar, "external.js");
  writeFileSync(external, 'export default () => ({ color: ($) => $["__brush_body"] });');
  new RuleTester().run("single-use-sequence", singleUseSequence, {
    valid: [moduleFixture("body used from another grammar module")],
    invalid: [],
  });
  rmSync(external);

  writeFileSync(
    join(grammar, "precedences", "brush.js"),
    "export default ($) => [[$.__brush_prefix, $.predefined]];",
  );
  new RuleTester().run("single-use-sequence", singleUseSequence, {
    valid: [moduleFixture("prefix listed in project precedences")],
    invalid: [],
  });
} finally {
  rmSync(directory, { recursive: true, force: true });
}
