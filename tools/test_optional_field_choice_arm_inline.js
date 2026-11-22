import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { optionalFieldChoiceArmInline } from "../oxlint/index.js";

const id = "optional-field-choice-arm-inline";
const cwd = mkdtempSync(join(tmpdir(), "optional-field-choice-arm-inline-"));
const grammar = join(cwd, "grammar");
const root = join(cwd, "grammar.js");
const filename = join(grammar, "transfer.js");
const external = join(grammar, "bridge.js");
const disable = `// oxlint-disable-next-line rule-to-test/${id}`;
const use = "$.__transfer_archive";
const field = 'field("destination", $.path)';
const flag = 'optional(alias(kw("OVERWRITE"), $.overwrite))';
const group = `optional(seq(${field}, ${flag}))`;
const arm = `seq(kw("ARCHIVE"), ${group})`;
const inner = `choice(${use}, $.__transfer_folder)`;
const trailer = "optional($._confirmation)";
const branch = `seq(${inner}, ${trailer})`;
const outer = `choice(${branch}, $.__transfer_device)`;
const moduleSource = (rules) => `export default ({ kw }) => ({\n  ${rules}\n});`;
const code = moduleSource(`transfer: ($) => seq("TRANSFER", $.__transfer_body, "."),
  __transfer_body: ($) => ${outer},
  __transfer_archive: ($) => ${arm},
  __transfer_folder: ($) => seq("FOLDER", $.path),
  __transfer_device: ($) => seq("DEVICE", $.path),
  path: ($) => /[a-z]+/,`);
const rootSource = (metadata = "") => `export default grammar({
  ${metadata}
  rules: { _confirmation: ($) => alias("CONFIRM", $.confirmation) }
});`;
const fixture = (name, source = code) => ({ name, code: source, cwd, filename });
const warning = (name, source) => ({
  ...fixture(name, source),
  errors: [
    {
      message:
        /__transfer_archive has one bare arm in the required choice in __transfer_body.*shared optional trailer.*grammar\.inline/,
    },
  ],
});
const test = (valid, invalid = []) =>
  new RuleTester().run(id, optionalFieldChoiceArmInline, { valid, invalid });

