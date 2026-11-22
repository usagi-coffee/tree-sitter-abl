import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { sharedPrecedenceChoice } from "../oxlint/index.js";

const directory = mkdtempSync(join(tmpdir(), "abl-shared-precedence-choice-"));
const choice = "choice(seq($.signature, optional($._comment)), $._comment)";
const wrapped = `prec.right(${choice})`;
const source = `export default grammar({
  inline: ($) => [$.__catalog_suffix],
  rules: {
    document: ($) => seq(optional($.__catalog_suffix), repeat($.__catalog_suffix)),
    entry: ($) => choice($.__entry_suffix, seq("#", optional($.__entry_suffix))),
    __catalog_suffix: ($) => ${wrapped},
    __entry_suffix: ($) => ${choice},
  },
});`;
const ruleName = "shared-precedence-choice";
const suppression = `// oxlint-disable-next-line rule-to-test/${ruleName}\n`;
const message =
  /identical ordered choices.*retain the static prec.right wrapper.*original inline entry/;
const fixture = (name, code = source, cwd = directory, file = "grammar.js") => ({
  name,
  code,
  cwd,
  filename: join(cwd, file),
});
const report = (...args) => ({ ...fixture(...args), errors: [{ message }] });
const after = (addition) => source.replace("  rules: {", `${addition}\n  rules: {`);

