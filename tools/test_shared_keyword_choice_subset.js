import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { sharedKeywordChoiceSubset } from "../oxlint/index.js";

const ruleId = "shared-keyword-choice-subset";
const directory = mkdtempSync(join(tmpdir(), "keyword-choice-subset-"));
const root = join(directory, "grammar.js");
const module = join(directory, "grammar", "formats.js");
const file = join(directory, "grammar", "transfer.js");

const localBranch = 'alias(kw("LOCAL"), $.visibility)';
const remoteBranch = 'alias(kw("REMOTE"), $.visibility)';
const mark = 'alias(kw("MARK"), $.mark)';
const decoratedMark = `seq(alias($._kw_create, $.creation), ${mark})`;
const qualifier = 'choice(alias(kw("PLAIN"), $.encoding), alias(kw("BINARY"), $.encoding))';
const retained = `choice(${decoratedMark}, ${mark}, ${localBranch})`;
const host = `choice(
  ${decoratedMark},
  ${mark},
  seq(
    choice(${localBranch}, ${remoteBranch}),
    optional(alias(kw("FAST"), $.mode)),
    optional($._encoding),
  ),
  $._encoding,
)`;
const formats = `export default ({ kw }) => ({
  _kw_create: ($) => kw("CREATE"),
  _encoding: ($) => ${qualifier},
  _marks: ($) => ${retained},
  record_definition: ($) => seq(optional($._marks), $.record),
});`;
const transfer = `export default ({ kw }) => ({
  transfer_definition: ($) => seq(kw("TRANSFER"), optional($.__transfer_mark), $.path),
  __transfer_mark: ($) => ${host},
});`;

const example = (name, code = transfer) => ({ name, code, cwd: directory, filename: file });
const expected = [
  {
    message:
      /reusing _marks for the covered keyword aliases in __transfer_mark.*qualified alternative nonempty/,
  },
];
const test = (name, code, reports = false) =>
  new RuleTester().run(ruleId, sharedKeywordChoiceSubset, {
    valid: reports ? [] : [example(name, code)],
    invalid: reports ? [{ ...example(name, code), errors: expected }] : [],
  });
const suppress = (code, phrase, ruleName = ruleId) =>
  code.replace(phrase, `// oxlint-disable-next-line rule-to-test/${ruleName}\n${phrase}`);

