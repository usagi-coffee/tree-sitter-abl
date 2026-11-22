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
const importedHelper = 'import { kw } from "./grammar/helpers/keywords.js";';
const channels =
  '["NORTH-ROUTE", "SOUTH-ROUTE", "WEST-ROUTE", "INNER-ZONE", "OUTER-ZONE", "DIRECT", "EMERGENCY-CIRCUIT"]';
const mappedChannels = `choice(...CHANNELS.map((channel) => kw(channel, ${options})))`;
const channelAlias = `alias(${mappedChannels}, $.transport)`;
const rootGrammar = `
${importedHelper}
const CHANNELS = ${channels};
export default grammar({
  name: "routes",
  inline: ($) => [$.shipping_channel],
  rules: {
    dispatch: ($) => field("route", $.shipping_channel),
    shipping_channel: ($) => ${channelAlias},
  },
});`;
const rootFixture = (name, code = rootGrammar) => ({
  name,
  code,
  cwd: directory,
  filename: join(directory, "grammar.js"),
});
const directExpected = {
  message: /has 2 repeated hyphenated suffixes.*named alias transport.*measured subset/,
};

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
    "export default () => ({ use: ($) => $.__external_modes, reserve: ($) => token.immediate($.docked_channel) });",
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
      rootFixture("only one recurring suffix", rootGrammar.replace("OUTER-ZONE", "OUTER-BYPASS")),
      rootFixture("only four recurring spellings", rootGrammar.replace("WEST-ROUTE", "WEST-LINE")),
      rootFixture(
        "recurring suffixes cover every spelling",
        rootGrammar.replace(', "DIRECT", "EMERGENCY-CIRCUIT"', ""),
      ),
      rootFixture(
        "duplicate insensitive spelling",
        rootGrammar.replace("WEST-ROUTE", "north-route"),
      ),
      rootFixture("escaped pattern required", rootGrammar.replace("WEST-ROUTE", "WEST-ROUTE?")),
      rootFixture("mutable root list", rootGrammar.replace("const CHANNELS", "let CHANNELS")),
      rootFixture(
        "shared root list",
        rootGrammar.replace("export default", "channelRegistry.add(CHANNELS);\nexport default"),
      ),
      rootFixture(
        "shadowed root helper",
        rootGrammar
          .replace("shipping_channel: ($) =>", "shipping_channel: ($, kw) =>")
          .replace(importedHelper, ""),
      ),
      rootFixture(
        "different imported helper",
        rootGrammar.replace("./grammar/helpers/keywords.js", "./grammar/helpers/other.js"),
      ),
      rootFixture("different imported binding", rootGrammar.replace("{ kw }", "{ other as kw }")),
      rootFixture(
        "shadowed keyword inside static root IIFE",
        rootGrammar
          .replace("rules: {", "rules: (() => { const kw = customKeyword; return {")
          .replace("  },", "  }; })(),"),
      ),
      rootFixture(
        "shadowed root grammar",
        rootGrammar.replace("export default", "const grammar = asObject;\nexport default"),
      ),
      rootFixture(
        "shadowed direct alias",
        rootGrammar.replace("export default", "const alias = rename;\nexport default"),
      ),
      rootFixture(
        "shadowed mapped choice",
        rootGrammar.replace("export default", "const choice = choose;\nexport default"),
      ),
      rootFixture(
        "direct mapped abbreviations",
        rootGrammar.replace(options, '{ precedence: "preferred", alias: false, offset: 4 }'),
      ),
      rootFixture(
        "direct raw keyword priority must be static",
        rootGrammar.replace('"preferred"', "getPriority(channel)"),
      ),
      rootFixture("anonymous direct alias", rootGrammar.replace("$.transport", '"transport"')),
      rootFixture("hidden direct alias", rootGrammar.replace("$.transport", "$._transport")),
      rootFixture("self direct alias", rootGrammar.replace("$.transport", "$.shipping_channel")),
      rootFixture(
        "field around a direct alias",
        rootGrammar.replace(channelAlias, `field("route", ${channelAlias})`),
      ),
      rootFixture(
        "field inside a direct alias",
        rootGrammar.replace(mappedChannels, `field("route", ${mappedChannels})`),
      ),
      rootFixture(
        "direct lexical wrapper",
        rootGrammar.replace(channelAlias, `token.immediate(${channelAlias})`),
      ),
      rootFixture(
        "lexically wrapped reference",
        rootGrammar.replace(
          'field("route", $.shipping_channel)',
          "token(choice($.shipping_channel))",
        ),
      ),
      rootFixture(
        "second alias around caller",
        rootGrammar.replace(
          'field("route", $.shipping_channel)',
          "alias($.shipping_channel, $.route)",
        ),
      ),
      rootFixture(
        "unknown caller wrapper",
        rootGrammar.replace('field("route", $.shipping_channel)', "custom($.shipping_channel)"),
      ),
      rootFixture(
        "lexically wrapped reference in another rule file",
        rootGrammar.replaceAll("shipping_channel", "docked_channel"),
      ),
      rootFixture(
        "used as a word token",
        rootGrammar.replace(
          "inline: ($) => [$.shipping_channel]",
          "word: ($) => $.shipping_channel",
        ),
      ),
      rootFixture(
        "used in conflicts",
        rootGrammar.replace(
          "inline: ($) => [$.shipping_channel]",
          "conflicts: ($) => [[$.shipping_channel]]",
        ),
      ),
      rootFixture(
        "direct mapping has extra alternatives",
        rootGrammar.replace("choice(...CHANNELS", "choice($.other, ...CHANNELS"),
      ),
      rootFixture(
        "duplicate owner",
        rootGrammar.replace(
          "shipping_channel: ($)",
          'shipping_channel: ($) => "different",\n    shipping_channel: ($)',
        ),
      ),
      rootFixture(
        "suppressed direct owner",
        rootGrammar.replace("shipping_channel: ($)", `${suppression}\n    shipping_channel: ($)`),
      ),
      rootFixture(
        "suppressed mapped choice beneath the alias",
        rootGrammar.replace(
          channelAlias,
          `alias(\n      ${suppression}\n      ${mappedChannels},\n      $.transport\n    )`,
        ),
      ),
      fixture("same direct expression outside the root grammar", rootGrammar),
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
      {
        ...rootFixture("named root alias with a retained inline entry and field use"),
        errors: [directExpected],
      },
      {
        ...rootFixture(
          "renamed root rules within an IIFE",
          rootGrammar
            .replaceAll("CHANNELS", "LINES")
            .replaceAll("shipping_channel", "corridor")
            .replaceAll("ROUTE", "LINE")
            .replaceAll("ZONE", "DISTRICT")
            .replace("rules: {", "rules: (() => { return {")
            .replace("  },", "  }; })(),")
            .replace(options, '{ alias: false, precedence: "reserved" }'),
        ),
        errors: [directExpected],
      },
    ],
  });
} finally {
  rmSync(directory, { recursive: true, force: true });
}
