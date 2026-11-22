import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { sharedKeywordInline } from "../oxlint/index.js";

const ruleId = "shared-keyword-inline";
const directory = mkdtempSync(join(tmpdir(), "shared-keyword-inline-"));
const rootFile = join(directory, "grammar.js");
const keywordsFile = join(directory, "grammar", "keywords.js");
const firstFile = join(directory, "grammar", "clauses", "heading.js");
const secondFile = join(directory, "grammar", "clauses", "trailing.js");
const thirdFile = join(directory, "grammar", "clauses", "extra.js");
const precedenceFile = join(directory, "grammar", "precedences", "ordering.js");

const declaration = '_marker: ($) => kw("AROUND", { offset: 3 }),';
const keywordSource = `export const inline = ($) => [$._other];
export default ({ kw }) => ({
  ${declaration}
});`;
const rootSource = `import keywords, { inline as inlineKeywords } from "./grammar/keywords.js";
import heading from "./grammar/clauses/heading.js";
import trailing from "./grammar/clauses/trailing.js";
export default grammar({
  inline: ($) => [...inlineKeywords($)],
  rules: { ...keywords({}), ...heading({}), ...trailing({}) },
});`;
const firstSource = `export default () => ({
  heading: ($) => seq($._marker, $.name),
  alternate: ($) => $._marker,
});`;
const secondSource = `export default () => ({
  closing: ($) => prec.right(seq($.value, optional($._marker))),
});`;
const extra = (body) => `export default () => ({ ending: ($) => ${body} });`;
const localSource = keywordSource.replace(declaration, `${declaration}\n  here: ($) => $._marker,`);
const fixture = (name, code = keywordSource) => ({
  name,
  code,
  cwd: directory,
  filename: keywordsFile,
});
const warning = (name, code) => ({
  ...fixture(name, code),
  errors: [{ message: /_marker wraps one static keyword/ }],
});
const test = (name, valid, invalid = []) =>
  new RuleTester().run(ruleId, sharedKeywordInline, {
    valid: valid.map((example) => ({ ...example, name: `${name}: ${example.name}` })),
    invalid: invalid.map((example) => ({ ...example, name: `${name}: ${example.name}` })),
  });

try {
  for (const path of ["clauses", "precedences"])
    mkdirSync(join(directory, "grammar", path), { recursive: true });
  writeFileSync(rootFile, rootSource);
  writeFileSync(keywordsFile, keywordSource);
  writeFileSync(firstFile, firstSource);

  test(
    "one module",
    [fixture("two uses in one external module")],
    [warning("existing use in the keyword rule map", localSource)],
  );

  writeFileSync(secondFile, secondSource);
  test(
    "multiple modules",
    [
      fixture("already in the keyword inline export", keywordSource.replace("_other", "_marker")),
      fixture("dynamic keyword options", keywordSource.replace("{ offset: 3 }", "options")),
      fixture(
        "suppressed definition",
        keywordSource.replace(
          declaration,
          `// oxlint-disable-next-line rule-to-test/${ruleId}\n  ${declaration}`,
        ),
      ),
      fixture(
        "suppressed keyword body",
        keywordSource.replace(
          "=> kw",
          `=>\n  // oxlint-disable-next-line rule-to-test/${ruleId}\n  kw`,
        ),
      ),
    ],
    [
      warning("modules need not be linted before the keyword owner"),
      warning("local use and multiple external modules", localSource),
      warning(
        "unrelated metadata-like strings and comments",
        keywordSource + '\n// $._marker\nconst text = "inline: ($) => [$._marker]";',
      ),
    ],
  );

  for (const metadata of [
    "conflicts",
    "precedences",
    "supertypes",
    "externals",
    "extras",
    "reserved",
  ]) {
    writeFileSync(
      rootFile,
      rootSource.replace("  rules:", `  ${metadata}: ($) => [[$._marker]],\n  rules:`),
    );
    test(`root ${metadata}`, [
      fixture("metadata reference"),
      fixture("metadata with a local use", localSource),
    ]);
  }
  writeFileSync(rootFile, rootSource.replace("  rules:", "  word: ($) => $._marker,\n  rules:"));
  test("root word", [fixture("word token")]);
  writeFileSync(
    rootFile,
    rootSource.replace("...inlineKeywords($)", "...inlineKeywords($), $._marker"),
  );
  test("root inline", [fixture("already in root inline")]);
  writeFileSync(
    rootFile,
    rootSource.replace("...inlineKeywords($)", '...inlineKeywords($), $["_marker"]'),
  );
  test("computed inline", [fixture("computed root inline reference")]);
  writeFileSync(rootFile, rootSource);

  writeFileSync(precedenceFile, "export default ($) => [[ $.item, $._marker ]];");
  test("precedence module", [fixture("separate precedence list")]);
  rmSync(precedenceFile);

  for (const body of [
    "alias($._marker, $.heading)",
    "alias(seq($._marker, $.value), $.heading)",
    "alias($.heading, $._marker)",
    "token($._marker)",
    "token.immediate(seq($._marker, $.word))",
    'field("marker", $._marker)',
    '$["_marker"]',
    "$[unresolved]",
  ]) {
    writeFileSync(thirdFile, extra(body));
    test(body, [
      fixture("unsafe external use"),
      fixture("unsafe external use with a local use", localSource),
    ]);
  }

  writeFileSync(
    thirdFile,
    `export default () => ({
    // oxlint-disable-next-line rule-to-test/${ruleId}
    ending: ($) => $._marker,
  });`,
  );
  test("external suppression", [fixture("suppressed calling rule")]);
  writeFileSync(
    thirdFile,
    `export default () => ({
    // oxlint-disable-next-line rule-to-test/another-suggestion
    ending: ($) => $._marker,
  });`,
  );
  test("unrelated suppression", [], [warning("suppression belongs to a different lint rule")]);
  rmSync(thirdFile);

  writeFileSync(secondFile, "const ordinaryObject = { just_data: ($) => $._marker };");
  test("unrelated object", [fixture("not an exported rule map")]);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