try {
  mkdirSync(join(directory, "grammar"), { recursive: true });
  writeFileSync(module, formats);
  writeFileSync(
    root,
    "export default grammar({ conflicts: ($) => [[$.__transfer_mark, $.other]], rules: {} });",
  );
  new RuleTester().run(ruleId, sharedKeywordChoiceSubset, {
    valid: [
      example("already factored", transfer.replace(host, "choice($._marks, $._encoding)")),
      example(
        "different standalone alias",
        transfer.replace(`\n  ${mark},`, `\n  ${mark.replace("$.mark", "$.flag")},`),
      ),
      example(
        "different access alias",
        transfer.replace(remoteBranch, remoteBranch.replace("$.visibility", "$.mode")),
      ),
      example(
        "changed access order",
        transfer.replace(`${localBranch}, ${remoteBranch}`, `${remoteBranch}, ${localBranch}`),
      ),
      example(
        "changed branch order",
        transfer.replace(`${decoratedMark},\n  ${mark}`, `${mark},\n  ${decoratedMark}`),
      ),
      example(
        "alternate abbreviation",
        transfer.replace('kw("LOCAL")', 'kw("LOCAL", { offset: 3 })'),
      ),
      example("lexical target", transfer.replace(host, `token.immediate(${host})`)),
      example("precedence-wrapped target", transfer.replace(host, `prec.right(${host})`)),
      example("alias-wrapped target", transfer.replace(host, `alias(${host}, $.mark)`)),
      example(
        "aliased call site",
        transfer.replace(
          "optional($.__transfer_mark)",
          "optional(alias($.__transfer_mark, $.mark))",
        ),
      ),
      example(
        "field-wrapped call site",
        transfer.replace(
          "optional($.__transfer_mark)",
          'optional(field("mark", $.__transfer_mark))',
        ),
      ),
      example(
        "lexical call site",
        transfer.replace("optional($.__transfer_mark)", "optional(token($.__transfer_mark))"),
      ),
      example(
        "required qualifier cannot supply the bare keyword",
        transfer.replace("optional($._encoding)", "$._encoding"),
      ),
      example("overlapping residual flag", transfer.replace('kw("FAST")', 'kw("BINARY")')),
      example(
        "multiple residual flags",
        transfer.replace(
          'optional(alias(kw("FAST"), $.mode))',
          'optional(seq(kw("FAST"), kw("SHORT")))',
        ),
      ),
      example(
        "different residual qualifier",
        transfer.replace("optional($._encoding)", "optional($._encoding_other)"),
      ),
      example("suppression at the owner", suppress(transfer, "__transfer_mark:")),
      example("suppression at a covered keyword", suppress(transfer, localBranch)),
    ],
    invalid: [
      { ...example("cross-file helper with retained conflict owner"), errors: expected },
      {
        ...example(
          "unrelated suppression",
          suppress(transfer, "__transfer_mark:", "body-extraction"),
        ),
        errors: expected,
      },
    ],
  });

  const providerVariants = [
    [
      "helper has another alternative",
      formats.replace(retained, retained.replace(/\)$/, `, ${remoteBranch})`)),
    ],
    [
      "helper choice order differs",
      formats.replace(retained, `choice(${mark}, ${decoratedMark}, ${localBranch})`),
    ],
    ["helper keyword options differ", formats.replace('kw("LOCAL")', 'kw("LOCAL", { offset: 3 })')],
    ["helper is unused", formats.replace("optional($._marks), ", "")],
    ["helper is suppressed", suppress(formats, "_marks:")],
    [
      "helper is overridden by a method",
      formats.replace("record_definition:", "_marks($) { return $.other; }, record_definition:"),
    ],
    [
      "helper module has an unknown override",
      formats.replace("record_definition:", "...otherRules, record_definition:"),
    ],
    [
      "different keyword implementation",
      "const kw = (word) => token(word);\n" + formats.replace("({ kw })", "()"),
    ],
    [
      "helper symbol duplicated",
      formats.replace("record_definition:", `_marks: ($) => ${retained}, record_definition:`),
    ],
    ["qualifier accepts empty", formats.replace(qualifier, `optional(${qualifier})`)],
    ["qualifier is lexical", formats.replace(qualifier, `token(${qualifier})`)],
    [
      "qualifier has a different alias",
      formats.replace('kw("BINARY"), $.encoding', 'kw("BINARY"), $.other'),
    ],
    [
      "keyword reference is a lexical wrapper",
      formats.replace('kw("CREATE")', 'token.immediate(kw("CREATE"))'),
    ],
  ];
  for (const [name, source] of providerVariants) {
    writeFileSync(module, source);
    test(name);
  }
  writeFileSync(module, formats);

  for (const name of [
    "inline",
    "externals",
    "extras",
    "supertypes",
    "reserved",
    "precedences",
    "word",
  ]) {
    for (const symbol of ["__transfer_mark", "_marks", "_encoding"]) {
      writeFileSync(
        root,
        `export default grammar({ ${name}: ($) => [[$.${symbol}]], rules: {} });`,
      );
      test(`blocked ${name} metadata for ${symbol}`);
    }
  }
  writeFileSync(
    root,
    'export default grammar({ conflicts: ($) => [[$["_marks"], $.other]], rules: {} });',
  );
  test("helper in computed conflict metadata");

  writeFileSync(
    root,
    "export default grammar({ conflicts: ($) => [[$._marks, $.other]], rules: {} });",
  );
  test("helper in direct conflict metadata");

  writeFileSync(root, "export default grammar({ rules: {} });");
  test("same shape without conflicts", transfer, true);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
