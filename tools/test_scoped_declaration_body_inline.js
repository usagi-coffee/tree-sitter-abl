import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { scopedDeclarationBodyInline } from "../oxlint/index.js";

const id = "scoped-declaration-body-inline";
const directive = `// oxlint-disable-next-line rule-to-test/${id}`;
const cwd = mkdtempSync(join(tmpdir(), "scoped-declaration-body-inline-"));
const filename = join(cwd, "grammar", "panels.js");
const root = join(cwd, "grammar.js");
const outside = join(cwd, "grammar", "other.js");
const tail = "optional($.__appearance_list)";
const position = "$.__inside";
const field = 'field("label", $.word_token)';
const rules = `{
  panel: ($) => seq($.__shell, $._cutoff),
  __shell: ($) => seq($._header, $._panel_marker, ${position}),
  __inside: ($) => seq(${field}, ${tail}),
  __appearance_list: ($) => prec.right(seq($.__appearance, ${tail})),
  __appearance: ($) => choice("BRIGHT", "DIM"),
  word_token: ($) => token(/[a-z]+/),
}`;
const code = `export default ({ kw }) => (${rules});`;
const rootCode = (metadata = "", opener = "seq($._open, optional($.visibility))") =>
  `export default grammar({
    ${metadata}
    rules: {
      _open: ($) => kw("MAKE", { offset: 3 }),
      _header: ($) => ${opener},
      visibility: ($) => "LOCAL",
      _panel_marker: ($) => "PANEL",
      _cutoff: ($) => choice(".", ";"),
    },
  });`;
const fixture = (name, source = code) => ({ name, code: source, cwd, filename });
const modified = (name, before, after) => fixture(name, code.replace(before, after));
const warning = (name, source = code) => ({
  ...fixture(name, source),
  errors: [
    { message: /__inside supplies a required field and optional tail to __shell.*grammar\.inline/ },
  ],
});
const test = (valid, invalid = []) =>
  new RuleTester().run(id, scopedDeclarationBodyInline, { valid, invalid });

try {
  mkdirSync(join(cwd, "grammar"));
  writeFileSync(root, rootCode());
  test(
    [
      modified("body suppression", "__inside:", `${directive}\n  __inside:`),
      modified("retained prefix suppression", "__shell:", `${directive}\n  __shell:`),
      modified("suppressed field", field, `\n  ${directive}\n  ${field}`),
      modified("aliased body", position, `alias(${position}, $.visible)`),
      modified("field-wrapped body", position, `field("inside", ${position})`),
      modified("optional body", position, `optional(${position})`),
      modified("computed body use", position, '$["__inside"]'),
      modified("optional rule access", position, "$?.__inside"),
      modified("body lexical boundary", `seq(${field}, ${tail})`, `token(seq(${field}, ${tail}))`),
      modified("optional required field value", field, 'field("label", optional($.word_token))'),
      modified("nullable required field lexical rule", "/[a-z]+/", "/[a-z]*/"),
      modified("nullable required field rule", "token(/[a-z]+/)", "optional($.something)"),
      modified("explicit repeated options", tail, "repeat($.__appearance)"),
      modified("qualified optional tail", tail, "optional(alias($.__appearance_list, $.options))"),
      modified("lexical tail rule", `prec.right(seq($.__appearance, ${tail}))`, 'token("filter")'),
      modified("required tail", tail, "$.__appearance_list"),
      modified("missing terminator", "$._cutoff", "$.word_token"),
      modified("optional terminator", "$._cutoff", "optional($._cutoff)"),
      modified("without scoped opener", "$._header, ", ""),
      modified("optional selector", "$._panel_marker", "optional($._panel_marker)"),
      modified("aliased prefix", "$.__shell", "alias($.__shell, $.visible)"),
      modified(
        "additional local body owner",
        "__inside:",
        "extra: ($) => $.__inside,\n  __inside:",
      ),
      modified("additional local prefix owner", "__shell:", "extra: ($) => $.__shell,\n  __shell:"),
    ],
    [
      warning("separate structural scope opener and terminator"),
      warning(
        "literal terminator and keyword",
        code.replace("$._cutoff", '";"').replace("$._panel_marker", 'kw("PANEL", { offset: 4 })'),
      ),
      warning(
        "unrelated prefix suppression",
        code.replace(
          "__shell:",
          "// oxlint-disable-next-line rule-to-test/single-use-sequence\n  __shell:",
        ),
      ),
    ],
  );

  for (const [name, metadata] of [
    ["existing inline entry", "inline: ($) => [$.__inside],"],
    ["computed inline entry", 'inline: ($) => [$["__inside"]],'],
    ["inline prefix", "inline: ($) => [$.__shell],"],
    ["external body", "externals: ($) => [$.__inside],"],
    ["external tail", "externals: ($) => [$.__appearance_list],"],
    ["conflict entry", "conflicts: ($) => [[$.__inside, $.other]],"],
    ["precedence entry", "precedences: ($) => [[$.__shell, $.other]],"],
    ["word metadata on body", "word: ($) => $.__inside,"],
    ["supertype entry", "supertypes: ($) => [$.__inside],"],
  ]) {
    writeFileSync(root, rootCode(metadata));
    test([fixture(name)]);
  }

  writeFileSync(root, rootCode("", 'seq("MAKE", optional(token("LOCAL")))'));
  test([fixture("lexical option in scope opener")]);
  writeFileSync(root, rootCode("", 'seq("MAKE", "LOCAL")'));
  test([fixture("mandatory modifier in scope opener")]);
  writeFileSync(root, rootCode());

  for (const [name, extra] of [
    ["body use in a different module", "$.__inside"],
    ["prefix use in a different module", "$.__shell"],
    ["aliased public definition", "alias($.panel, $.other_panel)"],
    ["computed body use in a different module", '$["__inside"]'],
    ["unknown computed use", "$[selected_rule]"],
  ]) {
    writeFileSync(outside, `export default () => ({ other: ($) => ${extra} });`);
    test([fixture(name)]);
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
