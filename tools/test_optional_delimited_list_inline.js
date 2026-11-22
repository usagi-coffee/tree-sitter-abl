import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { optionalDelimitedListInline } from "../oxlint/index.js";

const id = "optional-delimited-list-inline";
const directory = mkdtempSync(join(tmpdir(), "optional-delimited-list-inline-"));
const grammar = join(directory, "grammar");
const root = join(directory, "grammar.js");
const filename = join(grammar, "delivery.js");
const bridge = join(grammar, "registry.js");
const precedence = join(grammar, "precedences", "registry.js");
const disable = `// oxlint-disable-next-line rule-to-test/${id}`;
const module = (body) => `export default ({ kw }) => ({\n  ${body}\n});`;
const optional = "optional($.__delivery_destinations)";
const list = 'seq(field("destination", $.port), optional(seq(",", $.__delivery_ports)))';
const phrase = 'seq(kw("DESTINATIONS"), "[", $.__delivery_ports, "]")';
const use = "alias($.__delivery_route, $.route)";
const ancestor = `prec.right(seq(${use}, optional($.comment)))`;
const route = `seq($.carrier, ${optional}, optional($.priority))`;
const rules = `__delivery_route: ($) => ${route},
  __delivery_destinations: ($) => ${phrase},
  __delivery_ports: ($) => ${list},
  port: ($) => /[a-z]+/,`;
const code = module(rules);
const registry = (body = ancestor) => module(`delivery: ($) => ${body},`);
const fixture = (name, source = code) => ({ name, code: source, cwd: directory, filename });
const warning = (name, source) => ({
  ...fixture(name, source),
  errors: [
    { message: /__delivery_destinations wraps a required separated field list.*__delivery_route/ },
  ],
});
const test = (valid, invalid = []) =>
  new RuleTester().run(id, optionalDelimitedListInline, { valid, invalid });

try {
  mkdirSync(join(grammar, "precedences"), { recursive: true });
  writeFileSync(root, "export default grammar({ rules: {} });");
  writeFileSync(bridge, registry());
  test(
    [
      ...[
        ["mismatched delimiters", phrase.replace('"]"', '")"')],
        ["keyword choices", phrase.replace('kw("DESTINATIONS")', 'choice("TO", "VIA")')],
        ["dynamic keyword", phrase.replace('"DESTINATIONS"', "word")],
        ["aliased keyword", phrase.replace('kw("DESTINATIONS")', 'alias("TO", $.to)')],
        ["optional list", phrase.replace("$.__delivery_ports", "optional($.__delivery_ports)")],
        [
          "field wrapped list",
          phrase.replace("$.__delivery_ports", 'field("ports", $.__delivery_ports)'),
        ],
        ["lexical opening delimiter", phrase.replace('"["', 'token.immediate("[")')],
        ["precedence wrapper", `prec.right(${phrase})`],
      ].map(([name, body]) => fixture(name, code.replace(phrase, body))),
      ...[
        ["missing field", list.replace('field("destination", $.port)', "$.port")],
        [
          "optional fielded head",
          list.replace('field("destination", $.port)', 'optional(field("destination", $.port))'),
        ],
        ["alias on fielded item", list.replace("$.port", "alias($.port, $.alternate)")],
        ["no separator", list.replace('",", ', "")],
        ["different continuation", list.replace("$.__delivery_ports", "$.__delivery_next")],
      ].map(([name, body]) => fixture(name, code.replace(list, body))),
      ...[
        ["second phrase use", `${optional}, ${optional}`],
        ["required use", "$.__delivery_destinations"],
        ["optional on whole sequence", "seq($.carrier, optional(seq($.__delivery_destinations)))"],
        ["wrap use in field", 'optional(field("ports", $.__delivery_destinations))'],
        ["wrap use in alias", "optional(alias($.__delivery_destinations, $.destinations))"],
        ["wrap optional in lexical rule", `token(${optional})`],
        ["set precedence on optional", `prec.right(${optional})`],
        ["computed reference", 'optional($["__delivery_destinations"])'],
        ["optional access", "optional($?.__delivery_destinations)"],
      ].map(([name, body]) => fixture(name, code.replace(optional, body))),
      fixture("owner is lexical", code.replace(route, `token.immediate(${route})`)),
      fixture("indirect recursion", code.replace("/[a-z]+/", "$.__delivery_route")),
      fixture("already inline", code.replace(optional, `optional(${phrase})`)),
      ...["__delivery_route:", "__delivery_destinations:", "__delivery_ports:", optional].map(
        (target) =>
          fixture(`suppressed ${target}`, code.replace(target, `\n  ${disable}\n  ${target}`)),
      ),
    ],
    [
      warning("retained alias in another module"),
      warning(
        "literal keyword and brace pair",
        code.replace('kw("DESTINATIONS"), "["', '"VIA", "{"').replace('"]"', '"}"'),
      ),
      warning(
        "unrelated directive",
        code.replace(
          "__delivery_destinations:",
          "// oxlint-disable-next-line rule-to-test/other\n  __delivery_destinations:",
        ),
      ),
    ],
  );

  for (const [name, body] of [
    ["optional owner access", ancestor.replace("$.__delivery_route", "$?.__delivery_route")],
    ["field around alias", `field("route", ${use})`],
    ["lexical alias", `token(${use})`],
    ["two owner uses", `seq(${use}, $.__delivery_route)`],
    ["dynamic precedence", `prec.dynamic(1, ${use})`],
    ["field on alias source", 'alias(field("route", $.__delivery_route), $.route)'],
    ["alias of sequence", 'alias(seq($.__delivery_route, "."), $.route)'],
    ["anonymous alias", 'alias($.__delivery_route, "route")'],
    ["missing alias", "$.__delivery_route"],
  ]) {
    writeFileSync(bridge, registry(body));
    test([fixture(name)]);
  }

  writeFileSync(bridge, registry(ancestor.replace(use, `\n  ${disable}\n  ${use}`)));
  test([fixture("cross-file alias suppression")]);
  writeFileSync(bridge, registry());
  for (const [key, value] of [
    ["inline", "[$.__delivery_destinations]"],
    ["inline", "[$.__delivery_route]"],
    ["inline", "[$.__delivery_ports]"],
    ["inline", "[$.delivery]"],
    ["inline", '[$["delivery"]]'],
    ["conflicts", "[[$.__delivery_route]]"],
    ["precedences", '[[$["__delivery_ports"]]]'],
    ["supertypes", "[$.__delivery_route]"],
    ["externals", "[$.__delivery_route]"],
    ["extras", "[$.__delivery_ports]"],
    ["word", "$.__delivery_destinations"],
  ]) {
    writeFileSync(root, `export default grammar({ ${key}: ($) => ${value}, rules: {} });`);
    test([fixture(`metadata ${key} ${value}`)]);
  }
  writeFileSync(root, "export default grammar({ rules: {} });");
  writeFileSync(precedence, "export default ($) => [[$.__delivery_route, $.route]];");
  test([fixture("external precedence")]);
  rmSync(precedence);
  writeFileSync(bridge, `${registry()}\nconst foreign = ($) => $.__delivery_destinations;`);
  test([fixture("cross-file phrase use")]);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
