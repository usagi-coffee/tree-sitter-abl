import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RuleTester } from "oxlint/plugins-dev";
import { precedenceSequenceOwnerReuse } from "../oxlint/index.js";

const directory = mkdtempSync(join(tmpdir(), "abl-precedence-sequence-owner-"));
const id = "precedence-sequence-owner-reuse";
const disable = `// oxlint-disable-next-line rule-to-test/${id}\n`;
const payload = 'seq(kw("PAGES"), optional(field("count", $.integer)))';
const suffix = `optional(prec.right("binding", ${payload}))`;
const choice = `choice(
    seq(kw("PRINT"), $.document, ${suffix}),
    seq(kw("SEND"), field("recipient", $.recipient), ${suffix}),
  )`;
const rules = `
  entry: ($) => seq($.__dispatch, "."),
  summary: ($) => seq($.document, optional($.__pages)),
  __pages: ($) => ${payload},
  __dispatch: ($) => ${choice},
`;
const source = `export default grammar({ rules: {${rules}} });`;
const fixture = (name, code = source, filename = "grammar.js", cwd = directory) => ({
  name,
  code,
  cwd,
  filename: join(cwd, filename),
});
const errors = [
  {
    message:
      /__dispatch repeats the same sequence under two identical named precedence wrappers.*both sequence payloads with \$\.__pages.*each optional and precedence wrapper, existing uses, and conflicts/,
    line: 5,
  },
];
const diagnostic = (name, code = source) => ({
  ...fixture(name, code),
  errors: [{ message: errors[0].message }],
});
const withMetadata = (property) => source.replace("grammar({", `grammar({ ${property},`);
const after = source.replaceAll(suffix, 'optional(prec.right("binding", $.__pages))');