try {
  mkdirSync(join(grammar, "precedences"), { recursive: true });
  writeFileSync(root, rootSource());
  test(
    [
      fixture("already expanded", code.replace(use, arm)),
      fixture("missing outer choice", code.replace(outer, branch)),
      fixture("missing inner choice", code.replace(inner, use)),
      fixture("missing trailer", code.replace(branch, inner)),
      fixture("trailer before choice", code.replace(branch, `seq(${trailer}, ${inner})`)),
      fixture("required trailer", code.replace(trailer, "$._confirmation")),
      fixture("public trailer", code.replace(trailer, "optional($.path)")),
      fixture("nullable sibling", code.replace("$.__transfer_folder)", "optional($.path))")),
      fixture("optional outer arm", code.replace(outer, `choice(optional(${branch}), $.path)`)),
      fixture("computed arm", code.replace(use, '$["__transfer_archive"]')),
      fixture("optional access", code.replace(use, "$?.__transfer_archive")),
      fixture("two choice uses", code.replace(inner, `choice(${use}, ${use})`)),
      fixture(
        "direct recursion",
        code.replace(field, 'field("destination", $.__transfer_archive)'),
      ),
      fixture("indirect recursion", code.replace("/[a-z]+/", "$.__transfer_body")),
      fixture("public helper", code.replaceAll("__transfer_archive", "transfer_archive")),
      fixture("shared helper", code.replaceAll("__transfer_archive", "_transfer_archive")),
      fixture("dynamic use", `${code}\nconst route = ($) => $[name];`),
      fixture("passed rule object", `${code}\nconst route = ($) => helper($);`),
      fixture("spread rule map", code.replace("  transfer:", "  ...other,\n  transfer:")),
      fixture(
        "same-file duplicate",
        code.replace("  path:", '  __transfer_archive: ($) => "DUPLICATE",\n  path:'),
      ),
      ...[
        `alias(${use}, $.archive)`,
        `field("archive", ${use})`,
        `token(${use})`,
        `token.immediate(${use})`,
        `prec.right(${use})`,
        `optional(${use})`,
      ].map((wrapped) => fixture(wrapped, code.replace(use, wrapped))),
      ...[
        [outer, `alias(${outer}, $.body)`],
        [branch, `field("branch", ${branch})`],
        [inner, `token(${inner})`],
        ['kw("ARCHIVE")', "kw(word)"],
        ['kw("ARCHIVE")', 'optional(kw("ARCHIVE"))'],
        [group, `seq(${field}, ${flag})`],
        [field, "$.path"],
        [field, 'field("", $.path)'],
        [field, 'field("destination", optional($.path))'],
        [flag, 'optional(kw("OVERWRITE"))'],
        [flag, 'alias(kw("OVERWRITE"), $.overwrite)'],
        ["$.overwrite", "$._overwrite"],
        [flag, `${flag}, optional($.path)`],
      ].map(([before, after]) => fixture(after, code.replace(before, after))),
      ...[
        "__transfer_archive:",
        arm,
        field,
        flag,
        "__transfer_body:",
        branch,
        inner,
        use,
        trailer,
      ].map((part) =>
        fixture(`suppressed ${part}`, code.replace(part, `\n  ${disable}\n  ${part}`)),
      ),
      fixture("file suppression", `// oxlint-disable rule-to-test/${id}\n${code}`),
    ],
    [
      warning("one bare archive arm before confirmation", code),
      warning(
        "literal opener, static flag options and different choice ordering",
        code
          .replace('kw("ARCHIVE")', '"ARCHIVE"')
          .replace('kw("OVERWRITE")', 'kw("OVERWRITE", { offset: 4 })')
          .replace(
            outer,
            `choice($.__transfer_device, ${branch.replace(inner, `choice($.__transfer_folder, ${use})`)})`,
          ),
      ),
      warning(
        "a different rule's suppression leaves the suggestion",
        code.replace(
          "__transfer_archive:",
          "// oxlint-disable-next-line rule-to-test/single-use-sequence\n__transfer_archive:",
        ),
      ),
    ],
  );

  for (const [name, metadata] of [
    ["already inlined", "inline: ($) => [$.__transfer_archive],"],
    ["inline owner", "inline: ($) => [$.__transfer_body],"],
    ["conflicts", "conflicts: ($) => [[$.__transfer_archive, $.other]],"],
    ["precedences", 'precedences: ($) => [[$["__transfer_archive"], $.other]],'],
    ["supertypes", "supertypes: ($) => [$.__transfer_archive],"],
    ["externals", "externals: ($) => [$.__transfer_archive],"],
    ["extras", "extras: ($) => [$.__transfer_archive],"],
    ["word", "word: ($) => $.__transfer_archive,"],
  ]) {
    writeFileSync(root, rootSource(metadata));
    test([fixture(name)]);
  }

  writeFileSync(root, rootSource());
  const precedence = join(grammar, "precedences", "bridge.js");
  writeFileSync(precedence, "export default ($) => [[$.__transfer_archive, $.other]];");
  test([fixture("precedence from another module")]);
  rmSync(precedence);

  for (const [name, source] of [
    ["cross-file use", moduleSource(`bridge: ($) => ${use},`)],
    ["cross-file alias", moduleSource(`bridge: ($) => alias("COPY", ${use}),`)],
    ["cross-file duplicate", moduleSource('__transfer_archive: ($) => "OTHER",')],
    ["cross-file cycle", moduleSource(`remote: ($) => ${use},`)],
  ]) {
    writeFileSync(external, source);
    test([
      fixture(name, name === "cross-file cycle" ? code.replace("/[a-z]+/", "$.remote") : code),
    ]);
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
