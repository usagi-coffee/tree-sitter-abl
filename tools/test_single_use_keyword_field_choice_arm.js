import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { singleUseKeywordFieldChoiceArm } from "../oxlint/index.js";

const ruleId = "single-use-keyword-field-choice-arm";
const directory = mkdtempSync(join(tmpdir(), "abl-keyword-field-choice-arm-"));
const modules = join(directory, "grammar");
const definition = join(modules, "caption.js");
const caller = join(modules, "section.js");
const other = join(modules, "other.js");
const root = join(directory, "grammar.js");
const declaration =
  '__caption: ($) => seq(kw("CAPTION", { offset: 3 }), field("caption", $.text)),';
const moduleSource = (properties) => `export default ({ kw }) => ({ ${properties} });`;
const choice = "choice($.note, $.__caption, $.credit)";
const repetition = `repeat1(${choice})`;
const tail = `choice(seq(${repetition}, $.stop), $.fallback)`;
const tailUse = "seq($.heading, optional($._section_tail))";
const callerSource = (tailBody = tail, ownerBody = tailUse) =>
  moduleSource(`
    _section_tail: ($) => ${tailBody},
    _section: ($) => ${ownerBody},
  `);
const roots = (metadata = "") =>
  `export default grammar({ ${metadata} rules: { document: ($) => $._section } });`;
const fixture = (name, properties = declaration) => ({
  name,
  cwd: directory,
  filename: definition,
  code: moduleSource(properties),
});
const warning = (name, properties) => ({
  ...fixture(name, properties),
  errors: [
    { message: /__caption is a private keyword-plus-field sequence.*optional _section_tail/ },
  ],
});
const run = (valid, invalid = []) =>
  new RuleTester().run(ruleId, singleUseKeywordFieldChoiceArm, { valid, invalid });

try {
  mkdirSync(modules);
  writeFileSync(root, roots());
  writeFileSync(caller, callerSource());
  run(
    [
      fixture("public name", declaration.replace("__caption", "caption")),
      fixture("shared name", declaration.replace("__caption", "_caption")),
      fixture("nonstatic keyword", declaration.replace('"CAPTION"', "captionKey")),
      fixture("dynamic keyword options", declaration.replace("{ offset: 3 }", "keywordOptions")),
      fixture("dynamic field label", declaration.replace('"caption"', "fieldLabel")),
      fixture("hidden field value", declaration.replace("$.text", "$._text")),
      fixture("compound field value", declaration.replace("$.text", "choice($.line, $.quote)")),
      fixture("aliased field value", declaration.replace("$.text", "alias($.line, $.text)")),
      fixture("second local reference", declaration + " footer: ($) => $.__caption,"),
      fixture("dynamic local reference", declaration + " footer: ($) => $[selection],"),
      fixture("duplicate definition", declaration + declaration),
      fixture(
        "computed duplicate definition",
        declaration + declaration.replace("__caption:", '["__caption"]:'),
      ),
      fixture(
        "suppressed definition",
        `\n// oxlint-disable-next-line rule-to-test/${ruleId}\n${declaration}`,
      ),
      fixture(
        "suppressed field",
        declaration.replace(
          'field("caption"',
          `\n// oxlint-disable-next-line rule-to-test/${ruleId}\nfield("caption"`,
        ),
      ),
    ],
    [
      warning("one choice arm in a shared optional tail"),
      warning(
        "unrelated suppression belongs to a different lint rule",
        `\n// oxlint-disable-next-line rule-to-test/shared-sequence\n${declaration}`,
      ),
    ],
  );

  writeFileSync(caller, callerSource(tail.replace("$.note", "token(/[{]/)")));
  run([], [warning("regex in another alternative")]);

  writeFileSync(
    caller,
    callerSource(
      tail.replace("$.note", `\n// oxlint-disable-next-line rule-to-test/${ruleId}\n$.note\n`),
    ),
  );
  run([], [warning("suppression on another alternative")]);

  writeFileSync(caller, callerSource(tail.replace("repeat1(", "repeat(")));
  run([], [warning("repeat also qualifies")]);

  for (const [name, body] of [
    ["aliased direct alternative", tail.replace("$.__caption", "alias($.__caption, $.caption)")],
    ["aliased repetition", tail.replace(repetition, `alias(${repetition}, $.options)`)],
    ["lexical repetition", tail.replace(repetition, `token.immediate(${repetition})`)],
    ["field-owned repetition", tail.replace(repetition, `field("options", ${repetition})`)],
    ["computed arm", tail.replace("$.__caption", '$["__caption"]')],
    ["optional member arm", tail.replace("$.__caption", "$?.__caption")],
    ["expression rather than direct arm", tail.replace("$.__caption", "$.__caption || $.text")],
    ["missing repetition", tail.replace(repetition, choice)],
    ["one branch with a trailing comma", tail.replace(choice, "choice($.__caption,)")],
    ["private tail", tail],
    [
      "suppressed external choice arm",
      tail.replace(
        "$.__caption",
        `\n// oxlint-disable-next-line rule-to-test/${ruleId}, rule-to-test/shared-sequence\n$.__caption`,
      ),
    ],
  ]) {
    const source = callerSource(body);
    writeFileSync(
      caller,
      name === "private tail" ? source.replaceAll("_section_tail", "__section_tail") : source,
    );
    run([fixture(name)]);
  }
  writeFileSync(
    caller,
    callerSource(tail, tailUse.replace("optional($._section_tail)", "$._section_tail")),
  );
  run([fixture("tail with a required reference")]);
  writeFileSync(caller, callerSource(tail, `alias(${tailUse}, $.section)`));
  run([fixture("optional tail in aliased caller")]);
  writeFileSync(caller, callerSource());

  for (const metadata of [
    "inline",
    "conflicts",
    "supertypes",
    "externals",
    "extras",
    "word",
    "reserved",
  ]) {
    writeFileSync(root, roots(`${metadata}: ($) => [$.__caption],`));
    run([fixture(`candidate in ${metadata}`)]);
    writeFileSync(root, roots(`${metadata}: ($) => [$._section_tail],`));
    run([fixture(`tail in ${metadata}`)]);
  }
  writeFileSync(root, roots());
  for (const [name, properties] of [
    ["duplicate cross-file reference", "footer: ($) => $.__caption,"],
    ["computed cross-file reference", 'footer: ($) => $["__caption"],'],
    ["dynamic cross-file reference", "footer: ($) => $[selected],"],
    ["duplicate cross-file definition", declaration],
    ["alias target elsewhere", "footer: ($) => alias($.text, $.__caption),"],
    ["indirect recursion through a visible leaf", "text: ($) => $._section,"],
  ]) {
    writeFileSync(other, moduleSource(properties));
    run([fixture(name)]);
  }

  writeFileSync(other, "export default ($) => [[$.__caption, $.document]];");
  run([fixture("precedence module reference")]);
  writeFileSync(other, 'const text = "$.__caption"; // $.__caption');
  run([], [warning("comments and strings contain no symbol uses")]);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
