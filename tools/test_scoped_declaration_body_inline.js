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

const marker = 'optional(field("mode", kw("EXPRESS")))';
const target = 'field("destination", $._destination)';
const flag = 'alias(kw("COVERED"), $.covered)';
const clause = 'seq($._length_marker, field("length", $.number_token))';
const linkedCode = `export default ({ kw }) => ({
  route: ($) => prec.right(seq($.__opening, $._cutoff)),
  __opening: ($) => seq($._header, kw("ROUTE"), $.__path),
  __path: ($) => seq(${field}, $._toward, ${marker}, ${target}, repeat(choice(${flag}, ${clause}))),
  word_token: ($) => token(/[a-z]+/),
  number_token: ($) => /[0-9]+/,
});`;
const linkedRoot = (metadata = "") =>
  rootCode(metadata).replace(
    "_cutoff:",
    `_toward: ($) => kw("TOWARD"),
      _destination: ($) => choice($.word_token, alias($._terminal, $.word_token)),
      _terminal: ($) => "TERMINAL",
      _length_marker: ($) => kw("LENGTH", { offset: 3 }),
      _cutoff:`,
  );
const modifiedLink = (name, before, after) => fixture(name, linkedCode.replace(before, after));
const linkedWarning = (name, source = linkedCode) => ({
  ...fixture(name, source),
  errors: [
    {
      message: /__path supplies a linked target and repeated options to __opening.*grammar\.inline/,
    },
  ],
});

const nominated = 'field("label", $._label_type)';
const ancestor = 'field("ancestor", $._label_type)';
const inheritanceClause = `seq($._bases, ${ancestor}, optional($.__ancestor_tail))`;
const inheritance = `optional(${inheritanceClause})`;
const opener = 'choice(alias($._scanner_opener, ":"), $._scanner_end)';
const qualifiedCode = `export default ({ kw }) => ({
  family: ($) => seq($.__family_open, $._cutoff),
  __family_open: ($) => seq($._family, $.__family_layout),
  __family_layout: ($) => seq(${nominated}, ${inheritance}, $.__family_members),
  __ancestor_tail: ($) => seq(",", ${ancestor}, optional($.__ancestor_tail)),
  __family_members: ($) => seq(${opener}, optional($.__entries), $._finish, optional($._family)),
  __entries: ($) => repeat1($.word_token),
  word_token: ($) => token(/[a-z]+/),
});`;
const qualifiedRoot = (metadata = "") =>
  `export default grammar({
    externals: ($) => [$._scanner_opener, $._scanner_end],
    ${metadata}
    rules: {
      _family: ($) => kw("FAMILY"),
      _bases: ($) => kw("FROM"),
      _finish: ($) => kw("FINISH"),
      _label_type: ($) => choice($.word_token, $.path_type),
      path_type: ($) => seq($.word_token, "/", $.word_token),
      _cutoff: ($) => choice(".", ";"),
    },
  });`;
