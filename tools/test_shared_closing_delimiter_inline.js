import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { sharedClosingDelimiterInline } from "../oxlint/index.js";

const ruleId = "shared-closing-delimiter-inline";
const directive = `// oxlint-disable-next-line rule-to-test/${ruleId}`;
const directory = mkdtempSync(join(tmpdir(), "shared-closing-delimiter-inline-"));
const root = join(directory, "grammar.js");
const rules = join(directory, "grammar");
const owner = join(rules, "boundary.js");
const keyword = join(rules, "markers.js");
const value = join(rules, "entries.js");
const east = join(rules, "east.js");
const west = join(rules, "west.js");
const precedence = join(rules, "precedences", "terms.js");

const module = (contents) => `export default ({ kw }) => ({\n  ${contents}\n});`;
const wrapper = module("_sealed_entries: ($) => seq($.entries, $._finishing_word),");
const keywordRule = '_finishing_word: ($) => kw("SEAL"),';
const valueRule = 'entries: ($) => prec.right(seq(":", repeat($.entry))),';
const eastRule = 'east_gate: ($) => seq(kw("EAST"), $._sealed_entries, "."),';
const westRule = 'west_gate: ($) => seq(kw("WEST"), $._sealed_entries, optional(";")),';
const fixture = (name, code = wrapper) => ({ name, code, cwd: directory, filename: owner });
const warning = (name, code) => ({
  ...fixture(name, code),
  errors: [
    { message: /_sealed_entries appends standalone keyword "SEAL" to visible rule entries/ },
  ],
});
const test = (valid, invalid = []) =>
  new RuleTester().run(ruleId, sharedClosingDelimiterInline, { valid, invalid });

