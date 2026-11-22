import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { leftRecursiveList } from "../oxlint/rules/left-recursive-list.js";

const directory = mkdtempSync(join(tmpdir(), "left-recursive-list-"));
const root = join(directory, "grammar.js");
const modules = join(directory, "grammar");
const module = join(modules, "routes.js");
const keywords = join(modules, "connectors.js");

const body = 'seq(field("destination", alias($._place, $.town)), optional(seq(":", $._route)))';
const rules = `
  journey: ($) => seq("travel", $._route, "."),
  _route: ($) => ${body},
  _place: () => /[a-z]+/,
`;
const standalone = (contents = rules, metadata = "") =>
  `export default grammar({ name: "sample", ${metadata} rules: { ${contents} } });`;
const modular = `export default () => ({
  shipment: ($) => seq("deliver", $.__stops, "."),
  __stops: ($) => seq(field("stop", $.address), optional(seq($._connector, $.__stops))),
  address: () => /[a-z]+/,
});`;
const fixture = (name, code, filename = root) => ({ name, code, filename, cwd: directory });
const standaloneCase = (name, contents, metadata) => fixture(name, standalone(contents, metadata));
const moduleCase = (name) => fixture(name, modular, module);
const standaloneError = {
  message:
    /try seq\(optional\(seq\(\$\._route, ":"\)\), field\("destination", alias\(\$\._place, \$\.town\)\)\)/,
};
const moduleError = {
  message:
    /try seq\(optional\(seq\(\$\.__stops, \$\._connector\)\), field\("stop", \$\.address\)\)/,
};
const test = (valid, invalid = []) =>
  new RuleTester().run("left-recursive-list", leftRecursiveList, { valid, invalid });

try {
  mkdirSync(modules);
  test(
    [
      standaloneCase("visible list", rules.replaceAll("_route", "route")),
      standaloneCase(
        "separator already on the left",
        rules.replace(
          body,
          'seq(optional(seq($._route, ":")), field("destination", alias($._place, $.town)))',
        ),
      ),
      standaloneCase(
        "other continuation",
        rules.replace('seq(":", $._route)', 'seq(":", $._other)'),
      ),
      standaloneCase("missing separator", rules.replace('seq(":", $._route)', "$._route")),
      standaloneCase("empty separator", rules.replace('seq(":",', 'seq("",')),
      standaloneCase("optional separator", rules.replace('seq(":",', 'seq(optional(":"),')),
      standaloneCase(
        "nonterminal separator",
        rules.replace('seq(":",', "seq($._separator,") +
          '_separator: ($) => seq("then", $._place),',
      ),
      standaloneCase(
        "direct recursion in the wrapped item",
        rules.replace("$._place, $.town", "$._route, $.town"),
      ),
      standaloneCase("indirect recursion in the item", rules.replace("/[a-z]+/", "$.journey")),
      standaloneCase(
        "aliased list",
        rules.replace('$._route, "."', 'alias($._route, $.route), "."'),
      ),
      standaloneCase("lexical use", rules.replace('$._route, "."', 'token($._route), "."')),
      standaloneCase("computed list use", rules.replace('$._route, "."', '$["_route"], "."')),
      standaloneCase("dynamic list use", rules.replace('$._route, "."', '$[route], "."')),
      standaloneCase("list has precedence", rules.replace(body, `prec.right(${body})`)),
      ...["inline", "conflicts", "precedences", "supertypes", "externals", "extras"].map(
        (metadata) =>
          standaloneCase(`${metadata} dependency`, rules, `${metadata}: ($) => [[$._route]],`),
      ),
      standaloneCase("computed metadata dependency", rules, 'inline: ($) => [$["_route"]],'),
      standaloneCase(
        "suppressed list",
        rules.replace(
          "  _route:",
          "  // oxlint-disable-next-line rule-to-test/left-recursive-list\n  _route:",
        ),
      ),
      standaloneCase(
        "suppressed separator",
        rules.replace(
          'seq(":",',
          'seq(\n// oxlint-disable-next-line rule-to-test/left-recursive-list\n":",',
        ),
      ),
      moduleCase("unresolved separator rule"),
    ],
    [
      { ...standaloneCase("standalone literal separator"), errors: [standaloneError] },
      {
        ...standaloneCase(
          "lookup for local keyword rule",
          rules.replace('seq(":",', "seq($._separator,") + '_separator: () => kw("THEN"),',
        ),
        errors: [{ message: /try seq\(optional\(seq\(\$\._route, \$\._separator\)\)/ }],
      },
      {
        ...standaloneCase("direct keyword call", rules.replace('seq(":",', 'seq(kw("THEN"),')),
        errors: [{ message: /try seq\(optional\(seq\(\$\._route, kw\("THEN"\)\)\)/ }],
      },
      {
        ...standaloneCase(
          "unrelated suppression",
          rules.replace(
            "  _route:",
            "  // oxlint-disable-next-line rule-to-test/recursive-item-inline\n  _route:",
          ),
        ),
        errors: [standaloneError],
      },
    ],
  );

  writeFileSync(keywords, 'export default ({ kw }) => ({ _connector: ($) => kw("VIA"), });');
  test(
    [],
    [{ ...moduleCase("keyword separator in a sibling grammar module"), errors: [moduleError] }],
  );

  writeFileSync(root, 'export default grammar({ inline: ($) => [$["__stops"]] });');
  test([moduleCase("inline list from the root grammar")]);

  writeFileSync(
    root,
    "export default grammar({ rules: { route: ($) => alias($.__stops, $.stops) } });",
  );
  test([moduleCase("list aliased by another module")]);

  rmSync(root);
  writeFileSync(keywords, 'export default () => ({ _connector: ($) => seq("via", $.path), });');
  test([moduleCase("nonterminal separator in a sibling grammar module")]);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
