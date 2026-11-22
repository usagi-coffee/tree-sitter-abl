import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { statementPrefixBodyInline } from "../oxlint/index.js";

const directory = mkdtempSync(join(tmpdir(), "abl-statement-prefix-body-"));
const wrapper = "__prompt_for_statement_body";
const use = `$.${wrapper}`;
const parts = "$.__prompt_for_prefix, $.__prompt_for_body";
const caller = `seq(${use}, $._terminator)`;
const combination = `seq(${parts})`;
const before = `export default ({ kw }) => ({
  prompt_for_statement: ($) => ${caller},
  ${wrapper}: ($) => ${combination},
  __prompt_for_prefix: ($) =>
    seq(kw("PROMPT-FOR"), optional($._stream_phrase), optional(alias(kw("UNLESS-HIDDEN"), $.unless_hidden))),
  __prompt_for_body: ($) => choice($.__prompt_for_record, $.__prompt_for_fields),
  __prompt_for_record: ($) => field("record", $.identifier),
  __prompt_for_fields: ($) =>
    seq(field("field", $._qualified_identifier), optional($.__prompt_for_fields)),
});`;
const testCase = (name, code = before, cwd = directory) => ({
  name,
  code,
  cwd,
  filename: join(cwd, "grammar", "statements", "prompt-for.js"),
});
const name = "statement-prefix-body-inline";
const tester = new RuleTester();
const message =
  /Try inlining __\w+_statement_body into \w+_statement before its terminator.*prefix and body rules, option order, and precedence.*parser metrics, parsing speed, and complete valid and recovery trees/;
const warn = (description, code) => ({ ...testCase(description, code), errors: [{ message }] });

const armUse = "$.__rating_detail";
const siblingUse = "$.__rating_summary";
const bare = "$._line_end";
const close = "$._modified_end";
const closeDefinition = `_modified_end: ($) => seq(optional($.__quiet), ${bare}),`;
const armSequence = `seq(choice($.score, seq($.topic, optional($.range))), ${close})`;
const siblingSequence = `seq(kw("SUMMARY"), field("topic", $.topic), ${close})`;
const alternatives = `choice(
      ${siblingUse},
      ${armUse},
      ${bare},
    )`;
const command = `prec.left("rating_order", seq(kw("RATE", { offset: 3 }), ${alternatives}))`;
const choiceFixture = `export default ({ kw }) => ({
  rating_command: ($) => ${command},
  __rating_detail: ($) =>
    ${armSequence},
  __rating_summary: ($) => ${siblingSequence},
  ${closeDefinition}
});`;
const choiceMessage =
  /Try adding __rating_detail to grammar\.inline for its direct choice arm in rating_command.*shared closing rule, bare terminator, alternative order, and owner precedence/;
const choiceTest = (name, code = choiceFixture) => testCase(name, code);
const choiceWarn = (description, code) => ({
  ...choiceTest(description, code),
  errors: [{ message: choiceMessage }],
});