try {
  mkdirSync(join(rules, "precedences"), { recursive: true });
  writeFileSync(root, "export default grammar({rules: {}});");
  writeFileSync(keyword, module(keywordRule));
  writeFileSync(value, module(valueRule));
  writeFileSync(east, module(eastRule));
  writeFileSync(west, module(westRule));

  test(
    [
      fixture(
        "suppressed definition",
        wrapper.replace("_sealed_entries:", `${directive}\n  _sealed_entries:`),
      ),
      fixture(
        "suppressed closing symbol",
        wrapper.replace("$._finishing_word", `\n  ${directive}\n  $._finishing_word`),
      ),
      fixture(
        "optional closing symbol",
        wrapper.replace("$._finishing_word", "optional($._finishing_word)"),
      ),
      fixture("optional symbol access", wrapper.replace("$._finishing_word", "$?._finishing_word")),
      fixture("missing keyword definition", wrapper.replace("_finishing_word", "_unknown")),
      fixture(
        "field on the visible child",
        wrapper.replace("$.entries", 'field("items", $.entries)'),
      ),
      fixture(
        "alias on the visible child",
        wrapper.replace("$.entries", "alias($.entries, $.items)"),
      ),
      fixture("dynamic keyword", wrapper.replace("$._finishing_word", "kw(word)")),
      fixture("keyword with options", wrapper.replace("$._finishing_word", 'kw("SEAL", options)')),
      fixture("shadowed sequence", `const seq = (...parts) => parts[0];\n${wrapper}`),
      fixture(
        "shadowed keyword",
        wrapper.replace("{ kw }", "{ kw = optional }").replace("$._finishing_word", 'kw("SEAL")'),
      ),
    ],
    [
      warning("two standalone callers in other modules"),
      warning("standalone keyword call", wrapper.replace("$._finishing_word", 'kw("SEAL")')),
      warning(
        "unrelated suppression",
        wrapper.replace(
          "_sealed_entries:",
          "// oxlint-disable-next-line rule-to-test/another-rule\n  _sealed_entries:",
        ),
      ),
    ],
  );

  for (const [description, replaced] of [
    ["lexical caller", 'token(seq("WEST", $._sealed_entries))'],
    ["field around the reference", 'seq("WEST", field("body", $._sealed_entries))'],
    ["alias around the sequence", 'alias(seq("WEST", $._sealed_entries), $.wrapped)'],
    ["optional around the sequence", 'optional(seq("WEST", $._sealed_entries))'],
    ["dynamic precedence around the sequence", 'prec.dynamic(1, seq("WEST", $._sealed_entries))'],
    ["computed reference", 'seq("WEST", $["_sealed_entries"])'],
    ["computed access with a dynamic key", 'seq("WEST", $[selected_rule])'],
    ["optional access", 'seq("WEST", $?._sealed_entries)'],
    ["dynamic transform", 'seq("WEST", map($._sealed_entries))'],
    ["forwarding rule", "$._sealed_entries"],
  ]) {
    writeFileSync(west, module(`west_gate: ($) => ${replaced},`));
    test([fixture(description)]);
  }

  writeFileSync(west, module(`${directive}\n  ${westRule}`));
  test([fixture("same-rule caller suppression")]);
  writeFileSync(
    west,
    module(westRule.replace("$._sealed_entries", `\n  ${directive}\n  $._sealed_entries`)),
  );
  test([fixture("same-rule reference suppression")]);
  writeFileSync(west, `const seq = (...rules) => rules[0];\n${module(westRule)}`);
  test([fixture("sequence binding in caller module")]);
  writeFileSync(west, module(westRule.replace("_sealed_entries", "_unrelated")));
  writeFileSync(east, module(`${eastRule}\n  ${westRule}`));
  test([fixture("two callers in one module")]);
  writeFileSync(east, module(eastRule));
  writeFileSync(west, module(westRule));

  for (const [description, rule] of [
    ["lexical visible definition", 'entries: ($) => token("item"),'],
    ["visible definition suppression", `${directive}\n  ${valueRule}`],
    ["direct cycle through the visible rule", 'entries: ($) => seq($._sealed_entries, "tail"),'],
    [
      "cycle through a forwarding rule",
      'entries: ($) => seq($._entry, "tail"), _entry: ($) => $._sealed_entries,',
    ],
    ["no defined visible rule", 'unrelated: ($) => seq("item", ","),'],
  ]) {
    writeFileSync(value, module(rule));
    test([fixture(description)]);
  }
  writeFileSync(value, module(valueRule));

  for (const [description, rule] of [
    ["optional keyword wrapper", '_finishing_word: ($) => optional(kw("SEAL")),'],
    ["aliased keyword", '_finishing_word: ($) => alias(kw("SEAL"), $.marker),'],
    ["keyword wrapper with options", '_finishing_word: ($) => kw("SEAL", { offset: 2 }),'],
    ["keyword definition suppression", `${directive}\n  ${keywordRule}`],
  ]) {
    writeFileSync(keyword, module(rule));
    test([fixture(description)]);
  }
  writeFileSync(keyword, module(keywordRule));

  for (const declaration of [
    "inline: ($) => [$._sealed_entries]",
    "inline: ($) => [$.entries]",
    "inline: ($) => [$.west_gate]",
    "conflicts: ($) => [[$._sealed_entries, $.entries]]",
    "supertypes: ($) => [$._sealed_entries]",
    "externals: ($) => [$._sealed_entries]",
    "extras: ($) => [$._sealed_entries]",
    "word: ($) => $._sealed_entries",
  ]) {
    writeFileSync(root, `export default grammar({${declaration}, rules: {}});`);
    test([fixture(declaration)]);
  }
  writeFileSync(root, "export default grammar({rules: {}});");

  writeFileSync(precedence, "export default ($) => [[$._sealed_entries, $.entries]];");
  test([fixture("separate precedence declaration")]);
  rmSync(precedence);

  writeFileSync(keyword, module(`${keywordRule}\n  _sealed_entries: ($) => "shadowed",`));
  test([fixture("duplicate wrapper definition in another module")]);
  writeFileSync(keyword, module(`${keywordRule}\n  _finishing_word: ($) => kw("OTHER"),`));
  test([fixture("duplicate closing keyword definition")]);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
