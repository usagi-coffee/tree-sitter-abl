import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { nestedOptionalTailChoiceInline } from "../oxlint/index.js";

const ruleId = "nested-optional-tail-choice-inline";
const use = "$.__canvas_after_region";
const source = "$.__canvas_grid_overlay";
const namedAlias = `alias(${source}, $.grid_overlay)`;
const outerChoice = `choice(seq($.region, optional(${use})), ${use})`;
const innerChoice = `choice(seq($.layer, optional(${namedAlias})), ${namedAlias})`;
const sourceBody = 'seq("SHOW", $.grid_style)';
const multilineInner = `choice(
      seq($.layer, optional(${namedAlias})),
      ${namedAlias},
    )`;
const rules = `{
  canvas: ($) => seq(kw("CANVAS"), optional($.__canvas_tail)),
  __canvas_tail: ($) =>
    ${outerChoice},
  __canvas_after_region: ($) =>
    ${multilineInner},
  __canvas_grid_overlay: ($) => ${sourceBody},
}`;
const before = `export default ({ kw }) => (${rules});`;
const suppression = `// oxlint-disable-next-line rule-to-test/${ruleId}`;
const directory = mkdtempSync(join(tmpdir(), "abl-nested-optional-tail-"));
const fixture = (name, code = before) => ({
  name,
  code,
  cwd: directory,
  filename: join(directory, "grammar", "canvas.js"),
});
const message =
  /__canvas_after_region is the optional and bare continuation of __canvas_tail.*grammar\.inline/;

try {
  mkdirSync(join(directory, "grammar", "precedences"), { recursive: true });
  writeFileSync(
    join(directory, "grammar.js"),
    `export default grammar({
      inline: ($) => [$.__banner_after_region],
      conflicts: ($) => [[$.__pane_after_region, $.unknown], [$.__canvas_grid_overlay, $.layer]],
      supertypes: ($) => [$.__window_after_region],
      externals: ($) => [$.__icon_after_region],
      extras: ($) => [$.__diagram_after_region],
      word: ($) => $.__document_after_region,
    });`,
  );
  writeFileSync(
    join(directory, "grammar", "precedences", "canvas.js"),
    "export default ($) => [[$.__widget_tail, $.unknown]];",
  );
  writeFileSync(
    join(directory, "grammar", "external.js"),
    `export default () => ({
      external: ($) => $.__preview_after_region,
      external_alias: ($) => alias($["__editor_after_region"], $.editor),
      __form_grid_overlay: ($) => seq("OTHER", $.grid_style),
    });`,
  );

  new RuleTester().run(ruleId, nestedOptionalTailChoiceInline, {
    valid: [
      ...["banner", "pane", "window", "icon", "diagram", "document", "widget"].map((name) =>
        fixture(`grammar metadata for ${name}`, before.replaceAll("canvas", name)),
      ),
      ...["preview", "editor", "form"].map((name) =>
        fixture(
          `cross-module reference or override for ${name}`,
          before.replaceAll("canvas", name),
        ),
      ),
      fixture(
        "already inline in the root",
        `export default grammar({
        inline: ($) => [${use}],
        rules: ${rules},
      });`,
      ),
      fixture("required outer tail", before.replace(`optional(${use})`, use)),
      fixture("different outer tails", before.replace(`optional(${use})`, "optional($.__other)")),
      fixture(
        "reversed outer alternatives",
        before.replace(outerChoice, `choice(${use}, seq($.region, optional(${use})))`),
      ),
      fixture(
        "field-wrapped outer use",
        before.replace(`optional(${use})`, `optional(field("tail", ${use}))`),
      ),
      fixture(
        "aliased outer use",
        before.replace(`optional(${use})`, `optional(alias(${use}, $.visible_tail))`),
      ),
      fixture(
        "lexical wrapper on continuation",
        before.replace(multilineInner, `token(${innerChoice})`),
      ),
      fixture(
        "field wrapper on inner head",
        before.replace("seq($.layer,", 'seq(field("layer", $.layer),'),
      ),
      fixture("direct keyword aliases", before.replaceAll(source, 'kw("GRID")')),
      fixture("direct lexical aliases", before.replaceAll(source, 'token("GRID")')),
      fixture("private lexical alias source", before.replace(sourceBody, 'token("GRID")')),
      fixture("private forwarding alias source", before.replace(sourceBody, "$.grid_style")),
      fixture("anonymous alias target", before.replaceAll("$.grid_overlay", '"grid"')),
      fixture("hidden alias target", before.replaceAll("$.grid_overlay", "$._grid_overlay")),
      fixture(
        "different inner alias targets",
        before.replace("optional(" + namedAlias, `optional(alias(${source}, $.other)`),
      ),
      fixture(
        "missing local alias source",
        before.replace(`  __canvas_grid_overlay: ($) => ${sourceBody},\n`, ""),
      ),
      fixture(
        "third direct use",
        before.replace("  canvas:", `  extra: ($) => ${use},\n  canvas:`),
      ),
      fixture(
        "third computed use",
        before.replace("  canvas:", '  extra: ($) => $["__canvas_after_region"],\n  canvas:'),
      ),
      fixture(
        "unknown computed use",
        before.replace("  canvas:", "  extra: ($) => $[name],\n  canvas:"),
      ),
      fixture(
        "spread can override a rule",
        before.replace("  canvas:", "  ...extraRules,\n  canvas:"),
      ),
      fixture(
        "ordinary property overrides a rule",
        before.replace("  canvas:", "  __canvas_after_region: otherRule,\n  canvas:"),
      ),
      fixture(
        "definition outside the owner map",
        before.replace(`  __canvas_grid_overlay: ($) => ${sourceBody},\n`, "") +
          `\nconst other = { rules: { __canvas_grid_overlay: ($) => ${sourceBody} } };`,
      ),
      fixture(
        "indirect recursion through alias source",
        before.replace("$.grid_style", "$.canvas"),
      ),
      fixture(
        "indirect recursion through inner head",
        before.replace("  canvas:", "  layer: ($) => $.canvas,\n  canvas:"),
      ),
      fixture(
        "inner choice uses its own rule as the alias source",
        before.replaceAll(`alias(${source},`, `alias(${use},`),
      ),
      fixture(
        "continuation is in same-file metadata",
        `${before}\nconst metadata = ($) => [${use}];`,
      ),
      ...[
        "  __canvas_tail:",
        "  __canvas_after_region:",
        "      seq($.layer,",
        `      ${namedAlias},`,
      ].map((construct) =>
        fixture(
          `suppression at ${construct.trim()}`,
          before.replace(construct, `${suppression}\n${construct}`),
        ),
      ),
    ],
    invalid: [
      { ...fixture("optional and bare private continuation"), errors: [{ message }] },
      {
        ...fixture(
          "other rule suppression on the owner",
          before.replace(
            "  __canvas_tail:",
            "  // oxlint-disable-next-line rule-to-test/optional-tail-choice-collapse\n  __canvas_tail:",
          ),
        ),
        errors: [{ message }],
      },
    ],
  });
} finally {
  rmSync(directory, { recursive: true, force: true });
}