try {
  new RuleTester().run(ruleName, sharedPrecedenceChoice, {
    valid: [
      fixture(
        "shared helper with precedence",
        source
          .replaceAll("__entry_suffix", "_entry_suffix")
          .replaceAll("__catalog_suffix", "_entry_suffix")
          .replace("  inline: ($) => [$._entry_suffix],\n", "")
          .replace(`    _entry_suffix: ($) => ${choice},\n`, ""),
      ),
      fixture(
        "same branches in a different order",
        source.replace(
          `=> ${choice}`,
          "=> choice($._comment, seq($.signature, optional($._comment)))",
        ),
      ),
      fixture(
        "different optional right symbol",
        source.replace(
          `=> ${choice}`,
          "=> choice(seq($.signature, optional($.description)), $._comment)",
        ),
      ),
      fixture("no inline entry", source.replace("[$.__catalog_suffix]", "[]")),
      fixture(
        "both helpers inline",
        source.replace("[$.__catalog_suffix]", "[$.__catalog_suffix, $.__entry_suffix]"),
      ),
      fixture("public duplicate", source.replaceAll("__entry_suffix", "entry_suffix")),
      fixture("shared duplicate", source.replaceAll("__entry_suffix", "_entry_suffix")),
      fixture(
        "bare helper used once",
        source.replace(
          'choice($.__entry_suffix, seq("#", optional($.__entry_suffix)))',
          "$.__entry_suffix",
        ),
      ),
      fixture(
        "inline helper used once",
        source.replace(
          "seq(optional($.__catalog_suffix), repeat($.__catalog_suffix))",
          "$.__catalog_suffix",
        ),
      ),
      fixture(
        "additional duplicate declaration",
        source.replace("  rules: {", `  rules: { __other_suffix: ($) => ${choice},`),
      ),
      fixture(
        "private recursive chain",
        source.replace(
          "  rules: {",
          "  rules: { signature: ($) => $.__signature, __signature: ($) => $.__entry_suffix,",
        ),
      ),
      fixture("direct recursive choice", source.replaceAll("$.signature", "$.__catalog_suffix")),
      fixture(
        "computed helper reference",
        source.replace(
          'seq("#", optional($.__entry_suffix))',
          'seq("#", optional($["__entry_suffix"]))',
        ),
      ),
      fixture("dynamic helper reference", `${source}\nconst reference = ($) => $[rule];`),
      fixture("non-rule reference", `${source}\nconst reference = ($) => $.__entry_suffix;`),
      fixture(
        "computed inline reference",
        source.replace("[$.__catalog_suffix]", '[$["__catalog_suffix"]]'),
      ),
      fixture(
        "nested inline reference",
        source.replace("[$.__catalog_suffix]", "[[other, $.__catalog_suffix]]"),
      ),
      ...["prec.left(BODY)", "prec.right(level, BODY)", "prec.dynamic(1, BODY)"].map((body) =>
        fixture(
          `different precedence ${body}`,
          source.replace(wrapped, body.replace("BODY", choice)),
        ),
      ),
      ...[
        "alias(USE, $.suffix)",
        "alias($.suffix, USE)",
        'field("suffix", USE)',
        "token(USE)",
        "token.immediate(USE)",
        "custom(USE)",
        "prec.dynamic(1, USE)",
      ].map((caller) =>
        fixture(
          `unsafe caller ${caller}`,
          source.replace("repeat($.__catalog_suffix)", caller.replace("USE", "$.__catalog_suffix")),
        ),
      ),
      ...["conflicts", "extras", "externals", "precedences", "supertypes", "reserved"].flatMap(
        (property) =>
          ["__catalog_suffix", "__entry_suffix"].map((name) =>
            fixture(`${property} uses ${name}`, after(`  ${property}: ($) => [[$.${name}]],`)),
          ),
      ),
      fixture("word rule identity", after("  word: ($) => $.__entry_suffix,")),
      ...["__catalog_suffix:", "__entry_suffix:", "prec.right(", "repeat($.__catalog_suffix)"].map(
        (part) =>
          fixture(`suppression at ${part}`, source.replace(part, `\n${suppression}${part}`)),
      ),
    ],
    invalid: [
      report("two multiply used private suffixes"),
      report(
        "inline entry amidst unrelated rules",
        source.replace("[$.__catalog_suffix]", "[$._other, $.__catalog_suffix, $.__unused]"),
      ),
      report(
        "trailing commas and comments",
        source.replace(
          `prec.right(${choice})`,
          "prec.right(choice(seq($.signature, optional($._comment,),), /* keep order */ $._comment,),)",
        ),
      ),
      report(
        "unrelated suppression",
        source.replace(
          "__entry_suffix:",
          "// oxlint-disable-next-line unrelated/rule\n__entry_suffix:",
        ),
      ),
    ],
  });

  const grammar = join(directory, "grammar");
  mkdirSync(grammar);
  const root = "export default grammar({ inline: ($) => [$.__catalog_suffix], rules: {} });";
  writeFileSync(join(directory, "grammar.js"), root);
  const owner = `export default ({ kw }) => ({
    catalog: ($) => seq(kw("CATALOG"), optional($.__catalog_suffix)),
    __catalog_suffix: ($) => ${wrapped},
  });`;
  const sibling = `export default ({ kw }) => ({
    entry: ($) => seq(kw("ENTRY"), optional($.__entry_suffix)),
    __entry_suffix: ($) => ${choice},
  });`;
  const remote = `export default ({ kw }) => ({
    appendix: ($) => seq(kw("APPENDIX"), $.__catalog_suffix, $.__entry_suffix),
  });`;
  const moduleCase = (name) => fixture(name, owner, directory, "grammar/catalog.js");
  const siblingFile = join(grammar, "entry.js");
  const remoteFile = join(grammar, "appendix.js");
  writeFileSync(siblingFile, sibling);
  writeFileSync(remoteFile, remote);
  new RuleTester().run(ruleName, sharedPrecedenceChoice, {
    valid: [],
    invalid: [
      { ...moduleCase("definitions and callers in separate modules"), errors: [{ message }] },
    ],
  });

  for (const [name, file, code] of [
    [
      "remote alias use",
      remoteFile,
      remote.replace("$.__entry_suffix", "alias($.__entry_suffix, $.suffix)"),
    ],
    ["remote token use", remoteFile, remote.replace("$.__entry_suffix", "token($.__entry_suffix)")],
    ["remote metadata", remoteFile, "export default ($) => [[$.__entry_suffix, $.other]];"],
    [
      "remote recursion",
      remoteFile,
      "export default () => ({ signature: ($) => $.__catalog_suffix });",
    ],
    [
      "remote suppression",
      siblingFile,
      sibling.replace("__entry_suffix:", `${suppression}__entry_suffix:`),
    ],
  ]) {
    writeFileSync(file, code);
    new RuleTester().run(ruleName, sharedPrecedenceChoice, {
      valid: [moduleCase(name)],
      invalid: [],
    });
    writeFileSync(file, file === remoteFile ? remote : sibling);
  }
} finally {
  rmSync(directory, { recursive: true, force: true });
}
