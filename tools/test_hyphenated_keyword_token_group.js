import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { hyphenatedKeywordTokenGroup } from "../oxlint/index.js";

const rule = "hyphenated-keyword-token-group";
const suppression = `// oxlint-disable-next-line rule-to-test/${rule}`;
const privateRule = "__delivery_modes";
const spellings =
  '["BY-TRAIN", "BY-BOAT", "BY-ROAD", "BY-AIR", "BY-BICYCLE", "BY-ELEVATOR", "WALK"]';
const options = '{ precedence: "preferred", alias: false }';
const mapping = `MODES.map((mode) => kw(mode, ${options}))`;
const choice = `choice(...${mapping})`;
const source = "$.__delivery_modes";
const use = `alias(${source}, $.transport)`;
const before = `
const MODES = ${spellings};
export default ({ kw }) => ({
  __delivery_modes: ($) => ${choice},
  dispatch: ($) => field("mode", ${use}),
});`;
const directory = mkdtempSync(join(tmpdir(), "hyphenated-keyword-token-group-"));
const fixture = (name, code = before) => ({
  name,
  code,
  cwd: directory,
  filename: join(directory, "grammar", "routes.js"),
});
const expected = { message: /maps 6 hyphenated full spellings.*named alias transport/ };

try {
  mkdirSync(join(directory, "grammar", "precedences"), { recursive: true });
  writeFileSync(
    join(directory, "grammar.js"),
    "export default grammar({ inline: ($) => [$.__inlined_modes], supertypes: ($) => [$.__super_modes] });",
  );
  writeFileSync(
    join(directory, "grammar", "precedences", "routes.js"),
    "export default ($) => [[$.__precedence_modes, $.transport]];",
  );
  writeFileSync(
    join(directory, "grammar", "extern.js"),
    "export default () => ({ use: ($) => $.__external_modes });",
  );
  new RuleTester().run(rule, hyphenatedKeywordTokenGroup, {
    valid: [
      fixture("no hyphenated subset", before.replaceAll("BY-", "")),
      fixture("no separate spellings", before.replace('"WALK"', '"BY-FOOT"')),
      fixture("small subset", before.replace('"BY-TRAIN"', '"TRAIN"')),
      fixture("case-insensitive duplicate", before.replace('"BY-TRAIN"', '"by-boat"')),
      fixture("regexp metacharacter", before.replace('"BY-TRAIN"', '"BY-TRAIN?"')),
      fixture("array hole", before.replace('"BY-TRAIN"', "")),
      fixture("nonliteral array entry", before.replace('"BY-TRAIN"', "anotherWord")),
      fixture("array spread", before.replace('"BY-TRAIN"', "...otherWords")),
      fixture("computed array", before.replace(spellings, "loadModes()")),
      fixture(
        "imported array",
        before.replace(`const MODES = ${spellings};`, 'import { MODES } from "./modes.js";'),
      ),
      fixture("mutable declaration", before.replace("const MODES", "let MODES")),
      fixture("exported array", before.replace("const MODES", "export const MODES")),
      fixture(
        "array mutation",
        before.replace("export default", 'MODES.push("OTHER");\nexport default'),
      ),
      fixture("array escape", before.replace("export default", "register(MODES);\nexport default")),
      fixture("shadowed array provenance", before.replace("({ kw })", "({ kw, MODES })")),
      fixture(
        "shadowed keyword",
        before.replace("export default ({ kw })", "const kw = externalBuilder;\nexport default ()"),
      ),
      fixture(
        "shadowed choice",
        `const choice = pickFirst;
${before}`,
      ),
      fixture(
        "shadowed alias",
        `const alias = renameToken;
${before}`,
      ),
      fixture(
        "shadowed field",
        `const field = attachField;
${before}`,
      ),
      fixture("async keyword mapping", before.replace("(mode) =>", "async (mode) =>")),
      fixture(
        "mapped abbreviation",
        before.replace(options, '{ ...options, precedence: "preferred", alias: false }'),
      ),
      fixture(
        "explicit abbreviation offset",
        before.replace(options, '{ offset: 3, precedence: "preferred", alias: false }'),
      ),
      fixture("no explicit priority", before.replace(options, "{ alias: false }")),
      fixture("varying priority", before.replace('"preferred"', 'mode.includes("-") ? "a" : "b"')),
      fixture("per-token alias", before.replace("alias: false", "alias: true")),
      fixture("computed options", before.replace("alias: false", '["alias"]: false')),
      fixture("modified full spelling", before.replace("kw(mode,", "kw(mode.trim(),")),
      fixture("different array iteration", before.replace("MODES.map", "MODES.flatMap")),
      fixture("mixed choice body", before.replace(choice, `choice($.name, ...${mapping})`)),
      fixture("removed alias", before.replace(use, source)),
      fixture("anonymous alias", before.replace("$.transport", '"transport"')),
      fixture("hidden alias", before.replace("$.transport", "$._transport")),
      fixture("alias target use", before.replace(use, `alias($.transport, ${source})`)),
      fixture("nested alias", before.replace(use, `alias(${use}, $.destination)`)),
      fixture("lexical use", before.replace(use, `token.immediate(${use})`)),
      fixture("dynamic precedence use", before.replace(use, `prec.dynamic(1, ${use})`)),
      fixture(
        "field inside alias",
        before.replace(use, `alias(field("mode", ${source}), $.transport)`),
      ),
      fixture("computed dynamic use", before.replace(source, "$[symbol]")),
      fixture("computed second use", before.replace(use, `choice(${use}, $["${privateRule}"])`)),
      fixture(
        "second use with different alias",
        before.replace(use, `choice(${use}, alias(${source}, $.location))`),
      ),
      fixture(
        "metadata in the current module",
        `${before}\nexport const inline = ($) => [${source}];`,
      ),
      ...["__inlined_modes", "__super_modes", "__precedence_modes", "__external_modes"].map(
        (name) => fixture(name, before.replaceAll(privateRule, name)),
      ),
      fixture(
        "suppressed rule",
        before.replace(`${privateRule}: ($)`, `${suppression}\n  ${privateRule}: ($)`),
      ),
      fixture("suppressed choice", before.replace(choice, `\n    ${suppression}\n    ${choice}`)),
      fixture("suppressed alias", before.replace(use, `\n    ${suppression}\n    ${use}\n  `)),
    ],
    invalid: [
      { ...fixture("static mixed family used under a named alias"), errors: [expected] },
      {
        ...fixture(
          "different names and option order in a precedence-wrapped alias",
          before
            .replaceAll(privateRule, "__connection_type")
            .replaceAll("MODES", "CONNECTIONS")
            .replaceAll("mode", "connection")
            .replace(options, '{ alias: false, precedence: "reserved" }')
            .replace(
              use.replace(privateRule, "__connection_type"),
              "prec.right(alias($.__connection_type, $.transport))",
            ),
        ),
        errors: [expected],
      },
    ],
  });
} finally {
  rmSync(directory, { recursive: true, force: true });
}
