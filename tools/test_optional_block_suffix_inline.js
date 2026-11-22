import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { singleUseSequence } from "../oxlint/index.js";

const use = "$.__canvas_body";
const suffix = "seq(optional($._decorations), optional($.__canvas_grid), $.contents)";
const owner = `seq(kw("CANVAS"), $.name, ${use})`;
const rules = `{
  canvas: ($) => seq($.__canvas_panel, "close"),
  __canvas_panel: ($) => ${owner},
  __canvas_body: ($) => ${suffix},
  __canvas_grid: ($) => seq("using", alias("grid", $.grid)),
}`;
const modular = `export default ({ kw }) => (${rules});`;
const standalone = (metadata = "") => `export default grammar({ ${metadata} rules: ${rules} });`;
const directory = mkdtempSync(join(tmpdir(), "tree-sitter-block-suffix-"));
const fixture = (name, code = modular, filename = join(directory, "syntax", "canvas.js")) => ({
  name,
  code,
  cwd: directory,
  filename,
});
const suppression = "// oxlint-disable-next-line rule-to-test/single-use-sequence";
const message = /has one direct trailing use.*Try adding .* to grammar\.inline/;

try {
  mkdirSync(join(directory, "syntax"), { recursive: true });
  mkdirSync(join(directory, "grammar", "precedences"), { recursive: true });
  writeFileSync(
    join(directory, "grammar.js"),
    `
    export default grammar({
      inline: ($) => [$.__inlined_body, $.__inlined_panel],
      conflicts: ($) => [[$.__conflicting_body]],
      supertypes: ($) => [$.__supertype_body],
      externals: ($) => [$.__external_body],
      extras: ($) => [$.__extra_body],
      word: ($) => $.__word_body,
    });
  `,
  );
  writeFileSync(
    join(directory, "grammar", "precedences", "arguments.js"),
    "export default ($) => [[$.__precedence_body, $.other]];",
  );
  writeFileSync(
    join(directory, "syntax", "remote.mjs"),
    `
    export default () => ({
      remote_user: ($) => $["__remote_body"],
      __override_body: otherBody,
    });
  `,
  );

  new RuleTester().run("single-use-sequence", singleUseSequence, {
    valid: [
      fixture("visible owner", modular.replaceAll("__canvas_panel", "panel")),
      fixture("nonfinal suffix", modular.replace(use, `${use}, "after"`)),
      fixture("field around suffix", modular.replace(use, `field("inside", ${use})`)),
      fixture("alias around suffix", modular.replace(use, `alias(${use}, $.interior)`)),
      fixture("optional around suffix", modular.replace(use, `optional(${use})`)),
      fixture("precedence around owner", modular.replace(owner, `prec.right(${owner})`)),
      fixture("lexical wrapper around owner", modular.replace(owner, `token(${owner})`)),
      fixture("two uses", modular.replace(use, `${use}, ${use}`)),
      fixture("computed second use", `${modular}\nconst extra = ($) => $["__canvas_body"];`),
      fixture("unknown computed use", `${modular}\nconst extra = ($) => $[key];`),
      fixture("opaque rule object access", `${modular}\nconst extra = ($) => expand($);`),
      fixture("required options", modular.replace("optional($._decorations)", "$._decorations")),
      fixture("named options", modular.replace("$._decorations", "$.decorations")),
      fixture("nonlocal qualifier", modular.replace("$.__canvas_grid", "$.__other_grid")),
      fixture(
        "opaque qualifier",
        modular.replace('seq("using", alias("grid", $.grid))', "clause()"),
      ),
      fixture("optional body", modular.replace("$.contents", "optional($.contents)")),
      fixture("hidden body", modular.replace("$.contents", "$._contents")),
      fixture("aliased body", modular.replace("$.contents", "alias($._contents, $.contents)")),
      fixture("field-wrapped body", modular.replace("$.contents", 'field("value", $.contents)')),
      fixture(
        "lexical body",
        modular.replace("  canvas:", '  contents: () => token("text"),\n  canvas:'),
      ),
      fixture(
        "malformed precedence around body",
        modular.replace("  canvas:", "  contents: () => prec.right(),\n  canvas:"),
      ),
      fixture(
        "same-map override",
        modular.replace("  canvas:", "  __canvas_body: other,\n  canvas:"),
      ),
      fixture("opaque map spread", modular.replace("  canvas:", "  ...otherRules,\n  canvas:")),
      fixture("computed rule key", modular.replace("  canvas:", "  [name]: other,\n  canvas:")),
      fixture("recursive inlined owner", modular.replaceAll("__canvas_panel", "__inlined_panel")),
      fixture(
        "inlined visible body",
        standalone("inline: ($) => [$.contents],"),
        join(directory, "grammar.js"),
      ),
      ...[
        "inlined",
        "conflicting",
        "supertype",
        "external",
        "extra",
        "word",
        "precedence",
        "remote",
        "override",
      ].map((name) =>
        fixture(`project use of ${name}`, modular.replaceAll("__canvas_body", `__${name}_body`)),
      ),
      fixture(
        "recursive inline qualifier",
        standalone("inline: ($) => [$.__canvas_grid, $.__canvas_panel],").replace(
          'alias("grid", $.grid)',
          "$.__canvas_panel",
        ),
        join(directory, "grammar.js"),
      ),
      fixture(
        "suppressed target",
        modular.replace("  __canvas_body:", `  ${suppression}\n  __canvas_body:`),
      ),
      fixture(
        "suppressed owner",
        modular.replace("  __canvas_panel:", `  ${suppression}\n  __canvas_panel:`),
      ),
      fixture("suppressed use", modular.replace(use, `\n    ${suppression}\n    ${use},\n  `)),
    ],
    invalid: [
      { ...fixture("trailing modular block suffix"), errors: [{ message }] },
      {
        ...fixture(
          "standalone grammar with a differently named suffix and a recursive visible block",
          standalone()
            .replaceAll("__canvas_body", "__layout_end")
            .replace("  canvas:", '  contents: ($) => seq(":", repeat($.canvas)),\n  canvas:'),
          join(directory, "grammar.js"),
        ),
        errors: [{ message }],
      },
    ],
  });
} finally {
  rmSync(directory, { recursive: true, force: true });
}