const modifiedBlock = (name, before, after) => fixture(name, qualifiedCode.replace(before, after));
const blockWarning = (name, source = qualifiedCode) => ({
  ...fixture(name, source),
  errors: [
    {
      message:
        /__family_layout supplies a required type, optional inheritance, and a retained compound body to __family_open.*grammar\.inline/,
    },
  ],
});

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
  rmSync(outside);

  writeFileSync(root, linkedRoot());
  test(
    [
      modifiedLink("linked body suppression", "__path:", `${directive}\n  __path:`),
      modifiedLink("linked owner suppression", "route:", `${directive}\n  route:`),
      modifiedLink("linked prefix suppression", "__opening:", `${directive}\n  __opening:`),
      modifiedLink(
        "plain owner for repeated options",
        "prec.right(seq($.__opening, $._cutoff))",
        "seq($.__opening, $._cutoff)",
      ),
      modifiedLink("different precedence wrapper", "prec.right", "prec.left"),
      modifiedLink("aliased linked prefix", "$.__opening", "alias($.__opening, $.heading)"),
      modifiedLink("fielded linked body", "$.__path", 'field("route", $.__path)'),
      modifiedLink("aliased linked body", "$.__path", "alias($.__path, $.visible_path)"),
      modifiedLink("literal connector", "$._toward", 'kw("TOWARD")'),
      modifiedLink("lexical connector use", "$._toward", "token($._toward)"),
      modifiedLink("dynamic marker", 'kw("EXPRESS")', 'kw("EXPRESS", { offset: unknown })'),
      modifiedLink("lexical marker", 'kw("EXPRESS")', 'token("EXPRESS")'),
      modifiedLink("required marker", marker, 'field("mode", kw("EXPRESS"))'),
      modifiedLink("missing marker field", marker, 'optional(kw("EXPRESS"))'),
      modifiedLink("optional target", target, `optional(${target})`),
      modifiedLink(
        "unsupported inline target value",
        "$._destination",
        "choice($.word_token, $.number_token)",
      ),
      modifiedLink("unresolved option value", "$.number_token", "$.unknown_token"),
      modifiedLink("lexical option keyword", "$._length_marker", 'token("LENGTH")'),
      modifiedLink("nullable option arm", flag, `optional(${flag})`),
      modifiedLink(
        "compound named alias arm",
        flag,
        `alias(seq(kw("COVERED"), $.word_token), $.covered)`,
      ),
      modifiedLink("missing option field", clause, "seq($._length_marker, $.number_token)"),
      modifiedLink("one or more options", "repeat(choice", "repeat1(choice"),
    ],
    [
      linkedWarning("right-associated scoped route with repeated options"),
      linkedWarning("lexical target field", linkedCode.replace("$._destination", "$.word_token")),
      linkedWarning(
        "unrelated marker suppression",
        linkedCode.replace(
          marker,
          `\n    // oxlint-disable-next-line rule-to-test/inline-keyword-owner\n    ${marker}`,
        ),
      ),
    ],
  );

  for (const [name, source] of [
    ["preexisting linked body inline", linkedRoot("inline: ($) => [$.__path],")],
    ["precedence on linked owner", linkedRoot("precedences: ($) => [[$.route]],")],
    ["dynamic connector", linkedRoot().replace('kw("TOWARD")', 'kw("TOWARD", { offset: offset })')],
    ["token-wrapped connector", linkedRoot().replace('kw("TOWARD")', 'token("TOWARD")')],
    [
      "token-wrapped target",
      linkedRoot().replace(/choice\(\$\.word_token, alias\(.+\)\)/, 'token("TARGET")'),
    ],
    ["external option keyword", linkedRoot("externals: ($) => [$._length_marker],")],
  ]) {
    writeFileSync(root, source);
    test([fixture(name, linkedCode)]);
  }

  writeFileSync(root, linkedRoot());
  for (const [name, use] of [
    ["linked body outside retained prefix", "$.__path"],
    ["linked owner under a named alias", "alias($.route, $.track)"],
    ["linked owner under a field", 'field("route", $.route)'],
    ["linked owner under an immediate token", "token.immediate($.route)"],
  ]) {
    writeFileSync(outside, `export default () => ({ other: ($) => ${use} });`);
    test([fixture(name, linkedCode)]);
  }
  rmSync(outside);

  writeFileSync(root, qualifiedRoot("inline: ($) => [$._family, $._bases],"));
  test(
    [
      modifiedBlock(
        "compound declaration suppression",
        "__family_layout:",
        `${directive}\n  __family_layout:`,
      ),
      modifiedBlock("inheritance field suppression", ancestor, `\n  ${directive}\n  ${ancestor}`),
      modifiedBlock(
        "compound boundary suppression",
        "__family_members:",
        `${directive}\n  __family_members:`,
      ),
      modifiedBlock(
        "wrapped declaration body",
        "$.__family_layout",
        'field("layout", $.__family_layout)',
      ),
      modifiedBlock(
        "aliased compound body",
        "$.__family_members",
        "alias($.__family_members, $.block)",
      ),
      modifiedBlock("optional compound body", "$.__family_members", "optional($.__family_members)"),
      modifiedBlock("lexical declaration opener", "$._family", "token($._family)"),
      modifiedBlock("required inheritance", inheritance, inheritanceClause),
      modifiedBlock("lexical inheritance keyword", "$._bases", 'token("FROM")'),
      modifiedBlock("optional declared type", nominated, 'field("label", optional($._label_type))'),
      modifiedBlock("different inherited type", ancestor, 'field("ancestor", $.word_token)'),
      modifiedBlock(
        "renamed ancestor continuation field",
        `seq(",", ${ancestor}`,
        'seq(",", field("other", $._label_type)',
      ),
      modifiedBlock("different ancestor continuation separator", 'seq(",",', 'seq("/",'),
      modifiedBlock(
        "nonrecursive ancestor continuation",
        `seq(",", ${ancestor}, optional($.__ancestor_tail))`,
        `seq(",", ${ancestor}, optional($.__entries))`,
      ),
      modifiedBlock(
        "named alias on block delimiter",
        'alias($._scanner_opener, ":")',
        "alias($._scanner_opener, $.block_opener)",
      ),
      modifiedBlock("different close qualifier", "optional($._family)", "optional($._bases)"),
      modifiedBlock("no declaration terminator", "$._cutoff", "$.word_token"),
    ],
    [
      blockWarning("scoped declaration with an inherited type list"),
      blockWarning(
        "literal declaration keywords and delimiters",
        qualifiedCode
          .replaceAll("$._family,", '"FAMILY",')
          .replace("optional($._family)", 'optional("FAMILY")')
          .replace("$._bases", 'kw("FROM")')
          .replace("$._finish", '"FINISH"')
          .replace(opener, '"{"')
          .replace("$._cutoff", '";"'),
      ),
      blockWarning(
        "unrelated inheritance suppression",
        qualifiedCode.replace(
          ancestor,
          `\n    // oxlint-disable-next-line rule-to-test/list-head-extraction\n    ${ancestor}`,
        ),
      ),
    ],
  );

  for (const [name, source] of [
    [
      "preexisting compound declaration body inline",
      qualifiedRoot("inline: ($) => [$.__family_layout],"),
    ],
    ["inlined retained compound boundary", qualifiedRoot("inline: ($) => [$.__family_members],")],
    [
      "computed inline entry for retained compound boundary",
      qualifiedRoot('inline: ($) => [$["__family_members"]],'),
    ],
    [
      "external ancestor continuation",
      qualifiedRoot().replace("$._scanner_end]", "$._scanner_end, $.__ancestor_tail]"),
    ],
    [
      "declaration body in reserved metadata",
      qualifiedRoot("reserved: { global: ($) => [$.__family_layout] },"),
    ],
    [
      "nullable type definition",
      qualifiedRoot().replace("choice($.word_token, $.path_type)", "optional($.word_token)"),
    ],
    ["unknown type alternative", qualifiedRoot().replace("$.path_type)", "$.missing_type)")],
  ]) {
    writeFileSync(root, source);
    test([fixture(name, qualifiedCode)]);
  }

  writeFileSync(root, qualifiedRoot());
  for (const [name, use] of [
    ["compound declaration body used elsewhere", "$.__family_layout"],
    ["compound owner used as an immediate token", "token.immediate($.family)"],
    ["compound owner used under a named alias", "alias($.family, $.other_family)"],
  ]) {
    writeFileSync(outside, `export default () => ({ other: ($) => ${use} });`);
    test([fixture(name, qualifiedCode)]);
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