try {
  new RuleTester().run(id, precedenceSequenceOwnerReuse, {
    valid: [
      fixture("payloads already use the retained rule", after),
      fixture("different precedence names", source.replace('"binding"', '"lower"')),
      fixture("different associativity", source.replace("prec.right", "prec.left")),
      fixture("dynamic precedence", source.replaceAll('"binding"', "level")),
      fixture("numeric precedence", source.replaceAll('"binding"', "1")),
      fixture("different field name", source.replace('"count"', '"amount"')),
      fixture(
        "different keyword options",
        source.replace('kw("PAGES")', 'kw("PAGES", { offset: 4 })'),
      ),
      fixture("different value symbol", source.replace("$.integer", "$.number")),
      fixture("different optionality", source.replace(suffix, suffix.slice(9, -1))),
      fixture(
        "payload wraps a named alias",
        source.replaceAll("$.integer", "alias($.integer, $.count)"),
      ),
      fixture(
        "branch suffix wraps a named alias",
        source.replace(suffix, `alias(${suffix}, $.pages)`),
      ),
      fixture(
        "aliased owner reference",
        source.replace("$.__dispatch", "alias($.__dispatch, $.dispatch)"),
      ),
      fixture(
        "aliased provider reference",
        source.replace("$.__pages", "alias($.__pages, $.pages)"),
      ),
      fixture(
        "owner used in a lexical rule",
        source.replace('seq($.__dispatch, ".")', "token($.__dispatch)"),
      ),
      fixture(
        "provider used in an immediate token",
        source.replace("optional($.__pages)", "token.immediate($.__pages)"),
      ),
      fixture(
        "provider used under a field",
        source.replace("optional($.__pages)", 'field("pages", $.__pages)'),
      ),
      fixture("no retained use", source.replace("optional($.__pages)", "optional($.unrelated)")),
      fixture("public provider", source.replaceAll("__pages", "pages")),
      fixture("shared provider", source.replaceAll("__pages", "_pages")),
      fixture("public choice owner", source.replaceAll("__dispatch", "dispatch")),
      fixture(
        "different rule map",
        source.replace(`__pages: ($) => ${payload},`, "") +
          `\nconst other = { __pages: ($) => ${payload} };`,
      ),
      fixture(
        "multiple exact providers",
        source.replace("__pages:", `__copies: ($) => ${payload}, __pages:`),
      ),
      fixture(
        "suppressed exact provider is still ambiguous",
        source.replace("__pages:", `\n${disable}__copies: ($) => ${payload},\n__pages:`),
      ),
      fixture("computed provider reference", source.replace("$.__pages", '$["__pages"]')),
      fixture("dynamic grammar reference", source + "\nconst use = ($) => $[name];"),
      fixture(
        "provider reaches owner",
        source.replace("__pages:", "integer: ($) => $.__dispatch, __pages:"),
      ),
      fixture(
        "provider already recursive",
        source.replace("__pages:", "integer: ($) => $.__pages, __pages:"),
      ),
      fixture("non-singleton conflict", withMetadata("conflicts: ($) => [[$.__pages, $.other]]")),
      fixture(
        "computed conflict group",
        withMetadata("conflicts: ($) => [[$.__pages].concat($.other)]"),
      ),
      fixture(
        "computed conflicts list",
        withMetadata("conflicts: ($) => [[$.__pages]].concat(other)"),
      ),
      fixture("owner conflict", withMetadata("conflicts: ($) => [[$.__dispatch]]")),
      fixture("word identity", withMetadata("word: ($) => $.__pages")),
      ...["inline", "precedences", "supertypes", "externals", "extras", "reserved"].map(
        (property) =>
          fixture(`provider in ${property}`, withMetadata(`${property}: ($) => [$.__pages]`)),
      ),
      ...["__dispatch:", "__pages:", suffix, suffix.slice(9, -1), payload].map((part) =>
        fixture(`suppression at ${part}`, source.replace(part, `\n${disable}${part}`)),
      ),
    ],
    invalid: [
      { ...fixture("two named precedence payloads use one retained local sequence"), errors },
      diagnostic("left associativity", source.replaceAll("prec.right", "prec.left")),
      diagnostic("existing singleton conflict", withMetadata("conflicts: ($) => [[$.__pages,]]")),
      diagnostic(
        "whitespace and call trailing commas",
        source.replace(
          payload,
          'seq(kw("PAGES",), /* comment */ optional(field("count", $.integer,),),)',
        ),
      ),
      diagnostic(
        "unrelated suppression",
        source.replace("__pages:", "\n// oxlint-disable-next-line unrelated/rule\n__pages:"),
      ),
    ],
  });

  mkdirSync(join(directory, "grammar", "precedences"), { recursive: true });
  const root = join(directory, "grammar.js");
  const precedence = join(directory, "grammar", "precedences", "elsewhere.js");
  const module = `export default ({ kw }) => ({${rules}});`;
  const moduleFixture = (name, code = module) => fixture(name, code, "grammar/example.js");
  writeFileSync(root, "export default grammar({ conflicts: ($) => [[$.__pages]], rules: {} });");
  new RuleTester().run(id, precedenceSequenceOwnerReuse, {
    valid: [],
    invalid: [{ ...moduleFixture("singleton conflict in root grammar"), errors }],
  });
  writeFileSync(root, "export default grammar({ inline: ($) => [$.__pages], rules: {} });");
  new RuleTester().run(id, precedenceSequenceOwnerReuse, {
    valid: [moduleFixture("inline provider in root grammar")],
    invalid: [],
  });
  writeFileSync(root, "export default grammar({ rules: {} });");
  writeFileSync(precedence, "export default ($) => [[$.__pages, $.other]];");
  new RuleTester().run(id, precedenceSequenceOwnerReuse, {
    valid: [moduleFixture("provider in another module's precedence group")],
    invalid: [],
  });
  rmSync(precedence);
  writeFileSync(join(directory, "grammar", "elsewhere.js"), module);
  new RuleTester().run(id, precedenceSequenceOwnerReuse, {
    valid: [
      moduleFixture(
        "provider definition in another module",
        module.replace(`__pages: ($) => ${payload},`, ""),
      ),
      moduleFixture("same provider defined in another module"),
    ],
    invalid: [],
  });
} finally {
  rmSync(directory, { recursive: true, force: true });
}