try {
  tester.run(name, statementPrefixBodyInline, {
    valid: [
      testCase(
        "measured expansion",
        before
          .replace(caller, `seq(${parts}, $._terminator)`)
          .replace(`  ${wrapper}: ($) => ${combination},\n`, ""),
      ),
      testCase("public wrapper", before.replaceAll(wrapper, "prompt_for_statement_body")),
      testCase("shared wrapper", before.replaceAll(wrapper, "_prompt_for_statement_body")),
      testCase(
        "hidden statement",
        before.replaceAll("prompt_for_statement:", "_prompt_for_statement:"),
      ),
      testCase("unexpected terminator", before.replace("$._terminator", "$._colon")),
      testCase(
        "additional statement segment",
        before.replace(caller, `seq(${use}, $.flag, $._terminator)`),
      ),
      testCase(
        "reordered combination",
        before.replace(parts, "$.__prompt_for_body, $.__prompt_for_prefix"),
      ),
      testCase("additional combined part", before.replace(parts, `${parts}, optional($.flag)`)),
      testCase(
        "extra use",
        before.replace('field("record", $.identifier)', `field("record", ${use})`),
      ),
      testCase("external local use", `${before}\nconst sample = ($) => ${use};`),
      testCase("computed local use", `${before}\nconst sample = ($) => $["${wrapper}"];`),
      testCase("dynamic local use", `${before}\nconst sample = ($) => $[name];`),
      testCase(
        "duplicate wrapper",
        before.replace(`${wrapper}:`, `${wrapper}: ($) => $.other, ${wrapper}:`),
      ),
      testCase(
        "uncertain definition from spread",
        before.replace(`${wrapper}:`, `...rules, ${wrapper}:`),
      ),
      testCase("recursive wrapper", before.replace(parts, `$.__prompt_for_prefix, ${use}`)),
      testCase(
        "local dependency references visible owner",
        before.replace("optional($.__prompt_for_fields)", "optional($.prompt_for_statement)"),
      ),
      testCase(
        "local dependency is dynamic",
        before.replace('field("record", $.identifier)', "getRecord($)"),
      ),
      testCase("prefix is not keyword-led", before.replace('kw("PROMPT-FOR")', "$.identifier")),
      testCase(
        "body is not a choice",
        before.replace("choice($.__prompt_for_record,", "seq($.__prompt_for_record,"),
      ),
      ...[
        `alias(${use}, $.body)`,
        `field("body", ${use})`,
        `optional(${use})`,
        `prec.right(${use})`,
        `token(${use})`,
      ].map((part) =>
        testCase(
          `unsafe wrapper use: ${part}`,
          before.replace(caller, `seq(${part}, $._terminator)`),
        ),
      ),
      testCase(
        "combined part has a field",
        before.replace(parts, 'field("prefix", $.__prompt_for_prefix), $.__prompt_for_body'),
      ),
      testCase(
        "local metadata uses visible owner",
        before
          .replace(
            "export default ({ kw }) => ({",
            `export default grammar({
    conflicts: ($) => [[$.prompt_for_statement, $.other]],
    rules: {`,
          )
          .replace("});", "} });"),
      ),
      ...[caller, combination, `${wrapper}:`].map((part) =>
        testCase(
          `suppression at ${part}`,
          before.replace(part, `\n// oxlint-disable-next-line rule-to-test/${name}\n${part}`),
        ),
      ),
    ],
    invalid: [
      warn("direct prefix and body references before terminator", before),
      warn(
        "SET shape with a keyword helper and NO-ERROR terminator",
        before
          .replaceAll("prompt_for", "set")
          .replace('kw("PROMPT-FOR")', "$._kw_set")
          .replace("$._terminator", "$._no_error_terminator")
          .replace("choice($.__set_record,", "choice($._set_update_record_body,"),
      ),
    ],
  });

  tester.run(name, statementPrefixBodyInline, {
    valid: [
      ...[
        `alias(${armUse}, $.detail)`,
        `field("detail", ${armUse})`,
        `optional(${armUse})`,
        `seq(${armUse}, $.flag)`,
        `token(${armUse})`,
        '$["__rating_detail"]',
        armSequence,
      ].map((part) => choiceTest(`choice arm is ${part}`, choiceFixture.replace(armUse, part))),
      choiceTest(
        "wrapped choice",
        choiceFixture.replace(alternatives, `optional(${alternatives})`),
      ),
      choiceTest(
        "dynamic owner precedence",
        choiceFixture.replace('prec.left("rating_order"', "prec.dynamic(1"),
      ),
      choiceTest(
        "lexical token inside moved sequence",
        choiceFixture.replace("$.score", 'token("SCORE")'),
      ),
      choiceTest(
        "different sibling close",
        choiceFixture.replace(siblingSequence, siblingSequence.replace(close, bare)),
      ),
      choiceTest(
        "optional sibling close",
        choiceFixture.replace(
          siblingSequence,
          siblingSequence.replace(close, `optional(${close})`),
        ),
      ),
      choiceTest("missing sibling sequence", choiceFixture.replace(siblingUse, "$.summary")),
      choiceTest("wrong bare close", choiceFixture.replace(bare, "$._other_end")),
      choiceTest(
        "extra owner arm",
        choiceFixture.replace(
          alternatives,
          alternatives.replace(siblingUse, `${siblingUse}, $.other`),
        ),
      ),
      choiceTest(
        "both sequence arms have an inner choice",
        choiceFixture.replace(siblingSequence, armSequence),
      ),
      choiceTest(
        "required closing modifier",
        choiceFixture.replace("optional($.__quiet)", "$.__quiet"),
      ),
      choiceTest(
        "repeated closing symbol instead of a modifier",
        choiceFixture.replace("$.__quiet", bare),
      ),
      choiceTest("open closing rule", choiceFixture.replace(`, ${bare}),`, "),")),
      choiceTest("extra choice use", choiceFixture.replace("$.score", armUse)),
      choiceTest(
        "indirect recursion through owner",
        choiceFixture.replace("$.score", "$.rating_command"),
      ),
      choiceTest("dynamic use in file", `${choiceFixture}\nconst sample = ($) => $[name];`),
      choiceTest(
        "rule object passed in file",
        `${choiceFixture}\nconst sample = ($) => getRules($);`,
      ),
      choiceTest(
        "second computed use",
        `${choiceFixture}\nconst sample = ($) => $["__rating_detail"];`,
      ),
      choiceTest(
        "duplicate local definition",
        choiceFixture.replace(
          "__rating_detail:",
          "__rating_detail: ($) => $.other, __rating_detail:",
        ),
      ),
      choiceTest(
        "locally referenced owner metadata",
        choiceFixture
          .replace(
            "export default ({ kw }) => ({",
            "export default grammar({ conflicts: ($) => [[$.rating_command]], rules: {",
          )
          .replace("});", "} });"),
      ),
      ...["rating_command:", "__rating_detail:", armSequence, armUse].map((part) =>
        choiceTest(
          `choice suppression at ${part}`,
          choiceFixture.replace(
            part,
            `\n// oxlint-disable-next-line rule-to-test/${name}\n${part}`,
          ),
        ),
      ),
    ],
    invalid: [
      choiceWarn("single choice arm inside statically wrapped command"),
      choiceWarn(
        "different choice order and inline sibling sequence",
        choiceFixture.replace(
          command,
          `seq(kw("RATE"), choice(${bare}, ${armUse}, ${siblingSequence}))`,
        ),
      ),
      choiceWarn(
        "keyword helper and multiple optional closing modifiers",
        choiceFixture
          .replace('kw("RATE", { offset: 3 })', "$._kw_rate")
          .replace("optional($.__quiet)", "optional($.__quiet), optional($.__silent)"),
      ),
    ],
  });

  const grammar = join(directory, "grammar");
  mkdirSync(join(grammar, "precedences"), { recursive: true });
  const root = join(directory, "grammar.js");
  const precedence = join(grammar, "precedences", "example.js");
  writeFileSync(root, `export default grammar({ inline: ($) => [${use}] });`);
  tester.run(name, statementPrefixBodyInline, {
    valid: [testCase("root inline metadata")],
    invalid: [],
  });
  writeFileSync(root, "export default grammar({});");
  writeFileSync(precedence, "export default ($) => [[$.prompt_for_statement, $.other]];");
  tester.run(name, statementPrefixBodyInline, {
    valid: [testCase("project precedence metadata")],
    invalid: [],
  });
  rmSync(precedence);
  writeFileSync(join(grammar, "other.js"), `export default () => ({ extra: ($) => ${use} });`);
  tester.run(name, statementPrefixBodyInline, {
    valid: [testCase("cross-file wrapper use")],
    invalid: [],
  });

  const choiceWithRootClose = choiceFixture.replace(closeDefinition, "");
  const rootRules = (options = "", closeRule = closeDefinition) =>
    `export default grammar({
      ${options}
      rules: (() => { return { ${closeRule} }; })(),
    });`;
  writeFileSync(root, rootRules());
  writeFileSync(precedence, `export default ($) => [[${siblingUse}, $.other]];`);
  tester.run(name, statementPrefixBodyInline, {
    valid: [],
    invalid: [
      choiceWarn(
        "root defines the shared close, and precedence owns the sibling",
        choiceWithRootClose,
      ),
    ],
  });
  writeFileSync(root, rootRules(`inline: ($) => [${armUse}],`));
  tester.run(name, statementPrefixBodyInline, {
    valid: [choiceTest("root inline metadata blocks the arm", choiceWithRootClose)],
    invalid: [],
  });
  writeFileSync(root, rootRules("conflicts: ($) => [[$.rating_command]],"));
  tester.run(name, statementPrefixBodyInline, {
    valid: [choiceTest("root conflicts block the owner", choiceWithRootClose)],
    invalid: [],
  });
  writeFileSync(root, rootRules("", closeDefinition.replace("optional($.__quiet)", "$.__quiet")));
  tester.run(name, statementPrefixBodyInline, {
    valid: [choiceTest("root closing modifier is required", choiceWithRootClose)],
    invalid: [],
  });
  writeFileSync(root, rootRules("", `${closeDefinition} ${closeDefinition}`));
  tester.run(name, statementPrefixBodyInline, {
    valid: [choiceTest("duplicate root close", choiceWithRootClose)],
    invalid: [],
  });
  writeFileSync(root, rootRules());
  writeFileSync(precedence, `export default ($) => [[${armUse}, $.other]];`);
  tester.run(name, statementPrefixBodyInline, {
    valid: [choiceTest("project precedence blocks the target arm", choiceWithRootClose)],
    invalid: [],
  });
} finally {
  rmSync(directory, { recursive: true, force: true });
}
