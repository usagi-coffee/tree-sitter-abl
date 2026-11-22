import "./test_shared_keyword_choice_subset.js";
import "./test_hyphenated_keyword_token_group.js";
import "./test_keyword_list_choice_arm.js";
import "./test_required_choice_arm_body.js";
import "./test_required_list_body_tail.js";
import "./test_optional_block_suffix_inline.js";
import "./test_single_use_option_body_inline.js";
import "./test_scoped_declaration_body_inline.js";
import "./test_literal_opener_body_boundary.js";
import "./test_shared_keyword_body_boundary.js";
import "./test_shared_keyword_inline.js";
import "./test_shared_closing_delimiter_inline.js";
import "./test_variable_keyword_body_boundary.js";
import "./test_optional_list_group.js";
import "./test_optional_selector_choice_arm.js";
import "./test_compound_body_choice_arm.js";
import "./test_optional_keyword_selector.js";
import "./test_required_keyword_field_suffix.js";
import "./test_qualified_keyword_field_branch.js";
import "./test_fixed_keyword_field_branch.js";
import "./test_optional_field_choice_branch.js";
import "./test_structured_field_choice_branch.js";
import "./test_left_recursive_option_list.js";
import "./test_nested_optional_tail_choice_inline.js";
import "./test_left_recursive_list.js";
import "./test_inline_branch_separator_boundary.js";
import "./test_single_use_choice_separator.js";
import "./test_existing_alternative_body_reuse.js";
import "./test_precedence_sequence_owner_reuse.js";
import "./test_shared_precedence_choice.js";
import "./test_statement_prefix_body_inline.js";
import "./test_single_use_field_keyword_alias_choice.js";
import "./test_shared_field_scalar_choice.js";
import "./test_required_clause_selector_extraction.js";
import "./test_value_declaration_tail_extraction.js";
import "./test_selector_frame_suffix.js";
import "./test_recursive_list_frame_suffix.js";
import "./test_keyword_optional_marker_prefix.js";
import "./test_optional_choice_prefix.js";
import "./test_optional_flag_pair.js";
import "./test_optional_numeric_pair.js";
import "./test_shared_keyword_pair_field.js";
import "./test_private_precedence_ordered_pair.js";
import "./test_precedence_lint.js";
import "./test_keyword_helper.js";
import "./test_selector_optional_head.js";
import "./test_prefixed_selector_head.js";
import "./test_private_delimited_field.js";
import "./test_optional_delimited_list_inline.js";
import "./test_right_recursive_clause.js";
import "./test_right_recursive_sort_item_inline.js";
import "./test_shared_field_optional_tail.js";
import "./test_shared_ordered_pair.js";
import "./test_private_keyword_optional_tail.js";
import "./test_parenthesized_signature_extraction.js";
import "./test_record_target_extraction.js";
import "./test_record_projection_factoring.js";
import "./test_class_end_alternative.js";
import "./test_input_output_terminal_options.js";
import "./test_output_terminal_options.js";
import "./test_form_terminal_frame_phrases.js";
import "./test_form_label_clause_extraction.js";
import "./test_sql_declare_cursor_keyword_body.js";
import "./test_open_query_indexed_reposition_branch.js";
import "./test_as_keyword_boundary.js";
import "./test_single_use_keyword_field_choice_arm.js";
import "./test_optional_field_choice_arm_inline.js";
import "./test_single_use_list_choice_arm.js";
import "./test_recursive_tail_reuse.js";
import "./test_frame_header_terminal_phrases.js";
import "./test_on_widget_tail_anywhere.js";
import "./test_triggers_terminal_end.js";
import "./test_radio_set_keyword_prefix.js";
import "./test_stream_definition_scope_reuse.js";
import "./test_stored_procedure_param_name_extraction.js";
import "./test_prompt_color_clause_extraction.js";
import "./test_persistent_run_suffix_extraction.js";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { RuleTester } from "oxlint/plugins-dev";

import {
  pairedMarkerFieldPrefix,
  keywordListHeadExtraction,
  optionalPrefixHeadExtraction,
  nestedEventHeadExtraction,
  multiUsePrivateKeywordChoiceInline,
  sharedLexicalFieldSequenceInline,
  multiUsePrivateKeywordAliasChoiceInline,
  multiUsePrivateFlagChoiceInline,
  multiUseRequiredTailChoiceInline,
  multiUsePrivateKeywordFieldInline,
  precedenceKeywordAliasInline,
  privatePrecedenceSymbolInline,
  optionalSelectorBodyInline,
  intraRuleSharedChoice,
  choiceSuffixHoist,
  precedenceOptionalMarkerHoist,
  sharedSymbolAliasChoiceInline,
  contextualInfixBoundary,
  infixChoiceInline,
  inlineDispatcherBoundary,
  inlineValuedChoiceBoundary,
  inlineLiteralChoiceBoundary,
  inlinePrecedenceValuedChoiceBoundary,
  inlineClauseChoiceBoundary,
  inlineKeywordNameBoundary,
  inlineMixedSymbolChoiceBoundary,
  inlineKeywordAliasChoiceBoundary,
  contextualScalarNameBoundary,
  contextualKeywordChoiceBoundary,
  contextualKeywordPrefixBoundary,
  contextualValuedChoiceInline,
  contextualKeywordAliasTailInline,
  standaloneFlagTailInline,
  optionalFlagChoiceExtraction,
  optionalAliasTailExtraction,
  sharedRepeatedSignature,
  leftRecursiveList,
  recursiveItemInline,
  recursiveItemExtraction,
  recursiveChoiceItemExtraction,
  optionalBlockBodyExtraction,
  nestedFieldBodyExtraction,
  optionalFlagMarkerPrefix,
  literalCompoundAliasBoundary,
  leadingKeywordFieldBoundary,
  commonSuffixHeadExtraction,
  sharedPrecedenceSequenceInline,
  sharedClosingDelimiterInline,
  sharedKeywordFieldInline,
  forwardedAliasReuse,
  aliasForwardingInline,
  inlineTargetForwarding,
  closingDelimiterHoist,
  choiceProductExtraction,
  sharedFieldMarker,
  redundantInheritedField,
  singleUseFieldSequence,
  sharedValuedFragment,
  sharedDelimiterFieldPrefix,
  sharedScopedDeclarationHead,
  sharedModifierAliasSequence,
  sharedAssignmentClause,
  shortKeywordHelperName,
  shortSharedCategoryName,
  shortPrivatePrefix,
  shortAliasedLexicalName,
  sharedDeclarationTail,
  sharedBlockClose,
  optionalRepetitionInline,
  sharedCommaContinuation,
  nullableSlotList,
  singleUseFieldChoice,
  recursiveContinuationInline,
  sharedCommaField,
  closingDelimiterWrapper,
  singleUseDelimitedSequence,
  orderedOptionalChain,
  optionalTailChoiceCollapse,
  precedenceListHeadExtraction,
  fieldListHeadExtraction,
  choiceListHeadExtraction,
  sharedFieldChunk,
  singleUseChoiceAliasSequence,
  singleUsePrecedenceValue,
  optionalModifierField,
  sharedFieldBody,
  sharedItemAlias,
  sharedExpressionAlias,
  singleUseFieldChoiceSequence,
  optionalListHeadExtraction,
  singleUsePrecedenceClause,
  fieldChoiceForwardingRule,
  fieldForwardingRule,
  singleUseAliasSequence,
  singleUseChoiceSequence,
  singleUseOptionalSequence,
  sharedStatementAlias,
  aliasPromotion,
  phraseAliasExtraction,
  singleUseKeywordSequence,
  listHeadExtraction,
  recursiveBodyReuse,
  singleUsePrecedence,
  singleUseChoice,
  singleUseSharedChoiceInline,
  multiUsePrivateChoiceInline,
  sharedKeywordInline,
  singleUseSharedSequenceInline,
  sharedKeywordAliasChoiceInline,
  forwardingRule,
  choiceSubset,
  singleUseSequence,
  sequenceSubset,
  recursiveTailReuse,
  keywordReuse,
  inlineKeywordOwner,
  sharedChoice,
  resetSharingCandidates,
  sharedSequence,
  sharedRecursion,
  sharedRepetition,
} from "../oxlint/index.js";

const flagTailFixture = readFileSync(
  new URL("./fixtures/standalone-flag-tail.js", import.meta.url),
  "utf8",
);
const flagTailDirectory = mkdtempSync(join(tmpdir(), "abl-standalone-flag-tail-"));
const flagTailCase = (name, code = flagTailFixture) => ({
  name,
  code,
  cwd: flagTailDirectory,
  filename: join(flagTailDirectory, "grammar.js"),
});
const standaloneFlagTailUse = "        $.__class_property_modifier_tail,";
const expandedFlagTail = `        seq(
          alias(kw("OVERRIDE"), $.override_modifier),
          optional($._member_access_modifier),
          optional($._serialization_modifier),
        ),`;
const flagTailMessage =
  /standalone choice branch.*optional tail after other prefixes.*complete flag-led sequence only in the standalone branch.*retaining the helper in every prefixed optional branch.*named flag, ordered optional suffixes and nested boundaries.*LARGE_STATE_COUNT before ACTION_COUNT.*complete valid and recovery trees/;
try {
  new RuleTester().run("standalone-flag-tail-inline", standaloneFlagTailInline, {
    valid: [
      flagTailCase(
        "measured standalone expansion retains both optional uses",
        flagTailFixture.replace(standaloneFlagTailUse, expandedFlagTail),
      ),
      flagTailCase(
        "optional uses alone",
        flagTailFixture.replace(`${standaloneFlagTailUse}\n`, ""),
      ),
      flagTailCase(
        "prefixed uses are required",
        flagTailFixture.replaceAll(
          "optional(choice($.__class_property_modifier_tail, $._serialization_modifier))",
          "choice($.__class_property_modifier_tail, $._serialization_modifier)",
        ),
      ),
      flagTailCase(
        "prefixes are entirely optional",
        flagTailFixture
          .replace(
            "          $._member_access_modifier,",
            "          optional($._member_access_modifier),",
          )
          .replace(
            "          $.__class_property_class_modifier,",
            "          optional($.__class_property_class_modifier),",
          ),
      ),
      ...[
        "optional($.__class_property_modifier_tail)",
        "alias($.__class_property_modifier_tail, $.modifiers)",
        'field("modifiers", $.__class_property_modifier_tail)',
        "repeat($.__class_property_modifier_tail)",
        "token($.__class_property_modifier_tail)",
        "token.immediate($.__class_property_modifier_tail)",
        "prec.dynamic(1, $.__class_property_modifier_tail)",
        "custom($.__class_property_modifier_tail)",
        '$["__class_property_modifier_tail"]',
        "$[helper]",
      ].map((use) =>
        flagTailCase(
          `no direct standalone branch: ${use}`,
          flagTailFixture.replace(standaloneFlagTailUse, `        ${use},`),
        ),
      ),
      flagTailCase(
        "aliased optional use retains node identity",
        flagTailFixture.replace(
          "choice($.__class_property_modifier_tail, $._serialization_modifier)",
          "choice(alias($.__class_property_modifier_tail, $.modifiers), $._serialization_modifier)",
        ),
      ),
      ...["_class_property_modifier_tail", "class_property_modifier_tail"].map((name) =>
        flagTailCase(
          `non-private helper ${name}`,
          flagTailFixture.replaceAll("__class_property_modifier_tail", name),
        ),
      ),
      ...[
        'kw("OVERRIDE")',
        "alias(token(/override/i), $.override_modifier)",
        'alias(kw("OVERRIDE"), $._override_modifier)',
        'field("override", kw("OVERRIDE"))',
      ].map((flag) =>
        flagTailCase(
          `different leading structure: ${flag}`,
          flagTailFixture.replace('alias(kw("OVERRIDE"), $.override_modifier)', flag),
        ),
      ),
      ...[
        "$._serialization_modifier",
        "repeat($._serialization_modifier)",
        "optional(choice($._serialization_modifier, $.other))",
        'optional(field("modifier", $._serialization_modifier))',
        "optional($.__class_property_modifier_tail)",
      ].map((tail) =>
        flagTailCase(
          `different or recursive suffix: ${tail}`,
          flagTailFixture.replace("optional($._serialization_modifier)", tail),
        ),
      ),
      flagTailCase(
        "indirect recursion through an optional suffix",
        flagTailFixture.replace(
          "  rules: {",
          "  rules: { _serialization_modifier: ($) => $.__class_property_modifier_tail,",
        ),
      ),
      flagTailCase(
        "another caller also uses the helper",
        flagTailFixture.replace(
          "  rules: {",
          "  rules: { other: ($) => $.__class_property_modifier_tail,",
        ),
      ),
      flagTailCase(
        "another rule map references the helper",
        `${flagTailFixture}\nconst other = {rules: {root: ($) => $.__class_property_modifier_tail}};`,
      ),
      flagTailCase("non-grammar object", flagTailFixture.replace("  rules: {", "  values: {")),
      ...["inline", "conflicts", "precedences", "supertypes", "externals", "extras"].flatMap(
        (metadata) =>
          ["__class_property_modifier_tail", "__class_property_definition_modifier"].map((name) =>
            flagTailCase(
              `${metadata} dependency on ${name}`,
              flagTailFixture.replace(
                '  name: "fixture",',
                `  name: "fixture", ${metadata}: ($) => [[$.${name}]],`,
              ),
            ),
          ),
      ),
      flagTailCase(
        "word metadata",
        flagTailFixture.replace(
          '  name: "fixture",',
          '  name: "fixture", word: ($) => $.__class_property_modifier_tail,',
        ),
      ),
      ...[
        "    __class_property_definition_modifier:",
        "      choice(",
        "        seq(",
        "          optional(choice($.__class_property_modifier_tail",
        standaloneFlagTailUse,
        "    __class_property_modifier_tail:",
        "      seq(",
        '        alias(kw("OVERRIDE")',
        "        optional($._serialization_modifier)",
      ].map((source, index) =>
        flagTailCase(
          `suppression at relevant construct ${index}`,
          flagTailFixture.replace(
            source,
            `// oxlint-disable-next-line rule-to-test/standalone-flag-tail-inline\n${source}`,
          ),
        ),
      ),
    ],
    invalid: [
      {
        ...flagTailCase("original PROPERTY modifier tail"),
        errors: [{ message: flagTailMessage, type: "MemberExpression" }],
      },
      {
        ...flagTailCase(
          "keyword helper retains its named alias",
          flagTailFixture.replace('kw("OVERRIDE")', "$._kw_override"),
        ),
        errors: 1,
      },
      {
        ...flagTailCase(
          "static keyword options",
          flagTailFixture.replace('kw("OVERRIDE")', 'kw("OVERRIDE", { offset: 4 })'),
        ),
        errors: 1,
      },
      {
        ...flagTailCase(
          "one ordered optional suffix",
          flagTailFixture.replace("        optional($._serialization_modifier),\n", ""),
        ),
        errors: 1,
      },
      {
        ...flagTailCase(
          "unrelated suppression",
          flagTailFixture.replace(
            "    __class_property_modifier_tail:",
            "// oxlint-disable-next-line rule-to-test/non-empty-tail-extraction\n    __class_property_modifier_tail:",
          ),
        ),
        errors: 1,
      },
    ],
  });
  const externalFlagTailCase = {
    code: flagTailFixture,
    cwd: flagTailDirectory,
    filename: join(flagTailDirectory, "grammar", "statements", "class.js"),
  };
  for (const metadata of ["inline", "conflicts", "supertypes", "externals", "extras"]) {
    writeFileSync(
      join(flagTailDirectory, "grammar.js"),
      `export default grammar({${metadata}: ($) => [$.__class_property_modifier_tail]});`,
    );
    new RuleTester().run(`standalone flag tail external ${metadata}`, standaloneFlagTailInline, {
      valid: [externalFlagTailCase],
      invalid: [],
    });
  }
  writeFileSync(join(flagTailDirectory, "grammar.js"), "export default grammar({});");
  mkdirSync(join(flagTailDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(flagTailDirectory, "grammar", "precedences", "fixture.js"),
    "export default ($) => [[$.__class_property_modifier_tail, $.other]];",
  );
  new RuleTester().run("standalone flag tail external precedence", standaloneFlagTailInline, {
    valid: [externalFlagTailCase],
    invalid: [],
  });
} finally {
  rmSync(flagTailDirectory, { recursive: true, force: true });
}

const requiredTailFixture = readFileSync(
  new URL("./fixtures/required-tail-choice.js", import.meta.url),
  "utf8",
);
const requiredTailDirectory = mkdtempSync(join(tmpdir(), "abl-required-tail-choice-"));
const requiredTailCase = (name, code = requiredTailFixture) => ({
  name,
  code,
  cwd: requiredTailDirectory,
  filename: join(requiredTailDirectory, "grammar.js"),
});
const requiredTailBody = "choice(seq($.in_window_phrase, $._frame_phrases), $._frame_phrases)";
const requiredTailMessage =
  /2 unaliased local uses.*prefix with a required tail.*same tail alone.*complete helper to grammar.inline.*both alternatives.*caller fields and precedence.*LARGE_STATE_COUNT before ACTION_COUNT.*complete valid and recovery trees/;
try {
  new RuleTester().run("multi-use-required-tail-choice-inline", multiUseRequiredTailChoiceInline, {
    valid: [
      ...["inline", "conflicts", "precedences", "supertypes", "externals", "extras"].map(
        (metadata) =>
          requiredTailCase(
            `${metadata} dependency, including the measured DISPLAY inline entry`,
            requiredTailFixture.replace(
              '  name: "fixture",',
              `  name: "fixture", ${metadata}: ($) => [[$.__display_window_frame_phrases]],`,
            ),
          ),
      ),
      requiredTailCase(
        "word metadata",
        requiredTailFixture.replace(
          '  name: "fixture",',
          '  name: "fixture", word: ($) => $.__display_window_frame_phrases,',
        ),
      ),
      ...["display_window_frame_phrases", "_display_window_frame_phrases"].map((name) =>
        requiredTailCase(
          `non-private helper ${name}`,
          requiredTailFixture.replaceAll("__display_window_frame_phrases", name),
        ),
      ),
      requiredTailCase(
        "one use is covered by the existing single-use choice rule",
        requiredTailFixture.replace("        $.__display_window_frame_phrases,\n", ""),
      ),
      ...[
        "choice($.in_window_phrase, $._frame_phrases)",
        "choice(seq($.in_window_phrase, optional($._frame_phrases)), $._frame_phrases)",
        "choice(seq($.in_window_phrase, $._frame_phrases), $.other)",
        "choice(seq($.in_window_phrase, $._frame_phrases), $._frame_phrases, $.other)",
        "choice(seq($.in_window_phrase, $.other, $._frame_phrases), $._frame_phrases)",
        "choice(seq($._frame_phrases, $._frame_phrases), $._frame_phrases)",
        "choice(seq($.__display_window_frame_phrases, $._frame_phrases), $._frame_phrases)",
        "choice(seq($.in_window_phrase, $.__display_window_frame_phrases), $.__display_window_frame_phrases)",
        'choice(seq(field("window", $.in_window_phrase), $._frame_phrases), $._frame_phrases)',
        'prec.right("tail", choice(seq($.in_window_phrase, $._frame_phrases), $._frame_phrases))',
      ].map((body) =>
        requiredTailCase(
          `different structure: ${body}`,
          requiredTailFixture.replace(requiredTailBody, body),
        ),
      ),
      requiredTailCase(
        "indirect recursion through the tail",
        requiredTailFixture.replace(
          "  rules: {",
          "  rules: { _frame_phrases: ($) => $.__display_window_frame_phrases,",
        ),
      ),
      ...[
        "alias($.__display_window_frame_phrases, $.frames)",
        "token($.__display_window_frame_phrases)",
        "token.immediate($.__display_window_frame_phrases)",
        "prec.dynamic(1, $.__display_window_frame_phrases)",
        "prec(level, $.__display_window_frame_phrases)",
        "custom($.__display_window_frame_phrases)",
        "condition ? $.__display_window_frame_phrases : $.other",
        '$["__display_window_frame_phrases"]',
        "$[helper]",
      ].map((use) =>
        requiredTailCase(
          `unsafe reference: ${use}`,
          requiredTailFixture.replace(
            "        $.__display_window_frame_phrases,",
            `        ${use},`,
          ),
        ),
      ),
      requiredTailCase(
        "another rule map also references the helper",
        `${requiredTailFixture}\nconst other = {rules: {root: ($) => $.__display_window_frame_phrases}};`,
      ),
      requiredTailCase(
        "non-grammar code",
        requiredTailFixture.replace("  rules: {", "  values: {"),
      ),
      ...[
        "    __display_window_frame_phrases:",
        "      choice(seq($.in_window_phrase",
        "    __display_stream_frame_tail:",
        "        seq(alias",
        "        $.__display_window_frame_phrases,",
      ].map((source, index) =>
        requiredTailCase(
          `suppression at a relevant construct ${index}`,
          requiredTailFixture.replace(
            source,
            `// oxlint-disable-next-line rule-to-test/multi-use-required-tail-choice-inline\n${source}`,
          ),
        ),
      ),
    ],
    invalid: [
      {
        ...requiredTailCase("original DISPLAY window/frame helper"),
        errors: [{ message: requiredTailMessage }],
      },
      {
        ...requiredTailCase(
          "caller fields and static precedence remain at the caller",
          requiredTailFixture.replace(
            "        $.__display_window_frame_phrases,",
            '        optional(field("frames", prec.right("frames", $.__display_window_frame_phrases))),',
          ),
        ),
        errors: 1,
      },
      {
        ...requiredTailCase(
          "separate local callers",
          requiredTailFixture.replace(
            "        $.__display_window_frame_phrases,\n      ),",
            "      ),\n    other: ($) => $.__display_window_frame_phrases,",
          ),
        ),
        errors: 1,
      },
      {
        ...requiredTailCase(
          "a required named tail",
          requiredTailFixture.replaceAll("$._frame_phrases", "$.body"),
        ),
        errors: 1,
      },
      {
        ...requiredTailCase(
          "an unrelated suppression",
          requiredTailFixture.replace(
            "    __display_window_frame_phrases:",
            "// oxlint-disable-next-line rule-to-test/choice-subset\n    __display_window_frame_phrases:",
          ),
        ),
        errors: 1,
      },
    ],
  });
  const externalRequiredTailCase = {
    code: requiredTailFixture,
    cwd: requiredTailDirectory,
    filename: join(requiredTailDirectory, "grammar", "statements", "display.js"),
  };
  for (const metadata of ["inline", "conflicts", "supertypes", "externals", "extras"]) {
    writeFileSync(
      join(requiredTailDirectory, "grammar.js"),
      `export default grammar({${metadata}: ($) => [$.__display_window_frame_phrases]});`,
    );
    new RuleTester().run(`required tail external ${metadata}`, multiUseRequiredTailChoiceInline, {
      valid: [externalRequiredTailCase],
      invalid: [],
    });
  }
  writeFileSync(join(requiredTailDirectory, "grammar.js"), "export default grammar({});");
  mkdirSync(join(requiredTailDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(requiredTailDirectory, "grammar", "precedences", "fixture.js"),
    "export default ($) => [[$.__display_window_frame_phrases, $.other]];",
  );
  new RuleTester().run("required tail external precedence", multiUseRequiredTailChoiceInline, {
    valid: [externalRequiredTailCase],
    invalid: [],
  });
} finally {
  rmSync(requiredTailDirectory, { recursive: true, force: true });
}

const privateFlagFixture = readFileSync(
  new URL("./fixtures/private-flag-choice.js", import.meta.url),
  "utf8",
);
const privateFlagDirectory = mkdtempSync(join(tmpdir(), "abl-private-flag-choice-"));
const privateFlagCase = (name, code = privateFlagFixture) => ({
  name,
  code,
  cwd: privateFlagDirectory,
  filename: join(privateFlagDirectory, "grammar.js"),
});
const privateFlagMessage =
  /2 unaliased local uses.*entirely of named keyword flags.*grammar.inline.*complete helper.*keyword options, alias targets, alternative order and caller fields.*LARGE_STATE_COUNT before ACTION_COUNT.*complete valid and recovery trees/;
try {
  new RuleTester().run("multi-use-private-flag-choice-inline", multiUsePrivateFlagChoiceInline, {
    valid: [
      privateFlagCase(
        "the measured VAR inline entry",
        privateFlagFixture.replace(
          '  name: "fixture",',
          '  name: "fixture", inline: ($) => [$.__var_storage_modifier],',
        ),
      ),
      ...["conflicts", "precedences", "supertypes", "externals", "extras"].map((metadata) =>
        privateFlagCase(
          `${metadata} dependency`,
          privateFlagFixture.replace(
            '  name: "fixture",',
            `  name: "fixture", ${metadata}: ($) => [[$.__var_storage_modifier]],`,
          ),
        ),
      ),
      privateFlagCase(
        "word dependency",
        privateFlagFixture.replace(
          '  name: "fixture",',
          '  name: "fixture", word: ($) => $.__var_storage_modifier,',
        ),
      ),
      ...["storage_modifier", "_storage_modifier"].map((name) =>
        privateFlagCase(
          `non-private helper ${name}`,
          privateFlagFixture.replaceAll("__var_storage_modifier", name),
        ),
      ),
      privateFlagCase(
        "a single use",
        privateFlagFixture.replace("        $.__var_storage_modifier,\n", ""),
      ),
      ...[
        "$.static_modifier",
        'kw("STATIC")',
        'alias(kw("STATIC"), $._static_modifier)',
        'alias(kw("STATIC"), "STATIC")',
        "alias($.identifier, $.static_modifier)",
        "alias(kw(keyword), $.static_modifier)",
        'alias(kw("STATIC", options), $.static_modifier)',
        "alias(token(/STATIC/i), $.static_modifier)",
        'alias(prec(1, kw("STATIC")), $.static_modifier)',
        "alias($.__var_storage_modifier, $.static_modifier)",
        "...flags",
      ].map((branch) =>
        privateFlagCase(
          `not a static named keyword flag: ${branch}`,
          privateFlagFixture.replace('alias(kw("STATIC"), $.static_modifier)', branch),
        ),
      ),
      ...[
        "alias($.__var_storage_modifier, $.modifier)",
        "token($.__var_storage_modifier)",
        "token.immediate($.__var_storage_modifier)",
        "prec.dynamic(1, $.__var_storage_modifier)",
        "prec(level, $.__var_storage_modifier)",
        "custom($.__var_storage_modifier)",
        "condition ? $.__var_storage_modifier : $.identifier",
      ].map((use) =>
        privateFlagCase(
          `unsafe caller: ${use}`,
          privateFlagFixture.replace("optional($.__var_storage_modifier)", `optional(${use})`),
        ),
      ),
      privateFlagCase(
        "computed helper reference",
        privateFlagFixture.replace(
          "optional($.__var_storage_modifier)",
          'optional($["__var_storage_modifier"])',
        ),
      ),
      privateFlagCase(
        "dynamic reference may use the helper",
        privateFlagFixture.replace("$._member_access_modifier", "$[modifier]"),
      ),
      privateFlagCase(
        "a reference in another rule map",
        `${privateFlagFixture}\nconst other = {rules: {root: ($) => $.__var_storage_modifier}};`,
      ),
      privateFlagCase(
        "non-grammar code",
        privateFlagFixture
          .replace("export default grammar({", "const unrelated = ({")
          .replace("  rules: {", "  values: {"),
      ),
      ...[
        "    __var_storage_modifier:",
        "      choice(\n        alias",
        '        alias(kw("STATIC")',
        "    __var_modifier:",
        "        $.__var_storage_modifier,",
      ].map((source, index) =>
        privateFlagCase(
          `suppression at a relevant construct ${index}`,
          privateFlagFixture.replace(
            source,
            `// oxlint-disable-next-line rule-to-test/multi-use-private-flag-choice-inline\n${source}`,
          ),
        ),
      ),
      privateFlagCase(
        "only one flag alternative",
        privateFlagFixture
          .replace('        alias(kw("SERIALIZABLE"), $.serialization_modifier),\n', "")
          .replace('        alias(kw("NON-SERIALIZABLE"), $.serialization_modifier),\n', ""),
      ),
    ],
    invalid: [
      {
        ...privateFlagCase("original VAR storage flag choice"),
        errors: [{ message: privateFlagMessage }],
      },
      {
        ...privateFlagCase(
          "keyword abbreviation and alias options remain intact",
          privateFlagFixture.replace('kw("STATIC")', 'kw("STATIC", {offset: 4, alias: "STAT"})'),
        ),
        errors: 1,
      },
      {
        ...privateFlagCase(
          "shared keyword symbols remain named flags",
          privateFlagFixture.replace('kw("STATIC")', "$._kw_static"),
        ),
        errors: 1,
      },
      {
        ...privateFlagCase(
          "a single public alias target",
          privateFlagFixture.replaceAll("$.static_modifier", "$.serialization_modifier"),
        ),
        errors: 1,
      },
      {
        ...privateFlagCase(
          "caller field and static precedence stay at their scopes",
          privateFlagFixture.replace(
            "optional($.__var_storage_modifier)",
            'optional(field("modifier", prec.right("modifier", $.__var_storage_modifier)))',
          ),
        ),
        errors: 1,
      },
      {
        ...privateFlagCase(
          "uses in two separate local rules",
          privateFlagFixture.replace(
            "        $.__var_storage_modifier,\n      ),",
            "      ),\n    another: ($) => $.__var_storage_modifier,",
          ),
        ),
        errors: 1,
      },
      {
        ...privateFlagCase(
          "unrelated directive does not suppress the candidate",
          privateFlagFixture.replace(
            "    __var_storage_modifier:",
            "    // oxlint-disable-next-line rule-to-test/choice-subset\n    __var_storage_modifier:",
          ),
        ),
        errors: 1,
      },
    ],
  });
  const externalFlagCase = {
    code: privateFlagFixture,
    cwd: privateFlagDirectory,
    filename: join(privateFlagDirectory, "grammar", "statements", "var.js"),
  };
  for (const metadata of ["inline", "conflicts", "supertypes", "externals", "extras", "word"]) {
    writeFileSync(
      join(privateFlagDirectory, "grammar.js"),
      `export default grammar({${metadata}: ($) => ${metadata === "word" ? "$.__var_storage_modifier" : "[$.__var_storage_modifier]"}});`,
    );
    new RuleTester().run(`private flag external ${metadata}`, multiUsePrivateFlagChoiceInline, {
      valid: [externalFlagCase],
      invalid: [],
    });
  }
  writeFileSync(join(privateFlagDirectory, "grammar.js"), "export default grammar({});");
  mkdirSync(join(privateFlagDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(privateFlagDirectory, "grammar", "precedences", "fixture.js"),
    "export default ($) => [[$.__var_storage_modifier, $.other]];",
  );
  new RuleTester().run("private flag external precedence", multiUsePrivateFlagChoiceInline, {
    valid: [externalFlagCase],
    invalid: [],
  });
} finally {
  rmSync(privateFlagDirectory, { recursive: true, force: true });
}

const valuedChoiceFixture = readFileSync(
  new URL("./fixtures/contextual-valued-choice.js", import.meta.url),
  "utf8",
);
const valuedChoiceDirectory = mkdtempSync(join(tmpdir(), "abl-contextual-valued-choice-"));
const valuedChoiceCase = (name, code) => ({
  name,
  code,
  cwd: valuedChoiceDirectory,
  filename: join(valuedChoiceDirectory, "grammar.js"),
});
const valuedChoiceMessage =
  /required keyword\/value clauses.*only at this caller.*shared helper at other callers.*nested value boundary.*LARGE_STATE_COUNT before ACTION_COUNT.*complete valid and recovery trees/;
const valuedChoiceExpanded = valuedChoiceFixture.replace(
  "        $._as_like,",
  '        choice(seq($._kw_as, $._class_type), seq($._kw_like, field("like", $._qualified_identifier))),',
);
try {
  new RuleTester().run("contextual-valued-choice-inline", contextualValuedChoiceInline, {
    valid: [
      valuedChoiceCase("the measured FORMAT-only expansion", valuedChoiceExpanded),
      valuedChoiceCase(
        "global inline is outside the contextual suggestion",
        valuedChoiceFixture.replace(
          '  name: "fixture",',
          '  name: "fixture", inline: ($) => [$._as_like],',
        ),
      ),
      ...["conflicts", "precedences", "supertypes", "externals", "word"].map((metadata) =>
        valuedChoiceCase(
          `selector ${metadata} metadata`,
          valuedChoiceFixture.replace(
            '  name: "fixture",',
            `  name: "fixture", ${metadata}: ($) => [$._as_like],`,
          ),
        ),
      ),
      valuedChoiceCase(
        "caller metadata",
        valuedChoiceFixture.replace(
          '  name: "fixture",',
          '  name: "fixture", conflicts: ($) => [[$._format_field_option]],',
        ),
      ),
      valuedChoiceCase("a public selector", valuedChoiceFixture.replaceAll("_as_like", "as_like")),
      valuedChoiceCase(
        "a private selector",
        valuedChoiceFixture.replaceAll("_as_like", "__as_like"),
      ),
      valuedChoiceCase(
        "a selector with only direct fields",
        valuedChoiceFixture.replace(
          "seq($._kw_as, $._class_type)",
          'seq($._kw_as, field("type", $._type_or_string))',
        ),
      ),
      valuedChoiceCase(
        "undefined nested payload",
        valuedChoiceFixture.replace("    _class_type:", "    _other_class_type:"),
      ),
      valuedChoiceCase(
        "nullable payload field",
        valuedChoiceFixture.replace(
          'field("type", $._type_or_string)',
          'optional(field("type", $._type_or_string))',
        ),
      ),
      valuedChoiceCase(
        "recursive selector value",
        valuedChoiceFixture.replace(
          'field("like", $._qualified_identifier)',
          'field("like", $._as_like)',
        ),
      ),
      valuedChoiceCase(
        "recursive nested payload",
        valuedChoiceFixture.replace(
          'field("type", $._type_or_string)',
          'field("type", $._as_like)',
        ),
      ),
      valuedChoiceCase(
        "a nullable selector branch",
        valuedChoiceFixture.replace(
          'seq($._kw_like, field("like", $._qualified_identifier))',
          'optional(seq($._kw_like, field("like", $._qualified_identifier)))',
        ),
      ),
      valuedChoiceCase(
        "duplicate keyword branches",
        valuedChoiceFixture.replace('$._kw_like, field("like"', '$._kw_as, field("like"'),
      ),
      valuedChoiceCase(
        "dynamic keyword options",
        valuedChoiceFixture.replace("$._kw_as, $._class_type", 'kw("AS", options), $._class_type'),
      ),
      valuedChoiceCase(
        "too few valued-option alternatives",
        valuedChoiceFixture.replace(
          '        seq($._kw_font, field("font", $.__format_expression)),\n',
          "",
        ),
      ),
      valuedChoiceCase(
        "insufficient direct valued siblings",
        valuedChoiceFixture
          .replace('seq($._kw_fgcolor, field("fgcolor", $.__format_expression))', "$._fgcolor")
          .replace('seq($._kw_font, field("font", $.__format_expression))', "$._font"),
      ),
      ...[
        "alias($._as_like, $.clause)",
        'field("clause", $._as_like)',
        "optional($._as_like)",
        "token($._as_like)",
        "token.immediate($._as_like)",
        "prec.dynamic(1, $._as_like)",
      ].map((use) =>
        valuedChoiceCase(
          `wrapped selector ${use}`,
          valuedChoiceFixture.replace("        $._as_like,", `        ${use},`),
        ),
      ),
      ...[
        "alias(BODY, $.clause)",
        'field("clause", BODY)',
        "token(BODY)",
        "token.immediate(BODY)",
        "prec.dynamic(1, BODY)",
      ].map((wrapper) => {
        const body =
          'choice($._as_like, seq($._kw_a, field("a", $.value)), seq($._kw_b, field("b", $.value)), seq($._kw_c, field("c", $.value)))';
        return valuedChoiceCase(
          `wrapped dispatcher ${wrapper}`,
          valuedChoiceFixture.replace(
            /    _format_field_option: [\s\S]*?\n    __parameter_variable_type_phrase:/,
            `    _format_field_option: ($) => ${wrapper.replace("BODY", body)},\n    __parameter_variable_type_phrase:`,
          ),
        );
      }),
      valuedChoiceCase(
        "computed reference",
        valuedChoiceFixture.replace("        $._as_like,", '        $["_as_like"],'),
      ),
      valuedChoiceCase(
        "selector suppression",
        valuedChoiceFixture.replace(
          "    _as_like:",
          "    // oxlint-disable-next-line rule-to-test/contextual-valued-choice-inline\n    _as_like:",
        ),
      ),
      valuedChoiceCase(
        "caller suppression",
        valuedChoiceFixture.replace(
          "    _format_field_option:",
          "    // oxlint-disable-next-line rule-to-test/contextual-valued-choice-inline\n    _format_field_option:",
        ),
      ),
      valuedChoiceCase(
        "use suppression",
        valuedChoiceFixture.replace(
          "        $._as_like,",
          "        // oxlint-disable-next-line rule-to-test/contextual-valued-choice-inline\n        $._as_like,",
        ),
      ),
      valuedChoiceCase(
        "file suppression",
        "// oxlint-disable rule-to-test/contextual-valued-choice-inline\n" + valuedChoiceFixture,
      ),
      valuedChoiceCase(
        "an unrelated object",
        valuedChoiceFixture
          .replace("export default grammar(", "const unrelated = (")
          .replace("  rules: {", "  content: {"),
      ),
    ],
    invalid: [
      {
        ...valuedChoiceCase("AS/LIKE before the measured local expansion", valuedChoiceFixture),
        errors: [{ message: valuedChoiceMessage }],
      },
      {
        ...valuedChoiceCase(
          "same-file caller before selector definition",
          valuedChoiceFixture.replace(
            /(    _as_like:[\s\S]*?)(    _format_field_option:[\s\S]*?)(    __parameter_variable_type_phrase:)/,
            "$2$1$3",
          ),
        ),
        errors: [{ message: valuedChoiceMessage }],
      },
      {
        ...valuedChoiceCase(
          "static caller precedence is preserved",
          valuedChoiceFixture.replace(
            /(    _format_field_option: \(\$\) =>\s+)(choice\([\s\S]*?\)),(\n    __parameter_variable_type_phrase:)/,
            '$1prec.right("option", $2),$3',
          ),
        ),
        errors: [{ message: valuedChoiceMessage }],
      },
      {
        ...valuedChoiceCase(
          "renamed selectors, callers and fields",
          valuedChoiceFixture
            .replaceAll("_as_like", "_mode_clause")
            .replaceAll("_format_field_option", "__widget_option")
            .replaceAll('"like"', '"source"'),
        ),
        errors: [{ message: valuedChoiceMessage }],
      },
      {
        ...valuedChoiceCase(
          "static keyword calls retain options",
          valuedChoiceFixture.replace(
            "$._kw_as, $._class_type",
            'kw("AS", { offset: 2 }), $._class_type',
          ),
        ),
        errors: [{ message: valuedChoiceMessage }],
      },
      {
        ...valuedChoiceCase(
          "an unrelated suppression does not disable the candidate",
          valuedChoiceFixture.replace(
            "    _as_like:",
            "    // oxlint-disable-next-line rule-to-test/single-use-choice\n    _as_like:",
          ),
        ),
        errors: [{ message: valuedChoiceMessage }],
      },
    ],
  });

  const common = `export default ({kw}) => ({
    _class_type: ($) => seq(optional($._kw_class), field("type", $._type_or_string)),
    _as_like: ($) => choice(seq($._kw_as, $._class_type), seq($._kw_like, field("like", $._qualified_identifier))),
  });`;
  const caller = `export default ({kw}) => ({
    _format_field_option: ($) => choice($._as_like,
      seq($._kw_bgcolor, field("bgcolor", $._expression)),
      seq($._kw_fgcolor, field("fgcolor", $._expression)),
      seq($._kw_font, field("font", $._expression))),
  });`;
  const crossFile = (filename, code) => ({
    cwd: valuedChoiceDirectory,
    filename: join(valuedChoiceDirectory, "grammar", filename),
    code,
  });
  writeFileSync(
    join(valuedChoiceDirectory, "grammar.js"),
    "export default grammar({ rules: {} });",
  );
  for (const reversed of [false, true]) {
    resetSharingCandidates();
    const pair = [crossFile("common.js", common), crossFile("format.js", caller)];
    if (reversed) pair.reverse();
    new RuleTester().run(
      `contextual-valued-choice-inline cross-file first ${reversed}`,
      contextualValuedChoiceInline,
      { valid: [pair[0]], invalid: [] },
    );
    new RuleTester().run(
      `contextual-valued-choice-inline cross-file match ${reversed}`,
      contextualValuedChoiceInline,
      {
        valid: [],
        invalid: [{ ...pair[1], errors: [{ message: valuedChoiceMessage }] }],
      },
    );
  }
  resetSharingCandidates();
  new RuleTester().run(
    "contextual-valued-choice-inline revisit seed",
    contextualValuedChoiceInline,
    {
      valid: [crossFile("common.js", common)],
      invalid: [],
    },
  );
  new RuleTester().run(
    "contextual-valued-choice-inline initial visit",
    contextualValuedChoiceInline,
    {
      valid: [],
      invalid: [
        {
          ...crossFile("format.js", caller),
          errors: [{ message: valuedChoiceMessage }],
        },
      ],
    },
  );
  const expandedCaller = caller.replace(
    "choice($._as_like,",
    'choice(choice(seq($._kw_as, $._class_type), seq($._kw_like, field("like", $._qualified_identifier))),',
  );
  new RuleTester().run(
    "contextual-valued-choice-inline clear stale caller on revisit",
    contextualValuedChoiceInline,
    {
      valid: [crossFile("format.js", expandedCaller), crossFile("common.js", common)],
      invalid: [],
    },
  );
  new RuleTester().run(
    "contextual-valued-choice-inline report a restored caller",
    contextualValuedChoiceInline,
    {
      valid: [],
      invalid: [
        {
          ...crossFile("format.js", caller),
          errors: [{ message: valuedChoiceMessage }],
        },
      ],
    },
  );
  resetSharingCandidates();
  new RuleTester().run(
    "contextual-valued-choice-inline reset removes other files",
    contextualValuedChoiceInline,
    {
      valid: [crossFile("common.js", common)],
      invalid: [],
    },
  );
  for (const metadata of ["inline", "conflicts", "precedences"]) {
    resetSharingCandidates();
    writeFileSync(
      join(valuedChoiceDirectory, "grammar.js"),
      `export default grammar({ ${metadata}: ($) => [$._as_like], rules: {} });`,
    );
    new RuleTester().run(
      `contextual-valued-choice-inline cross-file ${metadata}`,
      contextualValuedChoiceInline,
      {
        valid: [crossFile("common.js", common), crossFile("format.js", caller)],
        invalid: [],
      },
    );
  }
  resetSharingCandidates();
  writeFileSync(
    join(valuedChoiceDirectory, "grammar.js"),
    "export default grammar({ rules: {} });",
  );
  mkdirSync(join(valuedChoiceDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(valuedChoiceDirectory, "grammar", "precedences", "type.js"),
    "export default ($) => [[$._as_like, $.expression]];",
  );
  new RuleTester().run(
    "contextual-valued-choice-inline external precedence",
    contextualValuedChoiceInline,
    {
      valid: [crossFile("common.js", common), crossFile("format.js", caller)],
      invalid: [],
    },
  );
} finally {
  resetSharingCandidates();
  rmSync(valuedChoiceDirectory, { recursive: true, force: true });
}

const lexicalFieldFixture = readFileSync(
  new URL("./fixtures/preprocessor-definition-body.js", import.meta.url),
  "utf8",
);
const lexicalFieldDirectory = mkdtempSync(join(tmpdir(), "abl-lexical-field-sequence-"));
const lexicalFieldCase = (name, code) => ({
  name,
  code,
  cwd: lexicalFieldDirectory,
  filename: join(lexicalFieldDirectory, "grammar.js"),
});
const lexicalFieldMessage =
  /shares required lexical fields.*public rules.*grammar.inline.*token identity.*field scope and order.*large states before actions.*complete valid and recovery trees/;
const lexicalFieldMetadata = (property) =>
  lexicalFieldFixture.replace(
    '  name: "fixture",',
    `  name: "fixture",\n  ${property}: ($) => [$.__define_preprocessor_body],`,
  );
try {
  const precedenceRoot = join(lexicalFieldDirectory, "precedence-project");
  mkdirSync(join(precedenceRoot, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(precedenceRoot, "grammar", "precedences", "definition.js"),
    "export default ($) => [[$.__define_preprocessor_body, $.other]];",
  );
  new RuleTester().run("shared-lexical-field-sequence-inline", sharedLexicalFieldSequenceInline, {
    valid: [
      {
        ...lexicalFieldCase("imported precedence identity", lexicalFieldFixture),
        cwd: precedenceRoot,
        filename: join(precedenceRoot, "grammar.js"),
      },
      lexicalFieldCase("already inlined", lexicalFieldMetadata("inline")),
      ...["conflicts", "precedences", "supertypes", "externals"].map((property) =>
        lexicalFieldCase(`${property} identity`, lexicalFieldMetadata(property)),
      ),
      lexicalFieldCase(
        "word identity",
        lexicalFieldFixture.replace(
          '  name: "fixture",',
          '  name: "fixture",\n  word: ($) => $.__define_preprocessor_body,',
        ),
      ),
      lexicalFieldCase(
        "one caller",
        lexicalFieldFixture.replace(
          /    scoped_define_preprocessor_directive: \(\$\) =>\s*seq\(token\(prec\(1, \/&SCOPED-DEFINE\/i\)\), \$\.__define_preprocessor_body\),\n/,
          "",
        ),
      ),
      lexicalFieldCase(
        "public helper",
        lexicalFieldFixture.replaceAll("__define_preprocessor_body", "definition_body"),
      ),
      lexicalFieldCase(
        "an aliased caller",
        lexicalFieldFixture.replace(
          "$.__define_preprocessor_body)",
          "alias($.__define_preprocessor_body, $.definition))",
        ),
      ),
      lexicalFieldCase(
        "a fielded caller",
        lexicalFieldFixture.replace(
          "$.__define_preprocessor_body)",
          'field("body", $.__define_preprocessor_body))',
        ),
      ),
      lexicalFieldCase(
        "an optional caller",
        lexicalFieldFixture.replace(
          "$.__define_preprocessor_body)",
          "optional($.__define_preprocessor_body))",
        ),
      ),
      lexicalFieldCase(
        "a trailing delimiter",
        lexicalFieldFixture.replace(
          "$.__define_preprocessor_body)",
          '$.__define_preprocessor_body, ".")',
        ),
      ),
      lexicalFieldCase(
        "a nonlexical prefix",
        lexicalFieldFixture.replace("token(prec(1, /&GLOBAL-DEFINE/i))", "$._expression"),
      ),
      lexicalFieldCase(
        "a private caller",
        lexicalFieldFixture.replace("global_define_preprocessor_directive:", "__global_define:"),
      ),
      lexicalFieldCase(
        "a dynamic caller precedence",
        lexicalFieldFixture.replace(
          "seq(token(prec(1, /&GLOBAL-DEFINE/i)), $.__define_preprocessor_body)",
          "prec.dynamic(1, seq(token(prec(1, /&GLOBAL-DEFINE/i)), $.__define_preprocessor_body))",
        ),
      ),
      lexicalFieldCase(
        "a computed caller",
        lexicalFieldFixture.replace(
          "$.__define_preprocessor_body)",
          '$["__define_preprocessor_body"])',
        ),
      ),
      lexicalFieldCase(
        "an unknown dynamic use",
        lexicalFieldFixture.replace("  rules: {", "  rules: {\n    other: ($) => $[name],"),
      ),
      lexicalFieldCase(
        "one field",
        lexicalFieldFixture.replace(', field("value", $.preprocessor_value)', ""),
      ),
      lexicalFieldCase(
        "an optional field",
        lexicalFieldFixture.replace(
          'field("value", $.preprocessor_value)',
          'optional(field("value", $.preprocessor_value))',
        ),
      ),
      lexicalFieldCase(
        "a recursive field",
        lexicalFieldFixture.replace(
          'field("value", $.preprocessor_value)',
          'field("value", $.__define_preprocessor_body)',
        ),
      ),
      lexicalFieldCase(
        "an undefined lexical target",
        lexicalFieldFixture.replace(
          'field("value", $.preprocessor_value)',
          'field("value", $.missing)',
        ),
      ),
      lexicalFieldCase(
        "a hidden lexical target",
        lexicalFieldFixture.replaceAll("preprocessor_value", "_preprocessor_value"),
      ),
      lexicalFieldCase(
        "a structured target",
        lexicalFieldFixture.replace(
          "preprocessor_value: ($) => token(/[^\\n]+(?:~\\s*\\n[^\\n]+)*/)",
          'preprocessor_value: ($) => seq($.identifier, ".")',
        ),
      ),
      lexicalFieldCase(
        "a dynamic token",
        lexicalFieldFixture.replace(
          "preprocessor_value: ($) => token(/[^\\n]+(?:~\\s*\\n[^\\n]+)*/)",
          "preprocessor_value: ($) => token(makePattern())",
        ),
      ),
      lexicalFieldCase(
        "a field alias",
        lexicalFieldFixture.replace(
          'field("value", $.preprocessor_value)',
          'field("value", alias($.preprocessor_value, $.value))',
        ),
      ),
      lexicalFieldCase(
        "helper directive",
        lexicalFieldFixture.replace(
          "    __define_preprocessor_body:",
          "    // oxlint-disable-next-line rule-to-test/shared-lexical-field-sequence-inline\n    __define_preprocessor_body:",
        ),
      ),
      lexicalFieldCase(
        "caller directive",
        lexicalFieldFixture.replace(
          "    global_define_preprocessor_directive:",
          "    // oxlint-disable-next-line rule-to-test/shared-lexical-field-sequence-inline\n    global_define_preprocessor_directive:",
        ),
      ),
    ],
    invalid: [
      {
        ...lexicalFieldCase("pre-optimization GLOBAL/SCOPED DEFINE fixture", lexicalFieldFixture),
        errors: [{ message: lexicalFieldMessage }],
      },
      {
        ...lexicalFieldCase(
          "literal prefixes and immediate lexical fields",
          lexicalFieldFixture
            .replace("token(prec(1, /&GLOBAL-DEFINE/i))", '"GLOBAL"')
            .replace("token(prec(1, /&SCOPED-DEFINE/i))", 'kw("SCOPED")')
            .replace(
              "preprocessor_value: ($) => token(",
              "preprocessor_value: ($) => token.immediate(",
            ),
        ),
        errors: [{ message: lexicalFieldMessage }],
      },
      {
        ...lexicalFieldCase(
          "three required fields",
          lexicalFieldFixture.replace(
            'field("value", $.preprocessor_value)',
            'field("value", $.preprocessor_value), field("unit", $.identifier)',
          ),
        ),
        errors: [{ message: lexicalFieldMessage }],
      },
      {
        ...lexicalFieldCase(
          "static caller association",
          lexicalFieldFixture.replace(
            "seq(token(prec(1, /&GLOBAL-DEFINE/i)), $.__define_preprocessor_body)",
            "prec.right(seq(token(prec(1, /&GLOBAL-DEFINE/i)), $.__define_preprocessor_body))",
          ),
        ),
        errors: [{ message: lexicalFieldMessage }],
      },
    ],
  });
} finally {
  rmSync(lexicalFieldDirectory, { recursive: true, force: true });
}

const inlineTargetFixture = readFileSync(
  new URL("./fixtures/scalar-value-forwarding.js", import.meta.url),
  "utf8",
);
const inlineTargetDirectory = mkdtempSync(join(tmpdir(), "abl-inline-target-forwarding-"));
const inlineTargetCase = (name, code = inlineTargetFixture) => ({
  name,
  code,
  cwd: inlineTargetDirectory,
  filename: join(inlineTargetDirectory, "grammar.js"),
});
const inlineTargetMessage =
  /retains a forwarding boundary to already-inline.*grammar.inline.*caller fields.*dense-table and compiled bytes.*complete valid and error trees/;
try {
  new RuleTester().run("inline-target-forwarding", inlineTargetForwarding, {
    invalid: [
      {
        ...inlineTargetCase("original scalar value forwarding"),
        errors: [{ message: inlineTargetMessage }],
      },
      {
        ...inlineTargetCase(
          "shared wrapper with callers in other modules",
          inlineTargetFixture.replace(/    create_widget_pool:[\s\S]*?\n  },/, "  },"),
        ),
        errors: [{ message: inlineTargetMessage }],
      },
      {
        ...inlineTargetCase(
          "already-inline structured sequence target",
          inlineTargetFixture.replace(
            "choice($.identifier, $.string_literal)",
            'seq("IN", field("pool", $.identifier))',
          ),
        ),
        errors: [{ message: inlineTargetMessage }],
      },
      {
        ...inlineTargetCase(
          "unrelated suppression",
          inlineTargetFixture.replace(
            "    _identifier_or_string_literal_value:",
            "    // oxlint-disable-next-line rule-to-test/other-rule\n    _identifier_or_string_literal_value:",
          ),
        ),
        errors: [{ message: inlineTargetMessage }],
      },
    ],
    valid: [
      inlineTargetCase(
        "optimized wrapper is inline",
        inlineTargetFixture.replace(
          "inline: ($) => [$._identifier_or_string_literal]",
          "inline: ($) => [$._identifier_or_string_literal, $._identifier_or_string_literal_value]",
        ),
      ),
      inlineTargetCase(
        "target retains a boundary",
        inlineTargetFixture.replace(
          "inline: ($) => [$._identifier_or_string_literal]",
          "inline: ($) => []",
        ),
      ),
      ...["identifier_or_string_literal_value", "__identifier_or_string_literal_value"].map(
        (name) =>
          inlineTargetCase(
            `public or local forwarding rule ${name}`,
            inlineTargetFixture.replaceAll("_identifier_or_string_literal_value", name),
          ),
      ),
      ...[
        "alias($._identifier_or_string_literal, $.value)",
        'field("value", $._identifier_or_string_literal)',
        'seq("VALUE", $._identifier_or_string_literal)',
        "prec.right($._identifier_or_string_literal)",
      ].map((body) =>
        inlineTargetCase(
          `wrapper adds structure: ${body}`,
          inlineTargetFixture.replace("($) => $._identifier_or_string_literal,", `($) => ${body},`),
        ),
      ),
      ...[
        "token(/[a-z]+/)",
        "token.immediate(/[a-z]+/)",
        'kw("VALUE")',
        "seq($.identifier, dynamic())",
      ].map((body) =>
        inlineTargetCase(
          `lexical or dynamic target: ${body}`,
          inlineTargetFixture.replace("choice($.identifier, $.string_literal)", body),
        ),
      ),
      inlineTargetCase(
        "unknown target definition",
        inlineTargetFixture.replace(/    _identifier_or_string_literal:.*\n/, ""),
      ),
      inlineTargetCase(
        "mutual recursion through target",
        inlineTargetFixture.replace(
          "choice($.identifier, $.string_literal)",
          "choice($.identifier, $._identifier_or_string_literal_value)",
        ),
      ),
      ...[
        "alias($._identifier_or_string_literal_value, $.other)",
        "alias($.identifier, $._identifier_or_string_literal_value)",
        "token($._identifier_or_string_literal_value)",
        'token.immediate(field("value", $._identifier_or_string_literal_value))',
        "prec.dynamic(1, $._identifier_or_string_literal_value)",
        "factory($._identifier_or_string_literal_value)",
      ].map((use) =>
        inlineTargetCase(
          `caller depends on wrapper identity: ${use}`,
          inlineTargetFixture.replace("  rules: {", `  rules: { caller: ($) => ${use},`),
        ),
      ),
      ...["conflicts", "precedences", "externals", "extras", "supertypes", "word"].map((metadata) =>
        inlineTargetCase(
          `wrapper metadata ${metadata}`,
          inlineTargetFixture.replace(
            "  rules: {",
            `  ${metadata}: ($) => [$._identifier_or_string_literal_value],\n  rules: {`,
          ),
        ),
      ),
      inlineTargetCase(
        "computed reference",
        inlineTargetFixture + '\nconst other = $["_identifier_or_string_literal_value"];',
      ),
      inlineTargetCase("dynamic reference", inlineTargetFixture + "\nconst other = $[selected];"),
      inlineTargetCase(
        "explicit suppression",
        inlineTargetFixture.replace(
          "    _identifier_or_string_literal_value:",
          "    // oxlint-disable-next-line rule-to-test/inline-target-forwarding\n    _identifier_or_string_literal_value:",
        ),
      ),
      inlineTargetCase(
        "forwarding body suppression",
        inlineTargetFixture.replace(
          "($) => $._identifier_or_string_literal,",
          "($) =>\n      // oxlint-disable-next-line rule-to-test/inline-target-forwarding\n      $._identifier_or_string_literal,",
        ),
      ),
    ],
  });
  writeFileSync(
    join(inlineTargetDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._identifier_or_string_literal, $._identifier_or_string_literal_value] });",
  );
  new RuleTester().run("inline-target-forwarding root metadata", inlineTargetForwarding, {
    valid: [
      {
        ...inlineTargetCase("root metadata suppresses module wrapper"),
        filename: join(inlineTargetDirectory, "grammar", "values.js"),
      },
    ],
    invalid: [],
  });
  rmSync(join(inlineTargetDirectory, "grammar.js"));
  mkdirSync(join(inlineTargetDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(inlineTargetDirectory, "grammar", "precedences", "values.js"),
    "export default ($) => [[$._identifier_or_string_literal_value, $.other]];",
  );
  new RuleTester().run("inline-target-forwarding external precedence", inlineTargetForwarding, {
    valid: [inlineTargetCase("precedence module retains wrapper identity")],
    invalid: [],
  });
} finally {
  rmSync(inlineTargetDirectory, { recursive: true, force: true });
}

const aliasForwardingFixture = readFileSync(
  new URL("./fixtures/value-alias-forwarding.js", import.meta.url),
  "utf8",
);
const aliasForwardingDirectory = mkdtempSync(join(tmpdir(), "abl-alias-forwarding-inline-"));
const aliasForwardingCase = (name, code = aliasForwardingFixture) => ({
  name,
  code,
  cwd: aliasForwardingDirectory,
  filename: join(aliasForwardingDirectory, "grammar.js"),
});
const aliasForwardingMessage =
  /only forwards the named nonterminal alias.*grammar.inline.*retaining the aliased source rule.*dense-table and compiled bytes.*complete valid and error trees/;
try {
  new RuleTester().run("alias-forwarding-inline", aliasForwardingInline, {
    invalid: [
      {
        ...aliasForwardingCase("original VALUE expression alias forwarding"),
        errors: [{ message: aliasForwardingMessage }],
      },
      {
        ...aliasForwardingCase(
          "private forwarding wrapper under caller fields",
          aliasForwardingFixture
            .replaceAll("_aliased_value_expression", "__example_value")
            .replace(
              "choice($.__example_value, $.procedure_name)",
              'seq("RUN", field("procedure", $.__example_value))',
            ),
        ),
        errors: [{ message: aliasForwardingMessage }],
      },
      {
        ...aliasForwardingCase(
          "shared wrapper with callers in other modules",
          aliasForwardingFixture.replace(/    _run_target:[\s\S]*?\n  },/, "  },"),
        ),
        errors: [{ message: aliasForwardingMessage }],
      },
      {
        ...aliasForwardingCase(
          "aliased nonterminal retains its own precedence identity",
          aliasForwardingFixture.replace(
            "  rules: {",
            "  conflicts: ($) => [[$._value_expression, $.other]],\n  rules: {",
          ),
        ),
        errors: [{ message: aliasForwardingMessage }],
      },
      {
        ...aliasForwardingCase(
          "unrelated suppression",
          aliasForwardingFixture.replace(
            "    _aliased_value_expression:",
            "    // oxlint-disable-next-line rule-to-test/other-rule\n    _aliased_value_expression:",
          ),
        ),
        errors: [{ message: aliasForwardingMessage }],
      },
    ],
    valid: [
      aliasForwardingCase(
        "optimized metadata inline wrapper",
        aliasForwardingFixture.replace(
          "inline: ($) => []",
          "inline: ($) => [$._aliased_value_expression]",
        ),
      ),
      aliasForwardingCase(
        "public forwarding rule has visible identity",
        aliasForwardingFixture.replaceAll("_aliased_value_expression", "aliased_value_expression"),
      ),
      aliasForwardingCase(
        "anonymous alias",
        aliasForwardingFixture.replace("$.value_expression)", '"VALUE")'),
      ),
      aliasForwardingCase(
        "hidden alias target",
        aliasForwardingFixture.replace("$.value_expression)", "$._renamed_value)"),
      ),
      ...[
        "token(/[a-z]+/)",
        "token.immediate(/[a-z]+/)",
        'kw("VALUE")',
        "/[a-z]+/",
        "$._another_rule",
        "seq($._value_expression_opener, dynamic_value())",
      ].map((body) =>
        aliasForwardingCase(
          `source is lexical, forwarded or dynamic: ${body}`,
          aliasForwardingFixture.replace('seq($._value_expression_opener, ")")', body),
        ),
      ),
      aliasForwardingCase(
        "unknown aliased source definition",
        aliasForwardingFixture.replace(/    _value_expression:.*\n/, ""),
      ),
      aliasForwardingCase(
        "wrapper adds precedence",
        aliasForwardingFixture.replace(
          "alias($._value_expression, $.value_expression)",
          "prec.right(alias($._value_expression, $.value_expression))",
        ),
      ),
      aliasForwardingCase(
        "mutually recursive wrapper",
        aliasForwardingFixture.replace(
          'seq($._value_expression_opener, ")")',
          'seq($._aliased_value_expression, ")")',
        ),
      ),
      ...[
        "alias($._aliased_value_expression, $.other)",
        "token($._aliased_value_expression)",
        "token.immediate($._aliased_value_expression)",
        "prec.dynamic(1, $._aliased_value_expression)",
        "factory($._aliased_value_expression)",
      ].map((use) =>
        aliasForwardingCase(
          `caller depends on wrapper identity: ${use}`,
          aliasForwardingFixture.replace("  rules: {", `  rules: { caller: ($) => ${use},`),
        ),
      ),
      ...["conflicts", "precedences", "externals", "extras", "supertypes", "word"].map((metadata) =>
        aliasForwardingCase(
          `wrapper metadata ${metadata}`,
          aliasForwardingFixture.replace(
            "  rules: {",
            `  ${metadata}: ($) => [$._aliased_value_expression],\n  rules: {`,
          ),
        ),
      ),
      aliasForwardingCase(
        "computed reference",
        aliasForwardingFixture + '\nconst other = $["_aliased_value_expression"];',
      ),
      aliasForwardingCase(
        "dynamic reference",
        aliasForwardingFixture + "\nconst other = $[selected];",
      ),
      aliasForwardingCase(
        "explicit suppression",
        aliasForwardingFixture.replace(
          "    _aliased_value_expression:",
          "    // oxlint-disable-next-line rule-to-test/alias-forwarding-inline\n    _aliased_value_expression:",
        ),
      ),
      aliasForwardingCase(
        "alias-body suppression",
        aliasForwardingFixture.replace(
          "($) => alias($._value_expression, $.value_expression)",
          "($) =>\n      // oxlint-disable-next-line rule-to-test/alias-forwarding-inline\n      alias($._value_expression, $.value_expression)",
        ),
      ),
    ],
  });
  writeFileSync(
    join(aliasForwardingDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._aliased_value_expression] });",
  );
  new RuleTester().run("alias-forwarding-inline root metadata", aliasForwardingInline, {
    valid: [
      {
        ...aliasForwardingCase("inline metadata in root grammar"),
        filename: join(aliasForwardingDirectory, "grammar", "values.js"),
      },
    ],
    invalid: [],
  });
  rmSync(join(aliasForwardingDirectory, "grammar.js"));
  mkdirSync(join(aliasForwardingDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(aliasForwardingDirectory, "grammar", "precedences", "values.js"),
    "export default ($) => [[$._aliased_value_expression, $.other]];",
  );
  new RuleTester().run("alias-forwarding-inline external precedence", aliasForwardingInline, {
    valid: [aliasForwardingCase("precedence module retains wrapper identity")],
    invalid: [],
  });
} finally {
  rmSync(aliasForwardingDirectory, { recursive: true, force: true });
}

const retainedInfixFixture = `export default grammar({
  inline: ($) => [],
  rules: {
    _logical_operator: ($) => choice($._kw_and, $._kw_or),
    binary_expression: ($) => binary_expression($, $._expression, $._comparison_operator),
    binary_expression_no_eq: ($) => binary_expression($, $._statement_expression, $._comparison_operator_no_eq, choice("+", "-")),
  },
});
function binary_expression($, expression, comparison_operator, additive_operator = $.__additive_operator) {
  return choice(
    prec.left("multiplication", seq(expression, $.__multiplicative_operator, expression)),
    prec.left("add", seq(expression, additive_operator, expression)),
    prec.left("compare", seq(expression, comparison_operator, expression)),
    prec.left("logical", seq(expression, $._logical_operator, expression)),
  );
}`;
const retainedInfixDirectory = mkdtempSync(join(tmpdir(), "abl-infix-choice-inline-"));
const retainedInfixCase = (name, code) => ({
  name,
  code,
  cwd: retainedInfixDirectory,
  filename: join(retainedInfixDirectory, "grammar.js"),
});
const retainedInfixMessage =
  /retains a compact infix choice.*across 2 operand contexts.*large states and actions.*anonymous fields/;
try {
  new RuleTester().run("infix-choice-inline", infixChoiceInline, {
    invalid: [
      {
        ...retainedInfixCase(
          "preoptimization logical selector and complete binary factory",
          retainedInfixFixture,
        ),
        errors: [{ message: retainedInfixMessage }],
      },
      {
        ...retainedInfixCase(
          "other infix family with punctuation and keyword operands",
          retainedInfixFixture
            .replaceAll("_logical_operator", "__join_ops")
            .replaceAll("binary_expression", "infix_form")
            .replace("choice($._kw_and, $._kw_or)", 'choice("|", kw("UNION"), kw("INTERSECT"))')
            .replace('prec.left("logical",', 'prec.right("set_join",'),
        ),
        errors: [{ message: retainedInfixMessage }],
      },
      {
        ...retainedInfixCase(
          "unrelated suppression does not hide the suggestion",
          retainedInfixFixture.replace(
            "    _logical_operator:",
            "    // oxlint-disable-next-line rule-to-test/other-rule\n    _logical_operator:",
          ),
        ),
        errors: [{ message: retainedInfixMessage }],
      },
    ],
    valid: [
      retainedInfixCase(
        "already inlined",
        retainedInfixFixture.replace("inline: ($) => []", "inline: ($) => [$._logical_operator]"),
      ),
      retainedInfixCase(
        "public selector",
        retainedInfixFixture.replaceAll("_logical_operator", "logical_operator"),
      ),
      retainedInfixCase(
        "same operand contexts",
        retainedInfixFixture.replace("$._statement_expression", "$._expression"),
      ),
      retainedInfixCase(
        "only one factory caller",
        retainedInfixFixture.replace(/    binary_expression_no_eq:.*\n/, ""),
      ),
      ...[
        "optional($._kw_or)",
        "seq($._kw_or, $.value)",
        "alias($._kw_or, $.operator)",
        "$._logical_operator",
        "$.operator",
        "kw(word)",
        "...operators",
        '""',
      ].map((branch) =>
        retainedInfixCase(
          `unsafe choice branch ${branch}`,
          retainedInfixFixture.replace("$._kw_or)", `${branch})`),
        ),
      ),
      retainedInfixCase(
        "precedence on selector itself",
        retainedInfixFixture.replace(
          "choice($._kw_and, $._kw_or)",
          'prec("logical", choice($._kw_and, $._kw_or))',
        ),
      ),
      ...["field", "alias", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
        retainedInfixCase(
          `wrapped selector ${wrapper}`,
          retainedInfixFixture.replace(
            "seq(expression, $._logical_operator, expression)",
            `seq(expression, ${wrapper}(${wrapper === "field" ? '"operator", ' : wrapper === "prec.dynamic" ? "1, " : ""}$._logical_operator${wrapper === "alias" ? ", $.operator" : ""}), expression)`,
          ),
        ),
      ),
      retainedInfixCase(
        "distinct infix operands",
        retainedInfixFixture.replace(
          "seq(expression, $._logical_operator, expression)",
          "seq(expression, $._logical_operator, comparison_operator)",
        ),
      ),
      retainedInfixCase(
        "numeric precedence",
        retainedInfixFixture.replace('prec.left("logical",', "prec.left(1,"),
      ),
      retainedInfixCase(
        "dynamic precedence",
        retainedInfixFixture.replace('prec.left("logical",', "prec.dynamic(1,"),
      ),
      retainedInfixCase(
        "exported factory",
        retainedInfixFixture.replace(
          "function binary_expression(",
          "export function binary_expression(",
        ),
      ),
      retainedInfixCase(
        "factory has extra statements",
        retainedInfixFixture.replace("  return choice(", "  const extra = 1;\n  return choice("),
      ),
      retainedInfixCase(
        "aliased factory result",
        retainedInfixFixture.replace(
          "binary_expression($, $._expression, $._comparison_operator)",
          "alias(binary_expression($, $._expression, $._comparison_operator), $.binary)",
        ),
      ),
      retainedInfixCase(
        "factory used outside grammar",
        retainedInfixFixture +
          "\nconst extra = binary_expression($, $._other, $._comparison_operator);",
      ),
      retainedInfixCase(
        "extra alias use of selector",
        retainedInfixFixture.replace(
          "  rules: {",
          "  rules: { extra: ($) => alias($._logical_operator, $.operator),",
        ),
      ),
      retainedInfixCase(
        "computed reference",
        retainedInfixFixture.replace(
          "seq(expression, $._logical_operator,",
          'seq(expression, $["_logical_operator"],',
        ),
      ),
      retainedInfixCase(
        "unknown dynamic reference",
        retainedInfixFixture + "\nconst extra = $[selected];",
      ),
      ...["conflicts", "supertypes", "externals", "precedences", "extras", "word"].map((metadata) =>
        retainedInfixCase(
          `metadata ${metadata}`,
          retainedInfixFixture.replace(
            "  rules: {",
            `  ${metadata}: ($) => [$._logical_operator],\n  rules: {`,
          ),
        ),
      ),
      retainedInfixCase(
        "scalar word metadata",
        retainedInfixFixture.replace(
          "  rules: {",
          "  word: ($) => $._logical_operator,\n  rules: {",
        ),
      ),
      retainedInfixCase(
        "suppressed selector",
        retainedInfixFixture.replace(
          "    _logical_operator:",
          "    // oxlint-disable-next-line rule-to-test/infix-choice-inline\n    _logical_operator:",
        ),
      ),
      retainedInfixCase(
        "suppressed caller",
        retainedInfixFixture.replace(
          "    binary_expression_no_eq:",
          "    // oxlint-disable-next-line rule-to-test/infix-choice-inline\n    binary_expression_no_eq:",
        ),
      ),
      retainedInfixCase(
        "suppressed infix use",
        retainedInfixFixture.replace(
          '    prec.left("logical",',
          '    // oxlint-disable-next-line rule-to-test/infix-choice-inline\n    prec.left("logical",',
        ),
      ),
    ],
  });
  writeFileSync(
    join(retainedInfixDirectory, "grammar.js"),
    "export default grammar({ word: ($) => $._logical_operator });",
  );
  new RuleTester().run("infix-choice-inline cross-file word", infixChoiceInline, {
    valid: [
      {
        ...retainedInfixCase("root scalar word identity", retainedInfixFixture),
        filename: join(retainedInfixDirectory, "grammar", "operators.js"),
      },
    ],
    invalid: [],
  });
  rmSync(join(retainedInfixDirectory, "grammar.js"));
  mkdirSync(join(retainedInfixDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(retainedInfixDirectory, "grammar", "precedences", "infix.js"),
    "export default ($) => [[$._logical_operator, $.value]];",
  );
  new RuleTester().run("infix-choice-inline external precedence", infixChoiceInline, {
    valid: [retainedInfixCase("cross-file precedence dependency", retainedInfixFixture)],
    invalid: [],
  });
} finally {
  rmSync(retainedInfixDirectory, { recursive: true, force: true });
}

const literalAliasBoundaryFixture = (
  literal = "$.number_literal",
  aliased = "alias($.__example_bracketed_value, $.bracketed_value)",
  definition = 'seq("[", $.number_literal, "]")',
) => `export default ({ kw }) => ({
  __example: ($) => seq(kw("EXAMPLE"), field("value", choice($.identifier, ${literal}, ${aliased})), $._terminator),
  __example_bracketed_value: ($) => ${definition},
});`;
const beforeNewTypeChoice = readFileSync(
  new URL("./fixtures/new-embedded-type-choice.js", import.meta.url),
  "utf8",
);
new RuleTester().run("literal-compound-alias-boundary", literalCompoundAliasBoundary, {
  valid: [
    literalAliasBoundaryFixture("$.identifier"),
    literalAliasBoundaryFixture("$._number_literal"),
    literalAliasBoundaryFixture(undefined, "$.__example_bracketed_value"),
    literalAliasBoundaryFixture(
      undefined,
      "alias($.__example_bracketed_value, $._bracketed_value)",
    ),
    literalAliasBoundaryFixture(undefined, "alias(token(/value/), $.bracketed_value)"),
    literalAliasBoundaryFixture(undefined, "alias($[source], $.bracketed_value)"),
    literalAliasBoundaryFixture(undefined, "alias($._shared_value, $.bracketed_value)"),
    literalAliasBoundaryFixture(undefined, undefined, 'token(seq("[", /value/, "]"))'),
    literalAliasBoundaryFixture(undefined, undefined, 'seq("[", $.number_literal, ")")'),
    literalAliasBoundaryFixture(undefined, undefined, 'seq(kw("VALUE"), $.number_literal)'),
    literalAliasBoundaryFixture(undefined, undefined, 'seq("[", $.__example, "]")'),
    literalAliasBoundaryFixture(undefined, undefined, 'seq("[", $.__example_bracketed_value, "]")'),
    literalAliasBoundaryFixture().replace(
      "  __example_bracketed_value: ($) =>",
      "  __missing_value: ($) =>",
    ),
    literalAliasBoundaryFixture().replace('field("value", choice(', "field(label, choice("),
    literalAliasBoundaryFixture().replace("$.identifier, $.number_literal", "$.number_literal"),
    literalAliasBoundaryFixture().replace(
      "$.number_literal, alias(",
      "$.number_literal, $.identifier, alias(",
    ),
    literalAliasBoundaryFixture()
      .replace('field("value", choice(', 'field("value", prec.right(choice(')
      .replace(")), $._terminator", "))), $._terminator"),
    literalAliasBoundaryFixture()
      .replace("seq(kw", "token(seq(kw")
      .replace("$._terminator),", "$._terminator)),"),
    literalAliasBoundaryFixture()
      .replace("seq(kw", "alias(seq(kw")
      .replace("$._terminator),", "$._terminator), $.item),"),
    literalAliasBoundaryFixture()
      .replace("seq(kw", "prec.dynamic(1, seq(kw")
      .replace("$._terminator),", "$._terminator)),"),
    literalAliasBoundaryFixture().replace("export default ({ kw }) => (", "const unrelated = ("),
    literalAliasBoundaryFixture().replace(
      "  __example:",
      "  // oxlint-disable-next-line rule-to-test/literal-compound-alias-boundary\n  __example:",
    ),
    literalAliasBoundaryFixture().replace(
      "choice($.identifier",
      "choice(\n// oxlint-disable-next-line rule-to-test/literal-compound-alias-boundary\n$.identifier",
    ),
    literalAliasBoundaryFixture().replace(
      "  __example_bracketed_value:",
      "  // oxlint-disable-next-line rule-to-test/literal-compound-alias-boundary\n  __example_bracketed_value:",
    ),
    literalAliasBoundaryFixture().replace(
      "$.number_literal, alias",
      "\n// oxlint-disable-next-line rule-to-test/literal-compound-alias-boundary\n$.number_literal, alias",
    ),
    literalAliasBoundaryFixture().replace(
      "alias($.__example_bracketed_value",
      "\n// oxlint-disable-next-line rule-to-test/literal-compound-alias-boundary\nalias($.__example_bracketed_value",
    ),
    `// oxlint-disable rule-to-test/literal-compound-alias-boundary
${literalAliasBoundaryFixture()}`,
    `export default grammar({ inline: ($) => [$[symbol]], rules: {
      __example: ($) => seq("EXAMPLE", field("value", choice($.identifier, $.number_literal, alias($.__example_bracketed_value, $.bracketed_value))), $._terminator),
      __example_bracketed_value: ($) => seq("[", $.number_literal, "]"),
    } });`,
    `export default grammar({ inline: ($) => [$["__example"]], rules: {
      __example: ($) => seq("EXAMPLE", field("value", choice($.identifier, $.number_literal, alias($.__example_bracketed_value, $.bracketed_value))), $._terminator),
      __example_bracketed_value: ($) => seq("[", $.number_literal, "]"),
    } });`,
    ...["inline", "conflicts", "precedences", "supertypes", "externals"].flatMap((metadata) =>
      ["__example", "__example_bracketed_value"].map(
        (name) =>
          `export default grammar({ ${metadata}: ($) => [$.${name}], rules: {
          __example: ($) => seq("EXAMPLE", field("value", choice($.identifier, $.number_literal, alias($.__example_bracketed_value, $.bracketed_value))), $._terminator),
          __example_bracketed_value: ($) => seq("[", $.number_literal, "]"),
        } });`,
      ),
    ),
    `export default grammar({ rules: { nested: {
      __example: ($) => seq("EXAMPLE", field("value", choice($.identifier, $.number_literal, alias($.__example_bracketed_value, $.bracketed_value))), $._terminator),
      __example_bracketed_value: ($) => seq("[", $.number_literal, "]"),
    } } });`,
    `export default ({ kw }) => ({
      __example: ($) => seq("EXAMPLE", field("value", choice($.identifier, $.__example_literal_or_bracketed_value)), $._terminator),
      __example_literal_or_bracketed_value: ($) => choice($.number_literal, alias($.__example_bracketed_value, $.bracketed_value)),
      __example_bracketed_value: ($) => seq("[", $.number_literal, "]"),
    });`,
  ],
  invalid: [
    {
      code: beforeNewTypeChoice,
      errors: [
        {
          message: /type choice contains adjacent literal and named generic_type/,
        },
      ],
    },
    {
      code: literalAliasBoundaryFixture(),
      errors: [
        {
          message: /value choice contains adjacent literal and named bracketed_value/,
        },
      ],
    },
    {
      code: literalAliasBoundaryFixture(
        "alias($.__example_bracketed_value, $.bracketed_value)",
        "$.number_literal",
      ),
      errors: [
        {
          message: /value choice contains adjacent literal and named bracketed_value/,
        },
      ],
    },
    {
      code: literalAliasBoundaryFixture(
        "$.string_literal",
        undefined,
        'seq($.identifier, "<", $.identifier, ">")',
      ),
      errors: [{ message: /value choice contains adjacent literal/ }],
    },
    {
      code: literalAliasBoundaryFixture()
        .replace("seq(kw", 'prec.right("example", seq(kw')
        .replace("$._terminator),", "$._terminator)),"),
      errors: [{ message: /value choice contains adjacent literal/ }],
    },
    {
      code: `export default grammar({ rules: {
      __example: ($) => seq("EXAMPLE", field("value", choice($.identifier, $.number_literal, alias($.__example_bracketed_value, $.bracketed_value))), $._terminator),
      __example_bracketed_value: ($) => seq("[", $.number_literal, "]"),
    } });`,
      errors: [{ message: /value choice contains adjacent literal/ }],
    },
  ],
});

const literalAliasDirectory = mkdtempSync(join(tmpdir(), "abl-literal-compound-alias-"));
try {
  const filename = join(literalAliasDirectory, "new.js");
  writeFileSync(
    join(literalAliasDirectory, "grammar.js"),
    "export default grammar({ conflicts: ($) => [[$.__new_generic_type]], rules: {} });",
  );
  new RuleTester().run(
    "literal-compound-alias-boundary cross-file metadata",
    literalCompoundAliasBoundary,
    {
      valid: [{ cwd: literalAliasDirectory, filename, code: beforeNewTypeChoice }],
      invalid: [],
    },
  );
} finally {
  rmSync(literalAliasDirectory, { recursive: true, force: true });
}

const optionalFlagMarkerFixture = (
  flag = 'optional(alias(kw("EXPLICIT"), $.explicit))',
  marker = "$.__block_marker",
  delimiter = 'alias($._colon, ":")',
  end = "$._kw_end",
  definition = 'alias(kw("COMPARES"), $.compares)',
) => `export default ({ kw }) => ({
  __block: ($) => seq(${flag}, ${marker}, ${delimiter}, $.__clauses, optional($.__block_marker), ${end}),
  __block_marker: ($) => ${definition},
});`;
new RuleTester().run("optional-flag-marker-prefix", optionalFlagMarkerPrefix, {
  valid: [
    optionalFlagMarkerFixture("optional($.identifier)"),
    optionalFlagMarkerFixture('alias(kw("EXPLICIT"), $.explicit)'),
    optionalFlagMarkerFixture("optional(alias(kw(flag), $.explicit))"),
    optionalFlagMarkerFixture('optional(alias(kw("EXPLICIT", options), $.explicit))'),
    optionalFlagMarkerFixture('optional(alias(kw("EXPLICIT"), $._explicit))'),
    optionalFlagMarkerFixture(undefined, "$.block_marker"),
    optionalFlagMarkerFixture(undefined, '$["__block_marker"]'),
    optionalFlagMarkerFixture(undefined, "$.__missing_marker"),
    optionalFlagMarkerFixture(undefined, undefined, '":"'),
    optionalFlagMarkerFixture(undefined, undefined, 'alias($._colon, "{")'),
    optionalFlagMarkerFixture(undefined, undefined, 'alias($._namedot, ":")'),
    optionalFlagMarkerFixture(undefined, undefined, undefined, "$._terminator"),
    optionalFlagMarkerFixture(undefined, undefined, undefined, undefined, "$.identifier"),
    optionalFlagMarkerFixture(undefined, undefined, undefined, undefined, 'kw("COMPARES")'),
    optionalFlagMarkerFixture(
      undefined,
      undefined,
      undefined,
      undefined,
      'alias(kw("COMPARES"), $._compares)',
    ),
    optionalFlagMarkerFixture(
      undefined,
      undefined,
      undefined,
      undefined,
      "alias(token(/COMPARES/i), $.compares)",
    ),
    optionalFlagMarkerFixture()
      .replace("__block: ($) => seq(", "__block: ($) => token(seq(")
      .replace("$._kw_end),", "$._kw_end)),"),
    optionalFlagMarkerFixture().replace(
      "  __block:",
      "  // oxlint-disable-next-line rule-to-test/optional-flag-marker-prefix\n  __block:",
    ),
    optionalFlagMarkerFixture().replace(
      "  __block_marker:",
      "  // oxlint-disable-next-line rule-to-test/optional-flag-marker-prefix\n  __block_marker:",
    ),
    optionalFlagMarkerFixture().replace(
      "seq(optional(alias",
      "seq(\n// oxlint-disable-next-line rule-to-test/optional-flag-marker-prefix\noptional(alias",
    ),
    optionalFlagMarkerFixture().replace("export default ({ kw }) => (", "const unrelated = ("),
    `export default ({ kw }) => ({
      __block: ($) => seq($.__opener, alias($._colon, ":"), $.__clauses, $._kw_end),
      __opener: ($) => seq(optional(alias(kw("EXPLICIT"), $.explicit)), $.__block_marker),
      __block_marker: ($) => alias(kw("COMPARES"), $.compares),
    });`,
    optionalFlagMarkerFixture()
      .replace("__block: ($) => seq(", "__block: ($) => prec.dynamic(1, seq(")
      .replace("$._kw_end),", "$._kw_end)),"),
    `export default grammar({ rules: {
      __block: ($) => seq(optional(alias(kw("EXPLICIT"), $.explicit)), $.__block_marker, alias($._colon, ":"), $.__clauses, $._kw_end),
      other: { __block_marker: ($) => alias(kw("COMPARES"), $.compares) },
    } });`,
  ],
  invalid: [
    {
      name: "original COMPARES block with optional EXPLICIT marker",
      code: optionalFlagMarkerFixture(),
      errors: [
        {
          message:
            /__block starts an END-closed block.*extracting only the flag and marker.*Keep the colon at its original caller/,
        },
      ],
    },
    {
      name: "keyword abbreviation options and existing aliases remain exact",
      code: optionalFlagMarkerFixture('optional(alias(kw("EXPLICIT", { offset: 3 }), $.explicit))'),
      errors: [
        {
          message: /retain every alias, keyword option, field scope and closing tail/,
        },
      ],
    },
    {
      name: "shared keyword aliases remain eligible",
      code: optionalFlagMarkerFixture(
        "optional(alias($._kw_explicit, $.explicit))",
        undefined,
        undefined,
        undefined,
        "alias($._kw_compares, $.compares)",
      ),
      errors: [
        {
          message: /compare complete valid and error trees and node-schema required flags/,
        },
      ],
    },
    {
      name: "static outer precedence stays with the block",
      code: optionalFlagMarkerFixture()
        .replace("__block: ($) => seq(", '__block: ($) => prec.right("block", seq(')
        .replace("$._kw_end),", "$._kw_end)),"),
      errors: [{ message: /non-empty hidden prefix/ }],
    },
  ],
});

const privateKeywordChoiceBody = 'choice($._kw_column, kw("COLUMNS"), kw("COL"))';
const privateKeywordChoiceFixture = (
  body = privateKeywordChoiceBody,
  uses = 'choice(seq(field("column", $.number_literal), $.__keyword_selector), seq($.__keyword_selector, field("column", $._expression)))',
  metadata = "",
) => `export default grammar({ ${metadata} rules: {
  __keyword_selector: ($) => ${body},
  option: ($) => ${uses},
} });`;
new RuleTester().run(
  "multi-use-private-keyword-choice-inline",
  multiUsePrivateKeywordChoiceInline,
  {
    valid: [
      privateKeywordChoiceFixture().replaceAll("__keyword_selector", "keyword_selector"),
      privateKeywordChoiceFixture().replaceAll("__keyword_selector", "_keyword_selector"),
      privateKeywordChoiceFixture(undefined, "$.__keyword_selector"),
      privateKeywordChoiceFixture(undefined, "$.other"),
      privateKeywordChoiceFixture("choice($._kw_column, $._kw_row)"),
      privateKeywordChoiceFixture('choice(kw("COLUMNS"), kw("COL"))'),
      privateKeywordChoiceFixture('choice($.identifier, kw("COL"))'),
      privateKeywordChoiceFixture("choice($._kw_column, kw(keyword))"),
      privateKeywordChoiceFixture('choice($._kw_column, kw("COL", options))'),
      privateKeywordChoiceFixture('choice($._kw_column, alias(kw("COL"), $.column))'),
      privateKeywordChoiceFixture('choice($._kw_column, $.__keyword_selector, kw("COL"))'),
      privateKeywordChoiceFixture('prec.right(choice($._kw_column, kw("COL")))'),
      privateKeywordChoiceFixture('choice($._kw_column, kw("COL"), ...keywords)'),
      privateKeywordChoiceFixture(
        'choice($._kw_column, kw("A"), kw("B"), kw("C"), kw("D"), kw("E"))',
      ),
      privateKeywordChoiceFixture(undefined, 'seq($.__keyword_selector, $["__keyword_selector"])'),
      ...["alias", "token", "token.immediate", "prec.dynamic", "custom"].map((wrapper) =>
        privateKeywordChoiceFixture(
          undefined,
          `seq($.__keyword_selector, ${wrapper}($.__keyword_selector, $.value))`,
        ),
      ),
      privateKeywordChoiceFixture(
        undefined,
        "seq($.__keyword_selector, prec.right(priority, $.__keyword_selector))",
      ),
      ...["inline", "conflicts", "precedences", "supertypes", "externals"].map((metadata) =>
        privateKeywordChoiceFixture(
          undefined,
          undefined,
          `${metadata}: ($) => [$.__keyword_selector],`,
        ),
      ),
      privateKeywordChoiceFixture().replace(
        "  __keyword_selector:",
        "  // oxlint-disable-next-line rule-to-test/multi-use-private-keyword-choice-inline\n  __keyword_selector:",
      ),
      privateKeywordChoiceFixture().replace(
        "  option:",
        "  // oxlint-disable-next-line rule-to-test/multi-use-private-keyword-choice-inline\n  option:",
      ),
      `const value = { __keyword_selector: ($) => ${privateKeywordChoiceBody}, option: ($) => seq($.__keyword_selector, $.__keyword_selector) };`,
    ],
    invalid: [
      {
        name: "original FRAME COLUMN selector before and after a field",
        filename: join(process.cwd(), "grammar.js"),
        code: `export default ({ kw }) => ({
        __frame_option: ($) => choice(
          seq(field("column", $.number_literal), $.__frame_column_keyword),
          seq($.__frame_column_keyword, field("column", $.__frame_expression)),
        ),
        // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        __frame_column_keyword: ($) => choice($._kw_column, kw("COLUMNS"), kw("COL")),
      });`,
        errors: [
          {
            message: /__frame_column_keyword has 2 unaliased local uses.*private selector/,
          },
        ],
      },
      {
        code: privateKeywordChoiceFixture(),
        errors: [{ message: /try adding it to grammar.inline/ }],
      },
      {
        name: "keyword abbreviation options and field scopes remain exact",
        code: privateKeywordChoiceFixture(
          'choice(kw("COLUMNS", {alias: "COL", offset: 3}), $._kw_column)',
          'seq(field("first", $.__keyword_selector), optional(field("second", $.__keyword_selector)))',
        ),
        errors: [
          {
            message: /abbreviation options, alternative order and caller fields/,
          },
        ],
      },
      {
        name: "static caller precedence and multiple rule uses",
        code: privateKeywordChoiceFixture(
          undefined,
          "prec.right(seq($.__keyword_selector, $.value))",
        ).replace("} });", "second: ($) => optional($.__keyword_selector), } });"),
        errors: [{ message: /compare action costs against state and byte savings/ }],
      },
    ],
  },
);
const privateKeywordChoiceMetadata = mkdtempSync(join(tmpdir(), "abl-private-keyword-choice-"));
try {
  writeFileSync(
    join(privateKeywordChoiceMetadata, "grammar.js"),
    "export default grammar({ inline: ($) => [$.__keyword_selector], rules: {} });",
  );
  new RuleTester().run("private keyword choice root metadata", multiUsePrivateKeywordChoiceInline, {
    valid: [
      {
        cwd: privateKeywordChoiceMetadata,
        filename: join(privateKeywordChoiceMetadata, "grammar", "frame.js"),
        code: privateKeywordChoiceFixture(),
      },
    ],
    invalid: [],
  });
  writeFileSync(
    join(privateKeywordChoiceMetadata, "grammar.js"),
    "export default grammar({ rules: {} });",
  );
  mkdirSync(join(privateKeywordChoiceMetadata, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(privateKeywordChoiceMetadata, "grammar", "precedences", "frame.js"),
    "export default ($) => [[$.binary_expression, $.__keyword_selector]];",
  );
  new RuleTester().run(
    "private keyword choice declared precedence",
    multiUsePrivateKeywordChoiceInline,
    {
      valid: [
        {
          cwd: privateKeywordChoiceMetadata,
          filename: join(privateKeywordChoiceMetadata, "grammar", "frame.js"),
          code: privateKeywordChoiceFixture(),
        },
      ],
      invalid: [],
    },
  );
} finally {
  rmSync(privateKeywordChoiceMetadata, { recursive: true, force: true });
}

const nestedFieldBody =
  'seq(field("object", $._qualified_identifier), optional($.__on_database_event_tail), choice($.__on_revert_action, $._statement))';
const nestedFieldBodyFixture = (body = nestedFieldBody, head = "$.__on_database_event_head") =>
  `export default () => ({ on_statement: ($) => seq(${head}, ${body}) });`;
const originalNestedDatabaseEventSource = `export default ({ kw }) => ({
  on_statement: ($) =>
    prec.right(
      seq(
        $._kw_on,
        choice(
          seq($.__on_ui_events, $.__on_ui_event_target, $.__on_trigger_action),
          choice(
            seq(
              $.__on_database_event_head,
              seq(
                field("object", $._qualified_identifier),
                optional($.__on_database_event_tail),
                choice($.__on_revert_action, $._statement),
              ),
            ),
            seq(
              field("event", $._kw_delete),
              $._kw_of,
              field("widget", alias($._frame_browse_menu_widget, $.widget_phrase)),
              // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
              optional(alias(kw("ANYWHERE"), $.anywhere)),
              $.__on_trigger_action,
            ),
          ),
          seq(
            field("event", $.__on_key_label),
            field("function", alias($.__on_key_function, $.key_function)),
            $._terminator,
          ),
          $.__on_web_notify_branch,
        ),
      ),
    ),
});`;
new RuleTester().run("nested-field-body-extraction", nestedFieldBodyExtraction, {
  valid: [
    nestedFieldBodyFixture("$.__on_database_event_body"),
    nestedFieldBodyFixture(undefined, "$.head"),
    nestedFieldBodyFixture(undefined, 'kw("ON")'),
    nestedFieldBodyFixture(
      nestedFieldBody.replace(
        'field("object", $._qualified_identifier)',
        "$._qualified_identifier",
      ),
    ),
    nestedFieldBodyFixture(nestedFieldBody.replace('field("object",', "field(name,")),
    nestedFieldBodyFixture(nestedFieldBody.replace("$._qualified_identifier", "$._kw_on")),
    nestedFieldBodyFixture(nestedFieldBody.replace("$._qualified_identifier", "$.on_statement")),
    nestedFieldBodyFixture(
      nestedFieldBody.replace("$._qualified_identifier", "optional($.identifier)"),
    ),
    nestedFieldBodyFixture(
      nestedFieldBody.replace("optional($.__on_database_event_tail)", "$.__on_database_event_tail"),
    ),
    nestedFieldBodyFixture(nestedFieldBody.replace("$.__on_database_event_tail", "$.options")),
    nestedFieldBodyFixture(nestedFieldBody.replace("$.__on_revert_action", "$.revert")),
    nestedFieldBodyFixture(nestedFieldBody.replace("$._statement", "$.statement")),
    nestedFieldBodyFixture(
      nestedFieldBody.replace(
        "$.__on_revert_action, $._statement",
        "$._statement, $.__on_revert_action",
      ),
    ),
    nestedFieldBodyFixture(nestedFieldBody.replace("$._statement)", "$._statement, $.other)")),
    nestedFieldBodyFixture(nestedFieldBody.replace("$.__on_database_event_tail", "dynamic($)")),
    nestedFieldBodyFixture(`prec.right(${nestedFieldBody})`),
    nestedFieldBodyFixture().replace(
      "seq($.__on_database_event_head,",
      "seq($.marker, $.__on_database_event_head,",
    ),
    ...["token", "token.immediate", "prec.dynamic", "alias", "field"].map((wrapper) =>
      nestedFieldBodyFixture()
        .replace(
          "=> seq(",
          `=> ${wrapper}(${wrapper === "prec.dynamic" ? "1, " : wrapper === "field" ? '\"body\", ' : ""}seq(`,
        )
        .replace(")) });", `))${wrapper === "alias" ? ", $.body" : ""}) });`),
    ),
    nestedFieldBodyFixture()
      .replace("=> seq(", "=> prec.right(priority, seq(")
      .replace(")) });", "))) });"),
    nestedFieldBodyFixture().replace(
      "on_statement:",
      "// oxlint-disable-next-line rule-to-test/nested-field-body-extraction\non_statement:",
    ),
    nestedFieldBodyFixture().replace(
      nestedFieldBody,
      `\n// oxlint-disable-next-line rule-to-test/nested-field-body-extraction\n${nestedFieldBody}`,
    ),
    `const value = seq($.__head, ${nestedFieldBody});`,
  ],
  invalid: [
    {
      name: "original ON database event branch",
      code: originalNestedDatabaseEventSource,
      errors: [{ message: /object-led body.*private non-empty body helper/ }],
    },
    {
      code: nestedFieldBodyFixture(),
      errors: [{ message: /option order, action alternatives/ }],
    },
    {
      name: "other field and private rule names",
      code: nestedFieldBodyFixture()
        .replaceAll("object", "record")
        .replaceAll("__on_database_event", "__trigger")
        .replaceAll("__on_revert_action", "__trigger_special_action"),
      errors: [{ message: /record-led body/ }],
    },
    {
      code: nestedFieldBodyFixture()
        .replace("seq($.__on_database_event_head,", "seq($.marker, seq($.__on_database_event_head,")
        .replace(")) });", "))) });"),
      errors: [{ message: /statement action choice/ }],
    },
    {
      code: nestedFieldBodyFixture()
        .replace("=> seq(", "=> prec.right(seq(")
        .replace(")) });", "))) });"),
      errors: [{ message: /all surrounding precedence/ }],
    },
    {
      code: nestedFieldBodyFixture()
        .replace("=> seq(", "=> prec(2, seq(")
        .replace(")) });", "))) });"),
      errors: [{ message: /validate complete trees/ }],
    },
  ],
});

const optionalPrefixHeadFixture = (
  prefix = "optional($.__modifier)",
  secondPrefix = prefix,
  marker = "$._kw_set",
  suffix = "optional($.__parameters), $.__tail",
) => `export default () => ({
  property_definition: ($) => seq($.__prefix, repeat1(choice(
    seq(${prefix}, $._kw_get, optional($.__parameters), $.__tail),
    seq(${secondPrefix}, ${marker}, ${suffix}),
  ))),
});`;
new RuleTester().run("optional-prefix-head-extraction", optionalPrefixHeadExtraction, {
  valid: [
    optionalPrefixHeadFixture("$.__modifier"),
    optionalPrefixHeadFixture("optional($.__modifier)", "optional($.__other)"),
    optionalPrefixHeadFixture(undefined, undefined, "$._kw_get"),
    optionalPrefixHeadFixture(undefined, undefined, "$.identifier"),
    optionalPrefixHeadFixture(undefined, undefined, "kw(keyword)"),
    optionalPrefixHeadFixture(undefined, undefined, "alias($._kw_set, $.setter)"),
    optionalPrefixHeadFixture(
      undefined,
      undefined,
      undefined,
      "optional($.__parameters), $.__other_tail",
    ),
    optionalPrefixHeadFixture().replaceAll(
      "optional($.__parameters), $.__tail",
      "optional($.__parameters), optional($.__tail)",
    ),
    optionalPrefixHeadFixture().replaceAll("optional($.__parameters), $.__tail", "$.__tail"),
    optionalPrefixHeadFixture()
      .replace("repeat1(choice(", "repeat1(token(choice(")
      .replace("  ))),", "  )))),"),
    optionalPrefixHeadFixture()
      .replace("repeat1(choice(", "repeat1(alias(choice(")
      .replace("  ))),", "  ), $.accessor))),"),
    optionalPrefixHeadFixture()
      .replace("repeat1(choice(", "repeat1(prec.dynamic(1, choice(")
      .replace("  ))),", "  )))),"),
    optionalPrefixHeadFixture()
      .replace("repeat1(choice(", "repeat1(prec.right(priority, choice(")
      .replace("  ))),", "  )))),"),
    optionalPrefixHeadFixture().replace(
      "property_definition:",
      "// oxlint-disable-next-line rule-to-test/optional-prefix-head-extraction\nproperty_definition:",
    ),
    optionalPrefixHeadFixture().replace(
      "repeat1(choice(",
      "repeat1(\n// oxlint-disable-next-line rule-to-test/optional-prefix-head-extraction\nchoice(",
    ),
    "const value = choice(seq(optional($.__modifier), $._kw_get, optional($.__parameters), $.__tail), seq(optional($.__modifier), $._kw_set, optional($.__parameters), $.__tail));",
  ],
  invalid: [
    {
      code: optionalPrefixHeadFixture(),
      errors: [{ message: /non-empty hidden header/ }],
    },
    {
      code: optionalPrefixHeadFixture(undefined, undefined, 'kw("SET", {offset: 3})'),
      errors: [{ message: /ordered keyword choice/ }],
    },
    {
      code: optionalPrefixHeadFixture()
        .replace("repeat1(choice(", "repeat1(prec.right(choice(")
        .replace("  ))),", "  )))),"),
      errors: [{ message: /complete trees/ }],
    },
    {
      code: optionalPrefixHeadFixture().replace(
        "  ))),",
        "    seq(optional($.__modifier), $._kw_other, optional($.__parameters), $.__tail),\n  ))),",
      ),
      errors: [{ message: /distinct keywords/ }],
    },
  ],
});

const nestedEventHeadFixture = (
  head = 'field("event", $._kw_delete)',
  marker = "$._kw_of",
  shared = "$.__action",
  ordinary = 'field("event", choice($._kw_create, $._kw_find))',
) => `export default () => ({
  on_statement: ($) => prec.right(seq($._kw_on, choice(
    seq(${head}, ${marker}, choice(${shared}, seq(field("widget", $.widget), optional($.anywhere), $._statement))),
    seq(${ordinary}, $._kw_of, $.__action),
  ))),
});`;
new RuleTester().run("nested-event-head-extraction", nestedEventHeadExtraction, {
  valid: [
    nestedEventHeadFixture().replaceAll('field("event",', "alias("),
    nestedEventHeadFixture().replace('field("event", choice', 'field("other", choice'),
    nestedEventHeadFixture("$._kw_delete"),
    nestedEventHeadFixture('field("event", $.identifier)'),
    nestedEventHeadFixture('field("event", kw(keyword))'),
    nestedEventHeadFixture(undefined, "$._kw_on"),
    nestedEventHeadFixture(undefined, undefined, "$.__different"),
    nestedEventHeadFixture(
      undefined,
      undefined,
      undefined,
      'field("event", choice($._kw_delete, $._kw_find))',
    ),
    nestedEventHeadFixture(
      undefined,
      undefined,
      undefined,
      'field("event", choice($.identifier, $._kw_find))',
    ),
    nestedEventHeadFixture()
      .replace("choice($.__action, seq(", "choice(seq(")
      .replace("$._statement))),", "$._statement), $.__action)),"),
    nestedEventHeadFixture().replace("prec.right(", "prec.dynamic(1, "),
    nestedEventHeadFixture().replace("prec.right(", "token("),
    nestedEventHeadFixture().replace("prec.right(", "prec.right(priority, "),
    nestedEventHeadFixture().replace(
      'seq(field("widget", $.widget), optional($.anywhere), $._statement)',
      "seq(optional($.widget), optional($.action))",
    ),
    nestedEventHeadFixture().replace(
      "on_statement:",
      "// oxlint-disable-next-line rule-to-test/nested-event-head-extraction\non_statement:",
    ),
    nestedEventHeadFixture()
      .replace(
        "choice(\n",
        "choice(\n// oxlint-disable-next-line rule-to-test/nested-event-head-extraction\n",
      )
      .replace(
        "seq($._kw_on, choice(",
        "seq($._kw_on,\n// oxlint-disable-next-line rule-to-test/nested-event-head-extraction\nchoice(",
      ),
    'const value = choice(seq(field("event", $._kw_delete), $._kw_of, choice($.__action, seq($.widget, $.action))), seq(field("event", choice($._kw_create, $._kw_find)), $._kw_of, $.__action));',
  ],
  invalid: [
    {
      code: nestedEventHeadFixture(),
      errors: [{ message: /hidden head helper/ }],
    },
    {
      code: nestedEventHeadFixture('field("event", kw("DELETE", {offset: 3}))'),
      errors: [{ message: /preserve its priority/ }],
    },
    {
      code: nestedEventHeadFixture().replaceAll("$._kw_of", 'kw("OF")'),
      errors: [{ message: /exact field and marker/ }],
    },
  ],
});

const privateKeywordAliasChoiceFixture = (
  body = 'choice(alias(kw("PRIVATE"), $.access_modifier), alias(kw("PUBLIC", {offset: 3}), $.access_modifier), $.preprocessor_name)',
  uses = 'seq(optional($.__accessor_modifier), "GET", optional($.__accessor_modifier), "SET")',
  metadata = "",
) => `export default grammar({
  ${metadata}
  rules: {
    __accessor_modifier: ($) => ${body},
    item: ($) => ${uses},
  },
});`;
new RuleTester().run(
  "multi-use-private-keyword-alias-choice-inline",
  multiUsePrivateKeywordAliasChoiceInline,
  {
    valid: [
      privateKeywordAliasChoiceFixture().replaceAll("__accessor_modifier", "accessor_modifier"),
      privateKeywordAliasChoiceFixture().replaceAll("__accessor_modifier", "_accessor_modifier"),
      privateKeywordAliasChoiceFixture(undefined, "$.__accessor_modifier"),
      privateKeywordAliasChoiceFixture(undefined, "$.other"),
      privateKeywordAliasChoiceFixture(
        'choice(alias(kw("PRIVATE"), $.access_modifier), $.preprocessor_name)',
      ),
      privateKeywordAliasChoiceFixture(
        'choice(alias(kw("PRIVATE"), $.access_modifier), alias(kw("PUBLIC"), $.access_modifier))',
      ),
      privateKeywordAliasChoiceFixture(
        'choice(alias(kw(keyword), $.access_modifier), alias(kw("PUBLIC"), $.access_modifier), $.preprocessor_name)',
      ),
      privateKeywordAliasChoiceFixture(
        'choice(alias(kw("PRIVATE", options), $.access_modifier), alias(kw("PUBLIC"), $.access_modifier), $.preprocessor_name)',
      ),
      privateKeywordAliasChoiceFixture(
        'choice(alias($._kw_private, $.access_modifier), alias(kw("PUBLIC"), $.access_modifier), $.preprocessor_name)',
      ),
      privateKeywordAliasChoiceFixture(
        'choice(alias(kw("PRIVATE"), $._access_modifier), alias(kw("PUBLIC"), $.access_modifier), $.preprocessor_name)',
      ),
      privateKeywordAliasChoiceFixture(
        'choice(alias(kw("PRIVATE"), $.access_modifier), alias(kw("PUBLIC"), $.access_modifier), $.__accessor_modifier)',
      ),
      privateKeywordAliasChoiceFixture(
        'prec.right(choice(alias(kw("PRIVATE"), $.access_modifier), alias(kw("PUBLIC"), $.access_modifier), $.preprocessor_name))',
      ),
      privateKeywordAliasChoiceFixture(
        undefined,
        'seq($.__accessor_modifier, $["__accessor_modifier"])',
      ),
      ...["alias", "field", "token", "token.immediate", "prec.dynamic", "custom"].map((wrapper) =>
        privateKeywordAliasChoiceFixture(
          undefined,
          `seq($.__accessor_modifier, ${wrapper}($.__accessor_modifier, $.value))`,
        ),
      ),
      ...["inline", "conflicts", "precedences", "supertypes", "externals"].map((metadata) =>
        privateKeywordAliasChoiceFixture(
          undefined,
          undefined,
          `${metadata}: ($) => [$.__accessor_modifier],`,
        ),
      ),
      privateKeywordAliasChoiceFixture().replace(
        "    __accessor_modifier:",
        "    // oxlint-disable-next-line rule-to-test/multi-use-private-keyword-alias-choice-inline\n    __accessor_modifier:",
      ),
    ],
    invalid: [
      {
        code: privateKeywordAliasChoiceFixture(),
        errors: [{ message: /__accessor_modifier has 2 unaliased local uses/ }],
      },
      {
        code: privateKeywordAliasChoiceFixture(
          undefined,
          'choice(seq("GET", optional($.__accessor_modifier)), seq("SET", optional($.__accessor_modifier)))',
        ),
        errors: [
          {
            message: /preserve keyword identity, alternative order and alias visibility/,
          },
        ],
      },
      {
        code: privateKeywordAliasChoiceFixture(
          'choice($.preprocessor_name, alias(kw("PRIVATE"), $.access_modifier), alias(kw("STATIC"), $.static_modifier))',
        ),
        errors: [{ message: /try adding it to grammar.inline/ }],
      },
    ],
  },
);
const privateKeywordAliasChoiceMetadata = mkdtempSync(
  join(tmpdir(), "abl-private-keyword-alias-choice-"),
);
try {
  writeFileSync(
    join(privateKeywordAliasChoiceMetadata, "grammar.js"),
    "export default grammar({ inline: ($) => [$.__accessor_modifier], rules: {} });",
  );
  new RuleTester().run(
    "multi-use-private-keyword-alias-choice-inline cross-file metadata",
    multiUsePrivateKeywordAliasChoiceInline,
    {
      valid: [
        {
          cwd: privateKeywordAliasChoiceMetadata,
          filename: join(privateKeywordAliasChoiceMetadata, "grammar", "class.js"),
          code: privateKeywordAliasChoiceFixture(),
        },
      ],
      invalid: [],
    },
  );
} finally {
  rmSync(privateKeywordAliasChoiceMetadata, { recursive: true, force: true });
}

const privateKeywordFieldFixture = (
  body = 'seq($._kw_page_size, field("page_size", $._expression))',
  uses = "choice(seq($.__page_size, optional($.width)), seq($.width, optional($.__page_size)))",
  metadata = "",
) => `export default grammar({
  ${metadata}
  rules: {
    __page_size: ($) => ${body},
    item: ($) => ${uses},
  },
});`;
new RuleTester().run("multi-use-private-keyword-field-inline", multiUsePrivateKeywordFieldInline, {
  valid: [
    privateKeywordFieldFixture().replaceAll("__page_size", "page_size"),
    privateKeywordFieldFixture().replaceAll("__page_size", "_page_size"),
    privateKeywordFieldFixture(undefined, "$.__page_size"),
    privateKeywordFieldFixture(undefined, "$.other"),
    privateKeywordFieldFixture('seq($._expression, field("page_size", $._expression))'),
    privateKeywordFieldFixture('seq(kw(keyword), field("page_size", $._expression))'),
    privateKeywordFieldFixture('seq(kw("PAGE-SIZE", options), field("page_size", $._expression))'),
    privateKeywordFieldFixture('seq($._kw_page_size, optional(field("page_size", $._expression)))'),
    privateKeywordFieldFixture('seq($._kw_page_size, field("page_size", choice($.a, $.b)))'),
    privateKeywordFieldFixture("seq($._kw_page_size, field(name, $._expression))"),
    privateKeywordFieldFixture('seq($._kw_page_size, field("page_size", $.__page_size))'),
    privateKeywordFieldFixture(
      'prec.right(seq($._kw_page_size, field("page_size", $._expression)))',
    ),
    ...["alias", "field", "token", "token.immediate", "prec.dynamic", "custom"].map((wrapper) =>
      privateKeywordFieldFixture(
        undefined,
        `seq($.__page_size, ${wrapper}($.__page_size, $.value))`,
      ),
    ),
    privateKeywordFieldFixture(undefined, 'seq($.__page_size, $["__page_size"])'),
    ...["inline", "conflicts", "precedences", "supertypes", "externals"].map((metadata) =>
      privateKeywordFieldFixture(undefined, undefined, `${metadata}: ($) => [$.__page_size],`),
    ),
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/multi-use-private-keyword-field-inline
      __page_size: ($) => seq($._kw_page_size, field("page_size", $._expression)),
      item: ($) => seq($.__page_size, $.__page_size),
    });`,
  ],
  invalid: [
    {
      code: privateKeywordFieldFixture(),
      errors: [{ message: /__page_size has 2 unaliased local uses/ }],
    },
    {
      code: privateKeywordFieldFixture('seq(kw("PAGE-SIZE"), field("page_size", $._expression))'),
      errors: [{ message: /private keyword-plus-field sequence/ }],
    },
    {
      code: `export default () => ({
        __page_size: ($) => seq($._kw_page_size, field("page_size", $._expression)),
        first: ($) => seq("A", $.__page_size),
        second: ($) => seq("B", optional($.__page_size)),
      });`,
      errors: [{ message: /__page_size has 2 unaliased local uses/ }],
    },
  ],
});
const privateKeywordFieldMetadata = mkdtempSync(join(tmpdir(), "abl-private-keyword-field-"));
try {
  writeFileSync(
    join(privateKeywordFieldMetadata, "grammar.js"),
    "export default grammar({ inline: ($) => [$.__page_size], rules: {} });",
  );
  new RuleTester().run(
    "multi-use-private-keyword-field-inline cross-file metadata",
    multiUsePrivateKeywordFieldInline,
    {
      valid: [
        {
          cwd: privateKeywordFieldMetadata,
          filename: join(privateKeywordFieldMetadata, "grammar", "compile.js"),
          code: privateKeywordFieldFixture(),
        },
      ],
      invalid: [],
    },
  );
} finally {
  rmSync(privateKeywordFieldMetadata, { recursive: true, force: true });
}

const keywordAliasGrammar = (
  body = "alias($._kw_menu, $.identifier)",
  use = "$.__keyword_id",
) => `export default grammar({
  precedences: ($) => [[$.__keyword_id, $._widgets]],
  rules: {
    __keyword_id: ($) => ${body},
    item: ($) => seq("DISPLAY", ${use}),
  },
});`;
new RuleTester().run("precedence-keyword-alias-inline", precedenceKeywordAliasInline, {
  valid: [
    keywordAliasGrammar().replace("[[$.__keyword_id, $._widgets]]", "[]"),
    keywordAliasGrammar().replaceAll("__keyword_id", "keyword_id"),
    keywordAliasGrammar().replaceAll("__keyword_id", "_keyword_id"),
    keywordAliasGrammar("alias($.identifier, $.name)"),
    keywordAliasGrammar("alias($.__lexical_token, $.identifier)"),
    keywordAliasGrammar("alias(token(/MENU/i), $.identifier)"),
    keywordAliasGrammar("alias($._kw_menu, $._private_target)"),
    keywordAliasGrammar('prec("menu_identifier", alias($._kw_menu, $.identifier))'),
    keywordAliasGrammar("alias(kw(keyword), $.identifier)"),
    keywordAliasGrammar('alias(kw("MENU", options), $.identifier)'),
    keywordAliasGrammar(undefined, "$.other"),
    ...["alias", "token", "token.immediate", "prec.dynamic", "custom"].map((wrapper) =>
      keywordAliasGrammar(
        undefined,
        `${wrapper}(${wrapper === "prec.dynamic" ? "1, " : ""}$.__keyword_id${wrapper === "alias" ? ", $.value" : ""})`,
      ),
    ),
    keywordAliasGrammar(undefined, '$["__keyword_id"]'),
    keywordAliasGrammar(undefined, "$[selected]"),
    keywordAliasGrammar(undefined, "prec.right(priority, $.__keyword_id)"),
    ...["inline", "conflicts", "supertypes", "externals"].map((metadata) =>
      keywordAliasGrammar().replace("rules:", `${metadata}: ($) => [$.__keyword_id], rules:`),
    ),
    keywordAliasGrammar().replace(
      "__keyword_id:",
      "// oxlint-disable-next-line rule-to-test/precedence-keyword-alias-inline\n__keyword_id:",
    ),
    keywordAliasGrammar().replace("export default grammar(", "const unrelated = custom("),
  ],
  invalid: [
    {
      name: "transfer the keyword-only ordering before inlining",
      code: keywordAliasGrammar(),
      errors: [
        {
          message: /declared rule precedence.*transferring every ordering.*exact alias branch/,
        },
      ],
    },
    {
      name: "retain keyword abbreviation options and caller fields",
      code: keywordAliasGrammar(
        'alias(kw("MENU", { offset: 2 }), $.identifier)',
        'field("name", optional($.__keyword_id))',
      ),
      errors: [{ message: /Preserve keyword options, aliases, caller fields/ }],
    },
    {
      name: "report once for repeated uses and both directions of precedence",
      code: keywordAliasGrammar(undefined, "choice($.__keyword_id, $.__keyword_id)").replace(
        "[[$.__keyword_id, $._widgets]]",
        "[[$.higher, $.__keyword_id], [$.__keyword_id, $._widgets]]",
      ),
      errors: [{ message: /2 local uses.*every ordering.*all competing rules/ }],
    },
  ],
});

const keywordAliasFixture = mkdtempSync(join(tmpdir(), "abl-keyword-alias-lint-"));
try {
  mkdirSync(join(keywordAliasFixture, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(keywordAliasFixture, "grammar.js"),
    `export default grammar({
      inline: ($) => [$.__already_inline],
      conflicts: ($) => [[$.__ambiguous, $.other]],
      precedences: ($) => [[$.__root_ordered, $._widgets]],
      rules: {},
    });`,
  );
  writeFileSync(
    join(keywordAliasFixture, "grammar", "precedences", "display.js"),
    `// $.__commented is not an ordering.
    /* $.__block_commented is not an ordering. */
    const text = "$.__string";
    const template = \`$.__template\`;
    export default ($) => [
      [$.__ordered, $._widgets],
      [$.__already_inline, $._widgets],
      [$.__ambiguous, $._widgets],
    ];`,
  );
  const fixture = {
    cwd: keywordAliasFixture,
    filename: join(keywordAliasFixture, "grammar", "statements", "display.js"),
  };
  const externalAlias = (name) =>
    `export default () => ({ ${name}: ($) => alias($._kw_menu, $.identifier), item: ($) => seq("DISPLAY", $.${name}) });`;
  new RuleTester().run(
    "precedence-keyword-alias-inline cross-file metadata",
    precedenceKeywordAliasInline,
    {
      valid: [
        "__already_inline",
        "__ambiguous",
        "__commented",
        "__block_commented",
        "__string",
        "__template",
        "__not_ordered",
      ].map((name) => ({ ...fixture, code: externalAlias(name) })),
      invalid: ["__ordered", "__root_ordered"].map((name) => ({
        ...fixture,
        code: externalAlias(name),
        errors: [
          {
            message: /declared rule precedence.*named precedence.*grammar.inline/,
          },
        ],
      })),
    },
  );
} finally {
  rmSync(keywordAliasFixture, { recursive: true, force: true });
}

const precedenceSymbolGrammar =
  'export default () => ({ __sample_value: ($) => prec.right($._expression), first: ($) => seq($._kw_font, field("font", $.__sample_value)), second: ($) => seq($._kw_row, field("row", $.__sample_value)) });';
new RuleTester().run("private-precedence-symbol-inline", privatePrecedenceSymbolInline, {
  valid: [
    precedenceSymbolGrammar.replaceAll("__sample_value", "sample_value"),
    precedenceSymbolGrammar.replaceAll("__sample_value", "_sample_value"),
    precedenceSymbolGrammar.replace("prec.right($._expression)", "$._expression"),
    precedenceSymbolGrammar.replace("prec.right($._expression)", "prec.dynamic(1, $._expression)"),
    precedenceSymbolGrammar.replace(
      "prec.right($._expression)",
      'prec("priority", prec.dynamic(1, $._expression))',
    ),
    precedenceSymbolGrammar.replace(
      "prec.right($._expression)",
      "prec.right(priority, $._expression)",
    ),
    precedenceSymbolGrammar.replace("prec.right($._expression)", "prec($._expression)"),
    precedenceSymbolGrammar.replace(
      "prec.right($._expression)",
      'prec.right(seq("(", $._expression, ")"))',
    ),
    precedenceSymbolGrammar.replace(
      "prec.right($._expression)",
      'prec.right(field("value", $._expression))',
    ),
    precedenceSymbolGrammar.replace("prec.right($._expression)", "prec.right($.__sample_value)"),
    precedenceSymbolGrammar.replace(
      'second: ($) => seq($._kw_row, field("row", $.__sample_value))',
      "second: ($) => $.other",
    ),
    precedenceSymbolGrammar.replace(
      'field("row", $.__sample_value)',
      'field("row", $["__sample_value"])',
    ),
    precedenceSymbolGrammar.replace('field("row", $.__sample_value)', 'field("row", $[selected])'),
    ...["alias", "token", "token.immediate", "prec.dynamic", "custom"].map((wrapper) =>
      precedenceSymbolGrammar.replace(
        'field("row", $.__sample_value)',
        `${wrapper}(${wrapper === "prec.dynamic" ? "1, " : ""}$.__sample_value${wrapper === "alias" ? ", $.value" : ""})`,
      ),
    ),
    precedenceSymbolGrammar.replace(
      'field("row", $.__sample_value)',
      "prec.right(priority, $.__sample_value)",
    ),
    precedenceSymbolGrammar
      .replace("__sample_value:", "bridge: ($) => $.__sample_value, __sample_value:")
      .replace("prec.right($._expression)", "prec.right($.bridge)"),
    precedenceSymbolGrammar.replace(
      "__sample_value:",
      "\n// oxlint-disable-next-line rule-to-test/private-precedence-symbol-inline\n__sample_value:",
    ),
    ...["inline", "conflicts", "precedences", "supertypes", "externals"].map((metadata) =>
      precedenceSymbolGrammar
        .replace(
          "export default () => ({",
          `export default grammar({${metadata}: ($) => [$.__sample_value], rules: {`,
        )
        .replace("});", "}});"),
    ),
    precedenceSymbolGrammar.replace("export default () =>", "const unrelated ="),
  ],
  invalid: [
    {
      code: precedenceSymbolGrammar,
      errors: [{ message: /__sample_value.*2 unaliased local uses.*grammar.inline/ }],
    },
    {
      code: precedenceSymbolGrammar.replace(
        "prec.right($._expression)",
        'prec.left("option", $._expression)',
      ),
      errors: [
        {
          message: /Preserve the complete precedence chain, associativity and caller fields/,
        },
      ],
    },
    {
      code: precedenceSymbolGrammar.replace(
        "prec.right($._expression)",
        'prec("option", prec.right($._expression))',
      ),
      errors: [{ message: /static precedence.*measure parser counts and bytes/ }],
    },
    {
      code: precedenceSymbolGrammar.replace(
        'field("row", $.__sample_value)',
        'repeat(seq($.__sample_value, optional(",")))',
      ),
      errors: [{ message: /2 unaliased local uses/ }],
    },
    {
      code: precedenceSymbolGrammar
        .replace("export default () => ({", "export default grammar({rules: {")
        .replace("});", "}});"),
      errors: [{ message: /static precedence/ }],
    },
  ],
});

const precedenceSymbolFixture = mkdtempSync(join(tmpdir(), "abl-precedence-symbol-lint-"));
try {
  writeFileSync(
    join(precedenceSymbolFixture, "grammar.js"),
    `export default grammar({
    // $.__sample_value is not metadata.
    inline: ($) => [$.__already_inline],
    conflicts: ($) => [[$.__ambiguous, $.other]],
    precedences: ($) => [[$.__ordered, $.other]],
    rules: {},
  });`,
  );
  const fixture = {
    cwd: precedenceSymbolFixture,
    filename: join(precedenceSymbolFixture, "grammar", "browse.js"),
  };
  new RuleTester().run(
    "private-precedence-symbol-inline cross-file metadata",
    privatePrecedenceSymbolInline,
    {
      valid: ["__already_inline", "__ambiguous", "__ordered"].map((name) => ({
        ...fixture,
        code: precedenceSymbolGrammar.replaceAll("__sample_value", name),
      })),
      invalid: [
        {
          ...fixture,
          name: "BROWSE repeatedly used expression precedence adapter",
          code: precedenceSymbolGrammar.replaceAll("__sample_value", "__browse_option_expression"),
          errors: [{ message: /__browse_option_expression.*grammar.inline/ }],
        },
        {
          ...fixture,
          code: precedenceSymbolGrammar,
          errors: [{ message: /__sample_value.*static precedence/ }],
        },
      ],
    },
  );
} finally {
  rmSync(precedenceSymbolFixture, { recursive: true, force: true });
}

const optionalSelectorBodyGrammar =
  "export default () => ({__color_prefix: ($) => seq($._kw_color, optional($.__color_body)), __color_body: ($) => seq(optional(choice(alias($._kw_display, $.display), $._kw_prompt)), $.__color_tail)});";
new RuleTester().run("optional-selector-body-inline", optionalSelectorBodyInline, {
  valid: [
    optionalSelectorBodyGrammar.replaceAll("__color_body", "color_body"),
    optionalSelectorBodyGrammar.replaceAll("__color_body", "_color_body"),
    optionalSelectorBodyGrammar.replace("optional($.__color_body)", "$.__color_body"),
    optionalSelectorBodyGrammar.replace("$.__color_body)", '$["__color_body"])'),
    optionalSelectorBodyGrammar.replace(
      "__color_body:",
      "other: ($) => $.__color_body, __color_body:",
    ),
    optionalSelectorBodyGrammar.replace(
      "__color_body:",
      'other: ($) => $["__color_body"], __color_body:',
    ),
    optionalSelectorBodyGrammar.replace("$.__color_tail", "$.__color_body"),
    optionalSelectorBodyGrammar.replace("$._kw_prompt", "$.__color_body"),
    optionalSelectorBodyGrammar.replace("$.__color_tail", "$.color_tail"),
    optionalSelectorBodyGrammar.replace("$.__color_tail", "optional($.__color_tail)"),
    optionalSelectorBodyGrammar.replace("$.__color_tail", "dynamic($)"),
    optionalSelectorBodyGrammar.replace("$.__color_tail)", "$.__color_tail, $.extra)"),
    optionalSelectorBodyGrammar.replace(
      "optional(choice(alias($._kw_display, $.display), $._kw_prompt))",
      "choice(alias($._kw_display, $.display), $._kw_prompt)",
    ),
    optionalSelectorBodyGrammar.replace(
      "optional(choice(alias($._kw_display, $.display), $._kw_prompt))",
      "optional($._kw_display)",
    ),
    optionalSelectorBodyGrammar.replace(
      "choice(alias($._kw_display, $.display), $._kw_prompt)",
      "choice($._kw_display)",
    ),
    optionalSelectorBodyGrammar.replace(
      "choice(alias($._kw_display, $.display), $._kw_prompt)",
      "choice($.a, $.b, $.c, $.d, $.e, $.f)",
    ),
    optionalSelectorBodyGrammar.replace("alias($._kw_display, $.display)", 'kw("DISPLAY")'),
    optionalSelectorBodyGrammar.replace("alias($._kw_display, $.display)", 'token("DISPLAY")'),
    optionalSelectorBodyGrammar.replace("$.display", "$._display"),
    optionalSelectorBodyGrammar.replace("$._kw_prompt", 'field("selector", $._kw_prompt)'),
    ...["alias", "field", "token", "token.immediate", "prec.dynamic", "repeat", "custom"].map(
      (wrapper) =>
        optionalSelectorBodyGrammar.replace(
          "seq($._kw_color, optional($.__color_body))",
          `${wrapper}(${wrapper === "field" ? '"body", ' : wrapper === "prec.dynamic" ? "1, " : ""}seq($._kw_color, optional($.__color_body))${wrapper === "alias" ? ", $.body" : ""})`,
        ),
    ),
    optionalSelectorBodyGrammar.replace(
      "__color_body:",
      "\n// oxlint-disable-next-line rule-to-test/optional-selector-body-inline\n__color_body:",
    ),
    optionalSelectorBodyGrammar.replace(
      "__color_prefix:",
      "\n// oxlint-disable-next-line rule-to-test/optional-selector-body-inline\n__color_prefix:",
    ),
    optionalSelectorBodyGrammar.replace(
      "optional($.__color_body)",
      "\n// oxlint-disable-next-line rule-to-test/optional-selector-body-inline\noptional($.__color_body)",
    ),
    ...["inline", "conflicts", "precedences", "supertypes", "externals"].map((metadata) =>
      optionalSelectorBodyGrammar
        .replace(
          "export default () => ({",
          `export default grammar({${metadata}: ($) => [$.__color_body], rules: {`,
        )
        .replace("});", "}});"),
    ),
    optionalSelectorBodyGrammar.replace("export default () =>", "const unrelated ="),
  ],
  invalid: [
    {
      name: "COLOR optional mixed symbol and alias selector adapter",
      code: optionalSelectorBodyGrammar,
      errors: [{ message: /__color_body.*inside that same optional wrapper/ }],
    },
    {
      name: "all symbol alternatives before a hidden tail",
      code: optionalSelectorBodyGrammar.replace("alias($._kw_display, $.display)", "$._kw_display"),
      errors: [
        {
          message: /optional symbol selector.*Preserve selector order, aliases, tail fields/,
        },
      ],
    },
    {
      name: "caller static precedence stays outside the optional body",
      code: optionalSelectorBodyGrammar.replace(
        "seq($._kw_color, optional($.__color_body))",
        'prec.right("color", seq($._kw_color, optional($.__color_body)))',
      ),
      errors: [{ message: /one unaliased local optional use in __color_prefix/ }],
    },
  ],
});

const intraRuleOperandChoice = "choice($._primary_expression, $.argument_reference)";
const intraRuleChoiceGrammar = (left, right = left) =>
  `export default () => ({ sample: ($) => seq(field("field", ${left}), field("value", ${right})) });`;
new RuleTester().run("intra-rule-shared-choice", intraRuleSharedChoice, {
  valid: [
    `export default () => ({ sample: ($) => field("field", ${intraRuleOperandChoice}) });`,
    `export default () => ({ first: ($) => ${intraRuleOperandChoice}, second: ($) => ${intraRuleOperandChoice} });`,
    intraRuleChoiceGrammar(
      intraRuleOperandChoice,
      "choice($.argument_reference, $._primary_expression)",
    ),
    intraRuleChoiceGrammar(intraRuleOperandChoice, "choice($._expression, $.argument_reference)"),
    intraRuleChoiceGrammar('choice(field("left", $.a), $.b)', 'choice(field("right", $.a), $.b)'),
    intraRuleChoiceGrammar("choice(alias($.a, $.left), $.b)", "choice(alias($.a, $.right), $.b)"),
    intraRuleChoiceGrammar(
      `prec.right("left", ${intraRuleOperandChoice})`,
      `prec.right("right", ${intraRuleOperandChoice})`,
    ),
    intraRuleChoiceGrammar(
      'choice(kw("MODE", {offset: 2}), $.a)',
      'choice(kw("MODE", {offset: 3}), $.a)',
    ),
    intraRuleChoiceGrammar(
      'choice(kw("MODE", {alias: "LEFT"}), $.a)',
      'choice(kw("MODE", {alias: "RIGHT"}), $.a)',
    ),
    intraRuleChoiceGrammar("choice(token(/name/i), $.a)", "choice(token(/name/), $.a)"),
    intraRuleChoiceGrammar("choice($.a, $.sample)"),
    intraRuleChoiceGrammar("choice(optional($.a), $.b)"),
    intraRuleChoiceGrammar('choice(field("item", optional($.a)), $.b)'),
    intraRuleChoiceGrammar("choice(prec.dynamic(1, $.a), $.b)"),
    intraRuleChoiceGrammar("choice($.a, dynamic($))"),
    ...["token", "token.immediate", "alias", "prec.dynamic"].map(
      (wrapper) =>
        `export default () => ({ sample: ($) => ${wrapper}(${wrapper === "prec.dynamic" ? "1, " : ""}seq(choice("A", "B"), choice("A", "B"))${wrapper === "alias" ? ", $.name" : ""}) });`,
    ),
    `const unrelated = { sample: ($) => seq(${intraRuleOperandChoice}, ${intraRuleOperandChoice}) };`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/intra-rule-shared-choice
      sample: ($) => seq(${intraRuleOperandChoice}, ${intraRuleOperandChoice}),
    });`,
    `export default () => ({ sample: ($) => seq(
      ${intraRuleOperandChoice},
      // oxlint-disable-next-line rule-to-test/intra-rule-shared-choice
      ${intraRuleOperandChoice},
    ) });`,
  ],
  invalid: [
    {
      name: "BUFFER-COMPARE operands keep distinct caller field names",
      code: `export default () => ({ __buffer_compare_when_phrase: ($) => seq($._kw_when, field("field", ${intraRuleOperandChoice}), field("operator", $._comparison_operator), field("value", ${intraRuleOperandChoice}), $._kw_then, field("action", $._statement)) });`,
      errors: [{ message: /same rule.*Keep caller fields, aliases and precedence/ }],
    },
    {
      name: "identical aliases are part of the shared choice",
      code: intraRuleChoiceGrammar("choice(alias($.a, $.item), $.b)"),
      errors: [{ message: /exact choice of 2 alternatives/ }],
    },
    {
      name: "identical static precedence wrappers",
      code: intraRuleChoiceGrammar(`prec.right("operand", ${intraRuleOperandChoice})`),
      errors: [{ message: /precedence wrappers in place/ }],
    },
    {
      name: "three duplicates produce one suggestion",
      code: `export default grammar({ rules: { sample: ($) => seq(${intraRuleOperandChoice}, ${intraRuleOperandChoice}, ${intraRuleOperandChoice}) } });`,
      errors: [{ message: /private non-nullable choice helper/ }],
    },
  ],
});

const choiceSuffixGrammar =
  'export default () => ({root: ($) => seq($.direction, $.__argument_body), __argument_body: ($) => seq(choice(field("name", $.identifier), seq($.marker, field("name", $.expression))), optional($.__passing))});';
new RuleTester().run("choice-suffix-hoist", choiceSuffixHoist, {
  valid: [
    choiceSuffixGrammar.replaceAll("__argument_body", "argument_body"),
    choiceSuffixGrammar.replace("optional($.__passing)", "$.__passing"),
    choiceSuffixGrammar.replace("$.identifier", "$.__argument_body"),
    choiceSuffixGrammar.replace("root: ($)", "other: ($) => $.__argument_body, root: ($)"),
    choiceSuffixGrammar.replace(
      "seq($.direction, $.__argument_body)",
      "seq($.direction, alias($.__argument_body, $.argument))",
    ),
    choiceSuffixGrammar.replace(
      "seq($.direction, $.__argument_body)",
      'field("argument", seq($.direction, $.__argument_body))',
    ),
    choiceSuffixGrammar.replace(
      "seq($.direction, $.__argument_body)",
      "prec.right(seq($.direction, $.__argument_body))",
    ),
    choiceSuffixGrammar.replace(
      "seq($.direction, $.__argument_body)",
      "optional(seq($.direction, $.__argument_body))",
    ),
    choiceSuffixGrammar.replace(
      "seq($.direction, $.__argument_body)",
      'seq($.direction, $["__argument_body"])',
    ),
    choiceSuffixGrammar
      .replace("__argument_body: ($) => seq", "__argument_body: ($) => prec.right(seq")
      .replace("optional($.__passing))", "optional($.__passing)))"),
    choiceSuffixGrammar.replace(
      "__argument_body:",
      "\n// oxlint-disable-next-line rule-to-test/choice-suffix-hoist\n__argument_body:",
    ),
    choiceSuffixGrammar.replace("$.identifier", "optional($.identifier)"),
    choiceSuffixGrammar.replace("$.expression", "dynamic($)"),
    "export default grammar({inline: ($) => [$.__body], rules: {root: ($) => seq($.start, $.__body), __body: ($) => seq(choice($.a, $.b), optional($.tail))}});",
  ],
  invalid: [
    {
      code: choiceSuffixGrammar,
      errors: [{ message: /moving the complete optional suffix/ }],
    },
    {
      code: 'export default () => ({root: ($) => seq($.__body, "."), __body: ($) => seq(choice($.a, $.b), optional($.tail))});',
      errors: [{ message: /moving the complete optional suffix/ }],
    },
  ],
});

const precedenceMarkerChoice = `choice(
  seq(kw("FRAME", {offset: 4}), field("frame", $._frame_name)),
  seq($._kw_browse, field("browse", $.__frame_identifier)))`;
const precedenceMarkerBody = `prec.right(seq(${precedenceMarkerChoice}, optional($._kw_with)))`;
const precedenceMarkerGrammar = (
  body = precedenceMarkerBody,
  use = "$.__qualifier",
  extra = "",
) => `export default () => ({
  root: ($) => choice(${use}, $.other),
  __qualifier: ($) => ${body},
  ${extra}
});`;
const precedenceMarkerError = {
  message: /optional trailing keyword.*both the helper head and the caller sequence/,
};
new RuleTester().run("precedence-optional-marker-hoist", precedenceOptionalMarkerHoist, {
  valid: [
    precedenceMarkerGrammar(
      `prec.right(${precedenceMarkerChoice})`,
      "prec.right(seq($.__qualifier, optional($._kw_with)))",
    ),
    precedenceMarkerGrammar().replaceAll("__qualifier", "qualifier"),
    precedenceMarkerGrammar().replaceAll("__qualifier", "_qualifier"),
    precedenceMarkerGrammar(`seq(${precedenceMarkerChoice}, optional($._kw_with))`),
    precedenceMarkerGrammar(
      precedenceMarkerBody.replace("prec.right", "prec.dynamic.bind(null, 1)"),
    ),
    precedenceMarkerGrammar(
      `prec.dynamic(1, seq(${precedenceMarkerChoice}, optional($._kw_with)))`,
    ),
    precedenceMarkerGrammar(
      `prec.right(prec.dynamic(1, seq(${precedenceMarkerChoice}, optional($._kw_with))))`,
    ),
    precedenceMarkerGrammar(precedenceMarkerBody.replace("optional($._kw_with)", "$._kw_with")),
    precedenceMarkerGrammar(
      precedenceMarkerBody.replace("optional($._kw_with)", "optional($.__tail)"),
    ),
    precedenceMarkerGrammar(
      precedenceMarkerBody.replace("optional($._kw_with)", "optional(alias($._kw_with, $.flag))"),
    ),
    precedenceMarkerGrammar(
      precedenceMarkerBody.replace('field("frame", $._frame_name)', "optional($._frame_name)"),
    ),
    precedenceMarkerGrammar(precedenceMarkerBody.replace("$._frame_name", "$.__qualifier")),
    precedenceMarkerGrammar(precedenceMarkerBody.replace('kw("FRAME", {offset: 4})', "kw(value)")),
    precedenceMarkerGrammar(undefined, "alias($.__qualifier, $.qualifier)"),
    precedenceMarkerGrammar(undefined, 'field("outer", $.__qualifier)'),
    precedenceMarkerGrammar(undefined, "token($.__qualifier)"),
    precedenceMarkerGrammar(undefined, "prec.dynamic(1, $.__qualifier)"),
    precedenceMarkerGrammar(undefined, "$.__qualifier, $.__qualifier"),
    precedenceMarkerGrammar(undefined, '$["__qualifier"]'),
    precedenceMarkerGrammar(undefined, "$[kind]"),
    precedenceMarkerGrammar(undefined, "$.__qualifier", "other: ($) => $.__qualifier"),
    precedenceMarkerGrammar().replace(
      "choice($.__qualifier, $.other)",
      'field("outer", choice($.__qualifier, $.other))',
    ),
    precedenceMarkerGrammar().replace(
      "  __qualifier:",
      "  // oxlint-disable-next-line rule-to-test/precedence-optional-marker-hoist\n  __qualifier:",
    ),
    precedenceMarkerGrammar().replace(
      "  root:",
      "  // oxlint-disable-next-line rule-to-test/precedence-optional-marker-hoist\n  root:",
    ),
    precedenceMarkerGrammar().replace(
      "choice($.__qualifier",
      "choice(\n// oxlint-disable-next-line rule-to-test/precedence-optional-marker-hoist\n$.__qualifier",
    ),
    ...["inline", "conflicts", "precedences", "supertypes", "externals"].map(
      (metadata) =>
        `export default grammar({${metadata}: ($) => [$.__qualifier], rules: {
        root: ($) => choice($.__qualifier, $.other),
        __qualifier: ($) => ${precedenceMarkerBody},
      }});`,
    ),
    `const data = {root: ($) => choice($.__qualifier, $.other), __qualifier: ($) => ${precedenceMarkerBody}};`,
  ],
  invalid: [
    { code: precedenceMarkerGrammar(), errors: [precedenceMarkerError] },
    {
      code: precedenceMarkerGrammar(`prec("qualifier", ${precedenceMarkerBody})`),
      errors: [precedenceMarkerError],
    },
    {
      code: precedenceMarkerGrammar(
        precedenceMarkerBody.replace("optional($._kw_with)", 'optional(kw("WITH"))'),
      ),
      errors: [precedenceMarkerError],
    },
    {
      code: precedenceMarkerGrammar(
        precedenceMarkerBody.replace("optional($._kw_with)", 'optional("WITH")'),
      ),
      errors: [precedenceMarkerError],
    },
    {
      name: "FRAME and BROWSE qualifier baseline",
      code: readFileSync(new URL("./fixtures/frame-optional-with.js", import.meta.url), "utf8"),
      errors: [precedenceMarkerError],
    },
  ],
});

RuleTester.describe = (_name, run) => run();
RuleTester.it = (_name, run) => run();

const mixedSymbolAliasChoice = `choice($.identifier, $.string_literal, $.number_literal, alias($._signed_number_literal, $.number_literal))`;
new RuleTester().run("shared-symbol-alias-choice-inline", sharedSymbolAliasChoiceInline, {
  valid: [
    `export default () => ({ event_values: ($) => ${mixedSymbolAliasChoice} });`,
    `export default () => ({ __event_values: ($) => ${mixedSymbolAliasChoice} });`,
    `export default () => ({ _event_values: ($) => choice($.identifier, $.number_literal) });`,
    `export default () => ({ _event_values: ($) => choice(alias($.a, $.value), alias($.b, $.value)) });`,
    `export default () => ({ _event_values: ($) => choice($.identifier, alias(kw("TRUE"), $.value)) });`,
    `export default () => ({ _event_values: ($) => choice($.identifier, alias($.value, $._hidden)) });`,
    `export default () => ({ _event_values: ($) => choice($._event_values, alias($.value, $.number)) });`,
    `export default () => ({ _event_values: ($) => choice($.identifier, alias($._event_values, $.number)) });`,
    `export default () => ({ _event_values: ($) => prec.right(${mixedSymbolAliasChoice}) });`,
    `export default () => ({ _event_values: ($) => choice($.a, $.b, $.c, $.d, $.e, $.f, alias($.g, $.h)) });`,
    `export default () => ({ _event_values: ($) => ${mixedSymbolAliasChoice}, root: ($) => alias($._event_values, $.value) });`,
    `export default () => ({ _event_values: ($) => ${mixedSymbolAliasChoice}, root: ($) => token(seq("x", $._event_values)) });`,
    `export default grammar({ inline: ($) => [$._event_values], rules: { _event_values: ($) => ${mixedSymbolAliasChoice} } });`,
    `export default grammar({ conflicts: ($) => [[$._event_values, $.other]], rules: { _event_values: ($) => ${mixedSymbolAliasChoice} } });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/shared-symbol-alias-choice-inline
      _event_values: ($) => ${mixedSymbolAliasChoice},
    });`,
  ],
  invalid: [
    {
      name: "event symbols include a signed-number alias",
      code: `export default () => ({ _event_values: ($) => ${mixedSymbolAliasChoice} });`,
      errors: [
        {
          message: /_event_values mixes direct symbols and named symbol aliases/,
        },
      ],
    },
    {
      name: "shared mixed choice has multiple field-scoped uses",
      code: `export default () => ({
        _event_values: ($) => ${mixedSymbolAliasChoice},
        first: ($) => field("event", $._event_values),
        second: ($) => seq("ON", field("event", $._event_values)),
      });`,
      errors: [{ message: /preserve every alternative, alias and field scope/ }],
    },
    {
      name: "aliases can precede direct alternatives",
      code: `export default grammar({ rules: { _event_values: ($) => choice(alias($.signed, $.number), $.identifier) } });`,
      errors: [
        {
          message: /_event_values mixes direct symbols and named symbol aliases/,
        },
      ],
    },
  ],
});

const mixedChoiceFixture = mkdtempSync(join(tmpdir(), "abl-mixed-choice-lint-"));
try {
  writeFileSync(
    join(mixedChoiceFixture, "grammar.js"),
    `export default grammar({
      // $._comment_only is not metadata.
      inline: ($) => [$._event_values],
      rules: {},
    });`,
  );
  new RuleTester().run(
    "shared-symbol-alias-choice-inline cross-file metadata",
    sharedSymbolAliasChoiceInline,
    {
      valid: [
        {
          cwd: mixedChoiceFixture,
          filename: join(mixedChoiceFixture, "grammar", "common.js"),
          code: `export default () => ({ _event_values: ($) => ${mixedSymbolAliasChoice} });`,
        },
      ],
      invalid: [
        {
          cwd: mixedChoiceFixture,
          filename: join(mixedChoiceFixture, "grammar", "common.js"),
          code: `export default () => ({ _comment_only: ($) => ${mixedSymbolAliasChoice} });`,
          errors: [
            {
              message: /_comment_only mixes direct symbols and named symbol aliases/,
            },
          ],
        },
      ],
    },
  );
} finally {
  rmSync(mixedChoiceFixture, { recursive: true, force: true });
}

const compoundRecursiveItem = `seq(field("field", $._assignable), optional(seq("=", field("value", $._expression))), optional($._when_phrase), optional($.__items))`;
new RuleTester().run("recursive-item-extraction", recursiveItemExtraction, {
  valid: [
    `export default () => ({ __items: ($) => seq($.__item, optional($.__items)), __item: ($) => seq(field("field", $._assignable), optional($._when_phrase)) });`,
    `export default () => ({ items: ($) => seq(field("field", $.name), optional($.flag), optional($.items)) });`,
    `export default () => ({ __items: ($) => prec.right(${compoundRecursiveItem}) });`,
    `export default () => ({ __items: ($) => seq(optional(field("field", $.name)), optional($.flag), optional($.__items)) });`,
    `export default () => ({ __items: ($) => seq(field("field", $.__items), optional($.flag), optional($.__items)) });`,
    `export default () => ({ __items: ($) => seq(field("field", $.name), optional($.__items)) });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/recursive-item-extraction
      __items: ($) => ${compoundRecursiveItem},
    });`,
  ],
  invalid: [
    {
      name: "ASSIGN INPUT field with optional value and WHEN",
      code: `export default () => ({ __items: ($) => ${compoundRecursiveItem} });`,
      errors: [
        {
          message: /__items repeats a compound field item before optional self-recursion/,
        },
      ],
    },
  ],
});

const recursiveChoiceItem = `choice(seq(kw("TARGET"), field("target", $.value)), seq(kw("SOURCE"), field("source", $.value)))`;
new RuleTester().run("recursive-choice-item-extraction", recursiveChoiceItemExtraction, {
  valid: [
    `export default () => ({ _options: ($) => prec.right(seq($._option, optional($._options))), _option: ($) => ${recursiveChoiceItem} });`,
    `export default () => ({ options: ($) => seq(${recursiveChoiceItem}, optional($.options)) });`,
    `export default () => ({ _options: ($) => prec.dynamic(1, seq(${recursiveChoiceItem}, optional($._options))) });`,
    `export default () => ({ _options: ($) => seq(choice(optional($.a), seq("B", $.b)), optional($._options)) });`,
    `export default () => ({ _options: ($) => seq(choice(seq("A", $._options), $.b), optional($._options)) });`,
    `export default () => ({ _options: ($) => seq(${recursiveChoiceItem}, optional(seq(",", $._options))) });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/recursive-choice-item-extraction
      _options: ($) => prec.right(seq(${recursiveChoiceItem}, optional($._options))),
    });`,
  ],
  invalid: [
    {
      name: "CONVERT options retain list precedence after extraction",
      code: `export default () => ({ _options: ($) => prec.right(seq(${recursiveChoiceItem}, optional($._options))) });`,
      errors: [
        {
          message: /_options repeats a compound choice before optional self-recursion/,
        },
      ],
    },
    {
      name: "unwrapped recursive choices are candidates too",
      code: `export default () => ({ _options: ($) => seq(${recursiveChoiceItem}, optional($._options)) });`,
      errors: [
        {
          message: /_options repeats a compound choice before optional self-recursion/,
        },
      ],
    },
  ],
});

new RuleTester().run("optional-block-body-extraction", optionalBlockBodyExtraction, {
  valid: [
    `export default () => ({ _block: ($) => seq(optional($.options), optional($.stream), $.body) });`,
    `export default () => ({ _block: ($) => seq("FOR", $.record, optional($.options), $.body) });`,
    `export default () => ({ _block: ($) => seq("FOR", optional($.options), optional($.stream), optional($.body)) });`,
    `export default () => ({ _block: ($) => seq("FOR", optional($.options), optional($.stream), $._terminator) });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/optional-block-body-extraction
      _block: ($) => seq("FOR", optional($.options), optional($.stream), $.body),
    });`,
  ],
  invalid: [
    {
      name: "FOR block options and stream clause before required body",
      code: `export default () => ({ __for_body: ($) => seq($._for_keyword, $.__for_record_or_variables, optional($.__for_while_transaction_tail), optional($._block_options), optional($.__for_with_stream_io_phrase), $.body) });`,
      errors: [{ message: /two optional clauses and required body/ }],
    },
    {
      name: "named body helper with enclosing precedence",
      code: `export default () => ({ _block: ($) => prec.right(seq("DO", optional($.a), optional($.b), $.__loop_body)) });`,
      errors: [{ message: /two optional clauses and required __loop_body/ }],
    },
  ],
});

const formItemSuffix = `optional(repeat1(choice($.at_phrase, seq(kw("TO"), field("to", $._expression)), $.display_option)))`;
new RuleTester().run("common-suffix-head-extraction", commonSuffixHeadExtraction, {
  valid: [
    `export default () => ({ item: ($) => seq($.__head, ${formItemSuffix}), __head: ($) => choice($.macro, field("value", $.string)) });`,
    `export default () => ({ item: ($) => choice(seq($.a, ${formItemSuffix}), $.other, seq($.b, ${formItemSuffix})) });`,
    `export default () => ({ item: ($) => choice(seq(optional($.a), ${formItemSuffix}), seq($.b, ${formItemSuffix})) });`,
    `export default () => ({ item: ($) => choice(seq(field("value", optional($.a)), ${formItemSuffix}), seq($.b, ${formItemSuffix})) });`,
    `export default () => ({ item: ($) => choice(seq($.a, optional(field("left", $.value))), seq($.b, optional(field("right", $.value)))) });`,
    `export default () => ({ item: ($) => choice(seq($.a, $.tail), seq($.b, $.tail)) });`,
    `export default () => ({ item: ($) => token(choice(seq("A", optional(repeat1("x"))), seq("B", optional(repeat1("x"))))) });`,
    `export default () => ({ item: ($) =>
      // oxlint-disable-next-line rule-to-test/common-suffix-head-extraction
      choice(seq($.a, ${formItemSuffix}), seq($.b, ${formItemSuffix})),
    });`,
  ],
  invalid: [
    {
      name: "FRAME macro and literal alternatives share their complete suffix",
      code: `export default () => ({ item: ($) => choice(seq($.preprocessor_name, ${formItemSuffix}), seq(field("value", $.string_literal), ${formItemSuffix}), seq(field("value", $.number_literal), ${formItemSuffix})) });`,
      errors: [
        {
          message:
            /Adjacent sequence alternatives have different heads and an exact compound suffix/,
        },
      ],
    },
  ],
});

const displaySpacePhrase = `prec.left(seq(kw("SPACE"), optional(field("space", seq($._parenthesized_expression_prefix, ")")))))`;
new RuleTester().run("shared-precedence-sequence-inline", sharedPrecedenceSequenceInline, {
  valid: [
    `export default grammar({ inline: ($) => [$._space], rules: { _space: ($) => ${displaySpacePhrase} } });`,
    `export default () => ({ space: ($) => ${displaySpacePhrase} });`,
    `export default () => ({ __space: ($) => ${displaySpacePhrase} });`,
    `export default () => ({ _space: ($) => seq(kw("SPACE"), optional($.value)) });`,
    `export default () => ({ _space: ($) => prec.dynamic(1, seq(kw("SPACE"), optional($.value))) });`,
    `export default () => ({ _space: ($) => prec.left(priority, seq(kw("SPACE"), optional($.value))) });`,
    `export default () => ({ _space: ($) => prec.left(seq(kw("SPACE"), optional($._space))) });`,
    `export default () => ({ _space: ($) => prec.left(choice(kw("SPACE"), $.value)) });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/shared-precedence-sequence-inline
      _space: ($) => ${displaySpacePhrase},
    });`,
  ],
  invalid: [
    {
      name: "DISPLAY SPACE shared precedence sequence",
      code: `export default () => ({ _display_space_phrase: ($) => ${displaySpacePhrase} });`,
      errors: [
        {
          message: /_display_space_phrase wraps a nonrecursive sequence in static precedence/,
        },
      ],
    },
    {
      name: "nested static precedence wrappers are retained",
      code: `export default () => ({ _space: ($) => prec("space", ${displaySpacePhrase}) });`,
      errors: [
        {
          message: /_space wraps a nonrecursive sequence in static precedence/,
        },
      ],
    },
  ],
});

new RuleTester().run("shared-closing-delimiter-inline", sharedClosingDelimiterInline, {
  valid: [
    `export default grammar({ inline: ($) => [$._value], rules: { _value: ($) => seq($._value_prefix, ")") } });`,
    `export default () => ({ value: ($) => seq($._value_prefix, ")") });`,
    `export default () => ({ __value: ($) => seq($._value_prefix, ")") });`,
    `export default () => ({ _value: ($) => seq($._value_prefix, ")", $.tail) });`,
    `export default () => ({ _value: ($) => seq($.visible_prefix, ")") });`,
    `export default () => ({ _value: ($) => seq($._value_prefix, ";") });`,
    `export default () => ({ _value: ($) => seq($._item, ")") });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/shared-closing-delimiter-inline
      _value: ($) => seq($._value_prefix, ")"),
    });`,
  ],
  invalid: [
    {
      name: "shared parenthesized value used by FORM and PROMPT-FOR",
      code: `export default () => ({ _parenthesized_value: ($) => seq($._parenthesized_expression_prefix, ")") });`,
      errors: [
        {
          message: /_parenthesized_value appends.*hidden prefix _parenthesized_expression_prefix/,
        },
      ],
    },
    {
      name: "bracket closing wrapper",
      code: `export default () => ({ _value: ($) => seq($._value_prefix, "]") });`,
      errors: [{ message: /_value appends.*hidden prefix _value_prefix/ }],
    },
  ],
});

const keywordFieldBody = `seq(kw("TABLE-HANDLE"), field("table_handle", $.identifier))`;
new RuleTester().run("shared-keyword-field-inline", sharedKeywordFieldInline, {
  valid: [
    `export default grammar({ inline: ($) => [$._value], rules: { _value: ($) => ${keywordFieldBody} } });`,
    `export default () => ({ value: ($) => ${keywordFieldBody} });`,
    `export default () => ({ __value: ($) => ${keywordFieldBody} });`,
    `export default () => ({ _value: ($) => ${keywordFieldBody}, root: ($) => alias($._value, $.value) });`,
    `export default () => ({ _value: ($) => seq(kw("TABLE-HANDLE", options), field("value", $.identifier)) });`,
    `export default () => ({ _value: ($) => seq(kw("TABLE-HANDLE"), field("value", choice($.a, $.b))) });`,
    `export default () => ({ _value: ($) => seq(kw("TABLE-HANDLE"), field("value", $._value)) });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/shared-keyword-field-inline
      _value: ($) => ${keywordFieldBody},
    });`,
  ],
  invalid: [
    {
      name: "TABLE-HANDLE value shared by signature grammars",
      code: `export default () => ({ _table_handle_value: ($) => ${keywordFieldBody} });`,
      errors: [
        {
          message: /_table_handle_value is a shared keyword-plus-field helper/,
        },
      ],
    },
    {
      name: "abbreviation options remain at the keyword",
      code: `export default () => ({ _initial: ($) => seq(kw("INITIAL", {offset: 4}), field("initial", $.value)) });`,
      errors: [{ message: /_initial is a shared keyword-plus-field helper/ }],
    },
  ],
});

new RuleTester().run("short-aliased-lexical-name", shortAliasedLexicalName, {
  valid: [
    `export default () => ({ __symbolic_name: ($) => token(/[!#$%][a-z]*/), root: ($) => alias($.__symbolic_name, $.identifier) });`,
    `export default () => ({ symbolic_routine_name: ($) => token(/[!#$%][a-z]*/), root: ($) => alias($.symbolic_routine_name, $.identifier) });`,
    `export default () => ({ __symbolic_routine_name: ($) => token(/[!#$%][a-z]*/), root: ($) => $.__symbolic_routine_name });`,
    `export default () => ({ __symbolic_routine_name: ($) => token(/[!#$%][a-z]*/), root: ($) => alias($.__symbolic_routine_name, $.routine_name) });`,
    `export default () => ({ __symbolic_routine_name: ($) => token(/[!#$%][a-z]*/), __symbolic_name: ($) => token(/x/), root: ($) => alias($.__symbolic_routine_name, $.identifier) });`,
    `export default grammar({ externals: ($) => [$.__symbolic_routine_name], rules: { __symbolic_routine_name: ($) => token(/[!#$%][a-z]*/), root: ($) => alias($.__symbolic_routine_name, $.identifier) } });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/short-aliased-lexical-name
      __symbolic_routine_name: ($) => token(/[!#$%][a-z]*/),
      root: ($) => alias($.__symbolic_routine_name, $.identifier),
    });`,
  ],
  invalid: [
    {
      name: "symbolic token has identifier aliases in multiple name contexts",
      code: `export default () => ({ __symbolic_routine_name: ($) => token(/[!#$%][a-z]*/), call: ($) => alias($.__symbolic_routine_name, $.identifier), unquoted: ($) => alias($.__symbolic_routine_name, $.identifier) });`,
      errors: [{ message: /consider the shorter descriptive name __symbolic_name/ }],
    },
  ],
});

const repeatedTableItems = `
export default () => ({
  RULE_NAME: ($) =>
    repeat(
      choice(
        alias($._table_field, $.temp_table_field),
        alias($._table_index, $.temp_table_index),
      ),
    ),
});
`;

resetSharingCandidates();
new RuleTester().run("shared-repetition", sharedRepetition, {
  valid: [
    {
      name: "first occurrence seeds the sharing candidate",
      filename: "grammar/statements/temp-table.js",
      code: repeatedTableItems.replace("RULE_NAME", "temp_table_definition"),
    },
  ],
  invalid: [
    {
      name: "matching repetition in another file is reported",
      filename: "grammar/statements/interface.js",
      code: repeatedTableItems.replace("RULE_NAME", "interface_temp_table"),
      errors: [
        {
          message:
            "This non-trivial repetition duplicates temp_table_definition in temp-table.js; try extracting a shared hidden helper.",
        },
      ],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-repetition", sharedRepetition, {
  valid: [
    {
      name: "disabled repetition does not seed the cross-file candidate map",
      filename: "grammar/statements/temp-table.js",
      code: repeatedTableItems
        .replace("RULE_NAME", "temp_table_definition")
        .replace(
          "repeat(",
          "// oxlint-disable-next-line rule-to-test/shared-repetition\n    repeat(",
        ),
    },
    {
      name: "matching repetition remains clean when its only peer is disabled",
      filename: "grammar/statements/interface.js",
      code: repeatedTableItems.replace("RULE_NAME", "interface_temp_table"),
    },
  ],
  invalid: [],
});

const recursiveFieldTail = (name) => `
export default () => ({
  ${name}: ($) =>
    seq(optional(","), $._identifier_or_qualified_name, optional($.${name})),
});
`;

resetSharingCandidates();
new RuleTester().run("shared-recursion across files", sharedRecursion, {
  valid: [
    {
      name: "original BUFFER-COPY tail seeds the candidate",
      filename: "grammar/statements/buffer-copy.js",
      code: recursiveFieldTail("__buffer_copy_field_tail"),
    },
  ],
  invalid: [
    {
      name: "original QUERY tail duplicates BUFFER-COPY",
      filename: "grammar/statements/query.js",
      code: recursiveFieldTail("__query_field_name_tail"),
      errors: [{ message: /duplicates __buffer_copy_field_tail in buffer-copy\.js/ }],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-recursion", sharedRecursion, {
  valid: [
    {
      name: "disabled recursion does not seed the cross-file candidate map",
      filename: "grammar/statements/buffer-copy.js",
      code: `export default () => ({
        // oxlint-disable-next-line rule-to-test/shared-recursion
        __buffer_copy_field_tail: ($) =>
          seq(optional(","), $._identifier_or_qualified_name, optional($.__buffer_copy_field_tail)),
      });`,
    },
    {
      name: "matching recursion remains clean when its only peer is disabled",
      filename: "grammar/statements/query.js",
      code: recursiveFieldTail("__query_field_name_tail"),
    },
  ],
  invalid: [],
});

RuleTester.it = (_name, run) => {
  resetSharingCandidates();
  run();
};

new RuleTester().run("shared-recursion", sharedRecursion, {
  valid: [
    {
      name: "one shared helper serves both field lists after optimization",
      code: `export default () => ({
        _field_names: ($) => seq($._name, optional($._field_names_tail)),
        _field_names_tail: ($) => seq(optional(","), $._name, optional($._field_names_tail)),
        __copy_fields: ($) => seq("EXCEPT", $._field_names),
        __query_fields: ($) => seq("(", optional($._field_names), ")"),
      });`,
    },
    {
      name: "public recursive nodes keep their identities",
      code: `export default () => ({
        first: ($) => seq($.item, optional($.first)),
        second: ($) => seq($.item, optional($.second)),
      });`,
    },
    {
      name: "non-grammar object properties are ignored",
      code: `const object = {
        _first: ($) => seq($.item, optional($._first)),
        _second: ($) => seq($.item, optional($._second)),
      };`,
    },
    {
      name: "different fields cannot be shared",
      code: `export default () => ({
        _first: ($) => seq(field("left", $.item), optional($._first)),
        _second: ($) => seq(field("right", $.item), optional($._second)),
      });`,
    },
    {
      name: "different aliases cannot be shared",
      code: `export default () => ({
        _first: ($) => seq(alias($.item, $.left), optional($._first)),
        _second: ($) => seq(alias($.item, $.right), optional($._second)),
      });`,
    },
    {
      name: "different associativity cannot be shared",
      code: `export default () => ({
        _first: ($) => prec.left(seq($.item, optional($._first))),
        _second: ($) => prec.right(seq($.item, optional($._second))),
      });`,
    },
    {
      name: "different named precedence cannot be shared",
      code: `export default () => ({
        _first: ($) => prec("first", seq($.item, optional($._first))),
        _second: ($) => prec("second", seq($.item, optional($._second))),
      });`,
    },
    {
      name: "keyword abbreviation options remain distinct",
      code: `export default () => ({
        _first: ($) => seq(kw("COLUMN", { offset: 3 }), optional($._first)),
        _second: ($) => seq(kw("COLUMN", { offset: 6 }), optional($._second)),
      });`,
    },
    {
      name: "different regular expressions remain distinct",
      code: `export default () => ({
        _first: ($) => seq(token(/a/i), optional($._first)),
        _second: ($) => seq(token(/b/i), optional($._second)),
      });`,
    },
    {
      name: "different item rules remain distinct",
      code: `export default () => ({
        _first: ($) => seq($.left, optional($._first)),
        _second: ($) => seq($.right, optional($._second)),
      });`,
    },
    {
      name: "a reference to another rule is not a recursive edge",
      code: `export default () => ({
        _first: ($) => seq($.item, optional($._tail)),
        _second: ($) => seq($.item, optional($._tail)),
      });`,
    },
  ],
  invalid: [
    {
      name: "USING lists with a separator inside the optional tail",
      code: `export default () => ({
        __using_type_refs: ($) =>
          prec.right(seq($.__using_type_ref, optional(seq(",", $.__using_type_refs)))),
        __using_type_arguments: ($) =>
          prec.right(seq($.__using_type_ref, optional(seq(",", $.__using_type_arguments)))),
      });`,
      errors: [{ message: /duplicates __using_type_refs/ }],
    },
    {
      name: "core grammar rules with identical fields and aliases",
      code: `export default grammar({ rules: {
        _first: ($) => prec.right(seq(field("item", alias($.value, $.item)), optional($._first))),
        _second: ($) => prec.right(seq(field("item", alias($.value, $.item)), optional($._second))),
      }});`,
      errors: [{ message: /duplicates _first/ }],
    },
    {
      name: "formatting and comments do not hide a duplicate",
      code: `export default () => ({
        _first: ($) => seq($.item, optional($._first)),
        _second: ($) => seq(
          $.item, /* continue the list */ optional($._second)
        ),
      });`,
      errors: [{ message: /duplicates _first/ }],
    },
  ],
});

const delimiterRule = (prefix) => `
export default ({ kw }) => ({
  ${prefix}_statement: ($) => seq("${prefix.toUpperCase()}", optional(alias($.__${prefix}_delimiter_phrase, $.delimiter_phrase)), $.item),
  __${prefix}_delimiter_phrase: ($) => seq(kw("DELIMITER"), field("delimiter", $.string_literal)),
});
`;

resetSharingCandidates();
RuleTester.it = (_name, run) => run();
new RuleTester().run("shared-sequence across files", sharedSequence, {
  valid: [
    {
      name: "original IMPORT phrase seeds the candidate",
      filename: "grammar/statements/import.js",
      code: delimiterRule("import"),
    },
  ],
  invalid: [
    {
      name: "original EXPORT phrase duplicates the same public DELIMITER node",
      filename: "grammar/statements/export.js",
      code: delimiterRule("export"),
      errors: [
        {
          message: /__import_delimiter_phrase in import\.js.*alias to delimiter_phrase/,
        },
      ],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-sequence", sharedSequence, {
  valid: [
    {
      name: "disabled IMPORT phrase does not seed the cross-file candidate map",
      filename: "grammar/statements/import.js",
      code: `export default ({ kw }) => ({
        // oxlint-disable-next-line rule-to-test/shared-sequence
        __import_delimiter_phrase: ($) => seq(kw("DELIMITER"), field("delimiter", $.string_literal)),
      });`,
    },
    {
      name: "matching EXPORT phrase remains clean when its only peer is disabled",
      filename: "grammar/statements/export.js",
      code: `export default ({ kw }) => ({
        __export_delimiter_phrase: ($) => seq(kw("DELIMITER"), field("delimiter", $.string_literal)),
      });`,
    },
  ],
  invalid: [],
});

RuleTester.it = (_name, run) => {
  resetSharingCandidates();
  run();
};

const aliasedPair = (first, second, extra = "", target = "phrase") => `
export default ({ kw }) => ({
  first: ($) => alias($.__first, $.phrase),
  second: ($) => alias($.__second, $.${target}),
  __first: ($) => ${first},
  __second: ($) => ${second},
  ${extra}
});
`;
const delimiterBody = 'seq(kw("DELIMITER"), field("delimiter", $.string_literal))';

new RuleTester().run("shared-sequence", sharedSequence, {
  valid: [
    {
      name: "optimized statements share the public phrase directly",
      code: `export default ({ kw }) => ({
        import_statement: ($) => seq("IMPORT", optional($.delimiter_phrase), $.item),
        export_statement: ($) => seq("EXPORT", optional($.delimiter_phrase), $.item),
        delimiter_phrase: ($) => seq(kw("DELIMITER"), field("delimiter", $.string_literal)),
      });`,
    },
    {
      name: "different field captures are preserved",
      code: aliasedPair(delimiterBody, delimiterBody.replace('"delimiter"', '"separator"')),
    },
    {
      name: "different value rules are preserved",
      code: aliasedPair(delimiterBody, delimiterBody.replace("$.string_literal", "$.identifier")),
    },
    {
      name: "different keyword abbreviation options are preserved",
      code: aliasedPair(
        'seq(kw("COLUMN", { offset: 3 }), field("value", $.number))',
        'seq(kw("COLUMN", { offset: 6 }), field("value", $.number))',
      ),
    },
    {
      name: "different lexical aliases are preserved",
      code: aliasedPair(
        'seq(kw("COLUMN", { alias: "COL" }), field("value", $.number))',
        'seq(kw("COLUMN", { alias: "COLUMN" }), field("value", $.number))',
      ),
    },
    {
      name: "different regex patterns are preserved",
      code: aliasedPair(
        'seq("X", field("value", token(/a/i)))',
        'seq("X", field("value", token(/b/i)))',
      ),
    },
    {
      name: "different associativity is preserved",
      code: aliasedPair(`prec.left(${delimiterBody})`, `prec.right(${delimiterBody})`),
    },
    {
      name: "different named precedence is preserved",
      code: aliasedPair(`prec("a", ${delimiterBody})`, `prec("b", ${delimiterBody})`),
    },
    {
      name: "nested aliases preserve their node identities",
      code: aliasedPair(
        'seq("X", field("value", alias($.item, $.a)))',
        'seq("X", field("value", alias($.item, $.b)))',
      ),
    },
    {
      name: "ordinary JavaScript object methods are not grammar rules",
      code: `const helpers = {
        first: ($) => alias($.__first, $.phrase), second: ($) => alias($.__second, $.phrase),
        __first: ($) => ${delimiterBody}, __second: ($) => ${delimiterBody},
      };`,
    },
    {
      name: "shared token definitions remain lexical rules",
      code: aliasedPair('token(seq("A", "B"))', 'token(seq("A", "B"))'),
    },
    {
      name: "the full precedence chain is compared",
      code: aliasedPair(
        `prec("a", prec.right(${delimiterBody}))`,
        `prec("b", prec.right(${delimiterBody}))`,
      ),
    },
    {
      name: "keyword/value-looking token internals are excluded",
      code: aliasedPair(`token(${delimiterBody})`, `token.immediate(${delimiterBody})`),
    },
    {
      name: "nullable sequences cannot become hidden helpers",
      code: aliasedPair(
        'seq(optional("X"), optional(field("x", $.item)))',
        'seq(optional("X"), optional(field("x", $.item)))',
      ),
    },
    {
      name: "keyword-only sequences are outside the valued-clause rule",
      code: aliasedPair('seq("FOR", "READ", "ONLY")', 'seq("FOR", "READ", "ONLY")'),
    },
    {
      name: "reusing a WHEN helper removes the duplicate sequence",
      code: `export default ({kw}) => ({
        _when_phrase: ($) => seq(kw("WHEN"), field("when", $._expression)),
        __buffer_copy_assign_pair: ($) => seq(field("left", $._assignable), "=", field("right", $._expression), optional($._when_phrase)),
      });`,
    },
    {
      name: "the optimized INITIAL clauses share one sequence",
      code: `export default ({kw}) => ({
        _initial_phrase: ($) => seq(kw("INITIAL", {offset: 4}), field("initial", $._initial_value)),
        __variable_option: ($) => choice($.view_as_phrase, $._initial_phrase),
        __parameter_option: ($) => choice($._format_string, $._initial_phrase),
        __temp_table_field_option: ($) => choice($._color_font_option, $._initial_phrase),
        __class_property_option: ($) => choice($._initial_phrase, $._no_undo_keyword),
      });`,
    },
  ],
  invalid: [
    {
      name: "BUFFER-COPY's nested WHEN clause duplicates an existing helper",
      code: `export default ({kw}) => ({
        _when_phrase: ($) => seq(kw("WHEN"), field("when", $._expression)),
        __buffer_copy_assign_pair: ($) => seq(field("left", $._assignable), "=", field("right", $._expression), optional(seq(kw("WHEN"), field("when", $._expression)))),
      });`,
      errors: [{ message: /duplicates _when_phrase.*hidden helper/ }],
    },
    {
      name: "INITIAL clauses match across four definition families",
      code: `export default ({kw}) => ({
        __variable_option: ($) => choice($.view_as_phrase, seq(kw("INITIAL", {offset: 4}), field("initial", $._initial_value))),
        __parameter_option: ($) => choice($._format_string, seq(kw("INITIAL", {offset: 4}), field("initial", $._initial_value))),
        __temp_table_field_option: ($) => choice($._color_font_option, seq(kw("INITIAL", {offset: 4}), field("initial", $._initial_value))),
        __class_property_option: ($) => choice(seq(kw("INITIAL", {offset: 4}), field("initial", $._initial_value)), $._no_undo_keyword),
      });`,
      errors: [
        { message: /duplicates __variable_option/ },
        { message: /duplicates __variable_option/ },
        { message: /duplicates __variable_option/ },
      ],
    },
    {
      name: "widget LIKE clauses match even when embedded in different surrounding constructs",
      code: `export default ({kw}) => ({
        __button_body: ($) => seq(field("name", $.identifier), repeat(choice(kw("AUTO-GO"), seq($._like_keyword, field("like", $.identifier))))),
        __image_option: ($) => choice($.image_phrase, seq($._like_keyword, field("like", $.identifier)), $.size_phrase),
        __menu_option: ($) => choice($._color_font_option, seq($._like_keyword, field("like", $.identifier))),
      });`,
      errors: [{ message: /duplicates __button_body/ }, { message: /duplicates __button_body/ }],
    },
    {
      name: "the inner-size pair matches in editor, format, and selection-list alternatives",
      code: `export default ({kw}) => ({
        __editor_size: ($) => choice($.size_phrase, seq(kw("INNER-CHARS"), field("inner_chars", $.number_literal), kw("INNER-LINES"), field("inner_lines", $.number_literal))),
        __format_editor_size: ($) => choice($.__format_size_phrase, seq(kw("INNER-CHARS"), field("inner_chars", $.number_literal), kw("INNER-LINES"), field("inner_lines", $.number_literal))),
        __selection_list_option: ($) => choice(kw("SINGLE"), seq(kw("INNER-CHARS"), field("inner_chars", $.number_literal), kw("INNER-LINES"), field("inner_lines", $.number_literal))),
      });`,
      errors: [{ message: /duplicates __editor_size/ }, { message: /duplicates __editor_size/ }],
    },
    {
      name: "repeated clauses inside one rule are candidates",
      code: `export default ({kw}) => ({
        __put_screen_output: ($) => choice(
          seq(optional(seq($._row_keyword, field("row", $._expression))), field("value", $._expression)),
          seq(field("value", $._expression), seq($._row_keyword, field("row", $._expression)))
        ),
      });`,
      errors: [{ message: /duplicates __put_screen_output/ }],
    },
    {
      name: "different aliases suggest a hidden helper to preserve node identities",
      code: aliasedPair(delimiterBody, delimiterBody, "", "other_phrase"),
      errors: [{ message: /duplicates __first.*hidden helper/ }],
    },
    {
      name: "bare references require a hidden helper",
      code: aliasedPair(delimiterBody, delimiterBody, "bare: ($) => $.__first,"),
      errors: [{ message: /duplicates __first.*hidden helper/ }],
    },
    {
      name: "multiple aliases require a hidden helper",
      code: aliasedPair(delimiterBody, delimiterBody, "other: ($) => alias($.__first, $.other),"),
      errors: [{ message: /duplicates __first.*hidden helper/ }],
    },
    {
      name: "public source rules retain their wrappers around the hidden helper",
      code: aliasedPair(delimiterBody, delimiterBody).replaceAll("__first", "public_first"),
      errors: [{ message: /duplicates public_first.*hidden helper/ }],
    },
    {
      name: "identical aliases within a module",
      code: aliasedPair(delimiterBody, delimiterBody),
      errors: [{ message: /__first.*alias to phrase/ }],
    },
    {
      name: "comments and whitespace do not hide a duplicate",
      code: aliasedPair(
        delimiterBody,
        'seq(kw("DELIMITER"), /* value */\n field("delimiter", $.string_literal))',
      ),
      errors: [{ message: /__first.*alias to phrase/ }],
    },
    {
      name: "core grammar declarations are recognized",
      code: `export default grammar({ rules: {
        first: ($) => alias($.__first, $.phrase), second: ($) => alias($.__second, $.phrase),
        __first: ($) => prec.right(${delimiterBody}), __second: ($) => prec.right(${delimiterBody}),
      }});`,
      errors: [{ message: /__first.*alias to phrase/ }],
    },
  ],
});

resetSharingCandidates();
RuleTester.it = (_name, run) => run();
new RuleTester().run("choice-subset across files", choiceSubset, {
  valid: [
    {
      filename: "grammar/core/common.js",
      code: `export default ({kw}) => ({
      _serialization_modifier: ($) => choice(alias(kw("SERIALIZABLE"), $.serialization_modifier), alias(kw("NON-SERIALIZABLE"), $.serialization_modifier)),
    });`,
    },
  ],
  invalid: [
    {
      filename: "grammar/statements/var.js",
      code: `export default ({kw}) => ({
      __var_storage_modifier: ($) => choice(alias(kw("STATIC"), $.static_modifier), alias(kw("SERIALIZABLE"), $.serialization_modifier), alias(kw("NON-SERIALIZABLE"), $.serialization_modifier)),
    });`,
      errors: [
        {
          message:
            /_serialization_modifier matches 2 consecutive alternatives in __var_storage_modifier/,
        },
      ],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("choice-subset DYNAMIC-FUNCTION regression", choiceSubset, {
  valid: [
    {
      filename: "grammar/core/common.js",
      code: `export default () => ({
      _string_or_identifier_access_or_call: ($) => choice($.string_literal, $._identifier_or_access_or_call),
    });`,
    },
  ],
  invalid: [
    {
      filename: "grammar/expressions/dynamic-function.js",
      code: `export default () => ({
      __dynamic_function_atom: ($) => choice($.string_literal, $._identifier_or_access_or_call, $.parenthesized_expression),
    });`,
      errors: [
        {
          message:
            /_string_or_identifier_access_or_call matches 2 consecutive alternatives in __dynamic_function_atom/,
        },
      ],
    },
  ],
});

RuleTester.it = (_name, run) => {
  resetSharingCandidates();
  run();
};
new RuleTester().run("choice-subset", choiceSubset, {
  valid: [
    `export default () => ({
      _string_or_identifier_access_or_call: ($) => choice($.string_literal, $._identifier_or_access_or_call),
      __dynamic_function_atom: ($) => choice($._string_or_identifier_access_or_call, $.parenthesized_expression),
    });`,
    `export default () => ({ _small: ($) => choice($.a, $.b), _large: ($) => choice($.x, $._small) });`,
    `export default () => ({ _small: ($) => choice($.a, $.b), _large: ($) => choice($.b, $.a, $.c) });`,
    `export default () => ({ _small: ($) => choice($.a, $.b), _large: ($) => choice($.a, $.c, $.b) });`,
    `export default () => ({ small: ($) => choice($.a, $.b), _large: ($) => choice($.a, $.b, $.c) });`,
    `export default () => ({ _small: ($) => prec.right(choice($.a, $.b)), _large: ($) => choice($.a, $.b, $.c) });`,
    `export default () => ({ _small: ($) => choice($.a, $.b), _same: ($) => choice($.a, $.b) });`,
    `export default () => ({ _small: ($) => choice($.a, $._large), _large: ($) => choice($.a, $._large, $.c) });`,
    `export default () => ({ _small: ($) => choice($.a, $.b), _large: ($) => token(choice($.a, $.b, $.c)) });`,
    `const helpers = { _small: ($) => choice($.a, $.b), _large: ($) => choice($.a, $.b, $.c) };`,
    `export default ({kw}) => ({ _small: ($) => choice(kw("COLUMN", {offset:3}), $.b), _large: ($) => choice(kw("COLUMN", {offset:6}), $.b, $.c) });`,
    `export default () => ({ _small: ($) => choice(field("x", $.a), $.b), _large: ($) => choice(field("y", $.a), $.b, $.c) });`,
    `export default () => ({ _small: ($) => choice(alias($.a, $.x), $.b), _large: ($) => choice(alias($.a, $.y), $.b, $.c) });`,
    `export default () => ({ _small: ($) => choice(token(/a/i), $.b), _large: ($) => choice(token(/b/i), $.b, $.c) });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/choice-subset
      _small: ($) => choice($.a, $.b),
      _large: ($) => choice($.a, $.b, $.c),
    });`,
  ],
  invalid: [
    {
      name: "provider appears first",
      code: `export default () => ({ _small: ($) => choice($.a, $.b), _large: ($) => choice($.x, $.a, $.b, $.y) });`,
      errors: [{ message: /_small matches 2 consecutive alternatives in _large/ }],
    },
    {
      name: "provider appears after the larger choice",
      code: `export default () => ({ _large: ($) => choice($.x, $.a, $.b, $.y), _small: ($) => choice($.a, $.b) });`,
      errors: [{ message: /_small matches 2 consecutive alternatives in _large/ }],
    },
    {
      name: "class parameter flags",
      code: `export default ({kw}) => ({
        __class_handle_option: ($) => choice(alias(kw("BIND"), $.bind), alias(kw("BY-VALUE"), $.by_value), alias(kw("BY-REFERENCE"), $.by_reference)),
        __class_table_option: ($) => choice(alias(kw("APPEND"), $.append), alias(kw("BIND"), $.bind), alias(kw("BY-VALUE"), $.by_value), alias(kw("BY-REFERENCE"), $.by_reference)),
      });`,
      errors: [
        {
          message:
            /__class_handle_option matches 3 consecutive alternatives in __class_table_option/,
        },
      ],
    },
    {
      name: "nested larger choice under a field",
      code: `export default grammar({rules: {
        _small: ($) => choice($.a, $.b),
        value: ($) => seq("X", field("value", choice($.a, $.b, $.c))),
      }});`,
      errors: [{ message: /_small matches 2 consecutive alternatives in value/ }],
    },
  ],
});

new RuleTester().run("single-use-sequence", singleUseSequence, {
  valid: [
    `export default () => ({ __var_variable_suffix: ($) => seq(alias($.__var_variable, $.variable), optional(seq(",", $.__var_variable_suffix))) });`,
    `export default () => ({ value: ($) => seq("(", $.name), root: ($) => seq($.value, ")") });`,
    `export default () => ({ _shared: ($) => seq("(", $.name), root: ($) => seq($._shared, ")") });`,
    `export default () => ({ __x_body: ($) => seq("(", $.name), root: ($) => seq($.__x_body, ")") });`,
    `export default () => ({ __x: ($) => seq("(", $.name), root: ($) => choice($.__x, seq($.__x, ")")) });`,
    `export default () => ({ __x: ($) => seq("(", $.name), root: ($) => alias($.__x, $.visible) });`,
    `export default () => ({ __x: ($) => seq("(", $.name), root: ($) => field("value", $.__x) });`,
    `export default () => ({ __x: ($) => prec.right(seq("(", $.name)), root: ($) => seq($.__x, ")") });`,
    `export default () => ({ __x: ($) => choice("(", $.name), root: ($) => seq($.__x, ")") });`,
    `export default () => ({ __x: ($) => seq("(", choice($.a, $.b)), root: ($) => seq($.__x, ")") });`,
    `export default () => ({ __x: ($) => seq("(", $.name, ")", "."), root: ($) => seq($.__x, ")") });`,
    `export default () => ({ __x: ($) => seq("(", $.__x) });`,
    `export default () => ({ __x: ($) => seq("(", $.name), root: ($) => token(seq($.__x, ")")) });`,
    `export default grammar({inline: ($) => [$.__x], rules: { __x: ($) => seq("(", $.name), root: ($) => seq($.__x, ")") }});`,
    `export default grammar({precedences: ($) => [[$.__x, $.root]], rules: { __x: ($) => seq("(", $.name), root: ($) => seq($.__x, ")") }});`,
    `const unrelated = { __x: ($) => seq("(", $.name), root: ($) => seq($.__x, ")") };`,
  ],
  invalid: [
    {
      name: "VAR recursive comma tail",
      code: `export default () => ({
        __var_variable_suffix: ($) => seq(alias($.__var_variable, $.variable), optional($.__var_variable_tail)),
        __var_variable_tail: ($) => seq(",", $.__var_variable_suffix),
      });`,
      errors: [
        {
          message: /__var_variable_tail has one unaliased local use in __var_variable_suffix/,
        },
      ],
    },
    {
      name: "parenthesized field sequence",
      code: `export default () => ({
        root: ($) => seq("ROWID", $.__rowid),
        __rowid: ($) => seq("(", field("rowid", $.expression), ")"),
      });`,
      errors: [{ message: /__rowid has one unaliased local use in root/ }],
    },
    {
      name: "sequence with optional suffix",
      code: `export default grammar({rules: {
        root: ($) => seq("VALUE", $.__value),
        __value: ($) => seq($.expression, optional($.no_error)),
      }});`,
      errors: [{ message: /__value has one unaliased local use in root/ }],
    },
  ],
});

new RuleTester().run("sequence-subset", sequenceSubset, {
  valid: [
    `export default () => ({ _value: ($) => seq("=", field("value", $.expression)), root: ($) => seq($.name, $._value) });`,
    `export default () => ({ value: ($) => seq("=", $.expression), root: ($) => seq($.name, "=", $.expression) });`,
    `export default () => ({ _value: ($) => prec.right(seq("=", $.expression)), root: ($) => seq($.name, "=", $.expression) });`,
    `export default () => ({ _value: ($) => seq("=", field("value", $.expression)), root: ($) => seq($.name, "=", field("other", $.expression)) });`,
    `export default () => ({ _value: ($) => seq("=", alias($.expression, $.value)), root: ($) => seq($.name, "=", alias($.expression, $.other)) });`,
    `export default () => ({ _value: ($) => seq("=", $.expression), root: ($) => seq($.name, $.expression, "=") });`,
    `export default () => ({ _value: ($) => seq("=", $.expression), root: ($) => seq($.name, "=", ":", $.expression) });`,
    `export default () => ({ _value: ($) => seq("=", $.expression), root: ($) => seq("=", $.expression) });`,
    `export default () => ({ _value: ($) => seq("=", $.expression), root: ($) => token(seq($.name, "=", $.expression)) });`,
    `export default () => ({ _value: ($) => seq("=", $.expression), root: ($) => token.immediate(seq($.name, "=", $.expression)) });`,
    `export default () => ({ _value: ($) => seq("=", field("value", $.root)), root: ($) => seq($.name, "=", field("value", $.root)) });`,
    `export default () => ({ _value: ($) => seq("=", token(/a/i)), root: ($) => seq($.name, "=", token(/b/i)) });`,
    `export default ({kw}) => ({ _value: ($) => seq(kw("COLUMN", {offset:3}), $.expression), root: ($) => seq($.name, kw("COLUMN", {offset:6}), $.expression) });`,
    `const unrelated = { _value: ($) => seq("=", $.expression), root: ($) => seq($.name, "=", $.expression) };`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/sequence-subset
      _value: ($) => seq("=", $.expression),
      root: ($) => seq($.name, "=", $.expression),
    });`,
  ],
  invalid: [
    {
      name: "punctuation-led suffix",
      code: `export default () => ({ _value: ($) => seq("=", field("value", $.expression)), root: ($) => seq($.name, "=", field("value", $.expression)) });`,
      errors: [{ message: /_value matches 2 consecutive elements in root/ }],
    },
    {
      name: "provider follows usage",
      code: `export default () => ({ root: ($) => seq($.name, "=", $.expression), _value: ($) => seq("=", $.expression) });`,
      errors: [{ message: /_value matches 2 consecutive elements in root/ }],
    },
    {
      name: "prefix inside nested sequence",
      code: `export default grammar({rules: { _opener: ($) => seq("(", $.expression), root: ($) => choice($.name, seq("(", $.expression, ")")) }});`,
      errors: [{ message: /_opener matches 2 consecutive elements in root/ }],
    },
    {
      name: "middle sequence",
      code: `export default () => ({ _value: ($) => seq("=", $.expression), root: ($) => seq($.name, "=", $.expression, ".") });`,
      errors: [{ message: /_value matches 2 consecutive elements in root/ }],
    },
    {
      name: "provider last retains all matching targets",
      code: `export default () => ({ first: ($) => seq($.a, "=", $.expression), second: ($) => seq($.b, "=", $.expression), _value: ($) => seq("=", $.expression) });`,
      errors: [
        { message: /_value matches 2 consecutive elements in first/ },
        { message: /_value matches 2 consecutive elements in second/ },
      ],
    },
  ],
});

resetSharingCandidates();
RuleTester.it = (_name, run) => run();
new RuleTester().run("sequence-subset PUT assignment regression", sequenceSubset, {
  valid: [
    {
      filename: "grammar/core/common.js",
      code: `export default () => ({ _equals_value: ($) => seq("=", field("value", $._expression)) });`,
    },
  ],
  invalid: [
    {
      filename: "grammar/statements/put-assign.js",
      code: `export default () => ({ __put_assign_prefix: ($) => seq(field("type", $.__put_assign_type), $.__put_assign_args, "=", field("value", $._expression)) });`,
      errors: [
        {
          message: /_equals_value matches 2 consecutive elements in __put_assign_prefix/,
        },
      ],
    },
  ],
});

RuleTester.it = (_name, run) => {
  resetSharingCandidates();
  run();
};
new RuleTester().run("recursive-tail-reuse", recursiveTailReuse, {
  valid: [
    `export default () => ({ _expressions: ($) => seq($._expression, optional($.__expressions_tail)), __expressions_tail: ($) => seq(",", $._expressions) });`,
    `export default () => ({ expressions: ($) => seq($.item, optional($.__tail)), __tail: ($) => seq(",", $.item, optional($.__tail)) });`,
    `export default () => ({ _head: ($) => seq($.item, optional($.tail)), tail: ($) => seq(",", $.item, optional($.tail)) });`,
    `export default () => ({ _head: ($) => prec.right(seq($.item, optional($.__tail))), __tail: ($) => seq(",", $.item, optional($.__tail)) });`,
    `export default () => ({ _head: ($) => seq($.item, optional($.__tail)), __tail: ($) => prec.right(seq(",", $.item, optional($.__tail))) });`,
    `export default () => ({ _head: ($) => seq($.first, optional($.__tail)), __tail: ($) => seq(",", $.rest, optional($.__tail)) });`,
    `export default () => ({ _head: ($) => seq(field("first", $.item), optional($.__tail)), __tail: ($) => seq(",", field("rest", $.item), optional($.__tail)) });`,
    `export default () => ({ _head: ($) => seq(alias($.item, $.first), optional($.__tail)), __tail: ($) => seq(",", alias($.item, $.rest), optional($.__tail)) });`,
    `export default ({kw}) => ({ _head: ($) => seq(kw("FIELD", {offset:3}), optional($.__tail)), __tail: ($) => seq(",", kw("FIELD", {offset:5}), optional($.__tail)) });`,
    `export default () => ({ _head: ($) => seq(token(/a/i), optional($.__tail)), __tail: ($) => seq(",", token(/b/i), optional($.__tail)) });`,
    `export default () => ({ _head: ($) => seq($.item, optional($.__tail)), __tail: ($) => seq(",", $.item, optional($.__other)) });`,
    `export default () => ({ _head: ($) => seq($.item, optional($.__tail)), __tail: ($) => seq(",", optional($.__tail), $.item) });`,
    `export default () => ({ _head: ($) => seq($.item, optional($.__tail)), __tail: ($) => seq($.item, optional($.__tail)) });`,
    `export default () => ({ _head: ($) => seq(optional($.item), optional($.__tail)), __tail: ($) => seq(",", optional($.item), optional($.__tail)) });`,
    `export default () => ({ _head: ($) => seq($.item, optional($._head)) });`,
    `const unrelated = { _head: ($) => seq($.item, optional($.__tail)), __tail: ($) => seq(",", $.item, optional($.__tail)) };`,
    `export default () => ({ _head: ($) => seq($.item, optional($.__tail)),
      // oxlint-disable-next-line rule-to-test/recursive-tail-reuse
      __tail: ($) => seq(",", $.item, optional($.__tail)),
    });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/recursive-tail-reuse
      _head: ($) => seq($.item, optional($.__tail)),
      __tail: ($) => seq(",", $.item, optional($.__tail)),
    });`,
  ],
  invalid: [
    {
      name: "expression list regression",
      code: `export default grammar({rules: {
        _expressions: ($) => seq($._expression, optional($.__expressions_tail)),
        __expressions_tail: ($) => seq(",", $._expression, optional($.__expressions_tail)),
      }});`,
      errors: [{ message: /__expressions_tail repeats the body of _expressions/ }],
    },
    {
      name: "event parameter list",
      code: `export default () => ({
        __event_parameter_list: ($) => seq($.__event_parameter, optional($.__event_parameter_tail)),
        __event_parameter_tail: ($) => seq(",", $.__event_parameter, optional($.__event_parameter_tail)),
      });`,
      errors: [
        {
          message: /__event_parameter_tail repeats the body of __event_parameter_list/,
        },
      ],
    },
    {
      name: "optional comma with preserved fields, tail declared first",
      code: `export default () => ({
        __tail: ($) => seq(optional(","), field("item", $.identifier), optional($.__tail)),
        _head: ($) => seq(field("item", $.identifier), optional($.__tail)),
      });`,
      errors: [{ message: /__tail repeats the body of _head/ }],
    },
    {
      name: "compound list item with alias",
      code: `export default () => ({
        _head: ($) => seq(field("name", $.name), "=", alias($.value, $.item), optional($.__tail)),
        __tail: ($) => seq(",", field("name", $.name), "=", alias($.value, $.item), optional($.__tail)),
      });`,
      errors: [{ message: /__tail repeats the body of _head/ }],
    },
  ],
});

new RuleTester().run("keyword-reuse", keywordReuse, {
  valid: [
    `export default ({kw}) => ({ _in_keyword: ($) => kw("IN"), root: ($) => seq($._in_keyword, $.value) });`,
    `export default ({kw}) => ({ keyword: ($) => kw("IN"), root: ($) => seq(kw("IN"), $.value) });`,
    `export default ({kw}) => ({ _in_keyword: ($) => kw("IN"), public_keyword: ($) => kw("IN") });`,
    `export default ({kw}) => ({ _first: ($) => kw("IN"), _second: ($) => kw("IN") });`,
    `export default ({kw}) => ({ _keyword: ($) => prec(1, kw("IN")), root: ($) => seq(kw("IN"), $.value) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw("FRAME", {offset:4}), root: ($) => seq(kw("FRAME", {offset:5}), $.value) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw("FIELDS", {alias:"FIELD"}), root: ($) => seq(kw("FIELDS", {alias:"FIELDS"}), $.value) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw("IN"), root: ($) => token(seq(kw("IN"), $.value)) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw("IN"), root: ($) => token.immediate(seq(kw("IN"), $.value)) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw(word), root: ($) => seq(kw(word), $.value) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw("IN", options), root: ($) => seq(kw("IN", options), $.value) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw("IN", {...options}), root: ($) => seq(kw("IN", {...options}), $.value) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw("IN", {offset}), root: ($) => seq(kw("IN", {offset}), $.value) });`,
    `export default ({kw}) => ({ _keyword: ($) => kw("IN", {[key]:3}), root: ($) => seq(kw("IN", {[key]:3}), $.value) });`,
    `export default ({kw}) => ({ _not_keyword: ($) => kw("NOT"), root: ($) => alias(seq(optional(kw("NOT")), kw("CASE-SENSITIVE")), $.case_sensitive) });`,
    `const unrelated = { _keyword: ($) => kw("IN"), root: ($) => seq(kw("IN"), $.value) };`,
    `export default ({kw}) => ({
      // oxlint-disable-next-line rule-to-test/keyword-reuse
      _keyword: ($) => kw("IN"),
      root: ($) => seq(kw("IN"), $.value),
    });`,
  ],
  invalid: [
    {
      name: "VIEW/HIDE keyword reuse",
      code: `export default ({kw}) => ({ _in_keyword: ($) => kw("IN"), root: ($) => seq(kw("IN"), kw("FRAME", {offset:4}), field("frame", $.name)) });`,
      errors: [
        {
          message: /root repeats the exact "IN" keyword call from _in_keyword/,
        },
      ],
    },
    {
      name: "provider last retains all occurrences",
      code: `export default ({kw}) => ({ root: ($) => choice(seq(kw("IN"), $.a), seq(kw("IN"), $.b)), _in_keyword: ($) => kw("IN") });`,
      errors: [
        {
          message: /root repeats the exact "IN" keyword call from _in_keyword/,
        },
        {
          message: /root repeats the exact "IN" keyword call from _in_keyword/,
        },
      ],
    },
    {
      name: "matching keyword options",
      code: `export default ({kw}) => ({ _keyword: ($) => kw("FIELDS", {alias:"FIELD", offset:5}), root: ($) => seq(kw("FIELDS", {alias:"FIELD", offset:5}), $.value) });`,
      errors: [
        {
          message: /root repeats the exact "FIELDS" keyword call from _keyword/,
        },
      ],
    },
    {
      name: "direct token alias retained at callsite",
      code: `export default ({kw}) => ({ _keyword: ($) => kw("NO-LOCK"), root: ($) => seq($.name, alias(kw("NO-LOCK"), $.no_lock)) });`,
      errors: [
        {
          message: /root repeats the exact "NO-LOCK" keyword call from _keyword/,
        },
      ],
    },
  ],
});

resetSharingCandidates();
RuleTester.it = (_name, run) => run();
new RuleTester().run("keyword-reuse cross-file VIEW/HIDE regression", keywordReuse, {
  valid: [
    {
      filename: "grammar.js",
      code: `export default grammar({rules: { _in_keyword: ($) => kw("IN") }});`,
    },
  ],
  invalid: [
    {
      filename: "grammar/phrases/widget.js",
      code: `export default ({kw}) => ({ __view_hide_widget_ref: ($) => seq(field("field", $._identifier_or_array_access), kw("IN"), kw("FRAME", {offset:4}), field("frame", $.__widget_name)) });`,
      errors: [
        {
          message: /__view_hide_widget_ref repeats the exact "IN" keyword call from _in_keyword/,
        },
      ],
    },
  ],
});

RuleTester.it = (_name, run) => {
  resetSharingCandidates();
  run();
};
new RuleTester().run("shared-choice", sharedChoice, {
  valid: [
    `export default () => ({ _assignment_value: ($) => choice($.array_initializer, $._expression), first: ($) => field("right", $._assignment_value), second: ($) => seq("=", $._assignment_value) });`,
    `export default () => ({ first: ($) => choice($.a, $.b), second: ($) => choice($.b, $.a) });`,
    `export default () => ({ first: ($) => choice(field("x", $.a), $.b), second: ($) => choice(field("y", $.a), $.b) });`,
    `export default () => ({ first: ($) => choice(alias($.a, $.x), $.b), second: ($) => choice(alias($.a, $.y), $.b) });`,
    `export default ({kw}) => ({ first: ($) => choice(kw("FRAME", {offset:4}), $.b), second: ($) => choice(kw("FRAME", {offset:5}), $.b) });`,
    `export default ({kw}) => ({ first: ($) => choice(kw("FRAME", options), $.b), second: ($) => choice(kw("FRAME", options), $.b) });`,
    `export default () => ({ first: ($) => choice(token(/a/i), $.b), second: ($) => choice(token(/b/i), $.b) });`,
    `export default () => ({ first: ($) => prec.left(choice($.a, $.b)), second: ($) => prec.right(choice($.a, $.b)) });`,
    `export default () => ({ first: ($) => prec("one", choice($.a, $.b)), second: ($) => prec("two", choice($.a, $.b)) });`,
    `export default () => ({ first: ($) => choice($.a, $.b), second: ($) => token(choice($.a, $.b)) });`,
    `export default () => ({ first: ($) => choice($.a, $.b), second: ($) => token.immediate(choice($.a, $.b)) });`,
    `export default () => ({ first: ($) => choice($.a, optional($.b)), second: ($) => choice($.a, optional($.b)) });`,
    `export default () => ({ first: ($) => choice(...values), second: ($) => choice(...values) });`,
    `export default () => ({ first: ($) => choice(value, $.b), second: ($) => choice(value, $.b) });`,
    `export default () => ({ first: ($) => choice(seq("X", $.first), $.b), second: ($) => choice(seq("X", $.first), $.b) });`,
    `const unrelated = { first: ($) => choice($.a, $.b), second: ($) => choice($.a, $.b) };`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/shared-choice
      first: ($) => choice($.a, $.b),
      second: ($) => choice($.a, $.b),
    });`,
  ],
  invalid: [
    {
      name: "two-branch choices with fields outside the choice",
      code: `export default () => ({ first: ($) => field("right", choice($.array_initializer, $._expression)), second: ($) => seq("=", choice($.array_initializer, $._expression)) });`,
      errors: [
        {
          message: /repeats 2 alternatives.*extract a shared hidden choice helper/,
        },
      ],
    },
    {
      name: "reuse hidden provider",
      code: `export default () => ({ _value: ($) => choice($.a, $.b), second: ($) => field("value", choice($.a, $.b)) });`,
      errors: [{ message: /reuse hidden choice _value/ }],
    },
    {
      name: "public providers must retain their visible wrapper",
      code: `export default () => ({ visible: ($) => choice($.a, $.b), second: ($) => field("value", choice($.a, $.b)) });`,
      errors: [{ message: /extract a shared hidden choice helper/ }],
    },
    {
      name: "equal precedence wrappers remain part of the match",
      code: `export default () => ({ first: ($) => prec.right(choice($.a, $.b)), second: ($) => prec.right(choice($.a, $.b)) });`,
      errors: [{ message: /repeats 2 alternatives/ }],
    },
  ],
});

resetSharingCandidates();
RuleTester.it = (_name, run) => run();
new RuleTester().run("shared-choice assignment value regression", sharedChoice, {
  valid: [
    {
      filename: "grammar.js",
      code: `export default grammar({rules: { __assignment_statement_body: ($) => seq(field("left", $._assignable), field("operator", $.assignment_operator), field("right", choice($.array_initializer, $._expression)), optional($.widget_phrase)) }});`,
    },
  ],
  invalid: [
    {
      filename: "grammar/phrases/assign.js",
      code: `export default () => ({ __assign_pair_tail: ($) => seq("=", field("right", choice($.array_initializer, $._expression)), optional($._when_phrase)) });`,
      errors: [
        {
          message: /repeats 2 alternatives from __assignment_statement_body/,
        },
      ],
    },
    {
      filename: "grammar/statements/var.js",
      code: `export default () => ({ __var_initializer: ($) => seq("=", choice($.array_initializer, $._expression)) });`,
      errors: [
        {
          message: /repeats 2 alternatives from __assignment_statement_body/,
        },
      ],
    },
  ],
});

new RuleTester().run("forwarding-rule", forwardingRule, {
  valid: [
    `export default () => ({ __value: ($) => $.identifier, root: ($) => alias($.__value, $.value) });`,
    `export default () => ({ __value: ($) => $._expression, root: ($) => alias($.other, $.__value) });`,
    `export default () => ({ __value: ($) => $["expression"], root: ($) => $.__value });`,
    `export default () => ({ __value: ($) => other.expression, root: ($) => $.__value });`,
    `export default grammar({ externals: ($) => [$._macro_statement_token], rules: { root: ($) => alias($._macro_statement_token, $.constant) } });`,
    `export default () => ({ visible: ($) => $._expression, root: ($) => $.visible });`,
    `export default () => ({ _shared: ($) => $._expression, root: ($) => $._shared });`,
    `export default () => ({ __self: ($) => $.__self });`,
    `export default () => ({ __value: ($) => prec(1, $._expression), root: ($) => $.__value });`,
    `export default () => ({ __value: ($) => field("value", $._expression), root: ($) => $.__value });`,
    `export default () => ({ __value: ($) => alias($._expression, $.value), root: ($) => $.__value });`,
    `export default () => ({ __value: ($) => choice($.a, $.b), root: ($) => $.__value });`,
    `export default () => ({ __value: ($) => $._expression, root: ($) => token($.__value) });`,
    `export default () => ({ __value: ($) => $._expression, root: ($) => token.immediate($.__value) });`,
    `export default grammar({ inline: ($) => [$.__value], rules: { __value: ($) => $._expression, root: ($) => $.__value } });`,
    `export default grammar({ conflicts: ($) => [[$.__value, $.other]], rules: { __value: ($) => $._expression, root: ($) => $.__value } });`,
    `export default grammar({ precedences: ($) => [[$.__value, $.other]], rules: { __value: ($) => $._expression, root: ($) => $.__value } });`,
    `export default grammar({ supertypes: ($) => [$.__value], rules: { __value: ($) => $._expression, root: ($) => $.__value } });`,
    `const unrelated = { __value: ($) => $._expression, root: ($) => $.__value };`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/forwarding-rule
      __value: ($) => $._expression,
      root: ($) => $.__value,
    });`,
  ],
  invalid: [
    {
      name: "macro statement forwarding rule used by other grammar modules",
      code: `export default grammar({ externals: ($) => [$._macro_statement_token], rules: { __macro_statement: ($) => $._macro_statement_token } });`,
      errors: [
        {
          message: /__macro_statement only forwards to _macro_statement_token/,
        },
      ],
    },
    {
      name: "alias stays at the callsite",
      code: `export default () => ({ __macro_statement: ($) => $._macro_statement_token, root: ($) => alias($.__macro_statement, $.constant) });`,
      errors: [
        {
          message: /__macro_statement only forwards to _macro_statement_token/,
        },
      ],
    },
    {
      name: "forwarding expression helper preserves each field at its callsite",
      code: `export default () => ({ __value: ($) => $._expression, root: ($) => seq(field("topic", $.__value), optional(seq("KEY", field("key", $.__value)))) });`,
      errors: [{ message: /__value only forwards to _expression/ }],
    },
    {
      name: "a hidden wrapper around a visible target can also be removed",
      code: `export default grammar({ rules: { root: ($) => seq("X", $.__name), __name: ($) => $.identifier } });`,
      errors: [{ message: /__name only forwards to identifier/ }],
    },
  ],
});

new RuleTester().run("single-use-choice", singleUseChoice, {
  valid: [
    `export default () => ({ visible: ($) => choice($.a, $.b), root: ($) => $.visible });`,
    `export default () => ({ _shared: ($) => choice($.a, $.b), root: ($) => $._shared });`,
    `export default () => ({ __item_body: ($) => choice($.a, $.b), root: ($) => $.__item_body });`,
    `export default () => ({ __item: ($) => choice($.a, $.b), root: ($) => seq($.__item, $.__item) });`,
    `export default () => ({ __item: ($) => choice($.a, $.b) });`,
    `export default () => ({ __item: ($) => choice($.a, $.__item) });`,
    `export default () => ({ __item: ($) => prec.right(choice($.a, $.b)), root: ($) => $.__item });`,
    `export default () => ({ __item: ($) => choice($.a), root: ($) => $.__item });`,
    `export default () => ({ __item: ($) => choice($.a, $.b, $.c, $.d, $.e, $.f), root: ($) => $.__item });`,
    `export default () => ({ __item: ($) => choice(...items), root: ($) => $.__item });`,
    `export default ({kw}) => ({ __item: ($) => choice(kw("A", options), $.b), root: ($) => $.__item });`,
    `export default () => ({ __item: ($) => choice($.a, $.b), root: ($) => alias($.__item, $.item) });`,
    `export default () => ({ __item: ($) => choice($.a, $.b), root: ($) => alias($.other, $.__item) });`,
    `export default () => ({ __item: ($) => choice($.a, $.b), root: ($) => token($.__item) });`,
    `export default () => ({ __item: ($) => choice($.a, $.b), root: ($) => token.immediate($.__item) });`,
    `const unrelated = { __item: ($) => choice($.a, $.b), root: ($) => $.__item };`,
    ...["inline", "conflicts", "precedences", "supertypes"].map(
      (metadata) =>
        `export default grammar({ ${metadata}: ($) => [$.__item], rules: { __item: ($) => choice($.a, $.b), root: ($) => $.__item } });`,
    ),
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/single-use-choice
      __item: ($) => choice($.a, $.b),
      root: ($) => $.__item,
    });`,
    `export default () => ({
      __enum_member: ($) => seq(field("name", $.identifier), optional(seq("=", choice($.number_literal, seq($.identifier, optional($.__enum_member_value_tail)), $.null_literal)))),
      __enum_member_value_tail: ($) => seq(",", $.identifier, optional($.__enum_member_value_tail)),
    });`,
  ],
  invalid: [
    {
      name: "ENUM member value regression",
      code: `export default () => ({
        __enum_member: ($) => seq(field("name", $.identifier), optional(seq("=", $.__enum_member_value))),
        __enum_member_value: ($) => choice($.number_literal, seq($.identifier, optional($.__enum_member_value_tail)), $.null_literal),
      });`,
      errors: [
        {
          message: /__enum_member_value has one unaliased local use in __enum_member/,
        },
      ],
    },
    {
      name: "fields outside and inside the choice are preserved",
      code: `export default grammar({rules: { __item: ($) => choice(field("a", $.a), alias($.b, $.item)), root: ($) => field("value", $.__item) }});`,
      errors: [{ message: /__item has one unaliased local use in root/ }],
    },
    {
      name: "alternative precedence remains inside the inlined choice",
      code: `export default () => ({ __item: ($) => choice(prec.left(1, $.a), $.b), root: ($) => optional($.__item) });`,
      errors: [{ message: /__item has one unaliased local use in root/ }],
    },
  ],
});

new RuleTester().run("single-use-shared-choice-inline", singleUseSharedChoiceInline, {
  valid: [
    `export default () => ({ _value: ($) => choice($.a, $.b), first: ($) => $._value, second: ($) => $._value });`,
    `export default () => ({ _value: ($) => choice($.a, $.b), first: ($) => alias($._value, $.value) });`,
    `export default () => ({ __value: ($) => choice($.a, $.b), first: ($) => $.__value });`,
    `export default () => ({ value: ($) => choice($.a, $.b), first: ($) => $.value });`,
    `export default grammar({ inline: ($) => [$._value], rules: { _value: ($) => choice($.a, $.b), first: ($) => $._value } });`,
    `export default grammar({ conflicts: ($) => [[$._value, $.other]], rules: { _value: ($) => choice($.a, $.b), first: ($) => $._value } });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/single-use-shared-choice-inline
      _value: ($) => choice($.a, $.b),
      first: ($) => $._value,
    });`,
  ],
  invalid: [
    {
      name: "one local use suggests metadata inlining",
      code: `export default () => ({ _initial_value: ($) => choice($._expression, seq($._array_initializer_prefix, "]")), _initial_phrase: ($) => field("initial", $._initial_value) });`,
      errors: [
        {
          message: /_initial_value has one unaliased local use in _initial_phrase/,
        },
      ],
    },
  ],
});

new RuleTester().run("shared-keyword-inline", sharedKeywordInline, {
  valid: [
    `export default grammar({ inline: ($) => [$._not_keyword], rules: { _not_keyword: ($) => kw("NOT"), expression: ($) => seq($._not_keyword, $.value) } });`,
    `export default () => ({ _keyword: ($) => kw("ONLY") });`,
    `export default () => ({ _keyword: ($) => kw("ONLY", options), root: ($) => $._keyword });`,
    `export default () => ({ _keyword: ($) => seq(kw("ONLY"), $.value), root: ($) => $._keyword });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/shared-keyword-inline
      _keyword: ($) => kw("ONLY"),
      root: ($) => $._keyword,
    });`,
  ],
  invalid: [
    {
      name: "static keyword wrapper used by a grammar rule",
      code: `export default grammar({ rules: { _not_keyword: ($) => kw("NOT"), expression: ($) => prec("not", seq($._not_keyword, $.value)) } });`,
      errors: [{ message: /_not_keyword wraps one static keyword/ }],
    },
    {
      name: "static keyword options are preserved",
      code: `export default () => ({ _keyword: ($) => kw("DEFINE", { offset: 3 }), root: ($) => $._keyword });`,
      errors: [{ message: /_keyword wraps one static keyword/ }],
    },
  ],
});

new RuleTester().run("single-use-shared-sequence-inline", singleUseSharedSequenceInline, {
  valid: [
    `export default () => ({ _pair: ($) => seq($.a, $.b), first: ($) => $._pair, second: ($) => $._pair });`,
    `export default () => ({ _pair: ($) => seq($.a, $.b), first: ($) => alias($._pair, $.pair) });`,
    `export default () => ({ __pair: ($) => seq($.a, $.b), first: ($) => $.__pair });`,
    `export default grammar({ inline: ($) => [$._pair], rules: { _pair: ($) => seq($.a, $.b), first: ($) => $._pair } });`,
    `export default grammar({ conflicts: ($) => [[$._pair, $.other]], rules: { _pair: ($) => seq($.a, $.b), first: ($) => $._pair } });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/single-use-shared-sequence-inline
      _pair: ($) => seq($.a, $.b),
      first: ($) => $._pair,
    });`,
  ],
  invalid: [
    {
      name: "position and optional length sequence",
      code: `export default () => ({ _position_length: ($) => seq(field("position", $._expression), optional($._comma_length)), _comma_position_length: ($) => seq(",", $._position_length) });`,
      errors: [{ message: /_position_length has one unaliased local sequence use/ }],
    },
  ],
});

const serializationChoice = `choice(alias(kw("SERIALIZABLE"), $.serializable), alias(kw("NON-SERIALIZABLE"), $.serializable))`;
new RuleTester().run("shared-keyword-alias-choice-inline", sharedKeywordAliasChoiceInline, {
  valid: [
    `export default grammar({ inline: ($) => [$._serialization], rules: { _serialization: ($) => ${serializationChoice} } });`,
    `export default grammar({ conflicts: ($) => [[$._serialization, $.other]], rules: { _serialization: ($) => ${serializationChoice} } });`,
    `export default () => ({ serialization: ($) => ${serializationChoice} });`,
    `export default () => ({ __serialization: ($) => ${serializationChoice} });`,
    `export default () => ({ _access: ($) => choice(alias(kw("PUBLIC"), $.public), alias(kw("PRIVATE"), $.private)) });`,
    `export default () => ({ _serialization: ($) => choice(alias(kw("A", options), $.flag), alias(kw("B"), $.flag)) });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/shared-keyword-alias-choice-inline
      _serialization: ($) => ${serializationChoice},
    });`,
  ],
  invalid: [
    {
      name: "shared serialization choice may have callers in other files",
      code: `export default () => ({ _serialization_modifier: ($) => ${serializationChoice} });`,
      errors: [
        {
          message: /_serialization_modifier chooses static keywords aliased as serializable/,
        },
      ],
    },
    {
      name: "keyword abbreviation options are retained",
      code: `export default () => ({ _direction: ($) => choice(alias(kw("ASCENDING", {offset: 3}), $.direction), alias(kw("DESCENDING", {offset: 4}), $.direction)) });`,
      errors: [
        {
          message: /_direction chooses static keywords aliased as direction/,
        },
      ],
    },
  ],
});

const precedenceHelper = (
  body = "prec.right(seq($.item, optional($.tail)))",
  use = "$.__items",
  name = "__items",
) => `export default () => ({
  ${name}: ($) => ${body}, root: ($) => ${use},
});`;

new RuleTester().run("single-use-precedence", singleUsePrecedence, {
  valid: [
    precedenceHelper("seq($.item, optional($.tail))"),
    precedenceHelper("prec.dynamic(1, seq($.item, $.tail))"),
    precedenceHelper("prec.right(prec.dynamic(1, seq($.item, $.tail)))"),
    precedenceHelper("prec.right(choice($.item, $.tail))"),
    precedenceHelper("prec.right(seq($.item))"),
    precedenceHelper("prec.right(seq($.a, $.b, $.c, $.d))"),
    precedenceHelper("prec.right(seq($.item, repeat($.tail)))"),
    precedenceHelper("prec.right(priority, seq($.item, $.tail))"),
    precedenceHelper("prec.right(seq($.item, optional($.tail)))", "$._items", "_items"),
    precedenceHelper("prec.right(seq($.item, optional($.tail)))", "$.items", "items"),
    precedenceHelper("prec.right(seq($.item, optional($.tail)))", "$.__items_body", "__items_body"),
    precedenceHelper(undefined, "seq($.__items, $.__items)"),
    precedenceHelper(undefined, "alias($.__items, $.items)"),
    precedenceHelper(undefined, "alias($.other, $.__items)"),
    precedenceHelper(undefined, "token($.__items)"),
    precedenceHelper(undefined, "token.immediate($.__items)"),
    `export default () => ({ __items: ($) => prec.right(seq($.item, optional($.__items))) });`,
    `export default () => ({ __items: ($) => prec.right(seq($.item, $.tail)) });`,
    `const unrelated = { __items: ($) => prec.right(seq($.item, $.tail)), root: ($) => $.__items };`,
    ...["inline", "conflicts", "precedences", "supertypes"].map(
      (metadata) =>
        `export default grammar({ ${metadata}: ($) => [$.__items], rules: { __items: ($) => prec.right(seq($.item, $.tail)), root: ($) => $.__items } });`,
    ),
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/single-use-precedence
      __items: ($) => prec.right(seq($.item, optional($.tail))),
      root: ($) => $.__items,
    });`,
    `export default () => ({ __wait_for_of_phrase: ($) => seq(field("events", $.__wait_for_event_list), $._of_keyword, field("widgets", prec.right(seq($.widget_phrase, optional($.__wait_for_widget_list_tail))))) });`,
  ],
  invalid: [
    {
      name: "WAIT-FOR widget list regression",
      code: `export default () => ({
        __wait_for_of_phrase: ($) => seq(field("events", $.__wait_for_event_list), $._of_keyword, field("widgets", $.__wait_for_widget_list)),
        __wait_for_widget_list: ($) => prec.right(seq($.widget_phrase, optional($.__wait_for_widget_list_tail))),
      });`,
      errors: [
        {
          message: /__wait_for_widget_list has one unaliased local use in __wait_for_of_phrase/,
        },
      ],
    },
    {
      name: "named static precedence and fields are retained",
      code: precedenceHelper(
        'prec("items", seq(field("item", $.item), optional($.tail)))',
        'field("items", $.__items)',
      ),
      errors: [{ message: /retaining every precedence and associativity wrapper/ }],
    },
    {
      name: "left associativity",
      code: precedenceHelper("prec.left(seq($.item, $.tail))"),
      errors: [{ message: /__items has one unaliased local use in root/ }],
    },
    {
      name: "the full static precedence chain is retained",
      code: precedenceHelper('prec("items", prec.right(seq($.item, $.tail)))'),
      errors: [{ message: /retaining every precedence and associativity wrapper/ }],
    },
  ],
});

const recursiveExpansion = (
  helper,
  expanded = helper,
  name = "__items",
) => `export default ({kw}) => ({
  ${name}: ($) => ${helper},
  root: ($) => choice($.record, ${expanded}),
});`;
const recursiveItems = "prec.right(seq($.item, optional($.__items)))";

new RuleTester().run("recursive-body-reuse", recursiveBodyReuse, {
  valid: [
    recursiveExpansion(recursiveItems, "$.__items"),
    recursiveExpansion("prec.right(seq($.item, optional($.items)))", undefined, "items"),
    recursiveExpansion(recursiveItems, "prec.left(seq($.item, optional($.__items)))"),
    recursiveExpansion(recursiveItems, "seq($.item, optional($.__items))"),
    recursiveExpansion("seq($.item, optional($.__items))", recursiveItems),
    recursiveExpansion(recursiveItems, "prec.right(seq($.other, optional($.__items)))"),
    recursiveExpansion(recursiveItems, "prec.right(seq($.item, optional($.__other)))"),
    recursiveExpansion("seq($.item, optional($.__tail))"),
    recursiveExpansion("seq(optional($.item), optional($.__items))"),
    recursiveExpansion("seq($.__items, optional($.__items))"),
    recursiveExpansion(
      'seq(field("a", $.item), optional($.__items))',
      'seq(field("b", $.item), optional($.__items))',
    ),
    recursiveExpansion(
      "seq(alias($.item, $.a), optional($.__items))",
      "seq(alias($.item, $.b), optional($.__items))",
    ),
    recursiveExpansion(
      'seq(kw("FIELD", {offset:3}), optional($.__items))',
      'seq(kw("FIELD", {offset:5}), optional($.__items))',
    ),
    recursiveExpansion(
      "seq(token(/a/i), optional($.__items))",
      "seq(token(/b/i), optional($.__items))",
    ),
    recursiveExpansion('seq(kw("FIELD", options), optional($.__items))'),
    recursiveExpansion("prec.dynamic(1, seq($.item, optional($.__items)))"),
    recursiveExpansion(recursiveItems, `token(${recursiveItems})`),
    recursiveExpansion(recursiveItems, `token.immediate(${recursiveItems})`),
    recursiveExpansion(recursiveItems, `alias(${recursiveItems}, $.items)`),
    `const unrelated = { __items: ($) => ${recursiveItems}, root: ($) => choice($.record, ${recursiveItems}) };`,
    `export default () => ({ __items: ($) => ${recursiveItems}, duplicate: ($) => ${recursiveItems} });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/recursive-body-reuse
      __items: ($) => ${recursiveItems},
      root: ($) => choice($.record, ${recursiveItems}),
    });`,
    `export default () => ({ __items: ($) => ${recursiveItems}, root: ($) => choice($.record,
      // oxlint-disable-next-line rule-to-test/recursive-body-reuse
      ${recursiveItems}),
    });`,
  ],
  invalid: [
    {
      name: "DISPLAY recursive item body regression, helper declared last",
      code: `export default () => ({
        __display_items: ($) => choice($.record, prec.right(seq($.__display_item, optional($.__display_items_tail)))),
        __display_items_tail: ($) => prec.right(seq($.__display_item, optional($.__display_items_tail))),
      });`,
      errors: [{ message: /complete recursive body of __display_items_tail/ }],
    },
    {
      name: "plain recursive sequence",
      code: recursiveExpansion("seq($.item, optional($.__items))"),
      errors: [{ message: /complete recursive body of __items/ }],
    },
    {
      name: "preserve compound fields and aliases",
      code: recursiveExpansion(
        'seq(field("key", $.name), "=", alias($.value, $.item), optional($.__items))',
      ),
      errors: [{ message: /complete recursive body of __items/ }],
    },
    {
      name: "complete named precedence chain",
      code: recursiveExpansion('prec("items", prec.right(seq($.item, optional($.__items))))'),
      errors: [{ message: /complete recursive body of __items/ }],
    },
    {
      name: "surrounding field stays at the use",
      code: `export default grammar({rules: { __items: ($) => ${recursiveItems}, root: ($) => field("items", ${recursiveItems}) }});`,
      errors: [{ message: /complete recursive body of __items/ }],
    },
  ],
});

const embeddedList = (
  item = "$.item",
  target = item,
  separator = 'optional(",")',
  continuation = "$.__tail",
) => `export default ({kw}) => ({
  root: ($) => seq("(", ${target}, optional(${continuation}), ")"),
  __tail: ($) => seq(${separator}, ${item}, optional($.__tail)),
});`;

new RuleTester().run("list-head-extraction", listHeadExtraction, {
  valid: [
    embeddedList("$.item", "$.other"),
    embeddedList('field("a", $.item)', 'field("b", $.item)'),
    embeddedList("alias($.item, $.a)", "alias($.item, $.b)"),
    embeddedList('kw("FIELD", {offset:3})', 'kw("FIELD", {offset:5})'),
    embeddedList("token(/a/i)", "token(/b/i)"),
    embeddedList('kw("FIELD", options)'),
    embeddedList("optional($.item)"),
    embeddedList("$.__tail"),
    embeddedList("$.item", "$.item", '";"'),
    embeddedList("$.item", "$.item", 'optional(",")', "$.__other"),
    `export default () => ({ root: ($) => seq($.item, optional($.__tail)), __tail: ($) => seq(",", $.item, optional($.__tail)) });`,
    `export default () => ({ root: ($) => seq("(", $.item, optional($.tail), ")"), tail: ($) => seq(",", $.item, optional($.tail)) });`,
    `export default () => ({ root: ($) => seq("(", $.item, optional($.__tail), ")"), __tail: ($) => prec.right(seq(",", $.item, optional($.__tail))) });`,
    ...["token", "token.immediate", "prec.right"].map(
      (wrapper) =>
        `export default () => ({ root: ($) => ${wrapper}(seq("(", $.item, optional($.__tail), ")")), __tail: ($) => seq(",", $.item, optional($.__tail)) });`,
    ),
    `export default () => ({ root: ($) => alias(seq("(", $.item, optional($.__tail), ")"), $.list), __tail: ($) => seq(",", $.item, optional($.__tail)) });`,
    `const unrelated = { root: ($) => seq("(", $.item, optional($.__tail), ")"), __tail: ($) => seq(",", $.item, optional($.__tail)) };`,
    `export default () => ({ root: ($) => seq("(", $.item, optional($.__tail), ")"),
      // oxlint-disable-next-line rule-to-test/list-head-extraction
      __tail: ($) => seq(",", $.item, optional($.__tail)),
    });`,
    `export default () => ({ root: ($) =>
      // oxlint-disable-next-line rule-to-test/list-head-extraction
      seq("(", $.item, optional($.__tail), ")"),
      __tail: ($) => seq(",", $.item, optional($.__tail)),
    });`,
    `export default ({kw}) => ({
      _go_on_phrase: ($) => seq(kw("GO-ON"), "(", $.__go_on_keys, ")"),
      _go_on_key_tail: ($) => seq(optional(","), $.__go_on_keys),
      __go_on_keys: ($) => seq(choice($.identifier, $.string_literal), optional($._go_on_key_tail)),
    });`,
  ],
  invalid: [
    {
      name: "GO-ON optional comma tail regression",
      code: `export default ({kw}) => ({
        _go_on_phrase: ($) => seq(kw("GO-ON"), "(", choice($.identifier, $.string_literal), optional($._go_on_key_tail), ")"),
        _go_on_key_tail: ($) => seq(optional(","), choice($.identifier, $.string_literal), optional($._go_on_key_tail)),
      });`,
      errors: [
        {
          message: /item and optional continuation repeated by _go_on_key_tail/,
        },
      ],
    },
    {
      name: "required comma is retained",
      code: embeddedList("$.item", "$.item", '","'),
      errors: [{ message: /item and optional continuation repeated by __tail/ }],
    },
    {
      name: "compound item and tail declared first",
      code: `export default grammar({rules: {
        __tail: ($) => seq(",", field("name", $.name), "=", alias($.value, $.item), optional($.__tail)),
        root: ($) => seq("(", field("name", $.name), "=", alias($.value, $.item), optional($.__tail), ")"),
      }});`,
      errors: [{ message: /item and optional continuation repeated by __tail/ }],
    },
  ],
});

const keywordSequence = (
  body = 'seq(kw("IN"), $.name)',
  use = "$.__clause",
  name = "__clause",
) => `export default ({kw}) => ({
  ${name}: ($) => ${body}, root: ($) => ${use},
});`;

new RuleTester().run("single-use-keyword-sequence", singleUseKeywordSequence, {
  valid: [
    keywordSequence("seq($.keyword, $.name)"),
    keywordSequence('seq("IN", $.name)'),
    keywordSequence('seq(kw("IN"))'),
    keywordSequence('seq(kw("IN"), $.a, $.b, $.c)'),
    keywordSequence('seq(kw("IN", options), $.name)'),
    keywordSequence("seq(kw(word), $.name)"),
    keywordSequence('seq(optional(kw("IN", options)), $.name)'),
    keywordSequence('prec.right(seq(kw("IN"), $.name))'),
    keywordSequence('seq(kw("IN"), choice($.a, $.b))'),
    keywordSequence('seq(kw("IN"), repeat($.name))'),
    keywordSequence('seq(kw("IN"), alias($.name, $.item))'),
    keywordSequence('seq(kw("IN"), $.name)', "$.clause", "clause"),
    keywordSequence('seq(kw("IN"), $.name)', "$._clause", "_clause"),
    keywordSequence('seq(kw("IN"), $.name)', "$.__clause_body", "__clause_body"),
    keywordSequence(undefined, "seq($.__clause, $.__clause)"),
    keywordSequence(undefined, "alias($.__clause, $.clause)"),
    keywordSequence(undefined, "alias($.item, $.__clause)"),
    keywordSequence(undefined, "token($.__clause)"),
    keywordSequence(undefined, "token.immediate($.__clause)"),
    `export default ({kw}) => ({ __clause: ($) => seq(kw("IN"), optional($.__clause)) });`,
    `export default ({kw}) => ({ __clause: ($) => seq(kw("IN"), $.name) });`,
    `const unrelated = { __clause: ($) => seq(kw("IN"), $.name), root: ($) => $.__clause };`,
    ...["inline", "conflicts", "precedences", "supertypes"].map(
      (metadata) =>
        `export default grammar({ ${metadata}: ($) => [$.__clause], rules: { __clause: ($) => seq(kw("IN"), $.name), root: ($) => $.__clause } });`,
    ),
    `export default ({kw}) => ({
      // oxlint-disable-next-line rule-to-test/single-use-keyword-sequence
      __clause: ($) => seq(kw("IN"), $.name),
      root: ($) => $.__clause,
    });`,
    `export default ({kw}) => ({ __trigger_procedure_prefix: ($) => seq(kw("WRITE"), $._of_keyword, field("object", $.identifier), optional(seq($._new_keyword, optional(kw("BUFFER")), field("new_buffer", $.identifier))), optional($.__trigger_procedure_old_buffer)) });`,
  ],
  invalid: [
    {
      name: "TRIGGER PROCEDURE optional BUFFER regression",
      code: `export default ({kw}) => ({
        __trigger_procedure_prefix: ($) => seq(kw("WRITE"), $._of_keyword, field("object", $.identifier), optional($.__trigger_procedure_new_buffer), optional($.__trigger_procedure_old_buffer)),
        __trigger_procedure_new_buffer: ($) => seq($._new_keyword, optional(kw("BUFFER")), field("new_buffer", $.identifier)),
      });`,
      errors: [
        {
          message:
            /__trigger_procedure_new_buffer has one unaliased local use in __trigger_procedure_prefix/,
        },
      ],
    },
    {
      name: "keyword abbreviation and outer field stay intact",
      code: keywordSequence(
        'seq(kw("COLUMN", {offset:3}), field("column", $.number))',
        'field("position", $.__clause)',
      ),
      errors: [{ message: /Preserve keyword options, fields and ordering/ }],
    },
    {
      name: "field-wrapped keyword with lexical alias options",
      code: keywordSequence('seq(field("kind", kw("FIELDS", {alias:"FIELD", offset:5})), $.name)'),
      errors: [{ message: /__clause has one unaliased local use in root/ }],
    },
  ],
});

const phraseAlias = "alias($._extent_phrase, $.extent_phrase)";
const phraseAliasRules = (body, extra = "") => `export default () => ({
  root: ($) => ${body},
  ${extra}
});`;
const phraseAliasError = {
  message: /The alias of _extent_phrase as extent_phrase is repeated in this rule map/,
};
new RuleTester().run("phrase-alias-extraction", phraseAliasExtraction, {
  valid: [
    phraseAliasRules(phraseAlias),
    phraseAliasRules(`seq(${phraseAlias}, alias($._other_phrase, $.extent_phrase))`),
    phraseAliasRules(`seq(${phraseAlias}, alias($._extent_phrase, $.other_phrase))`),
    phraseAliasRules('seq(alias(kw("NO-ERROR"), $.no_error), alias(kw("NO-ERROR"), $.no_error))'),
    phraseAliasRules(
      "seq(alias($._no_error_keyword, $.no_error), alias($._no_error_keyword, $.no_error))",
    ),
    phraseAliasRules('seq(alias($._extent_phrase, "EXTENT"), alias($._extent_phrase, "EXTENT"))'),
    phraseAliasRules(
      "seq(alias($._extent_phrase, $.__extent_phrase), alias($._extent_phrase, $.__extent_phrase))",
    ),
    phraseAliasRules(`seq(token(${phraseAlias}), token.immediate(${phraseAlias}))`),
    phraseAliasRules(`seq(alias(${phraseAlias}, $.outer), alias(${phraseAlias}, $.outer))`),
    phraseAliasRules(`seq(${phraseAlias}, alias($["_extent_phrase"], $.extent_phrase))`),
    phraseAliasRules(
      `seq(${phraseAlias}, ${phraseAlias})`,
      "_extent_phrase: ($) => token(/extent/i),",
    ),
    phraseAliasRules(`seq(${phraseAlias}, ${phraseAlias})`, '_extent_phrase: ($) => kw("EXTENT"),'),
    phraseAliasRules(
      "seq($.__local_phrase, $.__local_phrase)",
      `__local_phrase: ($) => ${phraseAlias},`,
    ),
    `const unrelated = { root: ($) => seq(${phraseAlias}, ${phraseAlias}) };`,
    `export default grammar({ rules: {
      one: ($) => ${phraseAlias},
    }, other: { rules: { two: ($) => ${phraseAlias} } } });`,
    phraseAliasRules(`seq(
      // oxlint-disable-next-line rule-to-test/phrase-alias-extraction
      ${phraseAlias},
      ${phraseAlias}
    )`),
  ],
  invalid: [
    {
      name: "FUNCTION extent aliases inside optional forward tails",
      code: phraseAliasRules(`choice(
        seq(optional(${phraseAlias}), $.parameters),
        seq(optional(${phraseAlias}), $.access),
        ${phraseAlias}
      )`),
      errors: [phraseAliasError],
    },
    {
      name: "aliases in separate rules of the same map",
      code: phraseAliasRules(phraseAlias, `other: ($) => optional(${phraseAlias}),`),
      errors: [phraseAliasError],
    },
    {
      name: "fields and precedence stay at the callsites",
      code: phraseAliasRules(`seq(field("first", ${phraseAlias}), prec.right(${phraseAlias}))`),
      errors: [phraseAliasError],
    },
    {
      name: "local nonterminal phrase definition",
      code: phraseAliasRules(
        `seq(${phraseAlias}, ${phraseAlias})`,
        '_extent_phrase: ($) => seq("EXTENT", $.number),',
      ),
      errors: [phraseAliasError],
    },
    {
      name: "existing alias helper can be reused",
      code: phraseAliasRules(`optional(${phraseAlias})`, `__local_phrase: ($) => ${phraseAlias},`),
      errors: [phraseAliasError],
    },
    {
      name: "core grammar rules are recognized",
      code: `export default grammar({ rules: { root: ($) => seq(${phraseAlias}, ${phraseAlias}) } });`,
      errors: [phraseAliasError],
    },
  ],
});

const aliasPromotionRules = (
  body = 'seq("(", optional($.items), ")")',
  use = "alias($.__parameters, $.parameters)",
  extra = "",
) => `export default () => ({
  root: ($) => ${use},
  __parameters: ($) => ${body},
  ${extra}
});`;
const aliasPromotionError = {
  message: /__parameters is used locally only as the named alias parameters/,
};
new RuleTester().run("alias-promotion", aliasPromotion, {
  valid: [
    {
      name: "unaliased use must retain the private node visibility",
      code: aliasPromotionRules(
        undefined,
        "seq(alias($.__parameters, $.parameters), $.__parameters)",
      ),
    },
    {
      name: "distinct aliases cannot become one public rule",
      code: aliasPromotionRules(
        undefined,
        "seq(alias($.__parameters, $.parameters), alias($.__parameters, $.arguments))",
      ),
    },
    aliasPromotionRules(undefined, 'alias($.__parameters, "parameters")'),
    aliasPromotionRules(undefined, "alias($.__parameters, $.__parameters_node)"),
    aliasPromotionRules(undefined, "token(alias($.__parameters, $.parameters))"),
    aliasPromotionRules(undefined, "token.immediate(alias($.__parameters, $.parameters))"),
    aliasPromotionRules(undefined, "alias(alias($.__parameters, $.parameters), $.outer)"),
    aliasPromotionRules('kw("NO-ERROR")'),
    aliasPromotionRules("token(/[a-z]+/)"),
    aliasPromotionRules("prec(1, token(/[a-z]+/))"),
    aliasPromotionRules("buildParameters($)"),
    aliasPromotionRules(undefined, undefined, "parameters: ($) => $.other,"),
    aliasPromotionRules(undefined, "seq(alias($.__parameters, $.parameters), $.parameters)"),
    aliasPromotionRules(undefined, 'seq(alias($.__parameters, $.parameters), $["__parameters"])'),
    aliasPromotionRules(undefined, "$.other"),
    aliasPromotionRules('seq("(", optional(alias($.__parameters, $.parameters)), ")")'),
    {
      name: "conflict metadata prevents a local promotion suggestion",
      code: `export default grammar({
        conflicts: ($) => [[$.__parameters]],
        rules: {
          root: ($) => alias($.__parameters, $.parameters),
          __parameters: ($) => seq("(", $.items, ")"),
        },
      });`,
    },
    {
      name: "references from another rule map are unsafe",
      code: `export default grammar({
        rules: {
          root: ($) => alias($.__parameters, $.parameters),
          __parameters: ($) => seq("(", $.items, ")"),
        },
        other: { rules: { root: ($) => alias($.__parameters, $.parameters) } },
      });`,
    },
    {
      name: "a private name used as an alias destination is not promotable",
      code: aliasPromotionRules(
        undefined,
        "seq(alias($.__parameters, $.parameters), alias($.other, $.__parameters))",
      ),
    },
    {
      name: "existing public and shared rules are excluded",
      code: aliasPromotionRules().replaceAll("__parameters", "_parameters"),
    },
    {
      name: "non-grammar objects are ignored",
      code: 'const data = {root: ($) => alias($.__parameters, $.parameters), __parameters: ($) => seq("(", $.items, ")")};',
    },
    {
      name: "rule-specific suppression applies to the private definition",
      code: aliasPromotionRules().replace(
        "  __parameters:",
        "  // oxlint-disable-next-line rule-to-test/alias-promotion\n  __parameters:",
      ),
    },
  ],
  invalid: [
    {
      name: "FUNCTION parameter wrapper can become its existing public alias",
      code: aliasPromotionRules(),
      errors: [aliasPromotionError],
    },
    {
      name: "multiple references with one public alias",
      code: aliasPromotionRules(
        undefined,
        "seq(alias($.__parameters, $.parameters), optional(alias($.__parameters, $.parameters)))",
      ),
      errors: [aliasPromotionError],
    },
    {
      name: "retain body fields and static precedence",
      code: aliasPromotionRules(
        'prec.right(seq("(", field("item", $.item), ")"))',
        'field("arguments", alias($.__parameters, $.parameters))',
      ),
      errors: [aliasPromotionError],
    },
    {
      name: "a nonterminal choice can be promoted",
      code: aliasPromotionRules("choice($.named_parameters, $.positional_parameters)"),
      errors: [aliasPromotionError],
    },
    {
      name: "other rules may alias to the same public node",
      code: aliasPromotionRules(
        undefined,
        undefined,
        "other: ($) => alias($._different_parameters, $.parameters),",
      ),
      errors: [aliasPromotionError],
    },
    {
      name: "core grammar rule maps are supported",
      code: `export default grammar({ rules: {
        root: ($) => alias($.__parameters, $.parameters),
        __parameters: ($) => seq("(", $.items, ")"),
      } });`,
      errors: [aliasPromotionError],
    },
  ],
});

const statementAlias = "alias($.if_preprocessor_directive_statement, $.if_preprocessor_directive)";
const statementAliasRules = (body, extra = "") => `export default () => ({
  items: ($) => ${body},
  ${extra}
});`;
const statementAliasError = {
  message:
    /This alias of if_preprocessor_directive_statement as if_preprocessor_directive duplicates items/,
};

resetSharingCandidates();
new RuleTester().run("shared-statement-alias across files", sharedStatementAlias, {
  valid: [
    {
      filename: "grammar/statements/class.js",
      code: statementAliasRules(`choice(${statementAlias}, $.other)`),
    },
  ],
  invalid: [
    {
      filename: "grammar/statements/interface.js",
      code: statementAliasRules(`choice(${statementAlias}, $.other)`),
      errors: [statementAliasError],
    },
    {
      filename: "grammar/core/statements.js",
      code: statementAliasRules(`choice(${statementAlias}, $.other)`),
      errors: [statementAliasError],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-statement-alias exclusions", sharedStatementAlias, {
  valid: [
    statementAliasRules(`seq(token(${statementAlias}), token.immediate(${statementAlias}))`),
    statementAliasRules(
      `seq(alias(${statementAlias}, $.outer), alias(${statementAlias}, $.outer))`,
    ),
    statementAliasRules('seq(alias(kw("FLAG"), $.flag), alias(kw("FLAG"), $.flag))'),
    statementAliasRules("seq(alias($._flag_keyword, $.flag), alias($._flag_keyword, $.flag))"),
    statementAliasRules("seq(alias($.identifier, $.name), alias($.identifier, $.name))"),
    statementAliasRules(
      "seq(alias($.__private_statement, $.node), alias($.__private_statement, $.node))",
    ),
    statementAliasRules('seq(alias($.a_statement, "node"), alias($.a_statement, "node"))'),
    statementAliasRules("seq(alias($.a_statement, $._node), alias($.a_statement, $._node))"),
    statementAliasRules(
      "seq(alias($.a_statement, $.a_statement), alias($.a_statement, $.a_statement))",
    ),
    statementAliasRules('seq(alias($["a_statement"], $.node), alias($["a_statement"], $.node))'),
    statementAliasRules(
      `seq(${statementAlias}, ${statementAlias})`,
      "if_preprocessor_directive_statement: ($) => token(/x/),",
    ),
    statementAliasRules(
      `seq(${statementAlias}, ${statementAlias})`,
      'if_preprocessor_directive_statement: ($) => kw("X"),',
    ),
    `const unrelated = {items: ($) => seq(${statementAlias}, ${statementAlias})};`,
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-statement-alias", sharedStatementAlias, {
  valid: [
    {
      name: "disabled occurrence does not seed the shared map",
      filename: "grammar/statements/class.js",
      code: statementAliasRules(`choice(
      // oxlint-disable-next-line rule-to-test/shared-statement-alias
      ${statementAlias}, $.other)`),
    },
    {
      name: "only unsuppressed occurrence is not reported",
      filename: "grammar/statements/interface.js",
      code: statementAliasRules(statementAlias),
    },
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-statement-alias exact names", sharedStatementAlias, {
  valid: [
    statementAliasRules(
      `choice(${statementAlias}, alias($.other_statement, $.if_preprocessor_directive), alias($.if_preprocessor_directive_statement, $.different))`,
    ),
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-statement-alias local fields and precedence", sharedStatementAlias, {
  valid: [],
  invalid: [
    {
      code: statementAliasRules(
        `seq(field("first", ${statementAlias}), prec.right(${statementAlias}))`,
        'if_preprocessor_directive_statement: ($) => seq("IF", $.body),',
      ),
      errors: [statementAliasError],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-statement-alias after extraction", sharedStatementAlias, {
  valid: [
    {
      filename: "grammar.js",
      code: `export default grammar({rules: {
      _if_preprocessor_statement: ($) => ${statementAlias},
      items: ($) => choice($._if_preprocessor_statement, $.other),
    }});`,
    },
    {
      filename: "grammar/statements/interface.js",
      code: statementAliasRules("choice($._if_preprocessor_statement, $.other)"),
    },
  ],
  invalid: [],
});

const indexedName =
  'seq($._identifier_or_qualified_name, optional(seq("[", field("index", $._expression), "]")))';
const optionalSequenceRules = (
  body = indexedName,
  use = "$.__item",
  extra = "",
) => `export default () => ({
  fields: ($) => ${use},
  __item: ($) => ${body},
  ${extra}
});`;
const optionalSequenceError = {
  message:
    /__item has one unaliased local use in fields; try inlining this small sequence with its optional compound suffix intact/,
};
new RuleTester().run("single-use-optional-sequence", singleUseOptionalSequence, {
  valid: [
    optionalSequenceRules(undefined, "seq($.__item, $.__item)"),
    optionalSequenceRules(undefined, "alias($.__item, $.item)"),
    optionalSequenceRules(undefined, 'field("item", $.__item)'),
    optionalSequenceRules(undefined, "token($.__item)"),
    optionalSequenceRules(undefined, "token.immediate($.__item)"),
    optionalSequenceRules(undefined, "prec.dynamic(1, $.__item)"),
    optionalSequenceRules(undefined, 'seq($.__item, $["__item"])'),
    optionalSequenceRules(undefined, '$["__item"]'),
    optionalSequenceRules(undefined, "$.other"),
    optionalSequenceRules('seq($.__item, optional(seq("[", $.index, "]")))'),
    optionalSequenceRules("seq($.name, optional($.index))"),
    optionalSequenceRules("seq($.name, optional(seq($.index)))"),
    optionalSequenceRules('seq($.name, optional(seq("[", $.one, $.two, $.three, "]")))'),
    optionalSequenceRules('seq($.one, $.two, $.three, optional(seq("[", $.index, "]")))'),
    optionalSequenceRules('seq(optional($.name), optional(seq("[", $.index, "]")))'),
    optionalSequenceRules('seq($.name, optional(seq("[", choice($.x, $.y), "]")))'),
    optionalSequenceRules('seq($.name, optional(seq("[", unknown(), "]")))'),
    optionalSequenceRules(`prec.right(${indexedName})`),
    optionalSequenceRules().replaceAll("__item", "__item_body"),
    optionalSequenceRules().replaceAll("__item", "_item"),
    {
      name: "grammar metadata references prevent an inlining suggestion",
      code: `export default grammar({inline: ($) => [$.__item], rules: {
        fields: ($) => $.__item,
        __item: ($) => ${indexedName},
      }});`,
    },
    {
      name: "another rule map is not a local callsite",
      code: `export default grammar({rules: {__item: ($) => ${indexedName}}, other: {rules: {fields: ($) => $.__item}}});`,
    },
    {
      name: "non-grammar objects are ignored",
      code: `const data = {fields: ($) => $.__item, __item: ($) => ${indexedName}};`,
    },
    {
      name: "rule-specific suppression at the helper definition",
      code: optionalSequenceRules().replace(
        "  __item:",
        "  // oxlint-disable-next-line rule-to-test/single-use-optional-sequence\n  __item:",
      ),
    },
  ],
  invalid: [
    {
      name: "record field name with optional array index",
      code: optionalSequenceRules(),
      errors: [optionalSequenceError],
    },
    {
      name: "static precedence around the callsite stays intact",
      code: optionalSequenceRules(undefined, "prec.right(seq($.__item, optional($.tail)))"),
      errors: [optionalSequenceError],
    },
    {
      name: "literal prefix and abbreviated valued suffix",
      code: optionalSequenceRules(
        'seq("(", $.name, optional(seq(kw("COLUMN", {offset:3}), field("column", $.number))))',
      ),
      errors: [optionalSequenceError],
    },
    {
      name: "field in the required prefix is preserved",
      code: optionalSequenceRules(
        'seq(field("name", $.identifier), optional(seq("[", field("index", $.expression), "]")))',
      ),
      errors: [optionalSequenceError],
    },
    {
      name: "core grammar rules are supported",
      code: `export default grammar({rules: {fields: ($) => $.__item, __item: ($) => ${indexedName}}});`,
      errors: [optionalSequenceError],
    },
  ],
});

const choiceSequenceBody = 'seq(choice(kw("EXCEPT"), $._using_keyword), $._field_references)';
const choiceSequenceRules = (
  body = choiceSequenceBody,
  use = "$.__selection",
  extra = "",
) => `export default () => ({
  root: ($) => ${use},
  __selection: ($) => ${body},
  ${extra}
});`;
const choiceSequenceError = {
  message:
    /__selection has one unaliased local use in root; try inlining this small sequence containing a direct choice/,
};
new RuleTester().run("single-use-choice-sequence", singleUseChoiceSequence, {
  valid: [
    choiceSequenceRules(undefined, "seq($.__selection, $.__selection)"),
    choiceSequenceRules(undefined, "alias($.__selection, $.selection)"),
    choiceSequenceRules(undefined, 'field("selection", $.__selection)'),
    choiceSequenceRules(undefined, "token($.__selection)"),
    choiceSequenceRules(undefined, "token.immediate($.__selection)"),
    choiceSequenceRules(undefined, "prec.dynamic(1, $.__selection)"),
    choiceSequenceRules(undefined, 'seq($.__selection, $["__selection"])'),
    choiceSequenceRules(undefined, '$["__selection"]'),
    choiceSequenceRules(undefined, "$.other"),
    choiceSequenceRules("seq(choice($.__selection, $.other), $.tail)"),
    choiceSequenceRules("seq($.head, $.tail)"),
    choiceSequenceRules("seq(choice($.one), $.tail)"),
    choiceSequenceRules("seq(choice($.a, $.b, $.c, $.d, $.e, $.f), $.tail)"),
    choiceSequenceRules("seq($.one, $.two, choice($.a, $.b), $.tail)"),
    choiceSequenceRules("seq(choice(seq($.a, $.b), $.c), $.tail)"),
    choiceSequenceRules("seq(choice(alias($.a, $.x), $.b), $.tail)"),
    choiceSequenceRules("seq(choice($.a, unknown()), $.tail)"),
    choiceSequenceRules("seq(optional(choice($.a, $.b)), $.tail)"),
    {
      name: "DELETE OBJECT field-wrapped choices are outside this rule",
      code: choiceSequenceRules(
        'seq($._delete_keyword, kw("OBJECT"), field("name", choice($.object_access, $.scoped_name)))',
      ),
    },
    choiceSequenceRules(`prec.right(${choiceSequenceBody})`),
    choiceSequenceRules().replaceAll("__selection", "__selection_body"),
    choiceSequenceRules().replaceAll("__selection", "_selection"),
    {
      name: "references in grammar metadata prevent inlining",
      code: `export default grammar({conflicts: ($) => [[$.__selection]], rules: {
        root: ($) => $.__selection,
        __selection: ($) => ${choiceSequenceBody},
      }});`,
    },
    {
      name: "a reference in another rule map is not a local use",
      code: `export default grammar({rules: {__selection: ($) => ${choiceSequenceBody}}, other: {rules: {root: ($) => $.__selection}}});`,
    },
    {
      name: "non-grammar object properties are ignored",
      code: `const data = {root: ($) => $.__selection, __selection: ($) => ${choiceSequenceBody}};`,
    },
    {
      name: "rule-specific suppression applies to the helper definition",
      code: choiceSequenceRules().replace(
        "  __selection:",
        "  // oxlint-disable-next-line rule-to-test/single-use-choice-sequence\n  __selection:",
      ),
    },
  ],
  invalid: [
    {
      name: "BUFFER-COMPARE EXCEPT or USING followed by field references",
      code: choiceSequenceRules(),
      errors: [choiceSequenceError],
    },
    {
      name: "a keyword followed by a choice of nonterminal bodies",
      code: choiceSequenceRules('seq(kw("UPDATE"), choice($.__record, $.__fields))'),
      errors: [choiceSequenceError],
    },
    {
      name: "fields and keyword abbreviation options remain intact",
      code: choiceSequenceRules(
        'seq(choice(kw("FIELDS", {offset:5, alias:"FIELD"}), $._using_keyword), field("items", $.items))',
      ),
      errors: [choiceSequenceError],
    },
    {
      name: "static precedence surrounding the callsite is preserved",
      code: choiceSequenceRules(undefined, "prec.right(seq($.__selection, optional($.tail)))"),
      errors: [choiceSequenceError],
    },
    {
      name: "a short choice in the middle of a sequence",
      code: choiceSequenceRules('seq("(", choice($.a, $.b), ")")'),
      errors: [choiceSequenceError],
    },
    {
      name: "core grammar rule maps are recognized",
      code: `export default grammar({rules: {root: ($) => $.__selection, __selection: ($) => ${choiceSequenceBody}}});`,
      errors: [choiceSequenceError],
    },
  ],
});

const aliasSequenceBody = "seq($.__events, alias($.__of_phrase, $.of_phrase))";
const aliasSequenceRules = (
  body = aliasSequenceBody,
  use = "$.__items",
  extra = "",
) => `export default () => ({
  root: ($) => ${use},
  __items: ($) => ${body},
  ${extra}
});`;
const aliasSequenceError = {
  message:
    /__items has one unaliased local use in root; try inlining this small sequence with its symbol aliases intact/,
};
new RuleTester().run("single-use-alias-sequence", singleUseAliasSequence, {
  valid: [
    aliasSequenceRules(undefined, "seq($.__items, $.__items)"),
    aliasSequenceRules(undefined, "alias($.__items, $.items)"),
    aliasSequenceRules(undefined, 'field("items", $.__items)'),
    aliasSequenceRules(undefined, "token($.__items)"),
    aliasSequenceRules(undefined, "token.immediate($.__items)"),
    aliasSequenceRules(undefined, "prec.dynamic(1, $.__items)"),
    aliasSequenceRules(undefined, 'seq($.__items, $["__items"])'),
    aliasSequenceRules(undefined, '$["__items"]'),
    aliasSequenceRules(undefined, "$.other"),
    aliasSequenceRules("seq($.__items, alias($.other, $.item))"),
    aliasSequenceRules("seq($.head, $.tail)"),
    aliasSequenceRules("seq(alias($.a, $.b))"),
    aliasSequenceRules("seq($.a, $.b, alias($.c, $.d), $.e)"),
    aliasSequenceRules("seq(choice($.a, $.b), alias($.c, $.d))"),
    aliasSequenceRules('seq($.a, alias(kw("FLAG"), $.flag))'),
    aliasSequenceRules("seq($.a, optional(alias($._no_error_keyword, $.no_error)))"),
    aliasSequenceRules("seq($.a, alias(token(/x/), $.name))"),
    aliasSequenceRules("seq($.a, alias($.b, $._hidden))"),
    aliasSequenceRules("seq($.a, alias($.b, $.b))"),
    aliasSequenceRules("seq($.a, alias($.b, 42))"),
    aliasSequenceRules('seq($.a, alias($["b"], $.c))'),
    aliasSequenceRules("seq($.a, alias(unknown(), $.c))"),
    aliasSequenceRules(`prec.right(${aliasSequenceBody})`),
    aliasSequenceRules().replaceAll("__items", "__items_body"),
    aliasSequenceRules().replaceAll("__items", "_items"),
    {
      name: "metadata references prevent inlining",
      code: `export default grammar({conflicts: ($) => [[$.__items]], rules: {
        root: ($) => $.__items,
        __items: ($) => ${aliasSequenceBody},
      }});`,
    },
    {
      name: "a reference from another rule map is not a local use",
      code: `export default grammar({rules: {__items: ($) => ${aliasSequenceBody}}, other: {rules: {root: ($) => $.__items}}});`,
    },
    {
      name: "non-grammar objects are ignored",
      code: `const data = {root: ($) => $.__items, __items: ($) => ${aliasSequenceBody}};`,
    },
    {
      name: "rule-specific suppression at the helper definition",
      code: aliasSequenceRules().replace(
        "  __items:",
        "  // oxlint-disable-next-line rule-to-test/single-use-alias-sequence\n  __items:",
      ),
    },
  ],
  invalid: [
    {
      name: "ON event list followed by an aliased OF phrase",
      code: aliasSequenceRules(undefined, 'seq(kw("OR"), $.__items, optional($.tail))'),
      errors: [aliasSequenceError],
    },
    {
      name: "an alias within a field retains its scope",
      code: aliasSequenceRules(
        'seq(field("event", $.event), field("function", alias($.__function, $.key_function)), $._terminator)',
      ),
      errors: [aliasSequenceError],
    },
    {
      name: "optional symbol aliases remain optional",
      code: aliasSequenceRules("seq($.head, optional(alias($.__suffix, $.suffix)))"),
      errors: [aliasSequenceError],
    },
    {
      name: "anonymous symbol aliases retain their literal target",
      code: aliasSequenceRules('seq(alias($._colon, ":"), $._compound_body)'),
      errors: [aliasSequenceError],
    },
    {
      name: "static precedence at the callsite stays intact",
      code: aliasSequenceRules(undefined, "prec.right(seq($.__items, optional($.tail)))"),
      errors: [aliasSequenceError],
    },
    {
      name: "keyword abbreviation options remain intact",
      code: aliasSequenceRules(
        'seq(kw("DEFINE", {offset:3}), alias($.__declaration, $.declaration))',
      ),
      errors: [aliasSequenceError],
    },
    {
      name: "core grammar rule maps are supported",
      code: `export default grammar({rules: {root: ($) => $.__items, __items: ($) => ${aliasSequenceBody}}});`,
      errors: [aliasSequenceError],
    },
  ],
});

const widgetFieldWrapper = 'seq(field("widget", $.widget_phrase))';
const fieldForwardingRules = (
  body = widgetFieldWrapper,
  use = "$.__widget",
  extra = "",
) => `export default () => ({
  root: ($) => ${use},
  __widget: ($) => ${body},
  ${extra}
});`;
const fieldForwardingError = {
  message: /__widget only applies field "widget" to widget_phrase/,
};
new RuleTester().run("field-forwarding-rule", fieldForwardingRule, {
  valid: [
    fieldForwardingRules(undefined, "alias($.__widget, $.widget)"),
    fieldForwardingRules(undefined, 'field("outer", $.__widget)'),
    fieldForwardingRules(undefined, "token($.__widget)"),
    fieldForwardingRules(undefined, "token.immediate($.__widget)"),
    fieldForwardingRules(undefined, "prec.dynamic(1, $.__widget)"),
    fieldForwardingRules(undefined, "seq($.__widget, alias($.__widget, $.other))"),
    fieldForwardingRules(undefined, 'seq($.__widget, $["__widget"])'),
    fieldForwardingRules(undefined, '$["__widget"]'),
    fieldForwardingRules(undefined, "$.other"),
    fieldForwardingRules('field("widget", $.__widget)'),
    fieldForwardingRules("field(label, $.widget_phrase)"),
    fieldForwardingRules("field(42, $.widget_phrase)"),
    fieldForwardingRules('field("widget", choice($.a, $.b))'),
    fieldForwardingRules('field("widget", optional($.widget_phrase))'),
    fieldForwardingRules('field("widget", alias($.other, $.widget_phrase))'),
    fieldForwardingRules('field("flag", kw("FLAG"))'),
    fieldForwardingRules('field("flag", $._flag_keyword)'),
    fieldForwardingRules('field("widget", $["widget_phrase"])'),
    fieldForwardingRules('seq(field("widget", $.widget_phrase), ".")'),
    fieldForwardingRules('seq(seq(field("widget", $.widget_phrase)))'),
    fieldForwardingRules('prec.right(field("widget", $.widget_phrase))'),
    fieldForwardingRules().replaceAll("__widget", "__widget_body"),
    fieldForwardingRules().replaceAll("__widget", "_widget"),
    {
      name: "metadata references must be checked before removing a field helper",
      code: `export default grammar({precedences: ($) => [[$.__widget, $.other]], rules: {
        root: ($) => $.__widget,
        __widget: ($) => ${widgetFieldWrapper},
      }});`,
    },
    {
      name: "uses from another rule map are not local",
      code: `export default grammar({rules: {__widget: ($) => ${widgetFieldWrapper}}, other: {rules: {root: ($) => $.__widget}}});`,
    },
    {
      name: "non-grammar objects are ignored",
      code: `const data = {root: ($) => $.__widget, __widget: ($) => ${widgetFieldWrapper}};`,
    },
    {
      name: "rule-specific suppression applies to the helper definition",
      code: fieldForwardingRules().replace(
        "  __widget:",
        "  // oxlint-disable-next-line rule-to-test/field-forwarding-rule\n  __widget:",
      ),
    },
  ],
  invalid: [
    {
      name: "ON widget field wrapper in the list head and comma tail",
      code: fieldForwardingRules(
        undefined,
        "seq($.__widget, optional($.__tail))",
        '__tail: ($) => seq(",", $.__widget, optional($.__tail)),',
      ),
      errors: [fieldForwardingError],
    },
    {
      name: "a direct field body without a redundant sequence",
      code: fieldForwardingRules('field("widget", $.widget_phrase)'),
      errors: [fieldForwardingError],
    },
    {
      name: "multiple uses in one parent preserve each field wrapper",
      code: fieldForwardingRules(undefined, "seq($.__widget, optional($.__widget))"),
      errors: [fieldForwardingError],
    },
    {
      name: "static precedence around the callsite stays intact",
      code: fieldForwardingRules(undefined, "prec.right(seq($.__widget, optional($.tail)))"),
      errors: [fieldForwardingError],
    },
    {
      name: "hidden expression targets are supported",
      code: fieldForwardingRules('field("value", $._expression)'),
      errors: [{ message: /__widget only applies field "value" to _expression/ }],
    },
    {
      name: "core grammar rule maps are supported",
      code: `export default grammar({rules: {root: ($) => $.__widget, __widget: ($) => ${widgetFieldWrapper}}});`,
      errors: [fieldForwardingError],
    },
  ],
});

const fieldChoiceBody =
  'seq(field("handle", choice($._identifier_or_qualified_name, $.preprocessor_name)))';
const fieldChoiceRules = (
  body = fieldChoiceBody,
  use = "$.__handle",
  extra = "",
) => `export default () => ({
  widget_phrase: ($) => ${use},
  __handle: ($) => ${body},
  ${extra}
});`;
const fieldChoiceError = {
  message: /__handle only applies field "handle" to a choice of symbols/,
};
new RuleTester().run("field-choice-forwarding-rule", fieldChoiceForwardingRule, {
  valid: [
    fieldChoiceRules(undefined, "alias($.__handle, $.handle)"),
    fieldChoiceRules(undefined, 'field("outer", $.__handle)'),
    fieldChoiceRules(undefined, "token($.__handle)"),
    fieldChoiceRules(undefined, "token.immediate($.__handle)"),
    fieldChoiceRules(undefined, "prec.dynamic(1, $.__handle)"),
    fieldChoiceRules(undefined, "seq($.__handle, alias($.__handle, $.other))"),
    fieldChoiceRules(undefined, 'seq($.__handle, $["__handle"])'),
    fieldChoiceRules(undefined, '$["__handle"]'),
    fieldChoiceRules(undefined, "$.other"),
    fieldChoiceRules('field("handle", choice($.__handle, $.other))'),
    fieldChoiceRules("field(label, choice($.a, $.b))"),
    fieldChoiceRules('field("handle", $.identifier)'),
    fieldChoiceRules('field("handle", choice($.a))'),
    fieldChoiceRules('field("handle", choice($.a, $.b, $.c, $.d, $.e, $.f))'),
    fieldChoiceRules('field("handle", choice($.a, alias($.b, $.c)))'),
    fieldChoiceRules('field("handle", choice($.a, optional($.b)))'),
    fieldChoiceRules('field("flag", choice(kw("A"), kw("B")))'),
    fieldChoiceRules('field("flag", choice($._a_keyword, $._b_keyword))'),
    fieldChoiceRules('field("handle", choice($["a"], $.b))'),
    fieldChoiceRules('seq(field("handle", choice($.a, $.b)), ".")'),
    fieldChoiceRules('seq(seq(field("handle", choice($.a, $.b))))'),
    fieldChoiceRules('prec.right(field("handle", choice($.a, $.b)))'),
    fieldChoiceRules().replaceAll("__handle", "__handle_body"),
    fieldChoiceRules().replaceAll("__handle", "_handle"),
    {
      name: "visible metadata references require a separate precedence analysis",
      code: `export default grammar({precedences: ($) => [[$.function_call, $.__handle]], rules: {
        widget_phrase: ($) => $.__handle,
        __handle: ($) => ${fieldChoiceBody},
      }});`,
    },
    {
      name: "another rule map is not a local caller",
      code: `export default grammar({rules: {__handle: ($) => ${fieldChoiceBody}}, other: {rules: {widget_phrase: ($) => $.__handle}}});`,
    },
    {
      name: "non-grammar object properties are ignored",
      code: `const data = {widget_phrase: ($) => $.__handle, __handle: ($) => ${fieldChoiceBody}};`,
    },
    {
      name: "rule-specific suppression at the helper definition",
      code: fieldChoiceRules().replace(
        "  __handle:",
        "  // oxlint-disable-next-line rule-to-test/field-choice-forwarding-rule\n  __handle:",
      ),
    },
  ],
  invalid: [
    {
      name: "widget handle choice inside a one-element sequence",
      code: fieldChoiceRules(),
      errors: [fieldChoiceError],
    },
    {
      name: "direct field-choice body without a sequence",
      code: fieldChoiceRules('field("handle", choice($.a, $.b))'),
      errors: [fieldChoiceError],
    },
    {
      name: "multiple unaliased callers",
      code: fieldChoiceRules(undefined, "seq($.__handle, optional($.__handle))"),
      errors: [fieldChoiceError],
    },
    {
      name: "static precedence at the use stays intact",
      code: fieldChoiceRules(undefined, 'prec("widget_handle", $.__handle)'),
      errors: [fieldChoiceError],
    },
    {
      name: "core grammar rule maps are supported",
      code: `export default grammar({rules: {widget_phrase: ($) => $.__handle, __handle: ($) => ${fieldChoiceBody}}});`,
      errors: [fieldChoiceError],
    },
  ],
});

const precedenceClauseBody =
  'prec.left(seq(kw("SKIP"), optional(field("skip", seq($._parenthesized_expression_prefix, ")")))))';
const precedenceClauseRules = (
  body = precedenceClauseBody,
  use = "$.__skip",
  extra = "",
) => `export default () => ({
  item: ($) => ${use},
  __skip: ($) => ${body},
  ${extra}
});`;
const precedenceClauseError = {
  message:
    /__skip has one unaliased local use in item; try inlining this small precedence-wrapped valued clause/,
};
new RuleTester().run("single-use-precedence-clause", singleUsePrecedenceClause, {
  valid: [
    precedenceClauseRules(undefined, "seq($.__skip, $.__skip)"),
    precedenceClauseRules(undefined, "alias($.__skip, $.skip)"),
    precedenceClauseRules(undefined, 'field("outer", $.__skip)'),
    precedenceClauseRules(undefined, "token($.__skip)"),
    precedenceClauseRules(undefined, "token.immediate($.__skip)"),
    precedenceClauseRules(undefined, "prec.dynamic(1, $.__skip)"),
    precedenceClauseRules(undefined, 'seq($.__skip, $["__skip"])'),
    precedenceClauseRules(undefined, '$["__skip"]'),
    precedenceClauseRules(undefined, "$.other"),
    precedenceClauseRules('prec.left(seq(kw("X"), field("value", $.__skip)))'),
    precedenceClauseRules('seq(kw("X"), field("value", $.value))'),
    precedenceClauseRules('prec.left(seq($._keyword, field("value", $.value)))'),
    precedenceClauseRules('prec.left(seq($.name, field("value", $.value)))'),
    precedenceClauseRules('prec.left(seq(kw("X"), $.value))'),
    precedenceClauseRules('prec.left(seq(kw("X"), field("value", $.value), $.a, $.b))'),
    precedenceClauseRules('prec.left(choice(seq(kw("X"), field("value", $.value)), $.other))'),
    precedenceClauseRules('prec.dynamic(1, seq(kw("X"), field("value", $.value)))'),
    precedenceClauseRules('prec.left(prec.dynamic(1, seq(kw("X"), field("value", $.value))))'),
    precedenceClauseRules('prec.left(seq(kw("X"), field("value", prec.dynamic(1, $.value))))'),
    precedenceClauseRules('prec.left(seq(kw("X"), field("value", unknown())))'),
    precedenceClauseRules(
      `prec.left(seq(kw("X"), field("value", seq(${Array.from({ length: 30 }, (_, i) => `$.v${i}`).join(",")}))))`,
    ),
    precedenceClauseRules().replaceAll("__skip", "__skip_body"),
    precedenceClauseRules().replaceAll("__skip", "_skip"),
    {
      name: "local metadata references need a separate precedence analysis",
      code: `export default grammar({precedences: ($) => [[$.__skip, $.function_call]], rules: {
        item: ($) => $.__skip,
        __skip: ($) => ${precedenceClauseBody},
      }});`,
    },
    {
      name: "a caller in another rule map is not a local use",
      code: `export default grammar({rules: {__skip: ($) => ${precedenceClauseBody}}, other: {rules: {item: ($) => $.__skip}}});`,
    },
    {
      name: "non-grammar objects are ignored",
      code: `const data = {item: ($) => $.__skip, __skip: ($) => ${precedenceClauseBody}};`,
    },
    {
      name: "rule-specific suppression applies to the helper definition",
      code: precedenceClauseRules().replace(
        "  __skip:",
        "  // oxlint-disable-next-line rule-to-test/single-use-precedence-clause\n  __skip:",
      ),
    },
  ],
  invalid: [
    {
      name: "DISPLAY SKIP with a compound field and left associativity",
      code: precedenceClauseRules(),
      errors: [precedenceClauseError],
    },
    {
      name: "named precedence and right associativity are retained together",
      code: precedenceClauseRules(
        'prec("position", prec.right(seq(kw("COLUMN", {offset:3}), field("column", $.expression))))',
      ),
      errors: [precedenceClauseError],
    },
    {
      name: "a shared keyword followed by a compound field",
      code: precedenceClauseRules(
        'prec.left(seq($._at_keyword, field("position", seq("(", $.expression, ")"))))',
      ),
      errors: [precedenceClauseError],
    },
    {
      name: "static precedence around the callsite stays intact",
      code: precedenceClauseRules(undefined, "prec.right(seq($.__skip, optional($.tail)))"),
      errors: [precedenceClauseError],
    },
    {
      name: "core grammar rule maps are supported",
      code: `export default grammar({rules: {item: ($) => $.__skip, __skip: ($) => ${precedenceClauseBody}}});`,
      errors: [precedenceClauseError],
    },
  ],
});

const optionalHeadGrammar = (item = "alias($.__parameter, $.parameter)", separator = '","') => `
export default () => ({
  parameters: ($) => seq("(", optional(seq(${item}, optional($.__tail))), ")"),
  __tail: ($) => seq(${separator}, ${item}, optional($.__tail)),
});`;
const optionalHeadError = {
  message: /optional list head repeats the item and continuation in __tail/,
};

new RuleTester().run("optional-list-head-extraction", optionalListHeadExtraction, {
  valid: [
    {
      name: "already extracted head",
      code: `export default () => ({ parameters: ($) => seq("(", optional($.__head), ")"), __head: ($) => seq(alias($.__parameter, $.parameter), optional($.__tail)), __tail: ($) => seq(",", $.__head) });`,
    },
    {
      name: "larger sequences belong to list-head-extraction",
      code: optionalHeadGrammar().replace("optional(seq(alias", 'optional(seq("PREFIX", alias'),
    },
    {
      name: "named head belongs to recursive-tail-reuse",
      code: `export default () => ({ __head: ($) => seq($.item, optional($.__tail)), __tail: ($) => seq(",", $.item, optional($.__tail)) });`,
    },
    optionalHeadGrammar().replace(
      'seq(",", alias($.__parameter, $.parameter)',
      'seq(",", alias($.__parameter, $.other)',
    ),
    optionalHeadGrammar('field("value", $.item)').replace(
      'seq(",", field("value"',
      'seq(",", field("other"',
    ),
    optionalHeadGrammar().replace('seq(",", alias($.__parameter', 'seq(",", alias($.__other'),
    optionalHeadGrammar().replace(
      'seq(",", alias($.__parameter, $.parameter), optional($.__tail))',
      'seq(",", alias($.__parameter, $.parameter), optional($.__other))',
    ),
    optionalHeadGrammar().replaceAll("__tail", "visible_tail"),
    optionalHeadGrammar("optional($.item)"),
    optionalHeadGrammar('field("value", optional($.item))'),
    optionalHeadGrammar("alias(optional($.item), $.item)"),
    optionalHeadGrammar("choice($.item, optional($.other))"),
    optionalHeadGrammar("seq($.item, $.__tail)"),
    optionalHeadGrammar("makeItem($)"),
    optionalHeadGrammar("...items"),
    optionalHeadGrammar("$.item", '";"'),
    optionalHeadGrammar("$.item", "$.separator"),
    optionalHeadGrammar().replaceAll("$.__tail", '$["__tail"]'),
    optionalHeadGrammar('kw("PARAMETER", { offset: 5 })').replace(
      'seq(",", kw("PARAMETER", { offset: 5 })',
      'seq(",", kw("PARAMETER", { offset: 6 })',
    ),
    optionalHeadGrammar("token(/a/i)").replace('seq(",", token(/a/i)', 'seq(",", token(/b/i)'),
    optionalHeadGrammar("$.key, $.value").replace(
      'seq(",", $.key, $.value',
      'seq(",", $.value, $.key',
    ),
    ...["alias", "token", "token.immediate", "prec", "prec.left", "prec.right", "prec.dynamic"].map(
      (wrapper) => ({
        name: `head inside ${wrapper} is excluded`,
        code: optionalHeadGrammar().replace(
          'seq("(", optional(seq(alias($.__parameter, $.parameter), optional($.__tail))), ")")',
          `${wrapper}(${wrapper === "prec" ? '"list", ' : wrapper === "prec.dynamic" ? "1, " : ""}optional(seq(alias($.__parameter, $.parameter), optional($.__tail)))${wrapper === "alias" ? ", $.parameters" : ""})`,
        ),
      }),
    ),
    {
      name: "tail precedence must not be moved",
      code: optionalHeadGrammar().replace(
        'seq(",", alias($.__parameter, $.parameter), optional($.__tail))',
        'prec.right(seq(",", alias($.__parameter, $.parameter), optional($.__tail)))',
      ),
    },
    {
      name: "different rule maps cannot share private helpers",
      code: `const a = grammar({rules: {parameters: ($) => optional(seq($.item, optional($.__tail)))}}); const b = grammar({rules: {__tail: ($) => seq(",", $.item, optional($.__tail))}});`,
    },
    optionalHeadGrammar().replace("export default () => (", "const unrelated = ("),
    optionalHeadGrammar().replace(
      "  parameters:",
      "  // oxlint-disable-next-line rule-to-test/optional-list-head-extraction\n  parameters:",
    ),
    optionalHeadGrammar().replace(
      "  __tail:",
      "  // oxlint-disable-next-line rule-to-test/optional-list-head-extraction\n  __tail:",
    ),
  ],
  invalid: [
    {
      name: "FUNCTION definition parameter list regression",
      code: optionalHeadGrammar(),
      errors: [optionalHeadError],
    },
    {
      name: "fields stay on each repeated item",
      code: optionalHeadGrammar('field("value", $.item)'),
      errors: [optionalHeadError],
    },
    {
      name: "optional comma retains its optionality",
      code: optionalHeadGrammar("$.item", 'optional(",")'),
      errors: [optionalHeadError],
    },
    {
      name: "multiple required parts form the head",
      code: optionalHeadGrammar('$.key, "=", field("value", $.value)'),
      errors: [optionalHeadError],
    },
    {
      name: "core grammar map",
      code: `export default grammar({rules: { parameters: ($) => optional(seq($.item, optional($.__tail))), __tail: ($) => seq(",", $.item, optional($.__tail)) }});`,
      errors: [optionalHeadError],
    },
  ],
});

const fieldChoiceSequenceBody =
  'seq(field("action", choice(alias(kw("GET"), $.identifier), alias(kw("REQUEST"), $.identifier))), $.__target_body)';
const fieldChoiceSequenceGrammar = (body = fieldChoiceSequenceBody, use = "$.__branch") => `
export default ({kw}) => ({
  root: ($) => seq(kw("DDE"), ${use}),
  __branch: ($) => ${body},
});`;
const fieldChoiceSequenceError = {
  message: /__branch has one unaliased local use in root.*field-wrapped choice/,
};

new RuleTester().run("single-use-field-choice-sequence", singleUseFieldChoiceSequence, {
  valid: [
    fieldChoiceSequenceGrammar().replaceAll("__branch", "visible"),
    fieldChoiceSequenceGrammar().replaceAll("__branch", "_shared"),
    fieldChoiceSequenceGrammar().replaceAll("__branch", "__branch_body"),
    fieldChoiceSequenceGrammar(fieldChoiceSequenceBody, "seq($.__branch, $.__branch)"),
    fieldChoiceSequenceGrammar(fieldChoiceSequenceBody, "$.other"),
    fieldChoiceSequenceGrammar(fieldChoiceSequenceBody.replace("$.__target_body", "$.__branch")),
    fieldChoiceSequenceGrammar(fieldChoiceSequenceBody, '$["__branch"]'),
    ...[
      "alias($.__branch, $.branch)",
      'field("value", $.__branch)',
      "token($.__branch)",
      "token.immediate($.__branch)",
      "prec.dynamic(1, $.__branch)",
      'alias(seq("X", optional($.__branch)), $.branch)',
    ].map((use) => fieldChoiceSequenceGrammar(fieldChoiceSequenceBody, use)),
    ...[
      "choice($.a, $.b)",
      'seq(field("value", choice($.a, $.b)))',
      'seq(field("value", choice($.a, $.b)), $.x, $.y, $.z)',
      "seq(choice($.a, $.b), $.tail)",
      'seq(field("value", $.a), $.tail)',
      'seq(field("value", choice($.a)), $.tail)',
      'seq(field("value", choice($.a, $.b, $.c, $.d, $.e, $.f)), $.tail)',
      'seq(field("value", choice(optional($.a), $.b)), $.tail)',
      'seq(field("value", choice(seq($.a, $.b), $.c)), $.tail)',
      'seq(field("value", choice(alias($.a, $.__hidden), $.b)), $.tail)',
      'seq(field("value", choice(kw("GET", options), $.b)), $.tail)',
      'seq(field("value", choice(...values)), $.tail)',
      'seq(field("value", choice(token(/x/), $.b)), $.tail)',
      'seq(field("value", choice(prec.dynamic(1, $.a), $.b)), $.tail)',
      'prec.right(seq(field("value", choice($.a, $.b)), $.tail))',
    ].map((body) => fieldChoiceSequenceGrammar(body)),
    ...["inline", "conflicts", "precedences", "supertypes"].map(
      (metadata) =>
        `export default grammar({ ${metadata}: ($) => [$.__branch], rules: { root: ($) => $.__branch, __branch: ($) => ${fieldChoiceSequenceBody} }});`,
    ),
    `const a = grammar({rules: { root: ($) => $.__branch }}); const b = grammar({rules: {__branch: ($) => ${fieldChoiceSequenceBody}}});`,
    fieldChoiceSequenceGrammar().replace("export default ({kw}) => (", "const unrelated = ("),
    fieldChoiceSequenceGrammar().replace(
      "  __branch:",
      "  // oxlint-disable-next-line rule-to-test/single-use-field-choice-sequence\n  __branch:",
    ),
  ],
  invalid: [
    {
      name: "DDE GET and REQUEST regression preserves both aliases",
      code: fieldChoiceSequenceGrammar(),
      errors: [fieldChoiceSequenceError],
    },
    {
      name: "symbol alternatives and surrounding fields",
      code: fieldChoiceSequenceGrammar(
        'seq(field("value", choice($.a, $.b)), field("name", $.identifier), optional($.tail))',
      ),
      errors: [fieldChoiceSequenceError],
    },
    {
      name: "unaliased keywords with static options",
      code: fieldChoiceSequenceGrammar(
        'seq(field("mode", choice(kw("FIRST", {offset: 3}), kw("LAST"))), $.tail)',
      ),
      errors: [fieldChoiceSequenceError],
    },
    {
      name: "optional call site and named precedence stay outside the body",
      code: fieldChoiceSequenceGrammar(
        fieldChoiceSequenceBody,
        'prec("clause", optional($.__branch))',
      ),
      errors: [fieldChoiceSequenceError],
    },
    {
      name: "core rule maps",
      code: `export default grammar({rules: {root: ($) => $.__branch, __branch: ($) => ${fieldChoiceSequenceBody}}});`,
      errors: [fieldChoiceSequenceError],
    },
  ],
});

const expressionAlias = "alias($._value_expression, $.value_expression)";
const expressionAliasRules = (body, definitions = "") =>
  `export default () => ({ items: ($) => ${body}, ${definitions} });`;
const expressionAliasError = {
  message: /alias of _value_expression as value_expression duplicates items/,
};

resetSharingCandidates();
new RuleTester().run("shared-expression-alias", sharedExpressionAlias, {
  valid: [
    {
      filename: "grammar/statements/run.js",
      code: expressionAliasRules(`choice(${expressionAlias}, $.procedure_name)`),
    },
  ],
  invalid: [
    {
      name: "RUN and persistent trigger share the same visible expression alias",
      filename: "grammar/phrases/trigger.js",
      code: expressionAliasRules(`choice($.identifier, ${expressionAlias})`),
      errors: [expressionAliasError],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-expression-alias", sharedExpressionAlias, {
  valid: [
    ...[
      'alias(kw("FLAG"), $.flag)',
      "alias($._flag_keyword, $.flag)",
      "alias($.identifier, $.name)",
      "alias($.a_statement, $.node)",
      "alias($.__private_expression, $.value_expression)",
      "alias($._value_expression, $._hidden)",
      'alias($._value_expression, "value")',
      "alias($.value_expression, $.value_expression)",
      'alias($["_value_expression"], $.value_expression)',
      `token(${expressionAlias})`,
      `token.immediate(${expressionAlias})`,
      `alias(${expressionAlias}, $.outer)`,
    ].map((body) => expressionAliasRules(`seq(${body}, ${body})`)),
    ...["token(/value/i)", 'kw("VALUE")', 'token.immediate("VALUE")', "$.identifier"].map((body) =>
      expressionAliasRules(
        `seq(${expressionAlias}, ${expressionAlias})`,
        `_value_expression: ($) => ${body},`,
      ),
    ),
    `const unrelated = {items: ($) => seq(${expressionAlias}, ${expressionAlias})};`,
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-expression-alias", sharedExpressionAlias, {
  valid: [
    {
      filename: "grammar/statements/run.js",
      code: expressionAliasRules(`choice(
        // oxlint-disable-next-line rule-to-test/shared-expression-alias
        ${expressionAlias}, $.other)`),
    },
    {
      filename: "grammar/phrases/trigger.js",
      code: expressionAliasRules(expressionAlias),
    },
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-expression-alias", sharedExpressionAlias, {
  valid: [
    expressionAliasRules(
      `choice(${expressionAlias}, alias($._other_expression, $.value_expression), alias($._value_expression, $.different))`,
    ),
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-expression-alias", sharedExpressionAlias, {
  valid: [],
  invalid: [
    {
      name: "outer fields and precedence remain at their original call sites",
      code: expressionAliasRules(
        `seq(field("procedure", ${expressionAlias}), prec.right(${expressionAlias}))`,
        '_value_expression: ($) => seq("VALUE", "(", $.value, ")"),',
      ),
      errors: [expressionAliasError],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-expression-alias", sharedExpressionAlias, {
  valid: [],
  invalid: [
    {
      name: "public expression rules are supported",
      code: expressionAliasRules(
        "seq(alias($.binary_expression, $.value), alias($.binary_expression, $.value))",
      ),
      errors: [{ message: /alias of binary_expression as value duplicates items/ }],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-expression-alias", sharedExpressionAlias, {
  valid: [
    {
      filename: "grammar.js",
      code: `export default grammar({rules: { _aliased_value_expression: ($) => ${expressionAlias}, items: ($) => $._aliased_value_expression }});`,
    },
    {
      filename: "grammar/statements/run.js",
      code: expressionAliasRules("choice($._aliased_value_expression, $.procedure_name)"),
    },
    {
      filename: "grammar/phrases/trigger.js",
      code: expressionAliasRules('field("procedure", $._aliased_value_expression)'),
    },
  ],
  invalid: [],
});

const itemAlias = "alias($._menu_item, $.menu_item)";
const itemAliasRules = (body, definitions = "") =>
  `export default () => ({ items: ($) => ${body}, ${definitions} });`;
const itemAliasError = {
  message: /alias of _menu_item as menu_item duplicates items/,
};

resetSharingCandidates();
new RuleTester().run("shared-item-alias", sharedItemAlias, {
  valid: [
    {
      filename: "grammar/statements/menu.js",
      code: itemAliasRules(`choice(${itemAlias}, $.other)`),
    },
  ],
  invalid: [
    {
      name: "MENU and SUB-MENU retain the exact item alias",
      filename: "grammar/statements/submenu.js",
      code: itemAliasRules(`choice(${itemAlias}, $.other)`),
      errors: [itemAliasError],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-item-alias", sharedItemAlias, {
  valid: [
    ...[
      'alias(kw("FLAG"), $.flag_item)',
      "alias($._flag_keyword, $.flag_item)",
      "alias($._lexical_token, $.lexical_item)",
      "alias($._value_expression, $.value_item)",
      "alias($._extent_phrase, $.extent_item)",
      "alias($.__private_item, $.public_item)",
      "alias($.public_item, $.other_item)",
      "alias($._menu_item, $._hidden_item)",
      "alias($._menu_item, $.menu_entry)",
      'alias($._menu_item, "menu_item")',
      'alias($["_menu_item"], $.menu_item)',
      `token(${itemAlias})`,
      `token.immediate(${itemAlias})`,
      `alias(${itemAlias}, $.outer)`,
    ].map((body) => itemAliasRules(`seq(${body}, ${body})`)),
    ...["token(/item/)", 'kw("ITEM")', "$.identifier"].map((body) =>
      itemAliasRules(`seq(${itemAlias}, ${itemAlias})`, `_menu_item: ($) => ${body},`),
    ),
    `const unrelated = {items: ($) => seq(${itemAlias}, ${itemAlias})};`,
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-item-alias", sharedItemAlias, {
  valid: [
    {
      filename: "grammar/statements/menu.js",
      code: itemAliasRules(`choice(
      // oxlint-disable-next-line rule-to-test/shared-item-alias
      ${itemAlias}, $.other)`),
    },
    {
      filename: "grammar/statements/submenu.js",
      code: itemAliasRules(itemAlias),
    },
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-item-alias", sharedItemAlias, {
  valid: [
    itemAliasRules(
      `choice(${itemAlias}, alias($._other_item, $.menu_item), alias($._menu_item, $.different_item))`,
    ),
  ],
  invalid: [],
});

resetSharingCandidates();
new RuleTester().run("shared-item-alias", sharedItemAlias, {
  valid: [],
  invalid: [
    {
      name: "fields and precedence remain at each call site",
      code: itemAliasRules(
        `seq(field("first", ${itemAlias}), prec.right(${itemAlias}))`,
        '_menu_item: ($) => seq("ITEM", $.identifier),',
      ),
      errors: [itemAliasError],
    },
    {
      name: "shared source can have a different name from the item target",
      code: itemAliasRules(
        "seq(alias($._menu_submenu, $.submenu_item), alias($._menu_submenu, $.submenu_item))",
      ),
      errors: [{ message: /alias of _menu_submenu as submenu_item duplicates items/ }],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-item-alias", sharedItemAlias, {
  valid: [
    {
      filename: "grammar/core/common.js",
      code: `export default () => ({_aliased_menu_item: ($) => ${itemAlias}});`,
    },
    {
      filename: "grammar/statements/menu.js",
      code: itemAliasRules("choice($._aliased_menu_item, $.other)"),
    },
    {
      filename: "grammar/statements/submenu.js",
      code: itemAliasRules("choice($._aliased_menu_item, $.other)"),
    },
  ],
  invalid: [],
});

const recordBody =
  'seq(field("record", $._identifier_or_qualified_name), optional($._except_fields), optional($.frame_phrase))';
const fieldBodyRules = (name, body = recordBody) =>
  `export default () => ({ ${name}: ($) => ${body} });`;
const fieldBodyError = {
  message: /field-led body duplicates __set_record_body/,
};

resetSharingCandidates();
new RuleTester().run("shared-field-body", sharedFieldBody, {
  valid: [
    {
      filename: "grammar/statements/set.js",
      code: fieldBodyRules("__set_record_body"),
    },
  ],
  invalid: [
    {
      name: "SET and UPDATE record body regression",
      filename: "grammar/statements/update.js",
      code: fieldBodyRules("__update_record_body"),
      errors: [fieldBodyError],
    },
  ],
});

for (const [name, body] of [
  ["public_body", recordBody],
  ["__prefix", recordBody],
  ["__record_body", 'seq(field("record", $.record))'],
  ["__record_body", 'seq(field("record", $.record), $.a, $.b, $.c, $.d, $.e)'],
  ["__record_body", 'seq(kw("RECORD"), field("record", $.record))'],
  ["__record_body", 'seq(field("record", token(/record/)), optional($.tail))'],
  ["__record_body", 'seq(field("record", choice($.a, $.b)), optional($.tail))'],
  ["__record_body", 'seq(field("record", $.record), alias($.tail, $.value))'],
  ["__record_body", 'seq(field("record", $.record), ...tails)'],
  ["__record_body", 'seq(field("record", $.record), helper($))'],
  ["__record_body", `prec.right(${recordBody})`],
  ["__record_body", 'seq(field("record", $["record"]), optional($.tail))'],
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-field-body", sharedFieldBody, {
    valid: [
      { filename: "grammar/first.js", code: fieldBodyRules(name, body) },
      { filename: "grammar/second.js", code: fieldBodyRules(name, body) },
    ],
    invalid: [],
  });
}

resetSharingCandidates();
new RuleTester().run("shared-field-body", sharedFieldBody, {
  valid: [
    fieldBodyRules("__record_body", 'seq(field("record", $.record), optional($.__record_body))'),
    `const unrelated = {__record_body: ($) => ${recordBody}};`,
    fieldBodyRules(
      "__record_body",
      'seq(field("table", $._identifier_or_qualified_name), optional($._except_fields), optional($.frame_phrase))',
    ),
    fieldBodyRules(
      "__record_body",
      'seq(field("record", $._identifier_or_qualified_name), optional($.frame_phrase), optional($._except_fields))',
    ),
    fieldBodyRules(
      "__record_body",
      'seq(field("record", $._identifier_or_qualified_name), $._except_fields, optional($.frame_phrase))',
    ),
    fieldBodyRules(
      "__record_body",
      'seq(field("record", $.different), optional($._except_fields), optional($.frame_phrase))',
    ),
  ],
  invalid: [],
});

for (const suppressed of [
  `export default () => ({
    // oxlint-disable-next-line rule-to-test/shared-field-body
    __set_record_body: ($) => ${recordBody},
  });`,
  `export default () => ({__set_record_body: ($) =>
    // oxlint-disable-next-line rule-to-test/shared-field-body
    ${recordBody}
  });`,
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-field-body", sharedFieldBody, {
    valid: [
      { filename: "grammar/first.js", code: suppressed },
      {
        filename: "grammar/second.js",
        code: fieldBodyRules("__update_record_body"),
      },
    ],
    invalid: [],
  });
}

resetSharingCandidates();
new RuleTester().run("shared-field-body", sharedFieldBody, {
  valid: [],
  invalid: [
    {
      name: "local duplicates ignore formatting and comments",
      code: `export default grammar({rules: {__set_record_body: ($) => ${recordBody}, __update_record_body: ($) => seq(field("record", $._identifier_or_qualified_name), /* same tail */ optional($._except_fields), optional($.frame_phrase))}});`,
      errors: [fieldBodyError],
    },
  ],
});

resetSharingCandidates();
new RuleTester().run("shared-field-body", sharedFieldBody, {
  valid: [
    {
      filename: "grammar/core/common.js",
      code: fieldBodyRules("_set_update_record_body"),
    },
    {
      filename: "grammar/statements/set.js",
      code: fieldBodyRules("__set_record_body", "$._set_update_record_body"),
    },
    {
      filename: "grammar/statements/update.js",
      code: fieldBodyRules("__update_record_body", "$._set_update_record_body"),
    },
  ],
  invalid: [],
});

const modifierFieldPair = 'optional(kw("CLASS")), field("type", $._type_or_string)';
const modifierFieldRules = (first, second) =>
  `export default ({kw}) => ({first: ($) => ${first}, second: ($) => ${second}});`;
const modifierFieldError = {
  message: /optional modifier and required field repeat a pair in first/,
};

new RuleTester().run("optional-modifier-field", optionalModifierField, {
  valid: [
    modifierFieldRules(
      `seq(${modifierFieldPair})`,
      'seq(optional(kw("OTHER")), field("type", $._type_or_string))',
    ),
    modifierFieldRules(
      `seq(${modifierFieldPair})`,
      'seq(optional(kw("CLASS")), field("other", $._type_or_string))',
    ),
    modifierFieldRules(
      `seq(${modifierFieldPair})`,
      'seq(optional(kw("CLASS")), field("type", $.other))',
    ),
    modifierFieldRules(
      `seq(${modifierFieldPair})`,
      'seq(field("type", $._type_or_string), optional(kw("CLASS")))',
    ),
    modifierFieldRules(
      `seq(${modifierFieldPair})`,
      'seq(optional(kw("CLASS")), optional(field("type", $._type_or_string)))',
    ),
    modifierFieldRules(
      'seq(optional(kw("CLASS", {offset: 3})), field("type", $.type))',
      'seq(optional(kw("CLASS", {offset: 4})), field("type", $.type))',
    ),
    ...[
      'seq(optional(kw("CLASS", options)), field("type", $.type))',
      'seq(optional($.identifier), field("type", $.type))',
      'seq(optional(alias(kw("CLASS"), $.flag)), field("type", $.type))',
      'seq(kw("CLASS"), field("type", $.type))',
      'seq(optional(kw("CLASS")), field("type", choice($.a, $.b)))',
      'seq(optional(kw("CLASS")), field("type", $["type"]))',
      'seq(optional(kw("CLASS")), field("type", token(/x/)))',
      'seq(optional(kw("CLASS")), ":", field("type", $.type))',
      'seq(optional(kw("CLASS")), ...fields)',
      `alias(seq(${modifierFieldPair}), $.type)`,
      `token(seq(${modifierFieldPair}))`,
      `token.immediate(seq(${modifierFieldPair}))`,
      `prec("type", seq(${modifierFieldPair}))`,
      `prec.left(seq(${modifierFieldPair}))`,
      `prec.right(seq(${modifierFieldPair}))`,
      `prec.dynamic(1, seq(${modifierFieldPair}))`,
    ].map((body) => modifierFieldRules(body, body)),
    `export default ({kw}) => ({first: ($) => choice(seq(${modifierFieldPair}), seq("X", ${modifierFieldPair}))});`,
    `const a = grammar({rules: {first: ($) => seq(${modifierFieldPair})}}); const b = grammar({rules: {second: ($) => seq(${modifierFieldPair})}});`,
    `const unrelated = {first: ($) => seq(${modifierFieldPair}), second: ($) => seq(${modifierFieldPair})};`,
    `export default ({kw}) => ({
      // oxlint-disable-next-line rule-to-test/optional-modifier-field
      first: ($) => seq(${modifierFieldPair}),
      second: ($) => seq(${modifierFieldPair}),
    });`,
    `export default ({kw}) => ({first: ($) => seq(
      // oxlint-disable-next-line rule-to-test/optional-modifier-field
      ${modifierFieldPair}), second: ($) => seq(${modifierFieldPair})});`,
    modifierFieldRules(
      "seq(optional($._as_keyword), $.__type)",
      "seq($.__type, optional($.extent))",
    ),
  ],
  invalid: [
    {
      name: "CLASS property and parameter type regression",
      code: modifierFieldRules(
        `seq(optional($._as_keyword), ${modifierFieldPair})`,
        `seq(${modifierFieldPair}, optional($.extent))`,
      ),
      errors: [modifierFieldError],
    },
    {
      name: "existing exact pair helper can be reused",
      code: modifierFieldRules(
        `seq(${modifierFieldPair})`,
        `seq(${modifierFieldPair}, optional($.extent))`,
      ),
      errors: [modifierFieldError],
    },
    {
      name: "shared keyword references",
      code: modifierFieldRules(
        'seq(optional($._class_keyword), field("type", $.type))',
        'seq("AS", optional($._class_keyword), field("type", $.type))',
      ),
      errors: [modifierFieldError],
    },
    {
      name: "core grammar maps",
      code: `export default grammar({rules: {first: ($) => seq(${modifierFieldPair}), second: ($) => seq("AS", ${modifierFieldPair})}});`,
      errors: [modifierFieldError],
    },
    {
      name: "formatting and comments do not affect identity",
      code: modifierFieldRules(
        `seq(${modifierFieldPair})`,
        'seq(optional(kw("CLASS")), /* field */ field( "type", $._type_or_string ))',
      ),
      errors: [modifierFieldError],
    },
  ],
});

const precedenceValueBody =
  'prec.left(seq(field("value", $._expression), optional($.format_phrase), optional(seq(choice($._at_keyword, $._to_keyword), field("position", $._expression)))))';
const precedenceValueRules = (body = precedenceValueBody, use = "$.__item") =>
  `export default () => ({root: ($) => choice(${use}, $.other), __item: ($) => ${body}});`;
const precedenceValueError = {
  message: /__item has one unaliased local use in root.*precedence-wrapped field-led item/,
};

new RuleTester().run("single-use-precedence-value", singleUsePrecedenceValue, {
  valid: [
    precedenceValueRules().replaceAll("__item", "visible"),
    precedenceValueRules().replaceAll("__item", "_shared"),
    precedenceValueRules().replaceAll("__item", "__item_body"),
    precedenceValueRules(precedenceValueBody, "seq($.__item, $.__item)"),
    precedenceValueRules(precedenceValueBody, "$.other"),
    precedenceValueRules(precedenceValueBody, '$["__item"]'),
    precedenceValueRules(precedenceValueBody.replace("$._expression", "$.__item")),
    ...[
      "alias($.__item, $.item)",
      'field("value", $.__item)',
      "token($.__item)",
      "token.immediate($.__item)",
      "prec.dynamic(1, $.__item)",
      'alias(seq("X", optional($.__item)), $.item)',
    ].map((use) => precedenceValueRules(precedenceValueBody, use)),
    ...[
      'seq(field("value", $._expression), optional(seq("AT", $.position)))',
      'prec.left(seq(field("value", $._expression), optional($.tail)))',
      'prec.left(seq(kw("ITEM"), optional(seq("AT", field("value", $.value)))))',
      'prec.left(seq(field("value", choice($.a, $.b)), optional(seq("AT", $.position))))',
      'prec.left(seq(field("value", $.value)))',
      'prec.left(seq(field("value", $.value), $.a, $.b, optional(seq("AT", $.position))))',
      'prec.left(seq(field("value", $.value), optional(prec.dynamic(1, $.tail))))',
      'prec.left(seq(field("value", $.value), helper($)))',
      'prec.left(seq(field("value", $.value), ...tails))',
      'prec.dynamic(1, seq(field("value", $.value), optional(seq("AT", $.position))))',
      'prec.left(seq(field("value", $.value), choice($.a, $.b, $.c, $.d, $.e, $.f, $.g, $.h, $.i, $.j, $.k, $.l, $.m, $.n, $.o, $.p, $.q, $.r, $.s, $.t)))',
    ].map((body) => precedenceValueRules(body)),
    ...["inline", "conflicts", "precedences", "supertypes"].map(
      (metadata) =>
        `export default grammar({${metadata}: ($) => [$.__item], rules: {root: ($) => $.__item, __item: ($) => ${precedenceValueBody}}});`,
    ),
    `const a = grammar({rules: {root: ($) => $.__item}}); const b = grammar({rules: {__item: ($) => ${precedenceValueBody}}});`,
    `const unrelated = {root: ($) => $.__item, __item: ($) => ${precedenceValueBody}};`,
    `export default () => ({root: ($) => $.__item,
      // oxlint-disable-next-line rule-to-test/single-use-precedence-value
      __item: ($) => ${precedenceValueBody}});`,
  ],
  invalid: [
    {
      name: "PUT expression-item regression",
      code: precedenceValueRules(),
      errors: [precedenceValueError],
    },
    {
      name: "right associativity is preserved",
      code: precedenceValueRules(precedenceValueBody.replace("prec.left", "prec.right")),
      errors: [precedenceValueError],
    },
    {
      name: "named precedence is preserved",
      code: precedenceValueRules(precedenceValueBody.replace("prec.left(", 'prec("value", ')),
      errors: [precedenceValueError],
    },
    {
      name: "optional caller retains its optionality",
      code: precedenceValueRules(precedenceValueBody, "optional($.__item)"),
      errors: [precedenceValueError],
    },
    {
      name: "core rule map",
      code: `export default grammar({rules: {root: ($) => $.__item, __item: ($) => ${precedenceValueBody}}});`,
      errors: [precedenceValueError],
    },
  ],
});

const choiceAliasBody =
  'seq(choice(kw("EACH"), kw("FIRST"), kw("LAST")), alias($.__record, $.record_phrase))';
const choiceAliasRules = (body = choiceAliasBody, use = "$.__item") =>
  `export default ({kw}) => ({root: ($) => seq(",", ${use}), __item: ($) => ${body}});`;
const choiceAliasError = {
  message: /__item has one unaliased local use in root.*direct choice and symbol alias/,
};

new RuleTester().run("single-use-choice-alias-sequence", singleUseChoiceAliasSequence, {
  valid: [
    choiceAliasRules().replaceAll("__item", "public_item"),
    choiceAliasRules().replaceAll("__item", "_shared"),
    choiceAliasRules().replaceAll("__item", "__item_body"),
    choiceAliasRules(choiceAliasBody, "seq($.__item, $.__item)"),
    choiceAliasRules(choiceAliasBody, "$.other"),
    choiceAliasRules(choiceAliasBody, '$["__item"]'),
    choiceAliasRules(choiceAliasBody.replace("$.__record", "$.__item")),
    ...[
      "alias($.__item, $.item)",
      'field("value", $.__item)',
      "token($.__item)",
      "token.immediate($.__item)",
      "prec.dynamic(1, $.__item)",
      'alias(seq("X", optional($.__item)), $.item)',
    ].map((use) => choiceAliasRules(choiceAliasBody, use)),
    ...[
      "seq(choice($.a, $.b), $.record)",
      "seq($.a, alias($.__record, $.record_phrase))",
      'seq(choice($.a, $.b), alias(kw("FLAG"), $.flag))',
      "seq(choice($.a, $.b), alias($._flag_keyword, $.flag))",
      "seq(choice($.a, $.b), alias($.record, $.record))",
      "seq(choice($.a, $.b), alias($.__record, $._record))",
      'seq(choice($.a, $.b), alias($.__record, "record"))',
      'seq(choice($.a, $.b), alias($["__record"], $.record))',
      "seq(choice($.a), alias($.__record, $.record))",
      "seq(choice($.a, $.b, $.c, $.d, $.e, $.f), alias($.__record, $.record))",
      "seq(choice(seq($.a, $.b), $.c), alias($.__record, $.record))",
      'seq(choice(kw("EACH", options), $.b), alias($.__record, $.record))',
      "seq(choice(...values), alias($.__record, $.record))",
      "seq(choice($.a, $.b), alias($.__record, $.record), $.x, $.y)",
      `prec.right(${choiceAliasBody})`,
    ].map((body) => choiceAliasRules(body)),
    ...["inline", "conflicts", "precedences", "supertypes"].map(
      (metadata) =>
        `export default grammar({${metadata}: ($) => [$.__item], rules: {root: ($) => $.__item, __item: ($) => ${choiceAliasBody}}});`,
    ),
    `const a = grammar({rules: {root: ($) => $.__item}}); const b = grammar({rules: {__item: ($) => ${choiceAliasBody}}});`,
    `const unrelated = {root: ($) => $.__item, __item: ($) => ${choiceAliasBody}};`,
    `export default ({kw}) => ({root: ($) => $.__item,
      // oxlint-disable-next-line rule-to-test/single-use-choice-alias-sequence
      __item: ($) => ${choiceAliasBody}});`,
  ],
  invalid: [
    {
      name: "OPEN QUERY join item regression",
      code: choiceAliasRules(),
      errors: [choiceAliasError],
    },
    {
      name: "alias before choice retains order",
      code: choiceAliasRules("seq(alias($.__record, $.record_phrase), choice($.a, $.b))"),
      errors: [choiceAliasError],
    },
    {
      name: "fields and keyword options are retained",
      code: choiceAliasRules(
        'seq(choice(kw("EACH", {offset: 2}), kw("FIRST")), alias($.__record, $.record_phrase), optional(field("name", $.identifier)))',
      ),
      errors: [choiceAliasError],
    },
    {
      name: "call site precedence is retained",
      code: choiceAliasRules(choiceAliasBody, "prec.right(seq($.__item, optional($.tail)))"),
      errors: [choiceAliasError],
    },
    {
      name: "core rule map",
      code: `export default grammar({rules: {root: ($) => $.__item, __item: ($) => ${choiceAliasBody}}});`,
      errors: [choiceAliasError],
    },
  ],
});

const signatureChunk =
  'field("name", $._routine_name), optional(kw("RETURNS", {offset: 5})), $.__type';
const fieldChunkRules = (first, second) =>
  `export default ({kw}) => ({first: ($) => ${first}, second: ($) => ${second}});`;
const fieldChunkError = {
  message: /three field-led elements repeat a chunk in first/,
};

new RuleTester().run("shared-field-chunk", sharedFieldChunk, {
  valid: [
    ...[
      signatureChunk.replace('"name"', '"other"'),
      signatureChunk.replace("$._routine_name", "$.identifier"),
      signatureChunk.replace("offset: 5", "offset: 6"),
      signatureChunk.replace("$.__type", "$.__other_type"),
      'field("name", $._routine_name), $.__type, optional(kw("RETURNS", {offset: 5}))',
      'field("name", $._routine_name), kw("RETURNS", {offset: 5}), $.__type',
    ].map((chunk) =>
      fieldChunkRules(`seq("FUNCTION", ${signatureChunk})`, `seq(${chunk}, $.tail)`),
    ),
    ...[
      'field("name", choice($.a, $.b)), optional(kw("RETURNS")), $.type',
      'field("name", $["name"]), optional(kw("RETURNS")), $.type',
      'field("name", $.name), optional(kw("RETURNS", options)), $.type',
      'field("name", $.name), optional(kw("RETURNS")), alias($.type, $.value)',
      'field("name", $.name), optional(kw("RETURNS")), helper($)',
      'field("name", $.name), optional(kw("RETURNS")), ...values',
    ].map((chunk) => fieldChunkRules(`seq("FUNCTION", ${chunk})`, `seq(${chunk}, $.tail)`)),
    fieldChunkRules(`seq(${signatureChunk})`, `seq(${signatureChunk}, $.tail)`),
    ...["token", "token.immediate", "prec.left", "prec.right"].map((wrapper) =>
      fieldChunkRules(
        `${wrapper}(seq("FUNCTION", ${signatureChunk}))`,
        `${wrapper}(seq(${signatureChunk}, $.tail))`,
      ),
    ),
    fieldChunkRules(
      `prec("type", seq("FUNCTION", ${signatureChunk}))`,
      `seq(${signatureChunk}, $.tail)`,
    ),
    fieldChunkRules(
      `prec.dynamic(1, seq("FUNCTION", ${signatureChunk}))`,
      `seq(${signatureChunk}, $.tail)`,
    ),
    fieldChunkRules(
      `alias(seq("FUNCTION", ${signatureChunk}), $.signature)`,
      `seq(${signatureChunk}, $.tail)`,
    ),
    `export default ({kw}) => ({first: ($) => choice(seq("FUNCTION", ${signatureChunk}), seq(${signatureChunk}, $.tail))});`,
    `const a = grammar({rules: {first: ($) => seq("FUNCTION", ${signatureChunk})}}); const b = grammar({rules: {second: ($) => seq(${signatureChunk}, $.tail)}});`,
    `const unrelated = {first: ($) => seq("FUNCTION", ${signatureChunk}), second: ($) => seq(${signatureChunk}, $.tail)};`,
    `export default ({kw}) => ({
      // oxlint-disable-next-line rule-to-test/shared-field-chunk
      first: ($) => seq("FUNCTION", ${signatureChunk}),
      second: ($) => seq(${signatureChunk}, $.tail),
    });`,
    `export default ({kw}) => ({first: ($) => seq("FUNCTION",
      // oxlint-disable-next-line rule-to-test/shared-field-chunk
      ${signatureChunk}), second: ($) => seq(${signatureChunk}, $.tail)});`,
    `export default ({kw}) => ({__signature: ($) => seq(${signatureChunk}), first: ($) => seq("FUNCTION", $.__signature, $.a), second: ($) => seq($.__signature, $.b)});`,
  ],
  invalid: [
    {
      name: "FUNCTION definition and forward signature regression",
      code: fieldChunkRules(
        `seq(kw("FUNCTION"), ${signatureChunk}, $.body)`,
        `seq(${signatureChunk}, optional($.tail))`,
      ),
      errors: [fieldChunkError],
    },
    {
      name: "different surrounding tokens do not enter the chunk",
      code: fieldChunkRules(
        `seq("BEFORE", ${signatureChunk}, "AFTER")`,
        `seq("OTHER", ${signatureChunk}, "END")`,
      ),
      errors: [fieldChunkError],
    },
    {
      name: "core grammar maps",
      code: `export default grammar({rules: {first: ($) => seq("FUNCTION", ${signatureChunk}), second: ($) => seq(${signatureChunk}, $.tail)}});`,
      errors: [fieldChunkError],
    },
    {
      name: "formatting and comments are ignored",
      code: fieldChunkRules(
        `seq("FUNCTION", ${signatureChunk})`,
        'seq(field("name", $._routine_name), /* marker */ optional(kw("RETURNS", { offset: 5 })), $.__type, $.tail)',
      ),
      errors: [fieldChunkError],
    },
  ],
});

const choiceHeadGrammar = (item = 'field("field", $._name)', separator = '","') => `
export default ({kw}) => ({
  root: ($) => seq("(", choice(kw("ROWID"), seq(${item}, optional($.__tail))), ")"),
  __tail: ($) => seq(${separator}, ${item}, optional($.__tail)),
});`;
const choiceHeadError = {
  message: /choice branch repeats the item and continuation in __tail/,
};

new RuleTester().run("choice-list-head-extraction", choiceListHeadExtraction, {
  valid: [
    `export default () => ({root: ($) => choice("ROWID", $.__head), __head: ($) => seq($.item, optional($.__tail)), __tail: ($) => seq(",", $.__head)});`,
    choiceHeadGrammar().replace('choice(kw("ROWID"), seq', "optional(seq"),
    choiceHeadGrammar().replace('choice(kw("ROWID"), seq(', 'choice(kw("ROWID"), seq("PREFIX",'),
    choiceHeadGrammar().replace('seq(",", field("field"', 'seq(",", field("different"'),
    choiceHeadGrammar().replace(
      'seq(",", field("field", $._name)',
      'seq(",", field("field", $.other)',
    ),
    choiceHeadGrammar().replace(
      'seq(",", field("field", $._name), optional($.__tail))',
      'seq(",", field("field", $._name), optional($.__other))',
    ),
    choiceHeadGrammar().replaceAll("__tail", "visible_tail"),
    choiceHeadGrammar().replaceAll("$.__tail", '$["__tail"]'),
    choiceHeadGrammar("optional($.item)"),
    choiceHeadGrammar('field("field", optional($.item))'),
    choiceHeadGrammar("alias(optional($.item), $.value)"),
    choiceHeadGrammar("choice($.item, optional($.other))"),
    choiceHeadGrammar("seq($.item, $.__tail)"),
    choiceHeadGrammar("makeItem($)"),
    choiceHeadGrammar("...items"),
    choiceHeadGrammar("$.item", '";"'),
    choiceHeadGrammar("$.item", "$.separator"),
    choiceHeadGrammar("alias($.item, $.value)").replace(
      'seq(",", alias($.item, $.value)',
      'seq(",", alias($.item, $.other)',
    ),
    choiceHeadGrammar('kw("FIELD", {offset: 3})').replace(
      'seq(",", kw("FIELD", {offset: 3})',
      'seq(",", kw("FIELD", {offset: 4})',
    ),
    ...["alias", "token", "token.immediate", "prec", "prec.left", "prec.right", "prec.dynamic"].map(
      (wrapper) => ({
        name: `choice under ${wrapper} is excluded`,
        code: choiceHeadGrammar().replace(
          'seq("(", choice(kw("ROWID"), seq(field("field", $._name), optional($.__tail))), ")")',
          `${wrapper}(${wrapper === "prec" ? '"list", ' : wrapper === "prec.dynamic" ? "1, " : ""}choice(kw("ROWID"), seq(field("field", $._name), optional($.__tail)))${wrapper === "alias" ? ", $.list" : ""})`,
        ),
      }),
    ),
    choiceHeadGrammar().replace(
      'seq(",", field("field", $._name), optional($.__tail))',
      'prec.right(seq(",", field("field", $._name), optional($.__tail)))',
    ),
    `const a = grammar({rules: {root: ($) => choice("ROWID", seq($.item, optional($.__tail)))}}); const b = grammar({rules: {__tail: ($) => seq(",", $.item, optional($.__tail))}});`,
    choiceHeadGrammar().replace("export default ({kw}) => (", "const unrelated = ("),
    choiceHeadGrammar().replace(
      "  root:",
      "  // oxlint-disable-next-line rule-to-test/choice-list-head-extraction\n  root:",
    ),
    choiceHeadGrammar().replace(
      "  __tail:",
      "  // oxlint-disable-next-line rule-to-test/choice-list-head-extraction\n  __tail:",
    ),
  ],
  invalid: [
    {
      name: "DATA-SOURCE KEYS regression",
      code: choiceHeadGrammar(),
      errors: [choiceHeadError],
    },
    {
      name: "named aliases are preserved",
      code: choiceHeadGrammar("alias($.item, $.value)"),
      errors: [choiceHeadError],
    },
    {
      name: "optional comma remains optional",
      code: choiceHeadGrammar("$.item", 'optional(",")'),
      errors: [choiceHeadError],
    },
    {
      name: "multiple item parts",
      code: choiceHeadGrammar('$.key, "=", field("value", $.value)'),
      errors: [choiceHeadError],
    },
    {
      name: "core rule maps",
      code: `export default grammar({rules: {root: ($) => choice("ROWID", seq($.item, optional($.__tail))), __tail: ($) => seq(",", $.item, optional($.__tail))}});`,
      errors: [choiceHeadError],
    },
  ],
});

const fieldHeadGrammar = (item = "$.__value", separator = '","') => `
export default () => ({
  root: ($) => seq("ITEMS", field("items", seq(${item}, optional($.__tail)))),
  __tail: ($) => seq(${separator}, ${item}, optional($.__tail)),
});`;
const fieldHeadError = {
  message: /field contains the item and continuation repeated by __tail/,
};

new RuleTester().run("field-list-head-extraction", fieldListHeadExtraction, {
  valid: [
    `export default () => ({root: ($) => field("items", $.__head), __head: ($) => seq($.value, optional($.__tail)), __tail: ($) => seq(",", $.__head)});`,
    fieldHeadGrammar().replace('field("items", seq(', 'field("items", seq("PREFIX", '),
    fieldHeadGrammar().replace('field("items", seq(', "optional(seq("),
    fieldHeadGrammar().replace('field("items", seq(', 'choice("ROWID", seq('),
    fieldHeadGrammar().replace('seq(",", $.__value,', 'seq(",", $.other,'),
    fieldHeadGrammar().replace(
      'seq(",", $.__value, optional($.__tail))',
      'seq(",", $.__value, optional($.__other))',
    ),
    fieldHeadGrammar().replaceAll("__tail", "visible_tail"),
    fieldHeadGrammar().replaceAll("$.__tail", '$["__tail"]'),
    fieldHeadGrammar("optional($.value)"),
    fieldHeadGrammar('field("value", optional($.value))'),
    fieldHeadGrammar("alias(optional($.value), $.item)"),
    fieldHeadGrammar("choice($.value, optional($.other))"),
    fieldHeadGrammar("seq($.value, $.__tail)"),
    fieldHeadGrammar("makeItem($)"),
    fieldHeadGrammar("...items"),
    fieldHeadGrammar("$.value", '";"'),
    fieldHeadGrammar("$.value", "$.separator"),
    fieldHeadGrammar('field("value", $.value)').replace(
      'seq(",", field("value"',
      'seq(",", field("other"',
    ),
    fieldHeadGrammar("alias($.value, $.item)").replace(
      'seq(",", alias($.value, $.item)',
      'seq(",", alias($.value, $.other)',
    ),
    fieldHeadGrammar("token(/a/i)").replace('seq(",", token(/a/i)', 'seq(",", token(/b/i)'),
    ...["alias", "token", "token.immediate", "prec", "prec.left", "prec.right", "prec.dynamic"].map(
      (wrapper) => ({
        name: `field under ${wrapper} is excluded`,
        code: fieldHeadGrammar().replace(
          'seq("ITEMS", field("items", seq($.__value, optional($.__tail))))',
          `${wrapper}(${wrapper === "prec" ? '"list", ' : wrapper === "prec.dynamic" ? "1, " : ""}field("items", seq($.__value, optional($.__tail)))${wrapper === "alias" ? ", $.list" : ""})`,
        ),
      }),
    ),
    fieldHeadGrammar().replace(
      'seq(",", $.__value, optional($.__tail))',
      'prec.right(seq(",", $.__value, optional($.__tail)))',
    ),
    `const a = grammar({rules: {root: ($) => field("items", seq($.value, optional($.__tail)))}}); const b = grammar({rules: {__tail: ($) => seq(",", $.value, optional($.__tail))}});`,
    fieldHeadGrammar().replace("export default () => (", "const unrelated = ("),
    fieldHeadGrammar().replace(
      "  root:",
      "  // oxlint-disable-next-line rule-to-test/field-list-head-extraction\n  root:",
    ),
    fieldHeadGrammar().replace(
      "  __tail:",
      "  // oxlint-disable-next-line rule-to-test/field-list-head-extraction\n  __tail:",
    ),
  ],
  invalid: [
    {
      name: "COMBO-BOX LIST-ITEMS regression",
      code: fieldHeadGrammar(),
      errors: [fieldHeadError],
    },
    {
      name: "inner fields stay inside the head",
      code: fieldHeadGrammar('field("value", $.value)'),
      errors: [fieldHeadError],
    },
    {
      name: "aliases stay inside the head",
      code: fieldHeadGrammar("alias($.value, $.item)"),
      errors: [fieldHeadError],
    },
    {
      name: "optional comma remains optional",
      code: fieldHeadGrammar("$.value", 'optional(",")'),
      errors: [fieldHeadError],
    },
    {
      name: "multiple item parts",
      code: fieldHeadGrammar('$.key, "=", field("value", $.value)'),
      errors: [fieldHeadError],
    },
    {
      name: "core grammar maps",
      code: `export default grammar({rules: {root: ($) => field("items", seq($.value, optional($.__tail))), __tail: ($) => seq(",", $.value, optional($.__tail))}});`,
      errors: [fieldHeadError],
    },
  ],
});

const precedenceHeadGrammar = (
  item = "$.widget_phrase",
  wrapper = "prec.right",
  separator = '","',
) => `
export default () => ({
  root: ($) => field("widgets", ${wrapper}(seq(${item}, optional($.__tail)))),
  __tail: ($) => seq(${separator}, ${item}, optional($.__tail)),
});`;
const precedenceHeadError = {
  message: /precedence-wrapped list repeats the item and continuation in __tail/,
};
new RuleTester().run("precedence-list-head-extraction", precedenceListHeadExtraction, {
  valid: [
    `export default () => ({root: ($) => field("widgets", prec.right($.__widgets)), __widgets: ($) => seq($.widget_phrase, optional(seq(",", $.__widgets)))});`,
    precedenceHeadGrammar().replace("prec.right(seq(", "optional(seq("),
    precedenceHeadGrammar().replace("prec.right(seq(", "prec.dynamic(1, seq("),
    precedenceHeadGrammar().replace("prec.right(seq(", "prec(getPriority(), seq("),
    precedenceHeadGrammar().replace('seq(",", $.widget_phrase,', 'seq(",", $.other,'),
    precedenceHeadGrammar().replace(
      'seq(",", $.widget_phrase, optional($.__tail))',
      'seq(",", $.widget_phrase, optional($.__other))',
    ),
    precedenceHeadGrammar().replace("prec.right(seq(", 'prec.right(seq("PREFIX", '),
    precedenceHeadGrammar().replaceAll("__tail", "visible_tail"),
    precedenceHeadGrammar().replaceAll("$.__tail", '$["__tail"]'),
    precedenceHeadGrammar("optional($.value)"),
    precedenceHeadGrammar('field("value", optional($.value))'),
    precedenceHeadGrammar("alias(optional($.value), $.item)"),
    precedenceHeadGrammar("seq($.value, $.__tail)"),
    precedenceHeadGrammar("makeItem($)"),
    precedenceHeadGrammar("...items"),
    precedenceHeadGrammar("$.value", "prec.right", '";"'),
    precedenceHeadGrammar('field("value", $.value)').replace(
      'seq(",", field("value"',
      'seq(",", field("other"',
    ),
    precedenceHeadGrammar("alias($.value, $.item)").replace(
      'seq(",", alias($.value, $.item)',
      'seq(",", alias($.value, $.other)',
    ),
    precedenceHeadGrammar().replace(
      'seq(",", $.widget_phrase, optional($.__tail))',
      'prec.right(seq(",", $.widget_phrase, optional($.__tail)))',
    ),
    ...["token", "token.immediate", "alias", "prec.dynamic"].map((wrapper) =>
      precedenceHeadGrammar().replace(
        'field("widgets", prec.right(seq($.widget_phrase, optional($.__tail))))',
        `${wrapper}(${wrapper === "prec.dynamic" ? "1, " : ""}prec.right(seq($.widget_phrase, optional($.__tail)))${wrapper === "alias" ? ", $.widgets" : ""})`,
      ),
    ),
    `const a = grammar({rules: {root: ($) => prec.right(seq($.value, optional($.__tail)))}}); const b = grammar({rules: {__tail: ($) => seq(",", $.value, optional($.__tail))}});`,
    precedenceHeadGrammar().replace("export default () => (", "const unrelated = ("),
    ...["root", "__tail"].map((name) =>
      precedenceHeadGrammar().replace(
        `  ${name}:`,
        `  // oxlint-disable-next-line rule-to-test/precedence-list-head-extraction\n  ${name}:`,
      ),
    ),
  ],
  invalid: [
    {
      name: "WAIT-FOR widgets regression",
      code: precedenceHeadGrammar(),
      errors: [precedenceHeadError],
    },
    {
      name: "left associativity",
      code: precedenceHeadGrammar("$.value", "prec.left"),
      errors: [precedenceHeadError],
    },
    {
      name: "named precedence chain stays outside the head",
      code: precedenceHeadGrammar()
        .replace("prec.right(seq(", 'prec("widgets", prec.right(seq(')
        .replace("optional($.__tail))))", "optional($.__tail)))))"),
      errors: [precedenceHeadError],
    },
    {
      name: "inner fields",
      code: precedenceHeadGrammar('field("value", $.value)'),
      errors: [precedenceHeadError],
    },
    {
      name: "inner aliases",
      code: precedenceHeadGrammar("alias($.value, $.item)"),
      errors: [precedenceHeadError],
    },
    {
      name: "optional comma",
      code: precedenceHeadGrammar("$.value", "prec.right", 'optional(",")'),
      errors: [precedenceHeadError],
    },
    {
      name: "multiple item parts",
      code: precedenceHeadGrammar('$.key, "=", field("value", $.value)'),
      errors: [precedenceHeadError],
    },
    {
      name: "core grammar",
      code: `export default grammar({rules: {root: ($) => prec.right(seq($.value, optional($.__tail))), __tail: ($) => seq(",", $.value, optional($.__tail))}});`,
      errors: [precedenceHeadError],
    },
  ],
});

const orderedChainGrammar = (
  first = 'alias(kw("FROM-CURRENT"), $.from_current)',
  second = "$.__direction",
  last = "$.frame_phrase",
) => `
export default () => ({
  root: ($) => seq("SCROLL", optional(choice(seq(${first}, optional(choice($.__tail, ${last}))), $.__tail, ${last}))),
  __tail: ($) => seq(${second}, optional(${last})),
});`;
const orderedChainError = {
  message: /nested choice enumerates three independently optional elements in order/,
};
new RuleTester().run("ordered-optional-chain", orderedOptionalChain, {
  valid: [
    `export default () => ({root: ($) => seq(optional($.a), optional($.b), optional($.c))});`,
    orderedChainGrammar()
      .replace("optional(choice(seq(", "choice(seq(")
      .replace("$.__tail, $.frame_phrase))),", "$.__tail, $.frame_phrase)),"),
    orderedChainGrammar().replace(
      "optional(choice($.__tail, $.frame_phrase))",
      "optional(choice($.frame_phrase, $.__tail))",
    ),
    orderedChainGrammar().replace(
      "optional(choice($.__tail, $.frame_phrase))",
      "optional(choice($.__tail, $.other))",
    ),
    orderedChainGrammar().replace(
      "seq($.__direction, optional($.frame_phrase))",
      "seq($.__direction, optional($.other))",
    ),
    orderedChainGrammar().replace(
      "seq($.__direction, optional($.frame_phrase))",
      "prec.right(seq($.__direction, optional($.frame_phrase)))",
    ),
    orderedChainGrammar().replace(
      "seq($.__direction, optional($.frame_phrase))",
      "seq($.__direction, $.frame_phrase)",
    ),
    orderedChainGrammar("optional($.a)"),
    orderedChainGrammar('field("a", optional($.a))'),
    orderedChainGrammar("alias(optional($.a), $.a)"),
    orderedChainGrammar("makePrefix($)"),
    orderedChainGrammar("...items"),
    orderedChainGrammar("$.a", "optional($.b)"),
    orderedChainGrammar("$.a", "$.b", "optional($.c)"),
    orderedChainGrammar().replaceAll("__tail", "visible_tail"),
    orderedChainGrammar().replaceAll("__tail", "__main_body"),
    orderedChainGrammar().replaceAll("$.__tail", '$["__tail"]'),
    orderedChainGrammar().replace("  __tail:", "  extra: ($) => $.__tail,\n  __tail:"),
    orderedChainGrammar().replace("  __tail:", '  extra: ($) => $["__tail"],\n  __tail:'),
    ...["alias", "token", "token.immediate", "prec", "prec.left", "prec.right", "prec.dynamic"].map(
      (wrapper) =>
        orderedChainGrammar()
          .replace(
            'seq("SCROLL", optional(',
            `${wrapper}(${wrapper === "prec" ? '\"chain\", ' : wrapper === "prec.dynamic" ? "1, " : ""}seq("SCROLL", optional(`,
          )
          .replace(
            "$.frame_phrase))),",
            `$.frame_phrase)))${wrapper === "alias" ? ", $.chain" : ""}),`,
          ),
    ),
    `export default grammar({inline: ($) => [$.__tail], rules: {root: ($) => optional(choice(seq($.a, optional(choice($.__tail, $.c))), $.__tail, $.c)), __tail: ($) => seq($.b, optional($.c))}});`,
    `const a = grammar({rules: {root: ($) => optional(choice(seq($.a, optional(choice($.__tail, $.c))), $.__tail, $.c))}}); const b = grammar({rules: {__tail: ($) => seq($.b, optional($.c))}});`,
    orderedChainGrammar().replace("export default () => (", "const unrelated = ("),
    ...["root", "__tail"].map((name) =>
      orderedChainGrammar().replace(
        `  ${name}:`,
        `  // oxlint-disable-next-line rule-to-test/ordered-optional-chain\n  ${name}:`,
      ),
    ),
  ],
  invalid: [
    {
      name: "SCROLL regression",
      code: orderedChainGrammar(),
      errors: [orderedChainError],
    },
    {
      name: "symbol elements",
      code: orderedChainGrammar("$.a", "$.b", "$.c"),
      errors: [orderedChainError],
    },
    {
      name: "field preservation",
      code: orderedChainGrammar('field("a", $.a)', 'field("b", $.b)', 'field("c", $.c)'),
      errors: [orderedChainError],
    },
    {
      name: "alias preservation",
      code: orderedChainGrammar(
        "alias($.a, $.first)",
        "alias($.b, $.second)",
        "alias($.c, $.third)",
      ),
      errors: [orderedChainError],
    },
    {
      name: "core grammar",
      code: `export default grammar({rules: {root: ($) => optional(choice(seq($.a, optional(choice($.__tail, $.c))), $.__tail, $.c)), __tail: ($) => seq($.b, optional($.c))}});`,
      errors: [orderedChainError],
    },
  ],
});

const delimitedSequenceGrammar = (
  body = 'seq("(", field("buffer", $._expression), ",", $._position_length, ")")',
  use = "$.__args",
) => `
export default () => ({
  root: ($) => seq($.type, ${use}, $.value),
  __args: ($) => ${body},
});`;
const delimitedSequenceError = {
  message: /__args has one unaliased local use in root; try inlining this delimited sequence/,
};
new RuleTester().run("single-use-delimited-sequence", singleUseDelimitedSequence, {
  valid: [
    delimitedSequenceGrammar().replaceAll("__args", "public_args"),
    delimitedSequenceGrammar().replaceAll("__args", "__main_body"),
    delimitedSequenceGrammar(undefined, "seq($.__args, $.__args)"),
    delimitedSequenceGrammar(undefined, 'seq($.__args, $["__args"])'),
    delimitedSequenceGrammar(undefined, '$["__args"]'),
    delimitedSequenceGrammar(undefined, "alias($.__args, $.arguments)"),
    delimitedSequenceGrammar(undefined, 'field("arguments", $.__args)'),
    delimitedSequenceGrammar('seq("(", $.value, ")")'),
    delimitedSequenceGrammar('seq("(", $.a, $.b, $.c, $.d, $.e, $.f, ")")'),
    delimitedSequenceGrammar('seq("(", $.a, ",", $.b, "]")'),
    delimitedSequenceGrammar('seq("START", $.a, ",", $.b, "END")'),
    delimitedSequenceGrammar('seq("(", "a", ",", "b", ")")'),
    delimitedSequenceGrammar('seq("(", $.a, ",", $.__args, ")")'),
    delimitedSequenceGrammar('seq("(", $.a, ",", makeValue($), ")")'),
    delimitedSequenceGrammar('seq("(", $.a, ...items, ")")'),
    delimitedSequenceGrammar('prec.right(seq("(", $.a, ",", $.b, ")"))'),
    delimitedSequenceGrammar('seq("(", alias($.a, $.item), ",", $.b, ")")'),
    ...["token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      delimitedSequenceGrammar(
        undefined,
        `${wrapper}(${wrapper === "prec.dynamic" ? "1, " : ""}$.__args)`,
      ),
    ),
    `export default grammar({inline: ($) => [$.__args], rules: {root: ($) => $.__args, __args: ($) => seq("(", $.a, ",", $.b, ")")}});`,
    `export default grammar({precedences: ($) => [[$.__args, $.other]], rules: {root: ($) => $.__args, __args: ($) => seq("(", $.a, ",", $.b, ")")}});`,
    `const a = grammar({rules: {root: ($) => $.__args}}); const b = grammar({rules: {__args: ($) => seq("(", $.a, ",", $.b, ")")}});`,
    delimitedSequenceGrammar().replace("export default () => (", "const unrelated = ("),
    ...["root", "__args"].map((name) =>
      delimitedSequenceGrammar().replace(
        `  ${name}:`,
        `  // oxlint-disable-next-line rule-to-test/single-use-delimited-sequence\n  ${name}:`,
      ),
    ),
  ],
  invalid: [
    {
      name: "PUT assignment arguments regression",
      code: delimitedSequenceGrammar(),
      errors: [delimitedSequenceError],
    },
    {
      name: "bracket delimiters",
      code: delimitedSequenceGrammar('seq("[", $.a, ",", $.b, "]")'),
      errors: [delimitedSequenceError],
    },
    {
      name: "brace delimiters",
      code: delimitedSequenceGrammar('seq("{", $.a, ",", $.b, "}")'),
      errors: [delimitedSequenceError],
    },
    {
      name: "optional field preserved",
      code: delimitedSequenceGrammar(
        'seq("(", field("first", $.a), ",", optional(field("second", $.b)), ")")',
      ),
      errors: [delimitedSequenceError],
    },
    {
      name: "outer optional retained",
      code: delimitedSequenceGrammar(undefined, "optional($.__args)"),
      errors: [delimitedSequenceError],
    },
    {
      name: "call-site precedence retained",
      code: delimitedSequenceGrammar(undefined, "prec.right($.__args)"),
      errors: [delimitedSequenceError],
    },
    {
      name: "core grammar",
      code: `export default grammar({rules: {root: ($) => $.__args, __args: ($) => seq("(", $.a, ",", $.b, ")")}});`,
      errors: [delimitedSequenceError],
    },
  ],
});

const closingWrapperGrammar = (open = '"("', close = '")"') => `
export default () => ({
  first: ($) => seq("FIELDS", $.__wrapped),
  second: ($) => seq("EXCEPT", $.__wrapped),
  __wrapped: ($) => seq($.__prefix, ${close}),
  __prefix: ($) => seq(${open}, optional($.names)),
});`;
const closingWrapperError = {
  message: /__wrapped only appends a closing delimiter to __prefix at 2 local unaliased uses/,
};
new RuleTester().run("closing-delimiter-wrapper", closingDelimiterWrapper, {
  valid: [
    closingWrapperGrammar().replaceAll("__wrapped", "visible_wrapper"),
    closingWrapperGrammar().replaceAll("__wrapped", "__main_body"),
    closingWrapperGrammar().replaceAll("$.__wrapped", '$["__wrapped"]'),
    closingWrapperGrammar().replace('seq("EXCEPT", $.__wrapped)', 'seq("EXCEPT", $.other)'),
    closingWrapperGrammar().replace('seq("EXCEPT", $.__wrapped)', 'seq("EXCEPT", $["__wrapped"])'),
    closingWrapperGrammar().replace('seq($.__prefix, ")")', 'prec.right(seq($.__prefix, ")"))'),
    closingWrapperGrammar().replace('seq($.__prefix, ")")', 'seq($.__prefix, ",", ")")'),
    closingWrapperGrammar().replace('seq($.__prefix, ")")', "seq($.__prefix, $.close)"),
    closingWrapperGrammar().replace(
      'seq("(", optional($.names))',
      'seq("(", optional($.__wrapped))',
    ),
    closingWrapperGrammar().replace('seq("(", optional($.names))', "makePrefix($)"),
    closingWrapperGrammar().replace(
      'seq("(", optional($.names))',
      'prec.right(seq("(", optional($.names)))',
    ),
    closingWrapperGrammar('"["', '")"'),
    closingWrapperGrammar('"START"', '"END"'),
    ...["alias", "field", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      closingWrapperGrammar().replace(
        'seq("FIELDS", $.__wrapped)',
        `seq("FIELDS", ${wrapper}(${wrapper === "field" ? '\"items\", ' : wrapper === "prec.dynamic" ? "1, " : ""}$.__wrapped${wrapper === "alias" ? ", $.items" : ""}))`,
      ),
    ),
    `export default grammar({inline: ($) => [$.__wrapped], rules: {first: ($) => $.__wrapped, second: ($) => $.__wrapped, __wrapped: ($) => seq($.__prefix, ")"), __prefix: ($) => seq("(", $.names)}});`,
    `const a = grammar({rules: {first: ($) => $.__wrapped, second: ($) => $.__wrapped}}); const b = grammar({rules: {__wrapped: ($) => seq($.__prefix, ")"), __prefix: ($) => seq("(", $.names)}});`,
    closingWrapperGrammar().replace("export default () => (", "const unrelated = ("),
    ...["first", "__wrapped"].map((name) =>
      closingWrapperGrammar().replace(
        `  ${name}:`,
        `  // oxlint-disable-next-line rule-to-test/closing-delimiter-wrapper\n  ${name}:`,
      ),
    ),
  ],
  invalid: [
    {
      name: "QUERY FIELDS and EXCEPT regression",
      code: closingWrapperGrammar(),
      errors: [closingWrapperError],
    },
    {
      name: "square brackets",
      code: closingWrapperGrammar('"["', '"]"'),
      errors: [closingWrapperError],
    },
    {
      name: "braces",
      code: closingWrapperGrammar('"{"', '"}"'),
      errors: [closingWrapperError],
    },
    {
      name: "caller optionality preserved",
      code: closingWrapperGrammar().replace(
        'seq("FIELDS", $.__wrapped)',
        'seq("FIELDS", optional($.__wrapped))',
      ),
      errors: [closingWrapperError],
    },
    {
      name: "caller static precedence preserved",
      code: closingWrapperGrammar().replace(
        'seq("FIELDS", $.__wrapped)',
        'seq("FIELDS", prec.right($.__wrapped))',
      ),
      errors: [closingWrapperError],
    },
    {
      name: "prefix suppression for another transformation",
      code: closingWrapperGrammar().replace(
        "  __prefix:",
        "  // oxlint-disable-next-line rule-to-test/single-use-sequence\n  __prefix:",
      ),
      errors: [closingWrapperError],
    },
    {
      name: "core grammar",
      code: `export default grammar({rules: {first: ($) => $.__wrapped, second: ($) => $.__wrapped, __wrapped: ($) => seq($.__prefix, ")"), __prefix: ($) => seq("(", $.names)}});`,
      errors: [closingWrapperError],
    },
  ],
});

const commaFieldSeed = `export default () => ({first: ($) => seq($.position, optional(seq(",", field("length", $._expression))))});`;
const commaFieldTarget = `export default () => ({second: ($) => seq(",", field("length", $._expression), optional($.type))});`;
const commaFieldError = {
  message: /comma and length field repeat a fragment in first/,
};
const commaSeedCase = {
  filename: "grammar/core/common.js",
  code: commaFieldSeed,
};
const commaTargetCase = (code) => ({
  filename: "grammar/statements/overlay.js",
  code,
});
for (const code of [
  commaFieldTarget.replace('field("length"', 'field("size"'),
  commaFieldTarget.replace("$._expression", "$.number_literal"),
  commaFieldTarget.replace('seq(",",', 'seq(";",'),
  commaFieldTarget.replace(
    'field("length", $._expression)',
    'field("length", optional($._expression))',
  ),
  commaFieldTarget.replace('field("length", $._expression)', 'field("length", $["_expression"])'),
  commaFieldTarget.replace('field("length", $._expression)', 'field("length", makeValue($))'),
  commaFieldTarget.replace('field("length", $._expression)', 'field("length", ...items)'),
  commaFieldTarget.replace('field("length", $._expression)', 'field("length", $.__local_value)'),
  commaFieldTarget.replace(
    'seq(",", field("length", $._expression), optional($.type))',
    "seq($._comma_length, optional($.type))",
  ),
  commaFieldTarget.replace("export default () => (", "const unrelated = ("),
  ...["alias", "token", "token.immediate", "prec", "prec.left", "prec.right", "prec.dynamic"].map(
    (wrapper) =>
      commaFieldTarget.replace(
        'seq(",", field("length", $._expression), optional($.type))',
        `${wrapper}(${wrapper === "prec" ? '\"argument\", ' : wrapper === "prec.dynamic" ? "1, " : ""}seq(",", field("length", $._expression))${wrapper === "alias" ? ", $.argument" : ""})`,
      ),
  ),
  commaFieldTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-comma-field\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-comma-field", sharedCommaField, {
    valid: [commaSeedCase, commaTargetCase(code)],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("shared-comma-field", sharedCommaField, {
  valid: [commaSeedCase],
  invalid: [{ ...commaTargetCase(commaFieldTarget), errors: [commaFieldError] }],
});
resetSharingCandidates();
new RuleTester().run("shared-comma-field", sharedCommaField, {
  valid: [],
  invalid: [
    {
      name: "same local map",
      code: `export default () => ({first: ($) => seq($.position, optional(seq(",", field("length", $._expression)))), second: ($) => seq("OVERLAY", optional(seq(",", field("length", $._expression), optional($.type))))});`,
      errors: [commaFieldError],
    },
  ],
});
resetSharingCandidates();
new RuleTester().run("shared-comma-field", sharedCommaField, {
  valid: [
    `const a = grammar({rules: {first: ($) => seq(",", field("length", $._expression))}}); const b = grammar({rules: {second: ($) => seq(",", field("length", $._expression))}});`,
  ],
  invalid: [],
});
resetSharingCandidates();
new RuleTester().run("shared-comma-field", sharedCommaField, {
  valid: [
    {
      filename: "grammar/statements/single.js",
      code: `export default () => ({single: ($) => choice(seq(",", field("length", $._expression)), seq(",", field("length", $._expression), $.other))});`,
    },
  ],
  invalid: [],
});
resetSharingCandidates();
new RuleTester().run("shared-comma-field", sharedCommaField, {
  valid: [
    {
      ...commaSeedCase,
      code: commaFieldSeed.replace(
        "first:",
        "\n// oxlint-disable-next-line rule-to-test/shared-comma-field\nfirst:",
      ),
    },
    commaTargetCase(commaFieldTarget),
  ],
  invalid: [],
});
resetSharingCandidates();

const continuationGrammar = (separator = 'optional(",")') =>
  `export default () => ({_tail: ($) => seq(${separator}, $.__head), __head: ($) => seq(choice($.identifier, $.string_literal), optional($._tail))});`;
const continuationError = {
  message: /_tail only adds a separator before recursing into __head/,
};
new RuleTester().run("recursive-continuation-inline", recursiveContinuationInline, {
  valid: [
    continuationGrammar().replace('seq(optional(","), $.__head)', 'seq(optional(","), $.other)'),
    continuationGrammar().replace("optional($._tail)", "repeat($._tail)"),
    continuationGrammar().replaceAll("_tail", "visible_tail"),
    continuationGrammar().replaceAll("__head", "visible_head"),
    continuationGrammar().replaceAll("$._tail", '$["_tail"]'),
    continuationGrammar('";"'),
    continuationGrammar().replace(
      'seq(optional(","), $.__head)',
      'prec.right(seq(optional(","), $.__head))',
    ),
    continuationGrammar().replace(
      "seq(choice($.identifier, $.string_literal), optional($._tail))",
      "prec.right(seq(choice($.identifier, $.string_literal), optional($._tail)))",
    ),
    continuationGrammar().replace("_tail:", "extra: ($) => $._tail, _tail:"),
    continuationGrammar().replace("_tail:", 'extra: ($) => $["_tail"], _tail:'),
    continuationGrammar().replace("export default () => (", "const unrelated = ("),
    ...["_tail", "__head"].map((name) =>
      continuationGrammar().replace(
        `${name}:`,
        `\n// oxlint-disable-next-line rule-to-test/recursive-continuation-inline\n${name}:`,
      ),
    ),
  ],
  invalid: [
    {
      name: "GO-ON optional separator",
      code: continuationGrammar(),
      errors: [continuationError],
    },
    {
      name: "required separator",
      code: continuationGrammar('","'),
      errors: [continuationError],
    },
  ],
});

const fieldChoiceGrammar = (use = 'optional(field("size", $._sizes))') =>
  `export default () => ({root: ($) => seq("EXTENT", ${use}), _sizes: ($) => choice($.number_literal, $.identifier, $.null_literal)});`;
const fieldWrappedChoiceError = {
  message: /_sizes has one local use inside the size field/,
};
new RuleTester().run("single-use-field-choice", singleUseFieldChoice, {
  valid: [
    fieldChoiceGrammar().replaceAll("_sizes", "public_sizes"),
    fieldChoiceGrammar().replaceAll("$._sizes", '$["_sizes"]'),
    fieldChoiceGrammar("$._sizes"),
    fieldChoiceGrammar("alias($._sizes, $.size)"),
    fieldChoiceGrammar('seq(field("size", $._sizes), $._sizes)'),
    fieldChoiceGrammar('seq(field("size", $._sizes), $["_sizes"])'),
    fieldChoiceGrammar().replace("$.null_literal", "$._sizes"),
    fieldChoiceGrammar().replace("$.null_literal", "$._some_keyword"),
    fieldChoiceGrammar().replace(
      "choice($.number_literal, $.identifier, $.null_literal)",
      "prec.right(choice($.number_literal, $.identifier, $.null_literal))",
    ),
    fieldChoiceGrammar().replace("$.null_literal", "seq($.a, $.b)"),
    ...["alias", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      fieldChoiceGrammar(
        `${wrapper}(${wrapper === "prec.dynamic" ? "1, " : ""}field("size", $._sizes)${wrapper === "alias" ? ", $.value" : ""})`,
      ),
    ),
    ...["root", "_sizes"].map((name) =>
      fieldChoiceGrammar().replace(
        `${name}:`,
        `\n// oxlint-disable-next-line rule-to-test/single-use-field-choice\n${name}:`,
      ),
    ),
  ],
  invalid: [
    {
      name: "EXTENT size regression",
      code: fieldChoiceGrammar(),
      errors: [fieldWrappedChoiceError],
    },
    {
      name: "static caller precedence",
      code: fieldChoiceGrammar('prec.right(field("size", $._sizes))'),
      errors: [fieldWrappedChoiceError],
    },
  ],
});

const slotListGrammar = `export default () => ({root: ($) => seq("(", optional($._slots)), _slots: ($) => choice(seq($.argument, repeat(seq(",", optional($.argument)))), repeat1(seq(",", optional($.argument))))});`;
new RuleTester().run("nullable-slot-list", nullableSlotList, {
  valid: [
    slotListGrammar.replaceAll("_slots", "visible_slots"),
    slotListGrammar.replaceAll("$._slots", '$["_slots"]'),
    slotListGrammar.replace("optional($._slots)", "$._slots"),
    slotListGrammar.replace(
      'repeat1(seq(",", optional($.argument)))',
      'repeat1(seq(",", $.argument))',
    ),
    slotListGrammar.replaceAll('seq(",",', 'seq(";",'),
    slotListGrammar.replace("seq($.argument, repeat", "seq($.different, repeat"),
    slotListGrammar.replace("_slots:", "other: ($) => $._slots, _slots:"),
    slotListGrammar.replace("_slots:", 'other: ($) => $["_slots"], _slots:'),
    slotListGrammar.replace(
      'seq("(", optional($._slots))',
      'field("items", seq("(", optional($._slots)))',
    ),
    slotListGrammar.replace(
      'seq("(", optional($._slots))',
      'alias(seq("(", optional($._slots)), $.items)',
    ),
    slotListGrammar.replace('seq("(", optional($._slots))', 'token(seq("(", optional($._slots)))'),
    ...["root", "_slots"].map((name) =>
      slotListGrammar.replace(
        `${name}:`,
        `\n// oxlint-disable-next-line rule-to-test/nullable-slot-list\n${name}:`,
      ),
    ),
  ],
  invalid: [
    {
      name: "omitted COM arguments",
      code: slotListGrammar,
      errors: [{ message: /_slots distinguishes present and omitted first items/ }],
    },
  ],
});

const continuationSeed = {
  filename: "grammar/phrases/on-endkey.js",
  code: 'export default () => ({first: ($) => seq("ENDKEY", optional(seq(",", $._action)))});',
};
const continuationTarget = 'export default () => ({second: ($) => seq("STOP", ",", $._action)});';
for (const code of [
  continuationTarget.replace("$._action", "$._other"),
  continuationTarget.replace("$._action", "$.__private"),
  continuationTarget.replace("$._action", "$._some_keyword"),
  continuationTarget.replace("$._action", "$.visible"),
  continuationTarget.replace("$._action", 'field("action", $._action)'),
  continuationTarget.replace("$._action", '$["_action"]'),
  continuationTarget.replace('","', '";"'),
  ...["alias", "token", "token.immediate", "prec", "prec.left", "prec.right", "prec.dynamic"].map(
    (wrapper) =>
      continuationTarget.replace(
        'seq("STOP", ",", $._action)',
        `${wrapper}(${wrapper === "prec" ? '"action", ' : wrapper === "prec.dynamic" ? "1, " : ""}seq("STOP", ",", $._action)${wrapper === "alias" ? ", $.action" : ""})`,
      ),
  ),
  continuationTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-comma-continuation\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-comma-continuation", sharedCommaContinuation, {
    valid: [continuationSeed, { filename: "grammar/phrases/on-stop.js", code }],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("shared-comma-continuation", sharedCommaContinuation, {
  valid: [continuationSeed],
  invalid: [
    {
      filename: "grammar/phrases/on-stop.js",
      code: continuationTarget,
      errors: [
        {
          message: /comma and _action continuation repeat a fragment in first/,
        },
      ],
    },
  ],
});
resetSharingCandidates();
new RuleTester().run("shared-comma-continuation", sharedCommaContinuation, {
  valid: [
    {
      ...continuationSeed,
      code: continuationSeed.code.replace(
        "first:",
        "\n// oxlint-disable-next-line rule-to-test/shared-comma-continuation\nfirst:",
      ),
    },
    { filename: "grammar/phrases/on-stop.js", code: continuationTarget },
  ],
  invalid: [],
});
resetSharingCandidates();

const optionalRepeatGrammar = `export default () => ({root: ($) => choice(seq($.a, optional($.__options)), seq($.b, optional($.__options))), __options: ($) => repeat1(choice($.at_phrase, seq($._to_keyword, field("to", $._expression)), $.__display_option))});`;
new RuleTester().run("optional-repetition-inline", optionalRepetitionInline, {
  valid: [
    optionalRepeatGrammar.replaceAll("__options", "visible_options"),
    optionalRepeatGrammar.replaceAll("__options", "__main_body"),
    optionalRepeatGrammar.replaceAll("$.__options", '$["__options"]'),
    optionalRepeatGrammar.replace("seq($.b, optional($.__options))", "$.b"),
    optionalRepeatGrammar.replace("seq($.b, optional($.__options))", "seq($.b, $.__options)"),
    optionalRepeatGrammar.replace(
      'repeat1(choice($.at_phrase, seq($._to_keyword, field("to", $._expression)), $.__display_option))',
      'repeat(choice($.at_phrase, seq($._to_keyword, field("to", $._expression)), $.__display_option))',
    ),
    optionalRepeatGrammar.replace("$.__display_option", "$.__options"),
    optionalRepeatGrammar.replace(
      "seq($.b, optional($.__options))",
      "seq($.b, alias(optional($.__options), $.options))",
    ),
    optionalRepeatGrammar.replace(
      "seq($.b, optional($.__options))",
      'seq($.b, field("options", optional($.__options)))',
    ),
    optionalRepeatGrammar.replace(
      "seq($.b, optional($.__options))",
      "seq($.b, token(optional($.__options)))",
    ),
    optionalRepeatGrammar.replace(
      "seq($.b, optional($.__options))",
      "seq($.b, prec.dynamic(1, optional($.__options)))",
    ),
    optionalRepeatGrammar.replace("__options:", "metadata: ($) => $.__options, __options:"),
    optionalRepeatGrammar.replace("__options:", 'metadata: ($) => $["__options"], __options:'),
    ...["root", "__options"].map((name) =>
      optionalRepeatGrammar.replace(
        `${name}:`,
        `\n// oxlint-disable-next-line rule-to-test/optional-repetition-inline\n${name}:`,
      ),
    ),
  ],
  invalid: [
    {
      name: "FRAME display-value options",
      code: optionalRepeatGrammar,
      errors: [
        {
          message: /__options is a non-empty repetition used only inside 2 local optional calls/,
        },
      ],
    },
  ],
});

const blockCloseSeed = {
  filename: "grammar/statements/catch.js",
  code: 'export default () => ({first: ($) => seq("CATCH", $.body, $._end_keyword, optional("CATCH"))});',
};
const blockCloseTarget =
  'export default () => ({second: ($) => seq("FINALLY", $.body, $._end_keyword, optional("FINALLY"))});';
for (const code of [
  blockCloseTarget.replace("$.body", "$.__body"),
  blockCloseTarget.replace("$.body", "$.other_body"),
  blockCloseTarget.replace("$._end_keyword", "$._terminator"),
  blockCloseTarget.replace("$.body", 'field("body", $.body)'),
  blockCloseTarget.replace("$.body", '$["body"]'),
  blockCloseTarget.replace("$.body, $._end_keyword", "$._closed_body"),
  ...["alias", "token", "token.immediate", "prec", "prec.left", "prec.right", "prec.dynamic"].map(
    (wrapper) =>
      blockCloseTarget.replace(
        'seq("FINALLY", $.body, $._end_keyword, optional("FINALLY"))',
        `${wrapper}(${wrapper === "prec" ? '"block", ' : wrapper === "prec.dynamic" ? "1, " : ""}seq("FINALLY", $.body, $._end_keyword)${wrapper === "alias" ? ", $.block" : ""})`,
      ),
  ),
  blockCloseTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-block-close\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-block-close", sharedBlockClose, {
    valid: [blockCloseSeed, { filename: "grammar/statements/finally.js", code }],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("shared-block-close", sharedBlockClose, {
  valid: [blockCloseSeed],
  invalid: [
    {
      filename: "grammar/statements/finally.js",
      code: blockCloseTarget,
      errors: [{ message: /body node and END delimiter repeat a fragment in first/ }],
    },
  ],
});
resetSharingCandidates();

const declarationSeed = {
  filename: "grammar/statements/event.js",
  code: 'export default () => ({first: ($) => seq($._define_keyword, optional($.modifiers), kw("EVENT"), $._event_body, $._terminator)});',
};
const declarationTarget =
  'export default () => ({second: ($) => seq($._define_keyword, kw("EVENT"), $._event_body, $._terminator)});';
for (const code of [
  declarationTarget.replace('kw("EVENT")', 'kw("EVENT", {offset: 3})'),
  declarationTarget.replace("$._event_body", "$._other_body"),
  declarationTarget.replace("$._event_body", "$.__private_body"),
  declarationTarget.replace("$._terminator", "$._no_error_terminator"),
  declarationTarget.replace('kw("EVENT"), $._event_body, $._terminator', "$._event_tail"),
  declarationTarget.replace('kw("EVENT")', "getKeyword()"),
  declarationTarget.replace(
    'seq($._define_keyword, kw("EVENT"), $._event_body, $._terminator)',
    'token(seq($._define_keyword, kw("EVENT"), $._event_body, $._terminator))',
  ),
  declarationTarget.replace(
    'seq($._define_keyword, kw("EVENT"), $._event_body, $._terminator)',
    'prec.right(seq($._define_keyword, kw("EVENT"), $._event_body, $._terminator))',
  ),
  declarationTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-declaration-tail\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-declaration-tail", sharedDeclarationTail, {
    valid: [declarationSeed, { filename: "grammar/statements/interface.js", code }],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("shared-declaration-tail", sharedDeclarationTail, {
  valid: [declarationSeed],
  invalid: [
    {
      filename: "grammar/statements/interface.js",
      code: declarationTarget,
      errors: [
        {
          message: /keyword, _event_body and terminator clause repeat a fragment in first/,
        },
      ],
    },
  ],
});
resetSharingCandidates();

const privatePrefixGrammar =
  'export default () => ({assign_statement: ($) => seq($.__assign_statement_prefix, $._terminator), __assign_statement_prefix: ($) => seq("ASSIGN", $.value)});';
new RuleTester().run("short-private-prefix", shortPrivatePrefix, {
  valid: [
    { filename: "grammar.js", code: privatePrefixGrammar },
    { filename: "grammar/core/common.js", code: privatePrefixGrammar },
    { filename: "grammar/statements/other.js", code: privatePrefixGrammar },
    {
      filename: "grammar/statements/assign.js",
      code: privatePrefixGrammar.replaceAll("__assign_statement_prefix", "__assign_prefix"),
    },
    {
      filename: "grammar/statements/assign.js",
      code: privatePrefixGrammar.replace(
        "__assign_statement_prefix:",
        "__assign_prefix: ($) => $.value, __assign_statement_prefix:",
      ),
    },
    {
      filename: "grammar/statements/assign.js",
      code: privatePrefixGrammar.replace("assign_statement:", "different_statement:"),
    },
    {
      filename: "grammar/statements/assign.js",
      code: privatePrefixGrammar.replace('seq("ASSIGN", $.value)', "choice($.a, $.b)"),
    },
    {
      filename: "grammar/statements/assign.js",
      code: privatePrefixGrammar.replace(
        "__assign_statement_prefix:",
        "other: ($) => alias($.value, $.__assign_statement_prefix), __assign_statement_prefix:",
      ),
    },
    {
      filename: "grammar/statements/assign.js",
      code: privatePrefixGrammar.replace(
        "__assign_statement_prefix:",
        "\n// oxlint-disable-next-line rule-to-test/short-private-prefix\n__assign_statement_prefix:",
      ),
    },
  ],
  invalid: [
    {
      filename: "grammar/statements/assign.js",
      code: privatePrefixGrammar,
      errors: [{ message: /__assign_statement_prefix repeats the statement role/ }],
    },
  ],
});

const statusSeed = {
  filename: "grammar/statements/close-stored-procedure.js",
  code: 'export default () => ({first: ($) => optional(seq(field("status_var", $._identifier_or_qualified_name), "=", kw("PROC-STATUS")))});',
};
const statusTarget =
  'export default () => ({second: ($) => seq("LOAD-RESULT-INTO", $.handle, optional(seq(field("status_var", $._identifier_or_qualified_name), "=", kw("PROC-STATUS"))))});';
for (const code of [
  statusTarget.replace('"status_var"', '"other"'),
  statusTarget.replace("$._identifier_or_qualified_name", "$.identifier"),
  statusTarget.replace("$._identifier_or_qualified_name", "$.__local"),
  statusTarget.replace('"="', '":"'),
  statusTarget.replace('kw("PROC-STATUS")', 'kw("PROC-HANDLE")'),
  statusTarget.replace('kw("PROC-STATUS")', 'kw("PROC-STATUS", {offset: 4})'),
  statusTarget.replace("optional(seq(", "token(seq("),
  statusTarget.replace("optional(seq(", "prec.right(seq("),
  statusTarget.replace('kw("PROC-STATUS")', "getValue($)"),
  statusTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-assignment-clause\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-assignment-clause", sharedAssignmentClause, {
    valid: [statusSeed, { filename: "grammar/statements/run-stored-procedure.js", code }],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("shared-assignment-clause", sharedAssignmentClause, {
  valid: [statusSeed],
  invalid: [
    {
      filename: "grammar/statements/run-stored-procedure.js",
      code: statusTarget,
      errors: [{ message: /status_var assignment clause repeats first/ }],
    },
  ],
});
resetSharingCandidates();

const delimiterSeed = {
  filename: "grammar/phrases/record.js",
  code: 'export default () => ({first: ($) => seq($.name, optional(seq("[", field("index", $._expression), "]")))});',
};
const delimiterTarget =
  'export default () => ({second: ($) => seq(field("array", $.identifier), "[", field("index", $._expression), "]")});';
for (const code of [
  delimiterTarget.replace('"index"', '"other"'),
  delimiterTarget.replace("$._expression", "$.number_literal"),
  delimiterTarget.replace("$._expression", "$.__local"),
  delimiterTarget.replace("$._expression", '$["_expression"]'),
  delimiterTarget.replace('"]"', '")"'),
  delimiterTarget.replace('"["', '"<"'),
  delimiterTarget.replace(
    'field("index", $._expression)',
    'field("index", optional($._expression))',
  ),
  delimiterTarget.replace('field("index", $._expression)', 'field("index", getValue($))'),
  delimiterTarget.replace(
    'seq(field("array", $.identifier), "[", field("index", $._expression), "]")',
    'seq(field("array", $.identifier), $._index_prefix, "]")',
  ),
  ...["token", "prec.right"].map((wrapper) =>
    delimiterTarget.replace(
      'seq(field("array", $.identifier), "[", field("index", $._expression), "]")',
      `${wrapper}(seq(field("array", $.identifier), "[", field("index", $._expression), "]"))`,
    ),
  ),
  delimiterTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-delimiter-field-prefix\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-delimiter-field-prefix", sharedDelimiterFieldPrefix, {
    valid: [delimiterSeed, { filename: "grammar/statements/display.js", code }],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("shared-delimiter-field-prefix", sharedDelimiterFieldPrefix, {
  valid: [delimiterSeed],
  invalid: [
    {
      filename: "grammar/statements/display.js",
      code: delimiterTarget,
      errors: [{ message: /delimited index field repeats a fragment in first/ }],
    },
  ],
});
resetSharingCandidates();

const valuedSeed = {
  filename: "grammar/statements/get-key-value.js",
  code: 'export default ({kw}) => ({first: ($) => seq(kw("GET-KEY-VALUE"), kw("SECTION"), field("section", $._expression), $.tail)});',
};
const valuedTarget =
  'export default ({kw}) => ({second: ($) => seq(kw("PUT-KEY-VALUE"), choice(seq(kw("SECTION"), field("section", $._expression), kw("KEY"), $.key), $.other))});';
for (const code of [
  valuedTarget.replace('"section"', '"different"'),
  valuedTarget.replace("$._expression", "$.identifier"),
  valuedTarget.replace("$._expression", "$.__local"),
  valuedTarget.replace("$._expression", '$["_expression"]'),
  valuedTarget.replace('kw("SECTION")', 'kw("SECTION", {offset: 3})'),
  valuedTarget.replace('kw("SECTION")', "kw(section)"),
  valuedTarget.replace(
    'field("section", $._expression)',
    'field("section", optional($._expression))',
  ),
  valuedTarget.replace('field("section", $._expression)', 'field("section", getValue($))'),
  ...["token", "prec.right", 'field.bind(null, "outer")'].map((wrapper) =>
    valuedTarget.replace(
      'seq(kw("SECTION"), field("section", $._expression), kw("KEY"), $.key)',
      `${wrapper}(seq(kw("SECTION"), field("section", $._expression), kw("KEY"), $.key))`,
    ),
  ),
  valuedTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-valued-fragment\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-valued-fragment", sharedValuedFragment, {
    valid: [valuedSeed, { filename: "grammar/statements/put-key-value.js", code }],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("shared-valued-fragment", sharedValuedFragment, {
  valid: [valuedSeed],
  invalid: [
    {
      filename: "grammar/statements/put-key-value.js",
      code: valuedTarget,
      errors: [{ message: /valued section fragment repeats first/ }],
    },
  ],
});
resetSharingCandidates();

const fieldSequenceGrammar =
  'export default () => ({root: ($) => field("else_branch", $.__else_clause), __else_clause: ($) => seq(token(/&ELSE/i), $.values)});';
new RuleTester().run("single-use-field-sequence", singleUseFieldSequence, {
  valid: [
    fieldSequenceGrammar.replace('field("else_branch", $.__else_clause)', "$.__else_clause"),
    fieldSequenceGrammar.replace(
      'field("else_branch", $.__else_clause)',
      "alias($.__else_clause, $.branch)",
    ),
    fieldSequenceGrammar.replace(
      'field("else_branch", $.__else_clause)',
      'alias(field("else_branch", $.__else_clause), $.branch)',
    ),
    fieldSequenceGrammar.replace(
      'field("else_branch", $.__else_clause)',
      'token(field("else_branch", $.__else_clause))',
    ),
    fieldSequenceGrammar.replace(
      'field("else_branch", $.__else_clause)',
      'prec.dynamic(1, field("else_branch", $.__else_clause))',
    ),
    fieldSequenceGrammar.replace("$.__else_clause)", '$["__else_clause"])'),
    fieldSequenceGrammar.replace("$.values", "$.__else_clause"),
    fieldSequenceGrammar.replace("$.values", "dynamic($)"),
    fieldSequenceGrammar.replace("__else_clause:", "other: ($) => $.__else_clause, __else_clause:"),
    fieldSequenceGrammar.replaceAll("__else_clause", "visible"),
    fieldSequenceGrammar.replaceAll("__else_clause", "__else_body"),
    fieldSequenceGrammar.replace(
      "__else_clause:",
      "\n// oxlint-disable-next-line rule-to-test/single-use-field-sequence\n__else_clause:",
    ),
    'export default grammar({inline: ($) => [$.__tail], rules: {root: ($) => field("x", $.__tail), __tail: ($) => seq("=", $.value)}});',
  ],
  invalid: [
    {
      code: fieldSequenceGrammar,
      errors: [{ message: /one local use inside the else_branch field/ }],
    },
    {
      code: fieldSequenceGrammar.replace(
        "seq(token(/&ELSE/i), $.values)",
        'seq(field("name", $.identifier), optional(field("alias", $.identifier)))',
      ),
      errors: [{ message: /one local use inside the else_branch field/ }],
    },
  ],
});

const inheritedFieldGrammar =
  'export default () => ({root: ($) => field("field", $.__item), __item: ($) => seq(field("field", $.identifier), optional($.format_phrase))});';
new RuleTester().run("redundant-inherited-field", redundantInheritedField, {
  valid: [
    inheritedFieldGrammar.replace('root: ($) => field("field", $.__item)', "root: ($) => $.__item"),
    inheritedFieldGrammar.replace(
      'root: ($) => field("field", $.__item)',
      'root: ($) => field("other", $.__item)',
    ),
    inheritedFieldGrammar.replace('field("field", $.identifier)', "$.identifier"),
    inheritedFieldGrammar.replace('field("field", $.identifier)', 'field("name", $.identifier)'),
    inheritedFieldGrammar.replace(
      'field("field", $.identifier)',
      'field("field", alias($.identifier, $.name))',
    ),
    inheritedFieldGrammar.replace("$.__item)", '$["__item"])'),
    inheritedFieldGrammar.replace("optional($.format_phrase)", "optional($.__item)"),
    inheritedFieldGrammar.replace("optional($.format_phrase)", "dynamic($)"),
    inheritedFieldGrammar.replaceAll("__item", "item"),
    inheritedFieldGrammar.replace("__item:", 'other: ($) => field("different", $.__item), __item:'),
    inheritedFieldGrammar.replace(
      'field("field", $.__item)',
      'alias(field("field", $.__item), $.item)',
    ),
    inheritedFieldGrammar.replace('field("field", $.__item)', 'token(field("field", $.__item))'),
    inheritedFieldGrammar.replace(
      "__item:",
      "\n// oxlint-disable-next-line rule-to-test/redundant-inherited-field\n__item:",
    ),
    'export default grammar({inline: ($) => [$.__item], rules: {root: ($) => field("field", $.__item), __item: ($) => seq(field("field", $.name), $.suffix)}});',
  ],
  invalid: [
    {
      code: inheritedFieldGrammar,
      errors: [
        {
          message: /Every local use of __item already applies the field field/,
        },
      ],
    },
    {
      code: inheritedFieldGrammar.replace(
        "__item:",
        'other: ($) => field("field", $.__item), __item:',
      ),
      errors: [{ message: /matching inner field annotation/ }],
    },
  ],
});

const fieldMarkerSeed = {
  filename: "grammar/phrases/format.js",
  code: 'export default ({kw}) => ({first: ($) => seq(kw("SIZE"), field("width", $.number_literal), $._by_keyword, field("height", $.number_literal))});',
};
const fieldMarkerTarget =
  'export default ({kw}) => ({second: ($) => seq(kw("IMAGE-SIZE"), field("width", $.number_literal), $._by_keyword, field("height", $.number_literal))});';
for (const code of [
  fieldMarkerTarget.replace('"width"', '"left"'),
  fieldMarkerTarget.replace("$.number_literal", "$._expression"),
  fieldMarkerTarget.replace("$.number_literal", "$.__local"),
  fieldMarkerTarget.replace("$.number_literal", '$["number_literal"]'),
  fieldMarkerTarget.replace("$._by_keyword", "$.__by_keyword"),
  fieldMarkerTarget.replace("$._by_keyword", "$._to_keyword"),
  fieldMarkerTarget.replace("$._by_keyword", 'kw("BY", options)'),
  fieldMarkerTarget.replace('field("height", $.number_literal)', "$.number_literal"),
  fieldMarkerTarget.replace(
    'seq(kw("IMAGE-SIZE"), field("width", $.number_literal), $._by_keyword, field("height", $.number_literal))',
    'prec.right(seq(kw("IMAGE-SIZE"), field("width", $.number_literal), $._by_keyword, field("height", $.number_literal)))',
  ),
  fieldMarkerTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-field-marker\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-field-marker", sharedFieldMarker, {
    valid: [fieldMarkerSeed, { filename: "grammar/phrases/image.js", code }],
    invalid: [],
  });
}
for (const code of [
  fieldMarkerTarget,
  fieldMarkerTarget.replace('field("height", $.number_literal)', 'field("other", $._expression)'),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-field-marker", sharedFieldMarker, {
    valid: [fieldMarkerSeed],
    invalid: [
      {
        filename: "grammar/phrases/image.js",
        code,
        errors: [{ message: /width-and-marker prefix repeats first/ }],
      },
    ],
  });
}
resetSharingCandidates();

const productSequence =
  'seq(kw("SEEK"), choice(kw("INPUT"), kw("OUTPUT"), $._stream_phrase), $._to_keyword, choice($._end_keyword, $._expression))';
const productGrammar = `export default ({kw}) => ({__seek_prefix: ($) => ${productSequence}});`;
new RuleTester().run("choice-product-extraction", choiceProductExtraction, {
  valid: [
    productGrammar.replace(
      'choice(kw("INPUT"), kw("OUTPUT"), $._stream_phrase)',
      "$.__seek_stream",
    ),
    productGrammar.replace(', kw("OUTPUT")', ""),
    productGrammar
      .replace("$._stream_phrase", 'kw("STREAM")')
      .replace("$._expression", 'kw("START")'),
    productGrammar.replace("$._stream_phrase", "getStream($)"),
    productGrammar.replace(
      "choice($._end_keyword, $._expression)",
      "optional(choice($._end_keyword, $._expression))",
    ),
    productGrammar.replace(
      "choice($._end_keyword, $._expression)",
      "choice($._end_keyword, optional($._expression))",
    ),
    productGrammar
      .replace("$._stream_phrase", "$.__seek_prefix")
      .replace("$._expression", "$.__seek_prefix"),
    ...["token", "prec.right", "prec.dynamic.bind(null, 1)"].map((wrapper) =>
      productGrammar.replace(productSequence, `${wrapper}(${productSequence})`),
    ),
    productGrammar.replace(productSequence, `alias(${productSequence}, $.seek)`),
    productGrammar.replace(productSequence, `field("body", ${productSequence})`),
    productGrammar.replace(
      "__seek_prefix:",
      "\n// oxlint-disable-next-line rule-to-test/choice-product-extraction\n__seek_prefix:",
    ),
    `const ordinary = ($) => ${productSequence};`,
  ],
  invalid: [
    {
      code: productGrammar,
      errors: [{ message: /2 independent choices form 6 combinations/ }],
    },
    {
      code: productGrammar.replace("$._to_keyword", 'choice(kw("TO"), kw("FROM"))'),
      errors: [{ message: /3 independent choices form 12 combinations/ }],
    },
  ],
});

const closingHoistGrammar =
  'export default () => ({a: ($) => optional(field("extent", $.__extent)), b: ($) => field("extent", $.__extent), __extent: ($) => seq("[", optional(choice($.number, $.name)), "]")});';
const aliasedClosingHoistGrammar =
  'export default () => ({call: ($) => seq($.name, alias($.__arguments, $.arguments)), __arguments: ($) => seq("(", $.argument, ",", alias($.__type_argument, $.argument), ")")});';
new RuleTester().run("closing-delimiter-hoist", closingDelimiterHoist, {
  valid: [
    aliasedClosingHoistGrammar.replace("alias($.__arguments, $.arguments)", "$.__arguments"),
    aliasedClosingHoistGrammar.replace(
      "alias($.__arguments, $.arguments)",
      "token(alias($.__arguments, $.arguments))",
    ),
    aliasedClosingHoistGrammar.replace(
      "alias($.__arguments, $.arguments)",
      "prec.dynamic(1, alias($.__arguments, $.arguments))",
    ),
    aliasedClosingHoistGrammar.replace(
      "alias($.__arguments, $.arguments)",
      'alias($.__arguments, "arguments")',
    ),
    aliasedClosingHoistGrammar.replace(
      "$.__arguments, $.arguments",
      '$["__arguments"], $.arguments',
    ),
    aliasedClosingHoistGrammar.replace("alias($.__type_argument, $.argument)", "getArgument($)"),
    aliasedClosingHoistGrammar.replace("$.__type_argument", "$.__arguments"),
    aliasedClosingHoistGrammar.replace(
      "alias($.__type_argument, $.argument)",
      'alias("TYPE", $.argument)',
    ),
    aliasedClosingHoistGrammar.replace('seq("(", $.argument', 'seq("[", $.argument'),
    aliasedClosingHoistGrammar.replace(
      "__arguments:",
      "\n// oxlint-disable-next-line rule-to-test/closing-delimiter-hoist\n__arguments:",
    ),
    aliasedClosingHoistGrammar.replace(
      "call:",
      "\n// oxlint-disable-next-line rule-to-test/closing-delimiter-hoist\ncall:",
    ),
    'export default grammar({inline: ($) => [$.__arguments], rules: {call: ($) => alias($.__arguments, $.arguments), __arguments: ($) => seq("(", $.argument, ")")}});',
    'export default () => ({a: ($) => alias($.__arguments, $.arguments), b: ($) => alias($.__arguments, $.arguments), __arguments: ($) => seq("(", $.argument, ")")});',
    'export default () => ({call: ($) => alias($.arguments, $.__arguments), __arguments: ($) => seq("(", $.argument, ")")});',
    closingHoistGrammar.replace('b: ($) => field("extent", $.__extent), ', ""),
    closingHoistGrammar.replace(
      'b: ($) => field("extent", $.__extent)',
      "b: ($) => alias($.__extent, $.extent)",
    ),
    closingHoistGrammar.replace(
      'b: ($) => field("extent", $.__extent)',
      "b: ($) => token($.__extent)",
    ),
    closingHoistGrammar.replace(
      'b: ($) => field("extent", $.__extent)',
      "b: ($) => prec.dynamic(1, $.__extent)",
    ),
    closingHoistGrammar.replace("$.__extent)", '$["__extent"])'),
    closingHoistGrammar.replace("$.name", "$.__extent"),
    closingHoistGrammar.replace("$.name", "getName($)"),
    closingHoistGrammar.replace('"]")', '")")'),
    closingHoistGrammar.replaceAll("__extent", "extent"),
    closingHoistGrammar.replaceAll("__extent", "__extent_body"),
    closingHoistGrammar.replace(
      "__extent:",
      "\n// oxlint-disable-next-line rule-to-test/closing-delimiter-hoist\n__extent:",
    ),
    'export default grammar({inline: ($) => [$.__extent], rules: {a: ($) => $.__extent, b: ($) => $.__extent, __extent: ($) => seq("[", $.n, "]")}});',
  ],
  invalid: [
    {
      code: aliasedClosingHoistGrammar,
      errors: [
        {
          message:
            /one aliased local use.*keeping the closing delimiter in __arguments and the alias at its caller/,
        },
      ],
    },
    {
      code: aliasedClosingHoistGrammar.replace(
        "alias($.__arguments, $.arguments)",
        'prec.right(optional(field("parameters", alias($.__arguments, $.arguments))))',
      ),
      errors: [{ message: /one aliased local use/ }],
    },
    {
      code: aliasedClosingHoistGrammar.replace(
        'seq("(", $.argument, ",", alias($.__type_argument, $.argument), ")")',
        'seq("[", optional(field("value", choice($.name, alias($.__item, $.item)))), "]")',
      ),
      errors: [{ message: /one aliased local use/ }],
    },
    {
      code: closingHoistGrammar,
      errors: [{ message: /complete delimited value at 2 local uses/ }],
    },
    {
      code: closingHoistGrammar.replace(
        "optional(choice($.number, $.name))",
        'field("size", $.number)',
      ),
      errors: [{ message: /closing delimiter at each caller/ }],
    },
  ],
});

const forwardedAliasSeed = {
  filename: "grammar.js",
  code: "export default grammar({rules: {include_statement: ($) => $.__include, include_file_reference: ($) => $.__include}});",
};
const forwardedAliasTarget =
  "export default () => ({case_body: ($) => prec.right(choice($.branch, alias($.include_statement, $.include_file_reference)))});";
for (const code of [
  forwardedAliasTarget.replace("$.include_statement", "$.missing"),
  forwardedAliasTarget.replace("$.include_file_reference", "$.different"),
  forwardedAliasTarget.replace("$.include_statement", '$["include_statement"]'),
  forwardedAliasTarget.replace("$.include_file_reference", '"include"'),
  forwardedAliasTarget.replace(
    "alias($.include_statement, $.include_file_reference)",
    "$.include_file_reference",
  ),
  forwardedAliasTarget.replace(
    "alias($.include_statement, $.include_file_reference)",
    "token(alias($.include_statement, $.include_file_reference))",
  ),
  forwardedAliasTarget.replace("prec.right", "prec.dynamic.bind(null, 1)"),
  forwardedAliasTarget.replace(
    "case_body:",
    "\n// oxlint-disable-next-line rule-to-test/forwarded-alias-reuse\ncase_body:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("forwarded-alias-reuse", forwardedAliasReuse, {
    valid: [forwardedAliasSeed, { filename: "grammar/statements/case.js", code }],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("forwarded-alias-reuse", forwardedAliasReuse, {
  valid: [forwardedAliasSeed],
  invalid: [
    {
      filename: "grammar/statements/case.js",
      code: forwardedAliasTarget,
      errors: [{ message: /both forward to __include/ }],
    },
  ],
});
for (const source of [
  'export default () => ({a: ($) => $.__x, a: ($) => seq("X", $.value), b: ($) => $.__x, use: ($) => alias($.a, $.b)});',
  "export default () => ({a: ($) => $.visible, b: ($) => $.visible, use: ($) => alias($.a, $.b)});",

  "export default () => ({a: ($) => $.__x, b: ($) => $.__y, use: ($) => alias($.a, $.b)});",
  "export default () => ({a: ($) => prec.right($.__x), b: ($) => $.__x, use: ($) => alias($.a, $.b)});",
  "export default () => ({a: ($) => $.__x, b: ($) => $.visible, use: ($) => alias($.a, $.b)});",
]) {
  resetSharingCandidates();
  new RuleTester().run("forwarded-alias-reuse", forwardedAliasReuse, {
    valid: [source],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("forwarded-alias-reuse", forwardedAliasReuse, {
  valid: [],
  invalid: [
    {
      code: "export default () => ({a: ($) => $.__x, b: ($) => $.__x, use: ($) => alias($.a, $.b)});",
      errors: [{ message: /using \$\.b directly/ }],
    },
  ],
});
resetSharingCandidates();

resetSharingCandidates();
new RuleTester().run("forwarded-alias-reuse", forwardedAliasReuse, {
  valid: [
    {
      filename: "grammar/a.js",
      code: "export default () => ({a: ($) => $.__x});",
    },
    {
      filename: "grammar/b.js",
      code: "export default () => ({b: ($) => $.__x});",
    },
    {
      filename: "grammar/use.js",
      code: "export default () => ({use: ($) => alias($.a, $.b)});",
    },
  ],
  invalid: [],
});
resetSharingCandidates();

const recursiveItemGrammar =
  'export default () => ({_pairs: ($) => seq($._pair, optional(seq(",", $._pairs))), _pair: ($) => seq(field("label", $.expression), ",", field("value", $.expression))});';
new RuleTester().run("recursive-item-inline", recursiveItemInline, {
  valid: [
    recursiveItemGrammar.replace("seq($._pair,", "seq(alias($._pair, $.pair),"),
    recursiveItemGrammar.replace("seq($._pair,", 'seq(field("item", $._pair),'),
    recursiveItemGrammar.replace("seq($._pair,", 'seq($["_pair"],'),
    recursiveItemGrammar.replaceAll("_pairs", "pairs"),
    recursiveItemGrammar.replace("_pair:", "another: ($) => $._pair, _pair:"),
    recursiveItemGrammar.replace('optional(seq(",", $._pairs))', 'optional(seq(";", $._pairs))'),
    recursiveItemGrammar.replace('optional(seq(",", $._pairs))', 'optional(seq(",", $._other))'),
    recursiveItemGrammar.replace("$.expression", "getValue($)"),
    recursiveItemGrammar.replace(
      'field("label", $.expression), ",", field("value", $.expression)',
      '$.expression, ",", $.expression',
    ),
    recursiveItemGrammar.replace(
      "_pair:",
      "\n// oxlint-disable-next-line rule-to-test/recursive-item-inline\n_pair:",
    ),
    'export default grammar({inline: ($) => [$._pair], rules: {_pairs: ($) => seq($._pair, optional(seq(",", $._pairs))), _pair: ($) => seq(field("label", $.x), ",", field("value", $.x))}});',
  ],
  invalid: [
    {
      code: recursiveItemGrammar,
      errors: [{ message: /item of the hidden recursive list _pairs/ }],
    },
    {
      code: recursiveItemGrammar.replaceAll("_pair", "__pair"),
      errors: [{ message: /keeping the comma continuation unchanged/ }],
    },
  ],
});

const leftRecursiveListGrammar =
  'export default () => ({__records: ($) => seq($.__record, repeat(seq(",", $.__record)))});';
new RuleTester().run("left-recursive-list", leftRecursiveList, {
  valid: [
    leftRecursiveListGrammar.replace("__records:", "records:"),
    leftRecursiveListGrammar.replace("repeat(", "repeat1("),
    leftRecursiveListGrammar.replace('seq(",", $.__record)', 'seq(";", $.__record)'),
    leftRecursiveListGrammar.replace('seq(",", $.__record)', 'seq(",", $.__other)'),
    leftRecursiveListGrammar.replaceAll("$.__record", '$["__record"]'),
    leftRecursiveListGrammar.replaceAll("$.__record", "$.__records"),
    leftRecursiveListGrammar.replaceAll("$.__record", 'kw("FLAG")'),
    leftRecursiveListGrammar.replace(
      'seq($.__record, repeat(seq(",", $.__record)))',
      'prec.right(seq($.__record, repeat(seq(",", $.__record))))',
    ),
    leftRecursiveListGrammar.replace(
      "__records:",
      "\n// oxlint-disable-next-line rule-to-test/left-recursive-list\n__records:",
    ),
    'export default grammar({inline: ($) => [$.__records], rules: {__records: ($) => seq($.record, repeat(seq(",", $.record)))}});',
    'export default () => ({__records: ($) => seq(field("first", $.record), repeat(seq(",", field("next", $.record))))});',
  ],
  invalid: [
    {
      code: leftRecursiveListGrammar,
      errors: [{ message: /hidden left-recursive sequence/ }],
    },
    {
      code: leftRecursiveListGrammar.replaceAll("$.__record", 'field("record", $.record)'),
      errors: [{ message: /one-item minimum/ }],
    },
    {
      code: leftRecursiveListGrammar.replaceAll("$.__record", "alias($.__entry, $.record)"),
      errors: [{ message: /fields, aliases and order/ }],
    },
  ],
});

const repeatedSignatureSeed = {
  filename: "grammar/statements/interface.js",
  code: 'export default ({kw}) => ({first: ($) => seq(kw("METHOD"), repeat($._modifiers), $._method_signature)});',
};
const repeatedSignatureTarget =
  'export default ({kw}) => ({second: ($) => seq(kw("METHOD"), kw("ABSTRACT"), repeat($._modifiers), $._method_signature, $._terminator)});';
for (const code of [
  repeatedSignatureTarget.replace("$._modifiers", "$._other_modifiers"),
  repeatedSignatureTarget.replace("$._modifiers", "$.__modifiers"),
  repeatedSignatureTarget.replace("$._modifiers", '$["_modifiers"]'),
  repeatedSignatureTarget.replace("$._method_signature", "$._other_signature"),
  repeatedSignatureTarget.replace("$._method_signature", "$.__method_signature"),
  repeatedSignatureTarget.replace("$._method_signature", "$.method_signature"),
  repeatedSignatureTarget.replace("$._method_signature", "$._end_keyword"),
  repeatedSignatureTarget.replace("repeat(", "repeat1("),
  repeatedSignatureTarget.replace("$._modifiers", "getModifiers($)"),
  repeatedSignatureTarget.replace(
    'seq(kw("METHOD"), kw("ABSTRACT"), repeat($._modifiers), $._method_signature, $._terminator)',
    'prec.right(seq(kw("METHOD"), kw("ABSTRACT"), repeat($._modifiers), $._method_signature, $._terminator))',
  ),
  repeatedSignatureTarget.replace(
    "second:",
    "\n// oxlint-disable-next-line rule-to-test/shared-repeated-signature\nsecond:",
  ),
]) {
  resetSharingCandidates();
  new RuleTester().run("shared-repeated-signature", sharedRepeatedSignature, {
    valid: [repeatedSignatureSeed, { filename: "grammar/statements/class.js", code }],
    invalid: [],
  });
}
resetSharingCandidates();
new RuleTester().run("shared-repeated-signature", sharedRepeatedSignature, {
  valid: [repeatedSignatureSeed],
  invalid: [
    {
      filename: "grammar/statements/class.js",
      code: repeatedSignatureTarget,
      errors: [{ message: /signature also appear in first/ }],
    },
  ],
});
resetSharingCandidates();
new RuleTester().run("shared-repeated-signature", sharedRepeatedSignature, {
  valid: [],
  invalid: [
    {
      code: 'export default ({kw}) => ({first: ($) => seq(kw("METHOD"), repeat($._modifiers), $._method_signature), second: ($) => seq(kw("ABSTRACT"), repeat($._modifiers), $._method_signature)});',
      errors: [{ message: /required-field metadata/ }],
    },
  ],
});
resetSharingCandidates();

const inlineKeywordPreviousIt = RuleTester.it;
RuleTester.it = (_name, run) => {
  resetSharingCandidates();
  run();
};
new RuleTester().run("inline-keyword-owner", inlineKeywordOwner, {
  valid: [
    `export default () => ({ first: ($) => seq(kw("PROCEDURE", {offset: 4}), $.name) });`,
    `export default () => ({ first: ($) => seq(kw("PROCEDURE", {offset: 4}), kw("PROCEDURE", {offset: 5})) });`,
    `export default () => ({ first: ($) => seq(kw("PROCEDURE", {alias: "PROC"}), kw("PROCEDURE")) });`,
    `export default grammar({ inline: ($) => [$._procedure_keyword], rules: { _procedure_keyword: ($) => kw("PROCEDURE", {offset: 4}), first: ($) => seq($._procedure_keyword, alias($._procedure_keyword, $.identifier)) } });`,
    `export default () => ({ first: ($) => seq(kw("PROCEDURE"), kw("PROCEDURE")), _procedure_keyword: ($) => kw("PROCEDURE") });`,
    `const unrelated = { first: ($) => seq(kw("PROCEDURE"), kw("PROCEDURE")) };`,
    `export default () => ({ first: ($) => token(seq(kw("PROCEDURE"), kw("PROCEDURE"))) });`,
    `export default () => ({ first: ($) => seq(
      // oxlint-disable-next-line rule-to-test/inline-keyword-owner
      kw("PROCEDURE"),
      kw("PROCEDURE"), kw("PROCEDURE")),
    });`,
  ],
  invalid: [
    {
      name: "one diagnostic for three exact calls including an outer alias",
      code: `export default () => ({ first: ($) => seq(kw("PROCEDURE", {offset: 4}), alias(kw("PROCEDURE", {offset: 4}), $.identifier), optional(kw("PROCEDURE", {offset: 4}))) });`,
      errors: [{ message: /exact "PROCEDURE" keyword call repeats/ }],
    },
  ],
});
RuleTester.it = (_name, run) => run();
resetSharingCandidates();
new RuleTester().run("inline-keyword-owner across files", inlineKeywordOwner, {
  valid: [
    {
      filename: "grammar/statements/delete.js",
      code: `export default () => ({ first: ($) => seq(kw("PROCEDURE", {offset: 4}), $.handle) });`,
    },
  ],
  invalid: [
    {
      filename: "grammar/statements/procedure.js",
      code: `export default () => ({ second: ($) => seq(kw("PROCEDURE", {offset: 4}), $.name) });`,
      errors: [
        {
          message: /exact "PROCEDURE" keyword call repeats first in delete\.js/,
        },
      ],
    },
  ],
});
resetSharingCandidates();
new RuleTester().run("inline-keyword-owner", inlineKeywordOwner, {
  valid: [
    {
      filename: "grammar/statements/delete.js",
      code: `export default () => ({ first: ($) => seq(
        // oxlint-disable-next-line rule-to-test/inline-keyword-owner
        kw("PROCEDURE"), $.handle) });`,
    },
    {
      filename: "grammar/statements/procedure.js",
      code: `export default () => ({ second: ($) => seq(kw("PROCEDURE"), kw("PROCEDURE")) });`,
    },
  ],
  invalid: [],
});
RuleTester.it = inlineKeywordPreviousIt;
resetSharingCandidates();

new RuleTester().run("multi-use-private-choice-inline", multiUsePrivateChoiceInline, {
  valid: [
    `export default () => ({ __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => $.__name });`,
    `export default () => ({ _name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq($._name, $._name) });`,
    `export default () => ({ name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq($.name, $.name) });`,
    `export default () => ({ __name: ($) => choice($.identifier, $.__name), first: ($) => seq($.__name, $.__name) });`,
    `export default () => ({ __name: ($) => choice($.identifier, seq("(", $.identifier, ")")), first: ($) => seq($.__name, $.__name) });`,
    `export default () => ({ __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq(alias($.__name, $.name), $.__name) });`,
    `export default () => ({ __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq(token($.__name), $.__name) });`,
    `export default () => ({ __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq(token.immediate($.__name), $.__name) });`,
    `export default () => ({ __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq(prec.dynamic(1, $.__name), $.__name) });`,
    `export default () => ({ __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq($["__name"], $.__name) });`,
    `export default grammar({ inline: ($) => [$.__name], rules: { __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq($.__name, $.__name) } });`,
    `export default grammar({ conflicts: ($) => [[$.__name, $.other]], rules: { __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq($.__name, $.__name) } });`,
    `export default grammar({ precedences: ($) => [[$.__name, $.other]], rules: { __name: ($) => choice($.identifier, $.preprocessor_name), first: ($) => seq($.__name, $.__name) } });`,
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/multi-use-private-choice-inline
      __name: ($) => choice($.identifier, $.preprocessor_name),
      first: ($) => seq($.__name, $.__name),
    });`,
  ],
  invalid: [
    {
      name: "widget names used under different fields",
      code: `export default () => ({ __sample_name: ($) => choice($.identifier, $.preprocessor_name), frame: ($) => field("frame", $.__sample_name), browse: ($) => optional(field("browse", $.__sample_name)) });`,
      errors: [{ message: /__sample_name has 2 unaliased local uses/ }],
    },
    {
      name: "multiple uses in one core grammar rule",
      code: `export default grammar({ rules: { __name: ($) => choice($.identifier, $.preprocessor_name), names: ($) => seq($.__name, ",", $.__name) } });`,
      errors: [{ message: /__name has 2 unaliased local uses/ }],
    },
  ],
});

const inlineFixture = mkdtempSync(join(tmpdir(), "abl-inline-lint-"));
try {
  writeFileSync(
    join(inlineFixture, "grammar.js"),
    `export default grammar({
    inline: ($) => [
      $.__already_inline,
      // $.__commented_candidate,
      "not metadata: $.__string_candidate",
    ],
    rules: {},
  });`,
  );
  const privateChoice = (name) =>
    `export default () => ({ ${name}: ($) => choice($.identifier, $.preprocessor_name), names: ($) => seq($.${name}, $.${name}) });`;
  new RuleTester().run(
    "multi-use-private-choice-inline cross-file metadata",
    multiUsePrivateChoiceInline,
    {
      valid: [
        {
          cwd: inlineFixture,
          filename: join(inlineFixture, "grammar", "names.js"),
          code: privateChoice("__already_inline"),
        },
      ],
      invalid: ["__not_inline", "__commented_candidate", "__string_candidate"].map((name) => ({
        cwd: inlineFixture,
        filename: join(inlineFixture, "grammar", "names.js"),
        code: privateChoice(name),
        errors: [{ message: new RegExp(`${name} has 2 unaliased local uses`) }],
      })),
    },
  );
} finally {
  rmSync(inlineFixture, { recursive: true, force: true });
}

console.log("✓ Optimizer lint plugin tests passed successfully");

const optionalTailChoice = (head = "$.head", tail = "$.tail") =>
  `choice(seq(${head}, optional(${tail})), ${tail})`;
const optionalTailGrammar = (body, use = "optional($.__options)") =>
  `export default () => ({ statement: ($) => seq("START", ${use}, "."), __options: ($) => ${body} });`;
new RuleTester().run("optional-tail-choice-collapse", optionalTailChoiceCollapse, {
  valid: [
    `export default () => ({ statement: ($) => seq("START", optional($.head), optional($.tail), ".") });`,
    optionalTailGrammar(optionalTailChoice(), "$.__options"),
    optionalTailGrammar(optionalTailChoice(), "alias(optional($.__options), $.options)"),
    optionalTailGrammar(optionalTailChoice(), 'field("options", optional($.__options))'),
    optionalTailGrammar(optionalTailChoice(), "token(optional($.__options))"),
    optionalTailGrammar(optionalTailChoice(), "prec.right(seq(optional($.__options)))"),
    optionalTailGrammar(optionalTailChoice(), 'optional($["__options"])'),
    optionalTailGrammar(optionalTailChoice(), "choice(optional($.__options), $.other)"),
    optionalTailGrammar(optionalTailChoice(), "seq(optional($.__options), optional($.__options))"),
    optionalTailGrammar("prec.right(choice(seq($.head, optional($.tail)), $.tail))"),
    optionalTailGrammar("choice(seq($.head, optional($.tail)), $.different)"),
    optionalTailGrammar("choice(seq(optional($.head), optional($.tail)), $.tail)"),
    optionalTailGrammar("choice(seq($.head, optional($.tail)), optional($.tail))"),
    optionalTailGrammar("choice(seq($.head, $.tail), $.tail)"),
    optionalTailGrammar("choice(seq($.head, optional($.tail)), $.tail, $.other)"),
    optionalTailGrammar(optionalTailChoice("$.__options")),
    optionalTailGrammar(optionalTailChoice("prec.dynamic(1, $.head)")),
    optionalTailGrammar(optionalTailChoice('token("HEAD")')),
    optionalTailGrammar(optionalTailChoice()).replaceAll("__options", "options"),
    `export default grammar({ conflicts: ($) => [[$.__options]], rules: { statement: ($) => seq("START", optional($.__options), "."), __options: ($) => ${optionalTailChoice()} } });`,
    `export default () => ({ statement: ($) => seq("START", optional($.__options), "."),
      // oxlint-disable-next-line rule-to-test/optional-tail-choice-collapse
      __options: ($) => ${optionalTailChoice()} });`,
    `export default () => ({ statement: ($) => seq("START",
      // oxlint-disable-next-line rule-to-test/optional-tail-choice-collapse
      optional($.__options), "."), __options: ($) => ${optionalTailChoice()} });`,
  ],
  invalid: [
    {
      code: optionalTailGrammar(optionalTailChoice()),
      errors: [{ message: /only local use is optional/ }],
    },
    {
      name: "MESSAGE AS or LIKE before formatting",
      code: optionalTailGrammar(
        optionalTailChoice(
          'choice($._as_type_name_phrase, seq($._like_keyword, field("like", $._identifier_or_qualified_name)))',
          "$.__after_type",
        ),
      ),
      errors: [{ message: /ordered optional head and optional tail/ }],
    },
    {
      name: "preserve aliased phrase boundaries",
      code: optionalTailGrammar(
        optionalTailChoice(
          "alias($.__in_phrase, $.in_phrase)",
          "alias($.__tail_phrase, $.tail_phrase)",
        ),
      ),
      errors: [{ message: /Preserve fields, aliases/ }],
    },
    {
      name: "field-bearing prefix",
      code: optionalTailGrammar(optionalTailChoice('field("head", $.head)')),
      errors: [{ message: /both-present order/ }],
    },
  ],
});

const optionalChoiceSiblingFixture = ({
  head = 'alias(kw("SEALED"), $.sealed)',
  tail = "$._route",
  standalone = tail,
  use = `optional(choice($.__parcel_options, ${standalone}))`,
  caller = `choice("cancel", seq("send", $.parcel, ${use}))`,
  extraRules = "",
} = {}) => `
  parcel_command: ($) => ${caller},
  __parcel_options: ($) => seq(${head}, optional(${tail})),
  ${extraRules}
`;
const modularOptionalChoiceSibling = (options) =>
  `export default ({ kw }) => ({${optionalChoiceSiblingFixture(options)}});`;
const siblingDiagnostic = {
  message:
    /__parcel_options is the head-plus-optional-tail branch.*ordered optional head and optional tail and removing __parcel_options/,
};
new RuleTester().run("optional-tail-choice-collapse", optionalTailChoiceCollapse, {
  valid: [
    modularOptionalChoiceSibling().replaceAll("__parcel_options", "parcel_options"),
    modularOptionalChoiceSibling({ standalone: "$._different_route" }),
    modularOptionalChoiceSibling({ tail: 'field("route", $._route)', standalone: "$._route" }),
    modularOptionalChoiceSibling({
      tail: "alias($._route, $.route)",
      standalone: "alias($._route, $.destination)",
    }),
    modularOptionalChoiceSibling({ head: 'alias(kw("SEALED", settings), $.sealed)' }),
    modularOptionalChoiceSibling({ head: 'alias(kw("SEALED", { offset: 0 }), $.sealed)' }),
    modularOptionalChoiceSibling({ head: 'field("label", optional($.label))' }),
    modularOptionalChoiceSibling({ tail: "alias(optional($._route), $.route)" }),
    modularOptionalChoiceSibling({
      extraRules: '_route: ($) => field("path", optional($.place)),',
    }),
    modularOptionalChoiceSibling({
      extraRules: 'other: ($) => $["__parcel_options"],',
    }),
    modularOptionalChoiceSibling({ extraRules: "other: ($) => $[name]," }),
    ...[
      "choice($.__parcel_options, $._route)",
      "optional(choice($._route, $.__parcel_options))",
      "optional(choice(alias($.__parcel_options, $.options), $._route))",
      "optional(choice($.__parcel_options, $._route, $.label))",
      'field("options", optional(choice($.__parcel_options, $._route)))',
    ].map((use) => modularOptionalChoiceSibling({ use })),
    ...[
      `alias(seq("send", optional(choice($.__parcel_options, $._route))), $.parcel)`,
      `prec.right(seq("send", optional(choice($.__parcel_options, $._route))))`,
      `custom(seq("send", optional(choice($.__parcel_options, $._route))))`,
    ].map((caller) => modularOptionalChoiceSibling({ caller })),
    ...["externals", "inline", "conflicts", "precedences"].map(
      (key) =>
        `export default grammar({ ${key}: ($) => [$.__parcel_options], rules: {${optionalChoiceSiblingFixture()}} });`,
    ),
    ...[
      "parcel_command:",
      "__parcel_options:",
      "optional(choice(",
      "choice($.__parcel_options",
    ].map((start) =>
      modularOptionalChoiceSibling().replace(
        start,
        `\n// oxlint-disable-next-line rule-to-test/optional-tail-choice-collapse\n${start}`,
      ),
    ),
  ],
  invalid: [
    {
      name: "hidden head with static keyword alias in a modular grammar",
      code: modularOptionalChoiceSibling(),
      errors: [siblingDiagnostic],
    },
    {
      name: "the same field and alias wrap both tails in a standalone grammar",
      code: `export default grammar({ rules: {${optionalChoiceSiblingFixture({
        head: 'field("label", $.label)',
        tail: 'field("route", alias($._route, $.route))',
      })}} });`,
      errors: [siblingDiagnostic],
    },
  ],
});

const optionalChoiceSiblingDirectory = mkdtempSync(join(tmpdir(), "abl-optional-sibling-"));
try {
  mkdirSync(join(optionalChoiceSiblingDirectory, "grammar"));
  writeFileSync(
    join(optionalChoiceSiblingDirectory, "grammar.js"),
    `export default grammar({ externals: ($) => [$.__external_options], rules: {} });`,
  );
  writeFileSync(
    join(optionalChoiceSiblingDirectory, "grammar", "routing.js"),
    `export default () => ({ route: ($) => $["__routing_options"] });`,
  );
  const siblingFile = (name) => ({
    cwd: optionalChoiceSiblingDirectory,
    filename: join(optionalChoiceSiblingDirectory, "grammar", "parcel.js"),
    code: modularOptionalChoiceSibling().replaceAll("__parcel_options", name),
  });
  new RuleTester().run(
    "optional-tail-choice-collapse cross-file sibling",
    optionalTailChoiceCollapse,
    {
      valid: [siblingFile("__external_options"), siblingFile("__routing_options")],
      invalid: [{ ...siblingFile("__parcel_options"), errors: [siblingDiagnostic] }],
    },
  );
} finally {
  rmSync(optionalChoiceSiblingDirectory, { recursive: true, force: true });
}

const sharedCategoryName = "_identifier_or_qualified_name";
const sharedCategoryRule = (
  body = "choice($.identifier, $.qualified_name)",
  name = sharedCategoryName,
) => `export default () => ({ ${name}: ($) => ${body} });`;
new RuleTester().run("short-shared-category-name", shortSharedCategoryName, {
  valid: [
    sharedCategoryRule(undefined, "_qualified_identifier"),
    sharedCategoryRule(undefined, "_name_or_value"),
    sharedCategoryRule(undefined, "identifier_or_qualified_name"),
    sharedCategoryRule(undefined, "__identifier_or_qualified_name"),
    sharedCategoryRule("token(choice($.identifier, $.qualified_name))"),
    sharedCategoryRule("prec.right(choice($.identifier, $.qualified_name))"),
    sharedCategoryRule("choice($.identifier)"),
    sharedCategoryRule("choice($.identifier, $._identifier_or_qualified_name)"),
    sharedCategoryRule("choice($.identifier, alias($._identifier_or_qualified_name, $.name))"),
    sharedCategoryRule('choice($.identifier, "NAME")'),
    sharedCategoryRule("choice($.identifier, alias(token(/name/), $.name))"),
    sharedCategoryRule('choice($.identifier, field("name", $.qualified_name))'),
    sharedCategoryRule("choice($.identifier, ...names)"),
    sharedCategoryRule("choice($.identifier, $[kind])"),
    sharedCategoryRule(undefined, '["_identifier_or_qualified_name"]'),
    `export default () => ({
      ${sharedCategoryName}: ($) => choice($.identifier, $.qualified_name),
      root: ($) => alias($.name, $._identifier_or_qualified_name),
    });`,
    `export default () => ({
      ${sharedCategoryName}: ($) => choice($.identifier, $.qualified_name),
      root: ($) => alias($.name, $["_identifier_or_qualified_name"]),
    });`,
    ...["externals", "supertypes", "word"].map(
      (metadata) =>
        `export default grammar({ ${metadata}: ($) => [$._identifier_or_qualified_name],
        rules: { ${sharedCategoryName}: ($) => choice($.identifier, $.qualified_name) } });`,
    ),
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/short-shared-category-name
      ${sharedCategoryName}: ($) => choice($.identifier, $.qualified_name),
    });`,
  ],
  invalid: [
    {
      name: "shared optionally qualified identifier category",
      code: sharedCategoryRule(),
      errors: [{ message: /concise semantic category name/ }],
    },
    {
      name: "retain explicit keyword aliases in the body",
      code: sharedCategoryRule(
        "choice($.macro_concatenated_name, $.identifier, $.qualified_name, alias($._procedure_keyword, $.identifier), alias($._kw_interface, $.identifier))",
      ),
      errors: [{ message: /retain the exact rule body/ }],
    },
    {
      name: "other verbose shared symbol categories",
      code: sharedCategoryRule(
        "choice($.identifier, $.array_access)",
        "_identifier_or_array_access",
      ),
      errors: [{ message: /not parser counts or runtime/ }],
    },
    {
      name: "inline and conflict metadata must be updated with references",
      code: `export default grammar({ inline: ($) => [$._identifier_or_qualified_name], conflicts: ($) => [[$._identifier_or_qualified_name, $.other]], rules: { ${sharedCategoryName}: ($) => choice($.identifier, $.qualified_name) } });`,
      errors: [{ message: /Update all references and metadata/ }],
    },
  ],
});

const keywordHelperRule = (name = "_procedure_keyword", body = 'kw("PROCEDURE", { offset: 4 })') =>
  `export default () => ({ ${name}: ($) => ${body} });`;
new RuleTester().run("short-keyword-helper-name", shortKeywordHelperName, {
  valid: [
    keywordHelperRule("_kw_procedure"),
    keywordHelperRule("procedure_keyword"),
    keywordHelperRule("__procedure_keyword"),
    keywordHelperRule("_other_keyword"),
    keywordHelperRule('["_procedure_keyword"]'),
    keywordHelperRule(undefined, "token(/PROCEDURE/i)"),
    keywordHelperRule(undefined, 'choice(kw("PROCEDURE"), kw("PROC"))'),
    keywordHelperRule(undefined, 'prec(1, kw("PROCEDURE"))'),
    keywordHelperRule(undefined, "kw(word)"),
    keywordHelperRule(undefined, 'kw("PROCEDURE", options)'),
    keywordHelperRule(undefined, 'kw("PROCEDURE", {}, extra)'),
    keywordHelperRule(undefined, "kw()"),
    `export default () => ({ _procedure_keyword: ($) => kw("PROCEDURE"), _kw_procedure: ($) => kw("PROCEDURE") });`,
    `export default () => ({ _procedure_keyword: ($) => kw("PROCEDURE"), root: ($) => alias($.name, $._procedure_keyword) });`,
    `export default () => ({ _procedure_keyword: ($) => kw("PROCEDURE"), root: ($) => alias($.name, $["_procedure_keyword"]) });`,
    ...["externals", "supertypes", "word"].map(
      (key) =>
        `export default grammar({ ${key}: ($) => [$._procedure_keyword], rules: { _procedure_keyword: ($) => kw("PROCEDURE") } });`,
    ),
    `export default () => ({
      // oxlint-disable-next-line rule-to-test/short-keyword-helper-name
      _procedure_keyword: ($) => kw("PROCEDURE"),
    });`,
  ],
  invalid: [
    { code: keywordHelperRule(), errors: [{ message: /_kw_procedure/ }] },
    {
      code: keywordHelperRule("_new_keyword", 'kw("NEW")'),
      errors: [{ message: /Preserve the exact kw call/ }],
    },
    {
      code: keywordHelperRule("_no_error_keyword", 'kw("NO-ERROR", { alias: "ERROR" })'),
      errors: [{ message: /_kw_no_error/ }],
    },
    {
      code: `export default grammar({ inline: ($) => [$._procedure_keyword], conflicts: ($) => [[$._procedure_keyword, $.name]], rules: { _procedure_keyword: ($) => kw("PROCEDURE"), root: ($) => alias($._procedure_keyword, $.identifier) } });`,
      errors: [{ message: /update all references and metadata/ }],
    },
  ],
});

const originalAsLikeChoice = `choice(
  seq($._kw_as, $._class_type),
  // oxlint-disable-next-line tree-sitter-optimize/shared-sequence
  seq($._kw_like, field("like", $._qualified_identifier)),
)`;
const clauseBoundaryFixture = (
  body = originalAsLikeChoice,
  name = "_as_like",
  inline = true,
  metadata = "",
  extra = "",
) =>
  `export default grammar({ inline: ($) => [${inline ? `$.${name}` : ""}], ${metadata} rules: { ${name}: ($) => ${body}, ${extra} } });`;
new RuleTester().run("inline-clause-choice-boundary", inlineClauseChoiceBoundary, {
  valid: [
    clauseBoundaryFixture(undefined, undefined, false),
    clauseBoundaryFixture(undefined, "as_like"),
    clauseBoundaryFixture(`prec.right(${originalAsLikeChoice})`),
    clauseBoundaryFixture("choice(seq($._kw_as, $._class_type))"),
    clauseBoundaryFixture("choice(seq($._kw_as, $._class_type), seq($._kw_like, $._record))"),
    clauseBoundaryFixture(
      'choice(seq($._kw_as, field("type", $.identifier)), seq($._kw_like, field("like", $.identifier)))',
    ),
    clauseBoundaryFixture("choice(...clauses)"),
    ...[
      "$._record",
      'seq($.identifier, field("like", $._qualified_identifier))',
      'seq(kw(keyword), field("like", $._qualified_identifier))',
      'seq(kw("LIKE", options), field("like", $._qualified_identifier))',
      'seq(token(/LIKE/i), field("like", $._qualified_identifier))',
      "seq($._kw_like, field(name, $._qualified_identifier))",
      'seq($._kw_like, field("like", alias($._qualified_identifier, $.identifier)))',
      'seq($._kw_like, field("like", $._as_like))',
      'seq($._kw_like, field("like", $["_qualified_identifier"]))',
      'seq($._kw_like, field("like", $._qualified_identifier), optional($.flag))',
    ].map((branch) =>
      clauseBoundaryFixture(
        originalAsLikeChoice.replace(
          'seq($._kw_like, field("like", $._qualified_identifier))',
          branch,
        ),
      ),
    ),
    ...["conflicts", "precedences", "supertypes", "externals", "word"].map((key) =>
      clauseBoundaryFixture(undefined, undefined, true, `${key}: ($) => [[$._as_like]],`),
    ),
    ...[
      "alias($._as_like, $.clause)",
      "token($._as_like)",
      "token.immediate($._as_like)",
      "prec.dynamic(1, $._as_like)",
      '$["_as_like"]',
    ].map((use) => clauseBoundaryFixture(undefined, undefined, true, "", `root: ($) => ${use},`)),
    clauseBoundaryFixture().replace(
      "_as_like: ($)",
      "// oxlint-disable-next-line rule-to-test/inline-clause-choice-boundary\n_as_like: ($)",
    ),
    clauseBoundaryFixture().replace(
      "=> choice(",
      "=>\n// oxlint-disable-next-line rule-to-test/inline-clause-choice-boundary\nchoice(",
    ),
    `const unrelated = { _as_like: ($) => ${originalAsLikeChoice} };`,
  ],
  invalid: [
    {
      name: "original AS/LIKE choice retains class-type helper and like field",
      code: clauseBoundaryFixture(),
      errors: [
        {
          message:
            /_as_like expands a small keyword-clause choice mixing hidden bodies and direct fields/,
        },
      ],
    },
    {
      name: "static keyword options and caller fields are retained",
      code: clauseBoundaryFixture(
        'choice(seq(kw("AS", {offset: 2}), $.__type_body), seq(kw("LIKE"), field("like", $.identifier)))',
        "__parameter_clause",
        true,
        "",
        'root: ($) => field("clause", optional($.__parameter_clause)),',
      ),
      errors: [{ message: /Preserve each keyword, helper, field and branch order/ }],
    },
  ],
});
const clauseBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-clause-boundary-"));
try {
  const commonPath = join(clauseBoundaryDirectory, "grammar", "core", "common.js");
  writeFileSync(
    join(clauseBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._as_like], rules: {} });",
  );
  new RuleTester().run(
    "inline-clause-choice-boundary cross-file inline",
    inlineClauseChoiceBoundary,
    {
      valid: [
        {
          cwd: clauseBoundaryDirectory,
          filename: commonPath,
          code: `export default () => ({ _other: ($) => ${originalAsLikeChoice} });`,
        },
      ],
      invalid: [
        {
          name: "original shared AS/LIKE module reads its root inline entry",
          cwd: clauseBoundaryDirectory,
          filename: commonPath,
          code: `export default ({ kw }) => ({ _as_like: ($) => ${originalAsLikeChoice} });`,
          errors: [{ message: /compare action savings against state and byte costs/ }],
        },
      ],
    },
  );
  writeFileSync(
    join(clauseBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._as_like], conflicts: ($) => [[$._as_like]], rules: {} });",
  );
  new RuleTester().run(
    "inline-clause-choice-boundary cross-file metadata",
    inlineClauseChoiceBoundary,
    {
      valid: [
        {
          cwd: clauseBoundaryDirectory,
          filename: commonPath,
          code: `export default () => ({ _as_like: ($) => ${originalAsLikeChoice} });`,
        },
      ],
      invalid: [],
    },
  );
} finally {
  rmSync(clauseBoundaryDirectory, { recursive: true, force: true });
}

const originalColorFontChoice = `choice(
  seq($._kw_bgcolor, field("bgcolor", $._expression)),
  seq($._kw_dcolor, field("dcolor", $._expression)),
  seq($._kw_fgcolor, field("fgcolor", $._expression)),
  seq($._kw_font, field("font", $._expression)),
  seq($._kw_pfcolor, field("pfcolor", $._expression)),
)`;
const precedenceValuedChoiceFixture = (
  body = `prec("color_font_value", ${originalColorFontChoice})`,
  name = "_color_font_option",
  inline = true,
) =>
  `export default grammar({ inline: ($) => [${inline ? `$.${name}` : ""}], rules: { ${name}: ($) => ${body} } });`;
new RuleTester().run(
  "inline-precedence-valued-choice-boundary",
  inlinePrecedenceValuedChoiceBoundary,
  {
    valid: [
      precedenceValuedChoiceFixture(undefined, undefined, false),
      precedenceValuedChoiceFixture(undefined, "color_font_option"),
      precedenceValuedChoiceFixture(originalColorFontChoice),
      precedenceValuedChoiceFixture(`prec.dynamic(1, ${originalColorFontChoice})`),
      precedenceValuedChoiceFixture(`prec(priority, ${originalColorFontChoice})`),
      precedenceValuedChoiceFixture(`prec($.priority, ${originalColorFontChoice})`),
      precedenceValuedChoiceFixture(`prec(${originalColorFontChoice})`),
      precedenceValuedChoiceFixture(`prec.right(1, 2, ${originalColorFontChoice})`),
      precedenceValuedChoiceFixture(`prec("value", prec.right(${originalColorFontChoice}))`),
      precedenceValuedChoiceFixture(
        'prec("value", choice(seq($._kw_bgcolor, field("bgcolor", $.value)), seq($._kw_font, field("font", $.value))))',
      ),
      precedenceValuedChoiceFixture('prec("value", choice(...options))'),
      precedenceValuedChoiceFixture(
        `prec("value", choice(${Array.from({ length: 9 }, (_, index) => `seq(kw("OPTION${index}"), field("value${index}", $.value))`).join(", ")}))`,
      ),
      ...[
        "$._other",
        'optional(seq($._kw_font, field("font", $._expression)))',
        'seq($.identifier, field("font", $._expression))',
        'seq(kw(keyword), field("font", $._expression))',
        'seq(kw("FONT", options), field("font", $._expression))',
        'seq(token(/FONT/i), field("font", $._expression))',
        "seq($._kw_font, field(name, $._expression))",
        'seq($._kw_font, field("font", $.number_literal))',
        'seq($._kw_font, field("font", $._color_font_option))',
        'seq($._kw_font, field("font", alias($._expression, $.value)))',
        'seq($._kw_font, field("font", $["_expression"]))',
        'seq($._kw_font, field("font", $._expression), optional($.flag))',
      ].map((branch) =>
        precedenceValuedChoiceFixture(undefined).replace(
          'seq($._kw_font, field("font", $._expression))',
          branch,
        ),
      ),
      precedenceValuedChoiceFixture().replace(
        "_color_font_option: ($)",
        "// oxlint-disable-next-line rule-to-test/inline-precedence-valued-choice-boundary\n_color_font_option: ($)",
      ),
      precedenceValuedChoiceFixture().replace(
        '=> prec("color_font_value",',
        '=>\n// oxlint-disable-next-line rule-to-test/inline-precedence-valued-choice-boundary\nprec("color_font_value",',
      ),
      precedenceValuedChoiceFixture().replace(
        'prec("color_font_value", choice(',
        'prec("color_font_value",\n// oxlint-disable-next-line rule-to-test/inline-precedence-valued-choice-boundary\nchoice(',
      ),
      `const unrelated = { _color_font_option: ($) => prec("color_font_value", ${originalColorFontChoice}) };`,
    ],
    invalid: [
      {
        name: "original shared color/font option retains expression precedence and all five fields",
        code: precedenceValuedChoiceFixture(),
        errors: [
          {
            message: /_color_font_option expands a precedence-wrapped choice of keyword fields/,
          },
        ],
      },
      {
        name: "private options with static keyword arguments and named right precedence",
        code: precedenceValuedChoiceFixture(
          'prec.right("option_value", choice(seq(kw("WIDTH", {offset: 3}), field("width", $.value)), seq(kw("HEIGHT"), field("height", $.value)), seq(kw("SIZE"), field("size", $.value))))',
          "__dimension_options",
        ),
        errors: [
          {
            message: /Preserve the complete precedence wrapper, keywords, fields and branch order/,
          },
        ],
      },
      {
        name: "numeric left precedence",
        code: precedenceValuedChoiceFixture(`prec.left(2, ${originalColorFontChoice})`),
        errors: [{ message: /compare action savings against state and byte costs/ }],
      },
      {
        name: "implicit right precedence",
        code: precedenceValuedChoiceFixture(`prec.right(${originalColorFontChoice})`),
        errors: [{ message: /retain a hidden valued-option boundary/ }],
      },
    ],
  },
);
const precedenceValuedChoiceDirectory = mkdtempSync(
  join(tmpdir(), "abl-precedence-valued-boundary-"),
);
try {
  writeFileSync(
    join(precedenceValuedChoiceDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._color_font_option], rules: {} });",
  );
  new RuleTester().run(
    "inline-precedence-valued-choice-boundary cross-file metadata",
    inlinePrecedenceValuedChoiceBoundary,
    {
      valid: [
        {
          cwd: precedenceValuedChoiceDirectory,
          filename: join(precedenceValuedChoiceDirectory, "grammar", "core", "common.js"),
          code: `export default () => ({ _other_options: ($) => prec("value", ${originalColorFontChoice}) });`,
        },
      ],
      invalid: [
        {
          name: "original common module finds its inline entry in the root grammar",
          cwd: precedenceValuedChoiceDirectory,
          filename: join(precedenceValuedChoiceDirectory, "grammar", "core", "common.js"),
          code: `export default ({ kw }) => ({ _color_font_option: ($) => prec("color_font_value", ${originalColorFontChoice}) });`,
          errors: [{ message: /retain a hidden valued-option boundary/ }],
        },
      ],
    },
  );
} finally {
  rmSync(precedenceValuedChoiceDirectory, { recursive: true, force: true });
}

const originalFormatScalarChoice = `choice(
  $.string_literal,
  $.number_literal,
  alias($._signed_number_literal, $.number_literal),
  $.boolean_literal,
  $.null_literal,
)`;
const literalBoundaryFixture = (
  body = originalFormatScalarChoice,
  name = "__format_radio_set_value",
  inline = true,
) =>
  `export default grammar({ inline: ($) => [${inline ? `$.${name}` : ""}], rules: { ${name}: ($) => ${body} } });`;
new RuleTester().run("inline-literal-choice-boundary", inlineLiteralChoiceBoundary, {
  valid: [
    literalBoundaryFixture(undefined, undefined, false),
    literalBoundaryFixture(undefined, "scalar_value"),
    literalBoundaryFixture("choice($.string_literal, $.number_literal, $.boolean_literal)"),
    literalBoundaryFixture(
      "choice($.string_literal, alias($._signed_number_literal, $.number_literal))",
    ),
    literalBoundaryFixture(
      "choice($.a_literal, $.b_literal, $.c_literal, $.d_literal, $.e_literal, $.f_literal, $.g_literal, alias($._signed_literal, $.number_literal))",
    ),
    literalBoundaryFixture(originalFormatScalarChoice.replace("$.null_literal", "$.identifier")),
    literalBoundaryFixture(
      originalFormatScalarChoice.replace("$._signed_number_literal", "$.signed_number_literal"),
    ),
    literalBoundaryFixture(
      originalFormatScalarChoice.replace("$._signed_number_literal", "token(/-?[0-9]+/)"),
    ),
    literalBoundaryFixture(
      originalFormatScalarChoice.replace("$._signed_number_literal", '$["_signed_number_literal"]'),
    ),
    literalBoundaryFixture(
      originalFormatScalarChoice.replace("$.number_literal)", "$._number_literal)"),
    ),
    literalBoundaryFixture(
      originalFormatScalarChoice.replace("$.number_literal)", '"number_literal")'),
    ),
    literalBoundaryFixture(
      originalFormatScalarChoice.replace("$.boolean_literal", "prec.dynamic(1, $.boolean_literal)"),
    ),
    literalBoundaryFixture(
      originalFormatScalarChoice.replace("$.boolean_literal", 'field("value", $.boolean_literal)'),
    ),
    literalBoundaryFixture().replace(
      "__format_radio_set_value: ($)",
      "// oxlint-disable-next-line rule-to-test/inline-literal-choice-boundary\n__format_radio_set_value: ($)",
    ),
    literalBoundaryFixture().replace(
      "=> choice(",
      "=>\n// oxlint-disable-next-line rule-to-test/inline-literal-choice-boundary\nchoice(",
    ),
    `const unrelated = ${originalFormatScalarChoice};`,
  ],
  invalid: [
    {
      code: literalBoundaryFixture(),
      errors: [{ message: /__format_radio_set_value expands a literal-node choice/ }],
    },
    {
      code: literalBoundaryFixture(undefined, "_scalar_value"),
      errors: [{ message: /compare action savings against state and byte costs/ }],
    },
    {
      code: literalBoundaryFixture(
        "choice($.string_literal, $.number_literal, alias($._signed_number_literal, $.number_literal))",
      ),
      errors: [
        {
          message: /Preserve literal aliases, branch order and caller fields/,
        },
      ],
    },
  ],
});
const literalBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-literal-boundary-lint-"));
try {
  writeFileSync(
    join(literalBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$.__format_radio_set_value], rules: {} });",
  );
  new RuleTester().run(
    "inline-literal-choice-boundary cross-file metadata",
    inlineLiteralChoiceBoundary,
    {
      valid: [
        {
          cwd: literalBoundaryDirectory,
          filename: join(literalBoundaryDirectory, "grammar", "phrases", "format.js"),
          code: `export default () => ({ __other_value: ($) => ${originalFormatScalarChoice} });`,
        },
      ],
      invalid: [
        {
          cwd: literalBoundaryDirectory,
          filename: join(literalBoundaryDirectory, "grammar", "phrases", "format.js"),
          code: `export default () => ({ __format_radio_set_value: ($) => ${originalFormatScalarChoice} });`,
          errors: [{ message: /retain a hidden scalar boundary/ }],
        },
      ],
    },
  );
} finally {
  rmSync(literalBoundaryDirectory, { recursive: true, force: true });
}

const valuedInlineChoice =
  'choice($._as_like, seq($._kw_bgcolor, field("bgcolor", $._expression)), $._colon_to, seq(kw("COLUMN-LABEL"), field("column_label", $._expression)), seq($._kw_dcolor, field("dcolor", $._expression)), $._format, $._label, $._validate)';
const originalFormatFieldOptions = `choice(
  $._as_like,
  seq($._kw_bgcolor, field("bgcolor", $.__format_expression)),
  $._format_colon_to,
  seq(kw("COLUMN-LABEL"), field("column_label", $.__format_expression)),
  seq($._kw_dcolor, field("dcolor", $.__format_expression)),
  seq($._kw_fgcolor, field("fgcolor", $.__format_expression)),
  seq($._kw_font, field("font", $.__format_expression)),
  $._format_format,
  seq($._kw_help, field("help", $.__format_expression)),
  $._format_label,
  seq($._kw_pfcolor, field("pfcolor", $.__format_expression)),
  $._format_validate,
  $._format_view_as,
  seq($._kw_widget_id, field("widget_id", $.__format_expression)),
)`;
const valuedBoundaryFixture = (body = valuedInlineChoice, name = "_options", inline = true) =>
  `export default grammar({ inline: ($) => [${inline ? `$.${name}` : ""}], rules: { ${name}: ($) => ${body} } });`;
new RuleTester().run("inline-valued-choice-boundary", inlineValuedChoiceBoundary, {
  valid: [
    valuedBoundaryFixture(undefined, undefined, false),
    valuedBoundaryFixture(originalFormatFieldOptions, "_format_field_option", false),
    valuedBoundaryFixture(undefined, "options"),
    valuedBoundaryFixture("choice($.a, $.b, $.c, $.d, $.e, $.f, $.g, $.h)"),
    valuedBoundaryFixture(
      'choice(seq(kw("VALUE"), field("value", $.value)), $.a, $.b, $.c, $.d, $.e, $.f, $.g)',
    ),
    valuedBoundaryFixture(valuedInlineChoice.replace(", $._validate", "")),
    valuedBoundaryFixture(
      valuedInlineChoice.replace(
        'seq(kw("COLUMN-LABEL"), field("column_label", $._expression))',
        'seq(kw(keyword), field("column_label", $._expression))',
      ),
    ),
    valuedBoundaryFixture(
      valuedInlineChoice.replace(
        'seq(kw("COLUMN-LABEL"), field("column_label", $._expression))',
        'seq(kw("COLUMN-LABEL"), optional(field("column_label", $._expression)))',
      ),
    ),
    valuedBoundaryFixture(
      valuedInlineChoice.replace("$._validate", 'token(seq("(", $.value, ")"))'),
    ),
    valuedBoundaryFixture(valuedInlineChoice.replace("$._validate", "prec.dynamic(1, $.value)")),
    valuedBoundaryFixture(valuedInlineChoice.replace("$._validate", "prec(priority, $.value)")),
    valuedBoundaryFixture().replace(
      "_options: ($)",
      "// oxlint-disable-next-line rule-to-test/inline-valued-choice-boundary\n_options: ($)",
    ),
    `const value = ${valuedInlineChoice};`,
  ],
  invalid: [
    {
      code: valuedBoundaryFixture(originalFormatFieldOptions, "_format_field_option"),
      errors: [{ message: /_format_field_option mixes valued keyword clauses/ }],
    },
    {
      code: valuedBoundaryFixture(),
      errors: [{ message: /mixes valued keyword clauses/ }],
    },
    {
      code: valuedBoundaryFixture(
        valuedInlineChoice.replace('kw("COLUMN-LABEL")', 'kw("COLUMN-LABEL", { offset: 6 })'),
      ),
      errors: [{ message: /field scope, alias and precedence/ }],
    },
    {
      code: valuedBoundaryFixture(
        valuedInlineChoice.replace("$._validate", "prec(1, alias($._validate, $.validate_phrase))"),
      ),
      errors: [{ message: /compare action counts against state and byte costs/ }],
    },
  ],
});
const valuedBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-valued-boundary-lint-"));
try {
  writeFileSync(
    join(valuedBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._options], rules: {} });",
  );
  new RuleTester().run(
    "inline-valued-choice-boundary cross-file metadata",
    inlineValuedChoiceBoundary,
    {
      valid: [],
      invalid: [
        {
          cwd: valuedBoundaryDirectory,
          filename: join(valuedBoundaryDirectory, "grammar", "phrases", "format.js"),
          code: `export default () => ({ _options: ($) => ${valuedInlineChoice} });`,
          errors: [{ message: /hidden option boundary/ }],
        },
      ],
    },
  );
} finally {
  rmSync(valuedBoundaryDirectory, { recursive: true, force: true });
}

const broadInlineChoice =
  "choice(prec(-2, $.macro), prec(-1, $.name), $.a, $.b, $.c, $.d, $.e, alias($.include, $.reference))";
const inlineBoundaryFixture = (body, name = "_dispatch", inline = true) =>
  `export default grammar({ inline: ($) => [${inline ? `$.${name}` : ""}], rules: { ${name}: ($) => ${body} } });`;
new RuleTester().run("inline-dispatcher-boundary", inlineDispatcherBoundary, {
  valid: [
    inlineBoundaryFixture(broadInlineChoice, "_dispatch", false),
    inlineBoundaryFixture(broadInlineChoice, "dispatch"),
    inlineBoundaryFixture("choice($.a, $.b)"),
    inlineBoundaryFixture('choice($.a, $.b, $.c, $.d, $.e, $.f, $.g, seq("(", $.value, ")"))'),
    `export default grammar({ inline: ($) => [$._dispatch], rules: {
      // oxlint-disable-next-line rule-to-test/inline-dispatcher-boundary
      _dispatch: ($) => ${broadInlineChoice}
    } });`,
  ],
  invalid: [
    {
      code: inlineBoundaryFixture(broadInlineChoice),
      errors: [
        {
          message: /_dispatch expands a broad symbol choice through grammar.inline/,
        },
      ],
    },
  ],
});
const boundaryFixture = mkdtempSync(join(tmpdir(), "abl-boundary-lint-"));
try {
  writeFileSync(
    join(boundaryFixture, "grammar.js"),
    "export default grammar({ inline: ($) => [$._dispatch], rules: {} });",
  );
  new RuleTester().run("inline-dispatcher-boundary cross-file metadata", inlineDispatcherBoundary, {
    valid: [],
    invalid: [
      {
        cwd: boundaryFixture,
        filename: join(boundaryFixture, "grammar", "expressions.js"),
        code: `export default () => ({ _dispatch: ($) => ${broadInlineChoice} });`,
        errors: [
          {
            message: /_dispatch expands a broad symbol choice through grammar.inline/,
          },
        ],
      },
    ],
  });
} finally {
  rmSync(boundaryFixture, { recursive: true, force: true });
}

const scopedHeadDirectory = mkdtempSync(join(tmpdir(), "abl-scoped-head-"));
const scopedHeadPreviousIt = RuleTester.it;
RuleTester.it = (_name, run) => run();
const originalScopedWorkTable = `export default ({ kw }) => ({
  work_table_definition: ($) => seq($.__work_table_prefix, $._terminator),
  __work_table_prefix: ($) =>
    seq($._kw_define, optional($._definition_scope_modifier), kw("WORK-TABLE"), $._work_table_body),
});`;
const originalScopedWorkfile = `export default ({ kw }) => ({
  // Workfile is equivalent to WORK-TABLE
  workfile_definition: ($) => seq($.__workfile_prefix, $._terminator),
  __workfile_prefix: ($) =>
    seq($._kw_define, optional($._definition_scope_modifier), kw("WORKFILE"), $._work_table_body),
});`;
const scopedHeadPair = (
  name,
  code,
  diagnostic = false,
  seed = originalScopedWorkTable,
  candidateFile = "workfile.js",
  metadata = "",
) => {
  resetSharingCandidates();
  writeFileSync(
    join(scopedHeadDirectory, "grammar.js"),
    `export default grammar({ ${metadata} rules: {} });`,
  );
  const candidate = {
    name,
    cwd: scopedHeadDirectory,
    filename: join(scopedHeadDirectory, "grammar", "statements", candidateFile),
    code,
  };
  new RuleTester().run("shared-scoped-declaration-head", sharedScopedDeclarationHead, {
    valid: [
      {
        cwd: scopedHeadDirectory,
        filename: join(scopedHeadDirectory, "grammar", "statements", "work-table.js"),
        code: seed,
      },
      ...(diagnostic ? [] : [candidate]),
    ],
    invalid: diagnostic
      ? [
          {
            ...candidate,
            errors: [
              {
                message:
                  /__workfile_prefix repeats the keyword and optional shared modifier head.*preserve modifier aliases, fields and ordering/,
              },
            ],
          },
        ]
      : [],
  });
};
try {
  scopedHeadPair(
    "original cross-file WORKFILE and WORK-TABLE sources",
    originalScopedWorkfile,
    true,
  );
  scopedHeadPair(
    "different body remains at its caller",
    originalScopedWorkfile.replace("$._work_table_body)", "$.__workfile_body)"),
    true,
  );
  scopedHeadPair(
    "static keyword options retain exact prefix identity",
    originalScopedWorkfile.replace("$._kw_define", 'kw("DEFINE", {offset: 3})'),
    true,
    originalScopedWorkTable.replace("$._kw_define", 'kw("DEFINE", {offset: 3})'),
  );
  for (const [name, replacement] of [
    ["required modifier", "$._definition_scope_modifier"],
    ["different shared modifier", "optional($._buffer_query_modifier)"],
    ["private modifier cannot be shared across files", "optional($.__workfile_modifier)"],
    ["keyword modifier is outside this shape", "optional($._kw_private)"],
    ["compound optional selector", "optional(choice($._definition_scope_modifier, $.other))"],
    ["field-wrapped optional selector", 'optional(field("scope", $._definition_scope_modifier))'],
    ["computed modifier", 'optional($["_definition_scope_modifier"])'],
  ])
    scopedHeadPair(
      name,
      originalScopedWorkfile.replace("optional($._definition_scope_modifier)", replacement),
    );
  for (const [name, code] of [
    [
      "already shared head",
      originalScopedWorkfile.replace(
        "$._kw_define, optional($._definition_scope_modifier)",
        "$._define_scope_prefix",
      ),
    ],
    [
      "public declaration helper",
      originalScopedWorkfile.replaceAll("__workfile_prefix", "workfile_prefix"),
    ],
    ["same declaration noun", originalScopedWorkfile.replace('kw("WORKFILE")', 'kw("WORK-TABLE")')],
    ["different initial keyword", originalScopedWorkfile.replace("$._kw_define", "$._kw_create")],
    ["dynamic keyword", originalScopedWorkfile.replace('kw("WORKFILE")', "kw(noun)")],
    [
      "dynamic keyword options",
      originalScopedWorkfile.replace('kw("WORKFILE")', 'kw("WORKFILE", options)'),
    ],
    ["public body", originalScopedWorkfile.replace("$._work_table_body)", "$.work_table_body)")],
    [
      "extra optional suffix",
      originalScopedWorkfile.replace(
        "$._work_table_body)",
        "$._work_table_body, optional($.flag))",
      ),
    ],
    [
      "static precedence stays outside this shape",
      originalScopedWorkfile
        .replace("seq($._kw_define", "prec.right(seq($._kw_define")
        .replace("$._work_table_body),", "$._work_table_body)),"),
    ],
    [
      "recursive head",
      originalScopedWorkfile.replace("$._work_table_body)", "$.__workfile_prefix)"),
    ],
    [
      "property suppression",
      originalScopedWorkfile.replace(
        "  __workfile_prefix:",
        "  // oxlint-disable-next-line rule-to-test/shared-scoped-declaration-head\n  __workfile_prefix:",
      ),
    ],
    [
      "sequence suppression",
      originalScopedWorkfile.replace(
        "    seq($._kw_define",
        "    // oxlint-disable-next-line rule-to-test/shared-scoped-declaration-head\n    seq($._kw_define",
      ),
    ],
    [
      "unrelated object",
      originalScopedWorkfile
        .replace("export default ({ kw }) => (", "const unrelated = ")
        .replace("});", "};"),
    ],
  ])
    scopedHeadPair(name, code);
  for (const use of [
    "alias($.__workfile_prefix, $.head)",
    "token($.__workfile_prefix)",
    "token.immediate($.__workfile_prefix)",
    "prec.dynamic(1, $.__workfile_prefix)",
    '$["__workfile_prefix"]',
  ])
    scopedHeadPair(
      `restricted caller ${use}`,
      originalScopedWorkfile.replace(
        "  // Workfile is equivalent to WORK-TABLE",
        `  extra: ($) => ${use},`,
      ),
    );
  for (const metadata of ["inline", "conflicts", "precedences", "supertypes", "externals", "word"])
    scopedHeadPair(
      `root ${metadata} metadata`,
      originalScopedWorkfile,
      false,
      undefined,
      undefined,
      `${metadata}: ($) => [$.__workfile_prefix],`,
    );
  scopedHeadPair(
    "same-file sharing belongs to local-prefix-helper",
    originalScopedWorkfile,
    false,
    undefined,
    "work-table.js",
  );
  scopedHeadPair(
    "disabled first occurrence does not seed candidates",
    originalScopedWorkfile,
    false,
    originalScopedWorkTable.replace(
      "  __work_table_prefix:",
      "  // oxlint-disable-next-line rule-to-test/shared-scoped-declaration-head\n  __work_table_prefix:",
    ),
  );
  scopedHeadPair(
    "keyword abbreviation options cannot merge",
    originalScopedWorkfile.replace("$._kw_define", 'kw("DEFINE", {offset: 4})'),
    false,
    originalScopedWorkTable.replace("$._kw_define", 'kw("DEFINE", {offset: 3})'),
  );
} finally {
  RuleTester.it = scopedHeadPreviousIt;
  resetSharingCandidates();
  rmSync(scopedHeadDirectory, { recursive: true, force: true });
}

const contextualInfixDirectory = mkdtempSync(join(tmpdir(), "abl-contextual-infix-"));
const originalInfixFactory = `export default grammar({
  inline: ($) => [$.__additive_operator],
  rules: {
    binary_expression: ($) => binary_expression($, $._expression, $._comparison_operator),
    // oxlint-disable-next-line tree-sitter-optimize/shared-choice
    __additive_operator: ($) => choice("+", "-"),
    binary_expression_no_eq: ($) =>
      binary_expression($, $._statement_expression, $._comparison_operator_no_eq),
  },
});
function binary_expression($, expression, comparison_operator) {
  return choice(
    prec.left("multiplication", seq(expression, $.__multiplicative_operator, expression)),
    prec.left("add", seq(expression, $.__additive_operator, expression)),
    prec.left("compare", seq(expression, comparison_operator, expression)),
    prec.left("logical", seq(expression, $._logical_operator, expression)),
  );
}`;
const contextualInfixCase = (name, code) => ({
  name,
  code,
  cwd: contextualInfixDirectory,
  filename: join(contextualInfixDirectory, "grammar.js"),
});
const contextualInfixMessage =
  /__additive_operator expands an infix literal choice in binary_expression across 2 operand contexts.*existing named precedence "add".*including error recovery/;
try {
  new RuleTester().run("contextual-infix-boundary", contextualInfixBoundary, {
    invalid: [
      {
        ...contextualInfixCase(
          "original additive operator and binary factory sources",
          originalInfixFactory,
        ),
        errors: [{ message: contextualInfixMessage }],
      },
      {
        ...contextualInfixCase(
          "other punctuation family and named associativity",
          originalInfixFactory
            .replace('choice("+", "-")', 'choice("*", "/", "%")')
            .replace('prec.left("add",', 'prec.right("add",'),
        ),
        errors: [{ message: contextualInfixMessage }],
      },
    ],
    valid: [
      contextualInfixCase(
        "retained helper",
        originalInfixFactory.replace("[$.__additive_operator]", "[]"),
      ),
      contextualInfixCase(
        "same operand context at both instantiations",
        originalInfixFactory.replace("$._statement_expression", "$._expression"),
      ),
      contextualInfixCase(
        "one factory instantiation",
        originalInfixFactory.replace(/    binary_expression_no_eq:[\s\S]*?operator_no_eq\),\n/, ""),
      ),
      contextualInfixCase(
        "keyword selectors are a different shape",
        originalInfixFactory.replace('choice("+", "-")', 'choice("AND", "OR")'),
      ),
      contextualInfixCase(
        "nullable selector",
        originalInfixFactory.replace('choice("+", "-")', 'choice("+", optional("-"))'),
      ),
      contextualInfixCase(
        "packed tokens",
        originalInfixFactory.replace('choice("+", "-")', 'token(choice("+", "-"))'),
      ),
      contextualInfixCase(
        "already precedence-wrapped helper",
        originalInfixFactory.replace('choice("+", "-")', 'prec("add", choice("+", "-"))'),
      ),
      contextualInfixCase(
        "public operator helper",
        originalInfixFactory.replaceAll("__additive_operator", "additive_operator"),
      ),
      ...["alias", "field", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
        contextualInfixCase(
          `${wrapper} wraps the selector`,
          originalInfixFactory.replace(
            "seq(expression, $.__additive_operator, expression)",
            `seq(expression, ${wrapper}(${wrapper === "prec.dynamic" ? "1, " : wrapper === "field" ? '"operator", ' : ""}$.__additive_operator${wrapper === "alias" ? ", $.operator" : ""}), expression)`,
          ),
        ),
      ),
      contextualInfixCase(
        "different operands in one infix sequence",
        originalInfixFactory.replace(
          "seq(expression, $.__additive_operator, expression)",
          "seq(expression, $.__additive_operator, comparison_operator)",
        ),
      ),
      contextualInfixCase(
        "numeric precedence",
        originalInfixFactory.replace('prec.left("add",', "prec.left(1,"),
      ),
      contextualInfixCase(
        "dynamic precedence",
        originalInfixFactory.replace('prec.left("add",', 'prec.dynamic("add",'),
      ),
      contextualInfixCase(
        "factory used outside grammar rules",
        originalInfixFactory +
          "\nconst expanded = binary_expression($, $._other, $._comparison_operator);",
      ),
      contextualInfixCase(
        "factory result has a named alias",
        originalInfixFactory.replace(
          "binary_expression($, $._expression, $._comparison_operator)",
          "alias(binary_expression($, $._expression, $._comparison_operator), $.binary)",
        ),
      ),
      contextualInfixCase(
        "field-wrapped operand argument",
        originalInfixFactory.replace(
          "binary_expression($, $._statement_expression,",
          'binary_expression($, field("value", $._statement_expression),',
        ),
      ),
      contextualInfixCase(
        "factory with other statements",
        originalInfixFactory.replace("  return choice(", "  const extra = 1;\n  return choice("),
      ),
      contextualInfixCase(
        "exported factory",
        originalInfixFactory.replace(
          "function binary_expression(",
          "export function binary_expression(",
        ),
      ),
      contextualInfixCase(
        "computed helper reference",
        originalInfixFactory.replace(
          "seq(expression, $.__additive_operator,",
          'seq(expression, $["__additive_operator"],',
        ),
      ),
      contextualInfixCase(
        "unknown dynamic symbol reference",
        originalInfixFactory + "\nconst unknown = $[selected];",
      ),
      contextualInfixCase(
        "helper has another alias use",
        originalInfixFactory.replace(
          "  rules: {",
          "  rules: { other: ($) => alias($.__additive_operator, $.operator),",
        ),
      ),
      ...["conflicts", "supertypes", "externals", "precedences"].map((metadata) =>
        contextualInfixCase(
          `${metadata} depends on helper identity`,
          originalInfixFactory.replace(
            "  rules: {",
            `  ${metadata}: ($) => [[$.__additive_operator]],\n  rules: {`,
          ),
        ),
      ),
      contextualInfixCase(
        "rule-specific suppression",
        originalInfixFactory.replace(
          "    __additive_operator:",
          "    // oxlint-disable-next-line rule-to-test/contextual-infix-boundary\n    __additive_operator:",
        ),
      ),
    ],
  });
  mkdirSync(join(contextualInfixDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(contextualInfixDirectory, "grammar", "precedences", "binary.js"),
    "export default ($) => [[$.__additive_operator, $.__unary_sign]];",
  );
  new RuleTester().run("contextual-infix-boundary", contextualInfixBoundary, {
    valid: [
      contextualInfixCase("external precedence depends on helper identity", originalInfixFactory),
    ],
    invalid: [],
  });
} finally {
  rmSync(contextualInfixDirectory, { recursive: true, force: true });
}

const originalKeywordNameBody = 'seq($._kw_table_handle, field("table_handle", $.identifier))';
const keywordNameBoundaryFixture = (
  body = originalKeywordNameBody,
  name = "_table_handle_value",
  inline = true,
  metadata = "",
  extra = "",
) => `export default grammar({
  inline: ($) => [${inline ? `$.${name}` : ""}], ${metadata}
  rules: { ${name}: ($) => ${body}, ${extra} }
});`;
new RuleTester().run("inline-keyword-name-boundary", inlineKeywordNameBoundary, {
  valid: [
    keywordNameBoundaryFixture(undefined, undefined, false),
    keywordNameBoundaryFixture(undefined, "table_handle_value"),
    keywordNameBoundaryFixture(`prec.right(${originalKeywordNameBody})`),
    keywordNameBoundaryFixture(`prec("name_clause", ${originalKeywordNameBody})`),
    keywordNameBoundaryFixture('seq($.identifier, field("name", $.identifier))'),
    keywordNameBoundaryFixture('seq(kw(keyword), field("name", $.identifier))'),
    keywordNameBoundaryFixture('seq(kw("NAME", options), field("name", $.identifier))'),
    keywordNameBoundaryFixture('seq(token(/NAME/i), field("name", $.identifier))'),
    keywordNameBoundaryFixture("seq($._kw_table_handle, field(label, $.identifier))"),
    keywordNameBoundaryFixture('seq($._kw_table_handle, field("name", $._qualified_identifier))'),
    keywordNameBoundaryFixture('seq($._kw_table_handle, field("name", $._expression))'),
    keywordNameBoundaryFixture('seq($._kw_table_handle, field("name", $.number_literal))'),
    keywordNameBoundaryFixture(
      'seq($._kw_table_handle, field("name", alias($.identifier, $.name)))',
    ),
    keywordNameBoundaryFixture('seq($._kw_table_handle, optional(field("name", $.identifier)))'),
    keywordNameBoundaryFixture(
      'seq($._kw_table_handle, field("name", $.identifier), optional($.flag))',
    ),
    keywordNameBoundaryFixture('seq($._kw_table_handle, field("name", $["identifier"]))'),
    keywordNameBoundaryFixture("seq(...parts)"),
    keywordNameBoundaryFixture('field("name", $.identifier)'),
    keywordNameBoundaryFixture('seq($._kw_self, field("name", $.identifier))', "_kw_self"),
    ...["conflicts", "precedences", "supertypes", "externals", "word"].map((key) =>
      keywordNameBoundaryFixture(
        undefined,
        undefined,
        true,
        `${key}: ($) => [[$._table_handle_value]],`,
      ),
    ),
    ...["alias", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      keywordNameBoundaryFixture(
        undefined,
        undefined,
        true,
        "",
        `root: ($) => ${wrapper}($._table_handle_value, $.name),`,
      ),
    ),
    keywordNameBoundaryFixture(
      undefined,
      undefined,
      true,
      "",
      'root: ($) => $["_table_handle_value"],',
    ),
    keywordNameBoundaryFixture().replace(
      "_table_handle_value: ($)",
      "// oxlint-disable-next-line rule-to-test/inline-keyword-name-boundary\n_table_handle_value: ($)",
    ),
    keywordNameBoundaryFixture().replace(
      "=> seq(",
      "=>\n// oxlint-disable-next-line rule-to-test/inline-keyword-name-boundary\nseq(",
    ),
    `const unrelated = { _table_handle_value: ($) => ${originalKeywordNameBody} };`,
  ],
  invalid: [
    {
      name: "original TABLE-HANDLE keyword and identifier field",
      code: keywordNameBoundaryFixture(),
      errors: [
        {
          message: /_table_handle_value expands a keyword followed by an identifier field/,
        },
      ],
    },
    {
      name: "private keyword name clause retains static keyword options and caller fields",
      code: keywordNameBoundaryFixture(
        'seq(kw("NAME", {offset: 2}), field("target", $.identifier))',
        "__local_name",
        true,
        "",
        'root: ($) => field("clause", optional($.__local_name)),',
      ),
      errors: [{ message: /compare action savings against state and byte costs/ }],
    },
    {
      name: "metadata-like comments and strings do not suppress a static rule",
      code: `const note = "conflicts: ($) => [[$._table_handle_value]]";
        // precedences: ($) => [[$._table_handle_value]]
        ${keywordNameBoundaryFixture()}`,
      errors: [{ message: /validate complete trees including error recovery/ }],
    },
  ],
});
const keywordNameBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-keyword-name-boundary-"));
try {
  const commonPath = join(keywordNameBoundaryDirectory, "grammar", "core", "common.js");
  const originalModule = `export default ({ kw }) => ({
    // oxlint-disable-next-line tree-sitter-optimize/shared-keyword-field-inline
    _table_handle_value: ($) => ${originalKeywordNameBody},
  });`;
  writeFileSync(
    join(keywordNameBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._table_handle_value], rules: {} });",
  );
  new RuleTester().run(
    "inline-keyword-name-boundary cross-file inline",
    inlineKeywordNameBoundary,
    {
      valid: [
        {
          cwd: keywordNameBoundaryDirectory,
          filename: commonPath,
          code: originalModule.replace("_table_handle_value:", "_other:"),
        },
      ],
      invalid: [
        {
          cwd: keywordNameBoundaryDirectory,
          filename: commonPath,
          code: originalModule,
          errors: [
            {
              message: /_table_handle_value expands a keyword followed by an identifier field/,
            },
          ],
        },
      ],
    },
  );
  writeFileSync(
    join(keywordNameBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._table_handle_value], conflicts: ($) => [[$._table_handle_value]], rules: {} });",
  );
  new RuleTester().run(
    "inline-keyword-name-boundary cross-file metadata",
    inlineKeywordNameBoundary,
    {
      valid: [
        {
          cwd: keywordNameBoundaryDirectory,
          filename: commonPath,
          code: originalModule,
        },
      ],
      invalid: [],
    },
  );
  writeFileSync(
    join(keywordNameBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._table_handle_value], rules: {} });",
  );
  mkdirSync(join(keywordNameBoundaryDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(keywordNameBoundaryDirectory, "grammar", "precedences", "names.js"),
    "export default ($) => [[$.other, $._table_handle_value]];",
  );
  new RuleTester().run(
    "inline-keyword-name-boundary precedence module",
    inlineKeywordNameBoundary,
    {
      valid: [
        {
          cwd: keywordNameBoundaryDirectory,
          filename: commonPath,
          code: originalModule,
        },
      ],
      invalid: [],
    },
  );
} finally {
  rmSync(keywordNameBoundaryDirectory, { recursive: true, force: true });
}

const modifierAliasDirectory = mkdtempSync(join(tmpdir(), "abl-modifier-alias-"));
const modifierAliasPreviousIt = RuleTester.it;
RuleTester.it = (_name, run) => run();
const originalStreamModifier = `export default ({ kw }) => ({
  stream_definition: ($) => seq($.__stream_prefix, $._terminator),

  __stream_prefix: ($) =>
    seq($._kw_define, optional($.__stream_modifier), $._kw_stream, field("name", $.identifier)),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice
  __stream_modifier: ($) =>
    choice(
      seq(
        alias($._kw_new, $.new_modifier),
        // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        optional(alias(kw("GLOBAL"), $.scope_modifier)),
        // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        alias(kw("SHARED"), $.scope_modifier),
      ),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("SHARED"), $.scope_modifier),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("PRIVATE"), $.access_modifier),
    ),
});`;
const originalVariableModifier = `export default ({ kw }) => ({
  variable_definition: ($) => seq($.__variable_prefix, $._terminator),

  __variable_prefix: ($) =>
    seq(
      $._kw_define,
      optional($.__variable_modifier),
      kw("VARIABLE", { offset: 3 }),
      $.__variable_body,
    ),

  __variable_body: ($) =>
    seq(
      field("name", $.identifier),
      optional($.__variable_extents),
      optional(alias($._kw_no_undo, $.no_undo)),
      choice(
        seq($._kw_as, $._class_type),
        seq($._kw_like, field("like", $._identifier_or_array_access)),
      ),

      optional($.__variable_options),
    ),
  __variable_options: ($) => prec.right(seq($.__variable_option, optional($.__variable_options))),
  // oxlint-disable-next-line tree-sitter-optimize/body-extraction
  __variable_option: ($) =>
    choice(
      alias($.__variable_extent_phrase, $.extent_phrase),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      seq(kw("SERIALIZE-NAME"), field("serialize_name", $._identifier_or_string_literal)),
      alias($._format_string, $.format_phrase),
      $._color_font_option,
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      seq(kw("COLUMN-LABEL"), field("column_label", $._format_labels)),
      // oxlint-disable-next-line tree-sitter-optimize/shared-sequence
      seq($._kw_context_help_id, field("context_help_id", $._expression)),
      // oxlint-disable-next-line tree-sitter-optimize/shared-sequence
      seq($._kw_decimals, field("decimals", $.number_literal)),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("DROP-TARGET"), $.drop_target),
      seq($._kw_label, field("label", $._format_labels)),
      // oxlint-disable-next-line tree-sitter-optimize/shared-sequence
      seq(kw("MOUSE-POINTER"), field("mouse_pointer", $._expression)),
      $._initial_phrase,
      $.view_as_phrase,
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(seq(optional(kw("NOT")), kw("CASE-SENSITIVE")), $.case_sensitive),
      alias($._kw_no_undo, $.no_undo),
      $.trigger_phrase,
    ),

  // oxlint-disable-next-line tree-sitter-optimize/shared-sequence
  __variable_extent_phrase: ($) => seq($._kw_extent, optional(field("size", $._extent_size))),
  __variable_extents: ($) =>
    prec.right(
      // oxlint-disable-next-line tree-sitter-optimize/phrase-alias-extraction
      seq(alias($.__variable_extent_phrase, $.extent_phrase), optional($.__variable_extents)),
    ),

  // oxlint-disable-next-line tree-sitter-optimize/body-extraction
  __variable_modifier: ($) =>
    choice(
      seq(
        alias($._kw_new, $.new_modifier),
        // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        optional(alias(kw("GLOBAL"), $.scope_modifier)),
        // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        alias(kw("SHARED"), $.scope_modifier),
      ),
      // A {&NEWGLOBAL}-style macro can stand in for the whole "NEW GLOBAL"
      // phrase, with SHARED still spelled out afterward.
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      seq($.preprocessor_name, alias(kw("SHARED"), $.scope_modifier)),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("SHARED"), $.scope_modifier),
      // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
      seq(
        $._member_access_modifier,
        // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        optional(alias(kw("STATIC"), $.static_modifier)),
        optional($._serialization_modifier),
      ),
      // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
      seq(
        // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        alias(kw("STATIC"), $.static_modifier),
        optional($._member_access_modifier),
        optional($._serialization_modifier),
      ),
      $._serialization_modifier,
    ),
});`;
const modifierAliasPair = (
  name,
  code,
  diagnostic = false,
  seed = originalStreamModifier,
  metadata = "",
) => {
  resetSharingCandidates();
  writeFileSync(
    join(modifierAliasDirectory, "grammar.js"),
    `export default grammar({ ${metadata} rules: {} });`,
  );
  const filename = (file) => join(modifierAliasDirectory, "grammar", "statements", file);
  const candidate = {
    name,
    cwd: modifierAliasDirectory,
    filename: filename("variable.js"),
    code,
  };
  new RuleTester().run("shared-modifier-alias-sequence", sharedModifierAliasSequence, {
    valid: [
      {
        cwd: modifierAliasDirectory,
        filename: filename("stream.js"),
        code: seed,
      },
      ...(diagnostic ? [] : [candidate]),
    ],
    invalid: diagnostic
      ? [
          {
            ...candidate,
            errors: [
              {
                message:
                  /repeats the required\/optional\/required keyword-alias sequence.*measured subset.*missing-prefix recovery.*node-schema required flags/,
              },
            ],
          },
        ]
      : [],
  });
};
try {
  modifierAliasPair("original STREAM and VARIABLE clauses", originalVariableModifier, true);
  modifierAliasPair(
    "outer conflict helpers remain at callers",
    originalVariableModifier,
    true,
    originalStreamModifier,
    "conflicts: ($) => [[$.__variable_modifier, $.__temp_table_modifier]],",
  );
  modifierAliasPair(
    "static keyword options compare exactly",
    originalVariableModifier.replaceAll('kw("GLOBAL")', 'kw("GLOBAL", { offset: 4 })'),
    true,
    originalStreamModifier.replaceAll('kw("GLOBAL")', 'kw("GLOBAL", { offset: 4 })'),
  );
  modifierAliasPair(
    "other keyword and modifier alias family",
    originalVariableModifier
      .replaceAll("new_modifier", "storage_modifier")
      .replaceAll("scope_modifier", "lifetime_modifier")
      .replaceAll('kw("GLOBAL")', 'kw("OTHER")'),
    true,
    originalStreamModifier
      .replaceAll("new_modifier", "storage_modifier")
      .replaceAll("scope_modifier", "lifetime_modifier")
      .replaceAll('kw("GLOBAL")', 'kw("OTHER")'),
  );
  for (const [name, code] of [
    [
      "already shared branch",
      originalVariableModifier.replace(
        /seq\(\s*alias\(\$\._kw_new, \$\.new_modifier\),[\s\S]*?\n      \),/,
        "$._new_global_shared_modifier,",
      ),
    ],
    [
      "one expanded recovery caller and a shared helper",
      'export default () => ({ _new_global_shared_modifier: ($) => seq(alias($._kw_new, $.new_modifier), optional(alias(kw("GLOBAL"), $.scope_modifier)), alias(kw("SHARED"), $.scope_modifier)) });',
    ],
    [
      "required middle changes ordering",
      originalVariableModifier.replace(
        'optional(alias(kw("GLOBAL"), $.scope_modifier))',
        'alias(kw("GLOBAL"), $.scope_modifier)',
      ),
    ],
    [
      "repeatable middle changes cardinality",
      originalVariableModifier.replace(
        'optional(alias(kw("GLOBAL"), $.scope_modifier))',
        'repeat(alias(kw("GLOBAL"), $.scope_modifier))',
      ),
    ],
    [
      "different alias target",
      originalVariableModifier.replace(
        'optional(alias(kw("GLOBAL"), $.scope_modifier))',
        'optional(alias(kw("GLOBAL"), $.global_modifier))',
      ),
    ],
    [
      "different keyword option",
      originalVariableModifier.replace('kw("GLOBAL")', 'kw("GLOBAL", { offset: 4 })'),
    ],
    [
      "computed keyword source",
      originalVariableModifier.replace(
        "alias($._kw_new, $.new_modifier)",
        'alias($["_kw_new"], $.new_modifier)',
      ),
    ],
    [
      "field-wrapped fragment",
      originalVariableModifier.replace(
        'optional(alias(kw("GLOBAL"), $.scope_modifier))',
        'optional(field("scope", alias(kw("GLOBAL"), $.scope_modifier)))',
      ),
    ],
    [
      "lexical fragment",
      originalVariableModifier
        .replace(
          "__variable_modifier: ($) =>\n    choice(",
          "__variable_modifier: ($) =>\n    token(choice(",
        )
        .replace(
          "      $._serialization_modifier,\n    ),",
          "      $._serialization_modifier,\n    )),",
        ),
    ],
    [
      "dynamic precedence",
      originalVariableModifier
        .replace(
          "__variable_modifier: ($) =>\n    choice(",
          "__variable_modifier: ($) =>\n    prec.dynamic(1, choice(",
        )
        .replace(
          "      $._serialization_modifier,\n    ),",
          "      $._serialization_modifier,\n    )),",
        ),
    ],
    [
      "rule suppression",
      originalVariableModifier.replace(
        "  __variable_modifier:",
        "  // oxlint-disable-next-line rule-to-test/shared-modifier-alias-sequence\n  __variable_modifier:",
      ),
    ],
    [
      "branch suppression",
      originalVariableModifier.replace(
        "      seq(\n        alias($._kw_new",
        "      // oxlint-disable-next-line rule-to-test/shared-modifier-alias-sequence\n      seq(\n        alias($._kw_new",
      ),
    ],
  ])
    modifierAliasPair(name, code);
  for (const metadata of ["inline", "externals", "supertypes", "precedences"])
    modifierAliasPair(
      `${metadata} preserves owner identity`,
      originalVariableModifier,
      false,
      originalStreamModifier,
      `${metadata}: ($) => [[$.__variable_modifier]],`,
    );
  modifierAliasPair(
    "different keyword families do not match",
    originalVariableModifier,
    false,
    originalStreamModifier.replaceAll('kw("GLOBAL")', 'kw("OTHER")'),
  );
} finally {
  RuleTester.it = modifierAliasPreviousIt;
  resetSharingCandidates();
  rmSync(modifierAliasDirectory, { recursive: true, force: true });
}

const originalMixedSelectorBody = "choice($._type_name, $.string_literal)";
const mixedSelectorFixture = (
  body = originalMixedSelectorBody,
  name = "_type_or_string",
  inline = true,
  metadata = "",
  extra = "",
) => `export default grammar({
  inline: ($) => [${inline ? `$.${name}` : ""}], ${metadata}
  rules: { ${name}: ($) => ${body}, ${extra} }
});`;
new RuleTester().run("inline-mixed-symbol-choice-boundary", inlineMixedSymbolChoiceBoundary, {
  valid: [
    mixedSelectorFixture(undefined, undefined, false),
    mixedSelectorFixture(undefined, "type_or_string"),
    mixedSelectorFixture(undefined, "_kw_selector"),
    mixedSelectorFixture("choice($.identifier, $.string_literal)"),
    mixedSelectorFixture("choice($._type_name, $._qualified_identifier)"),
    mixedSelectorFixture("choice($._kw_input, $.identifier)"),
    mixedSelectorFixture("choice($._type_or_string, $.identifier)"),
    mixedSelectorFixture("choice($._type_name)"),
    mixedSelectorFixture("choice($._type_name, $.identifier, $.identifier)"),
    mixedSelectorFixture("choice($._a, $.b, $.c, $.d, $.e, $.f, $.g, $.h)"),
    mixedSelectorFixture("choice($._type_name, $[literal])"),
    mixedSelectorFixture("choice($._type_name, getLiteral($))"),
    mixedSelectorFixture("choice($._type_name, ...literals)"),
    mixedSelectorFixture("choice($._type_name, alias($.string_literal, $.type))"),
    mixedSelectorFixture('choice(field("type", $._type_name), $.string_literal)'),
    mixedSelectorFixture('choice($._type_name, "STRING")'),
    mixedSelectorFixture('choice($._type_name, seq("(", $.identifier, ")"))'),
    mixedSelectorFixture(`prec.right(${originalMixedSelectorBody})`),
    mixedSelectorFixture(`token(${originalMixedSelectorBody})`),
    ...["conflicts", "precedences", "supertypes", "externals", "word"].map((key) =>
      mixedSelectorFixture(undefined, undefined, true, `${key}: ($) => [[$._type_or_string]],`),
    ),
    ...["alias", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      mixedSelectorFixture(
        undefined,
        undefined,
        true,
        "",
        `root: ($) => ${wrapper}($._type_or_string, $.value),`,
      ),
    ),
    mixedSelectorFixture(undefined, undefined, true, "", 'root: ($) => $["_type_or_string"],'),
    mixedSelectorFixture().replace(
      "_type_or_string: ($)",
      "// oxlint-disable-next-line rule-to-test/inline-mixed-symbol-choice-boundary\n_type_or_string: ($)",
    ),
    mixedSelectorFixture().replace(
      "=> choice(",
      "=>\n// oxlint-disable-next-line rule-to-test/inline-mixed-symbol-choice-boundary\nchoice(",
    ),
    `const unrelated = { _type_or_string: ($) => ${originalMixedSelectorBody} };`,
  ],
  invalid: [
    {
      name: "original type-or-string selector with field callers",
      code: mixedSelectorFixture(
        undefined,
        undefined,
        true,
        "",
        `
        _class_type: ($) => seq(optional($._kw_class), field("type", $._type_or_string)),
        __event_signature: ($) => seq(kw("DELEGATE"), optional($._kw_class), field("delegate_type", $._type_or_string)),
      `,
      ),
      errors: [
        {
          message: /_type_or_string expands a compact choice of hidden and public symbols/,
        },
      ],
    },
    {
      name: "private selector nested under static precedence and a field",
      code: mixedSelectorFixture(
        "choice($.identifier, $.__scoped_name, $.string_literal)",
        "__type_value",
        true,
        "",
        'root: ($) => prec.right(field("type", optional($.__type_value))),',
      ),
      errors: [{ message: /required-field metadata/ }],
    },
    {
      name: "metadata-looking comments and strings do not restrict the selector",
      code: `const note = "conflicts: ($) => [[$._type_or_string]]";
        // precedences: ($) => [[$._type_or_string]]
        ${mixedSelectorFixture()}`,
      errors: [{ message: /complete trees including error recovery/ }],
    },
  ],
});
const mixedSelectorDirectory = mkdtempSync(join(tmpdir(), "abl-mixed-selector-boundary-"));
try {
  const modulePath = join(mixedSelectorDirectory, "grammar", "core", "common.js");
  const originalModule = `export default ({kw}) => ({ _type_or_string: ($) => ${originalMixedSelectorBody} });`;
  writeFileSync(
    join(mixedSelectorDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._type_or_string], rules: {} });",
  );
  new RuleTester().run(
    "inline-mixed-symbol-choice-boundary cross-file inline",
    inlineMixedSymbolChoiceBoundary,
    {
      valid: [
        {
          cwd: mixedSelectorDirectory,
          filename: modulePath,
          code: originalModule.replace("_type_or_string:", "_other:"),
        },
      ],
      invalid: [
        {
          cwd: mixedSelectorDirectory,
          filename: modulePath,
          code: originalModule,
          errors: [{ message: /retain a hidden selector boundary/ }],
        },
      ],
    },
  );
  writeFileSync(
    join(mixedSelectorDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._type_or_string], conflicts: ($) => [[$._type_or_string]], rules: {} });",
  );
  new RuleTester().run(
    "inline-mixed-symbol-choice-boundary cross-file conflicts",
    inlineMixedSymbolChoiceBoundary,
    {
      valid: [
        {
          cwd: mixedSelectorDirectory,
          filename: modulePath,
          code: originalModule,
        },
      ],
      invalid: [],
    },
  );
  writeFileSync(
    join(mixedSelectorDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._type_or_string], rules: {} });",
  );
  mkdirSync(join(mixedSelectorDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(mixedSelectorDirectory, "grammar", "precedences", "types.js"),
    "export default ($) => [[$.other, $._type_or_string]];",
  );
  new RuleTester().run(
    "inline-mixed-symbol-choice-boundary cross-file precedence",
    inlineMixedSymbolChoiceBoundary,
    {
      valid: [
        {
          cwd: mixedSelectorDirectory,
          filename: modulePath,
          code: originalModule,
        },
      ],
      invalid: [],
    },
  );
} finally {
  rmSync(mixedSelectorDirectory, { recursive: true, force: true });
}

const keywordAliasFamilyBody =
  'choice(alias(kw("SERIALIZABLE"), $.serialization_modifier), alias(kw("NON-SERIALIZABLE"), $.serialization_modifier))';
const keywordAliasFamilyFixture = (
  body = keywordAliasFamilyBody,
  name = "_flag_family",
  inlined = true,
  metadata = "",
  callers = "",
) => `export default grammar({
  ${inlined ? `inline: ($) => [$.${name}],` : ""}
  ${metadata}
  rules: {
    ${name}: ($) => ${body},
    root: ($) => seq(optional($.${name}), $.identifier),
    ${callers}
  },
});`;
new RuleTester().run("inline-keyword-alias-choice-boundary", inlineKeywordAliasChoiceBoundary, {
  valid: [
    keywordAliasFamilyFixture(undefined, undefined, false),
    keywordAliasFamilyFixture(undefined, "flags"),
    keywordAliasFamilyFixture(undefined, "_kw_flags"),
    keywordAliasFamilyFixture('choice(kw("SERIALIZABLE"), kw("NON-SERIALIZABLE"))'),
    keywordAliasFamilyFixture("choice(alias($.first, $.flag), alias($.second, $.flag))"),
    keywordAliasFamilyFixture('choice(alias(kw("A"), $.first), alias(kw("B"), $.second))'),
    keywordAliasFamilyFixture('choice(alias(kw("A"), $._flag), alias(kw("B"), $._flag))'),
    keywordAliasFamilyFixture('choice(alias(kw("A"), "flag"), alias(kw("B"), "flag"))'),
    keywordAliasFamilyFixture('choice(alias(kw("A"), $.flag))'),
    keywordAliasFamilyFixture('choice(alias(kw("A"), $.flag), alias(kw("A"), $.flag))'),
    keywordAliasFamilyFixture(
      `choice(${Array.from({ length: 9 }, (_, index) => `alias(kw("K${index}"), $.flag)`).join(",")})`,
    ),
    keywordAliasFamilyFixture('choice(alias(kw(keyword), $.flag), alias(kw("B"), $.flag))'),
    keywordAliasFamilyFixture('choice(alias(kw("A", options), $.flag), alias(kw("B"), $.flag))'),
    keywordAliasFamilyFixture("choice(alias(token(/A/), $.flag), alias(token(/B/), $.flag))"),
    keywordAliasFamilyFixture('choice(alias(kw("A"), $.flag), field("flag", kw("B")))'),
    keywordAliasFamilyFixture('choice(alias(kw("A"), $.flag), $.identifier)'),
    keywordAliasFamilyFixture("choice(...flags)"),
    keywordAliasFamilyFixture(`prec.right(${keywordAliasFamilyBody})`),
    keywordAliasFamilyFixture(`token(${keywordAliasFamilyBody})`),
    ...["conflicts", "precedences", "supertypes", "externals", "word"].map((key) =>
      keywordAliasFamilyFixture(undefined, undefined, true, `${key}: ($) => [[$._flag_family]],`),
    ),
    ...["alias", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      keywordAliasFamilyFixture(
        undefined,
        undefined,
        true,
        "",
        `other: ($) => ${wrapper}($._flag_family, $.value),`,
      ),
    ),
    keywordAliasFamilyFixture(undefined, undefined, true, "", 'other: ($) => $["_flag_family"],'),
    keywordAliasFamilyFixture().replace(
      "_flag_family: ($)",
      "// oxlint-disable-next-line rule-to-test/inline-keyword-alias-choice-boundary\n_flag_family: ($)",
    ),
    keywordAliasFamilyFixture().replace(
      "=> choice(",
      "=>\n// oxlint-disable-next-line rule-to-test/inline-keyword-alias-choice-boundary\nchoice(",
    ),
    `const unrelated = { _flag_family: ($) => ${keywordAliasFamilyBody} };`,
  ],
  invalid: [
    {
      name: "original shared serialization modifier family",
      code: keywordAliasFamilyFixture(undefined, "_serialization_modifier"),
      errors: [
        {
          message:
            /_serialization_modifier expands a keyword family aliased as serialization_modifier/,
        },
      ],
    },
    {
      name: "private keyword family with field and static precedence callers",
      code: keywordAliasFamilyFixture(
        'choice(alias(kw("FIRST", { offset: 3 }), $.flag), alias(kw("SECOND", { alias: "OTHER" }), $.flag))',
        "__flag_family",
        true,
        "",
        'other: ($) => prec.right(field("modifier", optional($.__flag_family))),',
      ),
      errors: [
        {
          message: /Preserve keyword options, alias targets, alternative order and caller fields/,
        },
      ],
    },
    {
      name: "metadata-looking comments and strings remain opaque",
      code: `const note = "conflicts: ($) => [[$._flag_family]]";
        // precedences: ($) => [[$._flag_family]]
        ${keywordAliasFamilyFixture()}`,
      errors: [
        {
          message: /complete trees, error recovery and required-field metadata/,
        },
      ],
    },
  ],
});
const keywordAliasBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-keyword-alias-boundary-"));
try {
  const modulePath = join(keywordAliasBoundaryDirectory, "grammar", "core", "common.js");
  const module = `export default ({kw}) => ({ _flag_family: ($) => ${keywordAliasFamilyBody} });`;
  writeFileSync(
    join(keywordAliasBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._flag_family], rules: {} });",
  );
  new RuleTester().run(
    "inline-keyword-alias-choice-boundary cross-file inline",
    inlineKeywordAliasChoiceBoundary,
    {
      valid: [
        {
          cwd: keywordAliasBoundaryDirectory,
          filename: modulePath,
          code: module.replace("_flag_family:", "_other:"),
        },
      ],
      invalid: [
        {
          cwd: keywordAliasBoundaryDirectory,
          filename: modulePath,
          code: module,
          errors: [{ message: /retain a hidden flag boundary/ }],
        },
      ],
    },
  );
  writeFileSync(
    join(keywordAliasBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._flag_family], conflicts: ($) => [[$._flag_family]], rules: {} });",
  );
  new RuleTester().run(
    "inline-keyword-alias-choice-boundary cross-file conflicts",
    inlineKeywordAliasChoiceBoundary,
    {
      valid: [
        {
          cwd: keywordAliasBoundaryDirectory,
          filename: modulePath,
          code: module,
        },
      ],
      invalid: [],
    },
  );
  writeFileSync(
    join(keywordAliasBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._flag_family], rules: {} });",
  );
  mkdirSync(join(keywordAliasBoundaryDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(keywordAliasBoundaryDirectory, "grammar", "precedences", "flags.js"),
    "export default ($) => [[$.other, $._flag_family]];",
  );
  new RuleTester().run(
    "inline-keyword-alias-choice-boundary cross-file precedence",
    inlineKeywordAliasChoiceBoundary,
    {
      valid: [
        {
          cwd: keywordAliasBoundaryDirectory,
          filename: modulePath,
          code: module,
        },
      ],
      invalid: [],
    },
  );
} finally {
  rmSync(keywordAliasBoundaryDirectory, { recursive: true, force: true });
}

const scalarNameBoundaryFixture = (
  body = "choice($.identifier, $.string_literal)",
  name = "_identifier_or_string_literal",
  inlined = true,
  metadata = "",
  callers = `item: ($) => seq(kw("LABEL"), field("label", $.${name})),`,
) => `export default grammar({
  inline: ($) => [${inlined ? `$.${name}` : ""}],
  ${metadata}
  rules: {
    ${name}: ($) => ${body},
    ${callers}
  },
});`;
new RuleTester().run("contextual-scalar-name-boundary", contextualScalarNameBoundary, {
  valid: [
    scalarNameBoundaryFixture(undefined, undefined, false),
    scalarNameBoundaryFixture(undefined, "scalar_name"),
    scalarNameBoundaryFixture(undefined, "_kw_scalar_name"),
    scalarNameBoundaryFixture("choice($.identifier, $._expression)"),
    scalarNameBoundaryFixture("choice($.string_literal, $.number_literal)"),
    scalarNameBoundaryFixture("choice($.identifier, $.preprocessor_name)"),
    scalarNameBoundaryFixture("choice($.identifier, alias($._string, $.string_literal))"),
    scalarNameBoundaryFixture("choice($.identifier, $.identifier, $.string_literal)"),
    scalarNameBoundaryFixture("choice($.identifier)"),
    scalarNameBoundaryFixture("choice($.identifier, ...literals)"),
    scalarNameBoundaryFixture("prec.right(choice($.identifier, $.string_literal))"),
    scalarNameBoundaryFixture("token(choice($.identifier, $.string_literal))"),
    scalarNameBoundaryFixture(
      `choice($.identifier, ${Array.from({ length: 7 }, (_, index) => `$.value${index}_literal`).join(",")})`,
    ),
    ...["conflicts", "precedences", "supertypes", "externals", "word"].map((key) =>
      scalarNameBoundaryFixture(
        undefined,
        undefined,
        true,
        `${key}: ($) => [[$._identifier_or_string_literal]],`,
      ),
    ),
    ...["alias", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      scalarNameBoundaryFixture(
        undefined,
        undefined,
        true,
        "",
        `item: ($) => ${wrapper}($._identifier_or_string_literal, $.value),`,
      ),
    ),
    scalarNameBoundaryFixture(
      undefined,
      undefined,
      true,
      "",
      'item: ($) => $["_identifier_or_string_literal"],',
    ),
    scalarNameBoundaryFixture(
      undefined,
      undefined,
      true,
      "",
      `_identifier_or_string_literal_value: ($) => $._identifier_or_string_literal,
       item: ($) => field("pool", $._identifier_or_string_literal_value),
       other: ($) => field("label", $._identifier_or_string_literal),`,
    ),
    scalarNameBoundaryFixture().replace(
      "_identifier_or_string_literal: ($)",
      "// oxlint-disable-next-line rule-to-test/contextual-scalar-name-boundary\n_identifier_or_string_literal: ($)",
    ),
    scalarNameBoundaryFixture().replace(
      "=> choice(",
      "=>\n// oxlint-disable-next-line rule-to-test/contextual-scalar-name-boundary\nchoice(",
    ),
    "const unrelated = { _value: ($) => choice($.identifier, $.string_literal) };",
  ],
  invalid: [
    {
      name: "original shared identifier/string selector",
      code: scalarNameBoundaryFixture(),
      errors: [
        {
          message: /_identifier_or_string_literal expands identifiers and literal nodes/,
        },
      ],
    },
    {
      name: "scalar selector with several literal alternatives",
      code: scalarNameBoundaryFixture(
        "choice($.identifier, $.string_literal, $.number_literal)",
        "__item_value",
      ),
      errors: [{ message: /Measure caller groups separately/ }],
    },
    {
      name: "inlined forwarding helper retains no boundary",
      code: scalarNameBoundaryFixture(
        undefined,
        undefined,
        true,
        "",
        "_value: ($) => $._identifier_or_string_literal,",
      ).replace("[$._identifier_or_string_literal]", "[$._identifier_or_string_literal, $._value]"),
      errors: [
        {
          message: /try a non-inlined hidden forwarding helper at selected name\/value fields/,
        },
      ],
    },
    {
      name: "public forwarding rule cannot hide the wrapper node",
      code: scalarNameBoundaryFixture(
        undefined,
        undefined,
        true,
        "",
        "value: ($) => $._identifier_or_string_literal,",
      ),
      errors: [
        {
          message: /Preserve token identities, alternative order, field scopes and metadata/,
        },
      ],
    },
    {
      name: "metadata-looking comments and strings are opaque",
      code: `const note = "conflicts: ($) => [[$._identifier_or_string_literal]]";
        // precedences: ($) => [[$._identifier_or_string_literal]]
        ${scalarNameBoundaryFixture()}`,
      errors: [{ message: /punctuation visibility and malformed-value recovery/ }],
    },
  ],
});
const scalarNameBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-scalar-name-boundary-"));
try {
  const filename = join(scalarNameBoundaryDirectory, "grammar", "core", "common.js"),
    code =
      "export default ({kw}) => ({ _scalar_name: ($) => choice($.identifier, $.string_literal) });";
  writeFileSync(
    join(scalarNameBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._scalar_name], rules: {} });",
  );
  new RuleTester().run(
    "contextual-scalar-name-boundary cross-file inline",
    contextualScalarNameBoundary,
    {
      valid: [],
      invalid: [
        {
          cwd: scalarNameBoundaryDirectory,
          filename,
          code,
          errors: [{ message: /selected name\/value fields/ }],
        },
      ],
    },
  );
  writeFileSync(
    join(scalarNameBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._scalar_name], conflicts: ($) => [[$._scalar_name]], rules: {} });",
  );
  new RuleTester().run(
    "contextual-scalar-name-boundary cross-file conflict",
    contextualScalarNameBoundary,
    {
      valid: [{ cwd: scalarNameBoundaryDirectory, filename, code }],
      invalid: [],
    },
  );
} finally {
  rmSync(scalarNameBoundaryDirectory, { recursive: true, force: true });
}

const keywordChoiceBoundaryFixture = (
  body = "choice($._kw_first, $._kw_last, $._kw_next)",
  metadata = "inline: ($) => [$._selector],",
  use = 'optional(prec.dynamic(1, field("direction", $._selector)))',
) => `export default grammar({
  ${metadata}
  rules: {
    root: ($) => seq(${use}, $.value),
    _selector: ($) => ${body},
  },
});`;
const beforeParameterDirectionBoundary = readFileSync(
  new URL("./fixtures/parameter-direction-inline.js", import.meta.url),
  "utf8",
);
new RuleTester().run("contextual-keyword-choice-boundary", contextualKeywordChoiceBoundary, {
  valid: [
    keywordChoiceBoundaryFixture(undefined, ""),
    keywordChoiceBoundaryFixture().replaceAll("_selector", "selector"),
    keywordChoiceBoundaryFixture().replaceAll("_selector", "_kw_selector"),
    keywordChoiceBoundaryFixture("choice($._kw_first)"),
    keywordChoiceBoundaryFixture("choice($._kw_first, $._kw_first)"),
    keywordChoiceBoundaryFixture("choice($._kw_first, $.identifier)"),
    keywordChoiceBoundaryFixture('choice($._kw_first, kw("LAST"))'),
    keywordChoiceBoundaryFixture("choice(alias($._kw_first, $.first), $._kw_last)"),
    keywordChoiceBoundaryFixture("prec.right(choice($._kw_first, $._kw_last))"),
    keywordChoiceBoundaryFixture(
      `choice(${Array.from({ length: 8 }, (_, index) => `$._kw_k${index}`).join(", ")})`,
    ),
    ...["conflicts", "supertypes", "externals", "precedences"].map((metadata) =>
      keywordChoiceBoundaryFixture(
        undefined,
        `inline: ($) => [$._selector], ${metadata}: ($) => [$._selector],`,
      ),
    ),
    keywordChoiceBoundaryFixture(
      undefined,
      "inline: ($) => [$._selector], word: ($) => $._selector,",
    ),
    keywordChoiceBoundaryFixture(
      undefined,
      "inline: ($) => [$._selector], conflicts: ($) => [[$[unknown]]],",
    ),
    keywordChoiceBoundaryFixture(undefined, undefined, "token($._selector)"),
    keywordChoiceBoundaryFixture(undefined, undefined, "token.immediate($._selector)"),
    keywordChoiceBoundaryFixture(undefined, undefined, "alias($._selector, $.flag)"),
    keywordChoiceBoundaryFixture().replace(
      "_selector: ($)",
      "// oxlint-disable-next-line rule-to-test/contextual-keyword-choice-boundary\n_selector: ($)",
    ),
    keywordChoiceBoundaryFixture().replace(
      "_selector: ($)",
      "// oxlint-disable rule-to-test/contextual-keyword-choice-boundary\n_selector: ($)",
    ),
    beforeParameterDirectionBoundary.replace("    $._parameter_direction,\n", ""),
  ],
  invalid: [
    {
      name: "original parameter selector, argument dynamic field and function declaration",
      code: beforeParameterDirectionBoundary,
      errors: [{ message: /_parameter_direction expands a bare keyword family/ }],
    },
    {
      name: "different bare keyword family and dynamic caller remain measurable",
      code: keywordChoiceBoundaryFixture(),
      errors: [{ message: /expression\/value and dynamic-precedence contexts/ }],
    },
    {
      name: "two-keyword selector without a dynamic caller",
      code: keywordChoiceBoundaryFixture(
        "choice($._kw_start, $._kw_stop)",
        undefined,
        'field("mode", $._selector)',
      ),
      errors: [{ message: /caller fields and precedence/ }],
    },
    {
      name: "comments and strings cannot supply metadata",
      code: `const note = "conflicts: ($) => [[$._selector]]";
        // precedences: ($) => [[$._selector]]
        ${keywordChoiceBoundaryFixture()}`,
      errors: [{ message: /without changing the ambiguity policy/ }],
    },
  ],
});
const keywordChoiceBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-keyword-choice-boundary-"));
try {
  const filename = join(keywordChoiceBoundaryDirectory, "grammar", "core", "common.js"),
    code = "export default ({kw}) => ({ _selector: ($) => choice($._kw_first, $._kw_last) });";
  writeFileSync(
    join(keywordChoiceBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._selector], rules: {} });",
  );
  new RuleTester().run(
    "contextual-keyword-choice-boundary cross-file inline",
    contextualKeywordChoiceBoundary,
    {
      valid: [],
      invalid: [
        {
          cwd: keywordChoiceBoundaryDirectory,
          filename,
          code,
          errors: [{ message: /bare keyword family/ }],
        },
      ],
    },
  );
  writeFileSync(
    join(keywordChoiceBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._selector], conflicts: ($) => [[$._selector]], rules: {} });",
  );
  new RuleTester().run(
    "contextual-keyword-choice-boundary cross-file conflict",
    contextualKeywordChoiceBoundary,
    {
      valid: [{ cwd: keywordChoiceBoundaryDirectory, filename, code }],
      invalid: [],
    },
  );
  mkdirSync(join(keywordChoiceBoundaryDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(keywordChoiceBoundaryDirectory, "grammar.js"),
    "export default grammar({ inline: ($) => [$._selector], rules: {} });",
  );
  writeFileSync(
    join(keywordChoiceBoundaryDirectory, "grammar", "precedences", "selector.js"),
    "export default ($) => [[$._selector, $.value]];",
  );
  new RuleTester().run(
    "contextual-keyword-choice-boundary cross-file precedence",
    contextualKeywordChoiceBoundary,
    {
      valid: [{ cwd: keywordChoiceBoundaryDirectory, filename, code }],
      invalid: [],
    },
  );
} finally {
  rmSync(keywordChoiceBoundaryDirectory, { recursive: true, force: true });
}

const beforeColorKeywordBoundary = readFileSync(
  new URL("./fixtures/contextual-color-keyword.js", import.meta.url),
  "utf8",
);
const keywordPrefixBoundaryFixture = (
  value = "$.style_phrase",
  metadata = "inline: ($) => [$._kw_style],",
  wrap = (body) => body,
) => `export default grammar({ ${metadata} rules: {
  _kw_style: ($) => kw("STYLE", {offset: 3}),
  clause: ($) => ${wrap(`seq($._kw_style, field("style", ${value}), optional($.tail))`)}
} });`;
new RuleTester().run("contextual-keyword-prefix-boundary", contextualKeywordPrefixBoundary, {
  valid: [
    keywordPrefixBoundaryFixture(undefined, ""),
    keywordPrefixBoundaryFixture().replaceAll("_kw_style", "style"),
    keywordPrefixBoundaryFixture().replaceAll("_kw_style", "_style"),
    keywordPrefixBoundaryFixture("$._expression"),
    keywordPrefixBoundaryFixture("$.identifier"),
    keywordPrefixBoundaryFixture("$.__style_phrase"),
    keywordPrefixBoundaryFixture("choice($.style_phrase, $._expression)"),
    keywordPrefixBoundaryFixture("choice($.style_phrase, $.other_phrase)"),
    keywordPrefixBoundaryFixture("choice($.style_phrase, $.style_phrase)"),
    keywordPrefixBoundaryFixture("choice($.style_phrase, $._kw_normal, $._kw_normal)"),
    keywordPrefixBoundaryFixture("alias($.style_phrase, $.style)"),
    keywordPrefixBoundaryFixture().replace('field("style",', "field(dynamicName,"),
    keywordPrefixBoundaryFixture().replace('kw("STYLE", {offset: 3})', "kw(dynamicKeyword)"),
    keywordPrefixBoundaryFixture().replace(
      'kw("STYLE", {offset: 3})',
      'seq(kw("STYLE"), kw("OF"))',
    ),
    keywordPrefixBoundaryFixture().replace(
      "seq($._kw_style, field(",
      "seq(alias($._kw_style, $.style), field(",
    ),
    ...["alias", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      keywordPrefixBoundaryFixture(undefined, undefined, (body) =>
        wrapper === "alias"
          ? `alias(${body}, $.option)`
          : wrapper === "prec.dynamic"
            ? `prec.dynamic(1, ${body})`
            : `${wrapper}(${body})`,
      ),
    ),
    ...["conflicts", "precedences", "supertypes", "externals"].map((metadata) =>
      keywordPrefixBoundaryFixture(
        undefined,
        `inline: ($) => [$._kw_style], ${metadata}: ($) => [[$._kw_style]],`,
      ),
    ),
    keywordPrefixBoundaryFixture(
      undefined,
      "inline: ($) => [$._kw_style], word: ($) => $._kw_style,",
    ),
    keywordPrefixBoundaryFixture(
      undefined,
      "inline: ($) => [$._kw_style], conflicts: ($) => [[$[unknown]]],",
    ),
    keywordPrefixBoundaryFixture().replace(
      "clause: ($)",
      "// oxlint-disable-next-line rule-to-test/contextual-keyword-prefix-boundary\nclause: ($)",
    ),
    keywordPrefixBoundaryFixture().replace(
      "=> seq($._kw_style",
      "=>\n// oxlint-disable-next-line rule-to-test/contextual-keyword-prefix-boundary\nseq($._kw_style",
    ),
    keywordPrefixBoundaryFixture().replace(
      "clause: ($)",
      "// oxlint-disable rule-to-test/contextual-keyword-prefix-boundary\nclause: ($)",
    ),
    beforeColorKeywordBoundary.replace("[$._kw_color]", "[]"),
    `// export const inline = ($) => [$._kw_style];
     const note = "export const inline = ($) => [$._kw_style];";
     ${keywordPrefixBoundaryFixture(undefined, "")}`,
  ],
  invalid: [
    {
      name: "original shared COLOR prefix at both phrase callers",
      code: beforeColorKeywordBoundary,
      errors: [
        {
          message: /_kw_color expands before the phrase-valued "color" field/,
        },
      ],
    },
    {
      name: "another inline keyword and phrase field",
      code: keywordPrefixBoundaryFixture(),
      errors: [
        {
          message: /keeping the exact keyword expansion before general expressions/,
        },
      ],
    },
    {
      name: "phrase and bare flag alternatives preserve scalar contexts",
      code: keywordPrefixBoundaryFixture("choice($._kw_normal, $.style_phrase, $._kw_input)"),
      errors: [{ message: /prioritize LARGE_STATE_COUNT followed by ACTION_COUNT/ }],
    },
    {
      name: "static precedence does not change the keyword boundary",
      code: keywordPrefixBoundaryFixture(undefined, undefined, (body) => `prec.right(${body})`),
      errors: [{ message: /preserve keyword options and field scopes/ }],
    },
    {
      name: "exported keyword inline membership",
      code: `export const inline = ($) => [$._kw_style]; ${keywordPrefixBoundaryFixture(undefined, "")}`,
      errors: [{ message: /hidden keyword boundary at phrase callers/ }],
    },
    {
      name: "comments cannot invent a metadata dependency",
      code: `// conflicts: ($) => [[$._kw_style]]
        const note = 'precedences: ($) => [[$._kw_style]]';
        ${keywordPrefixBoundaryFixture()}`,
      errors: [{ message: /validate complete valid and recovery trees/ }],
    },
  ],
});
const keywordPrefixBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-keyword-prefix-boundary-"));
try {
  const filename = join(keywordPrefixBoundaryDirectory, "grammar", "statements", "style.js"),
    code =
      'export default ({kw}) => ({ clause: ($) => seq($._kw_style, field("style", $.style_phrase)) });';
  mkdirSync(join(keywordPrefixBoundaryDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(keywordPrefixBoundaryDirectory, "grammar.js"),
    'import {inline} from "./grammar/keywords.js"; export default grammar({inline, rules: {}});',
  );
  writeFileSync(
    join(keywordPrefixBoundaryDirectory, "grammar", "keywords.js"),
    'export const inline = ($) => [$._kw_style]; export default ({kw}) => ({_kw_style: ($) => kw("STYLE")});',
  );
  new RuleTester().run(
    "contextual-keyword-prefix-boundary exported inline module",
    contextualKeywordPrefixBoundary,
    {
      valid: [],
      invalid: [
        {
          cwd: keywordPrefixBoundaryDirectory,
          filename,
          code,
          errors: [{ message: /_kw_style expands before/ }],
        },
      ],
    },
  );
  writeFileSync(
    join(keywordPrefixBoundaryDirectory, "grammar", "keywords.js"),
    'export const inline = ($) => []; export default ({kw}) => ({_kw_style: ($) => kw("STYLE")});',
  );
  new RuleTester().run(
    "contextual-keyword-prefix-boundary retained boundary",
    contextualKeywordPrefixBoundary,
    {
      valid: [{ cwd: keywordPrefixBoundaryDirectory, filename, code }],
      invalid: [],
    },
  );
  writeFileSync(
    join(keywordPrefixBoundaryDirectory, "grammar.js"),
    "export default grammar({inline: ($) => [$._kw_style], conflicts: ($) => [[$._kw_style]], rules: {}});",
  );
  new RuleTester().run(
    "contextual-keyword-prefix-boundary root conflict",
    contextualKeywordPrefixBoundary,
    {
      valid: [{ cwd: keywordPrefixBoundaryDirectory, filename, code }],
      invalid: [],
    },
  );
  writeFileSync(
    join(keywordPrefixBoundaryDirectory, "grammar.js"),
    "export default grammar({inline: ($) => [$._kw_style], rules: {}});",
  );
  writeFileSync(
    join(keywordPrefixBoundaryDirectory, "grammar", "precedences", "style.js"),
    "export default ($) => [[$._kw_style, $.value]];",
  );
  new RuleTester().run(
    "contextual-keyword-prefix-boundary external precedence",
    contextualKeywordPrefixBoundary,
    {
      valid: [{ cwd: keywordPrefixBoundaryDirectory, filename, code }],
      invalid: [],
    },
  );
} finally {
  rmSync(keywordPrefixBoundaryDirectory, { recursive: true, force: true });
}

const beforeAvailableKeywordBoundary = readFileSync(
  new URL("./fixtures/available-leading-keywords.js", import.meta.url),
  "utf8",
);
const keywordFieldBoundaryFixture = (
  head = 'choice(kw("START", { offset: 3 }), $._kw_stop)',
  field = 'field("target", $._target)',
  metadata = "",
  wrapper = (body) => body,
) => `export default grammar({ ${metadata} rules: {
  statement: ($) => ${wrapper(`seq(${head}, ${field}, optional($.arguments))`)}
} });`;
new RuleTester().run("leading-keyword-field-boundary", leadingKeywordFieldBoundary, {
  valid: [
    'export default ({kw}) => ({ expression: ($) => seq($.__keywords, field("record", $._record)), __keywords: ($) => choice(kw("FIRST"), kw("LAST")) });',
    keywordFieldBoundaryFixture("$.__keywords"),
    keywordFieldBoundaryFixture('choice(kw("START"))'),
    keywordFieldBoundaryFixture('choice(kw("START"), kw("START"))'),
    keywordFieldBoundaryFixture('choice(kw("START"), $.identifier)'),
    keywordFieldBoundaryFixture('choice(kw("START"), "STOP")'),
    keywordFieldBoundaryFixture('choice(kw("START"), alias($._kw_stop, $.flag))'),
    keywordFieldBoundaryFixture("choice(kw(name), $._kw_stop)"),
    keywordFieldBoundaryFixture('choice(kw("START", options), $._kw_stop)'),
    keywordFieldBoundaryFixture(undefined, 'optional(field("target", $._target))'),
    keywordFieldBoundaryFixture(undefined, 'field("target", optional($._target))'),
    keywordFieldBoundaryFixture(undefined, 'field("target", seq($.first, $.last))'),
    keywordFieldBoundaryFixture(undefined, 'field("target", choice($._target, "DEFAULT"))'),
    keywordFieldBoundaryFixture(undefined, "field(dynamicField, $._target)"),
    keywordFieldBoundaryFixture(undefined, undefined, "inline: ($) => [$.statement],"),
    keywordFieldBoundaryFixture(undefined, undefined, "conflicts: ($) => [[$.statement]],"),
    keywordFieldBoundaryFixture(
      undefined,
      undefined,
      "precedences: ($) => [[$.statement, $.other]],",
    ),
    keywordFieldBoundaryFixture(undefined, undefined, "supertypes: ($) => [$.statement],"),
    keywordFieldBoundaryFixture(undefined, undefined, "externals: ($) => [$.statement],"),
    keywordFieldBoundaryFixture(undefined, undefined, "word: ($) => $.statement,"),
    keywordFieldBoundaryFixture(undefined, undefined, 'conflicts: ($) => [[$["statement"]]],'),
    keywordFieldBoundaryFixture(undefined, undefined, "conflicts: ($) => [[$[unknown]]],"),
    keywordFieldBoundaryFixture(undefined, undefined, "", (body) => `token(${body})`),
    keywordFieldBoundaryFixture(undefined, undefined, "", (body) => `token.immediate(${body})`),
    keywordFieldBoundaryFixture(undefined, undefined, "", (body) => `alias(${body}, $.phrase)`),
    keywordFieldBoundaryFixture(undefined, undefined, "", (body) => `prec.dynamic(1, ${body})`),
    beforeAvailableKeywordBoundary.replace(
      "  available_expression:",
      "  // oxlint-disable-next-line rule-to-test/leading-keyword-field-boundary\n  available_expression:",
    ),
    beforeAvailableKeywordBoundary.replace(
      "export default",
      "// oxlint-disable rule-to-test/leading-keyword-field-boundary\nexport default",
    ),
    beforeAvailableKeywordBoundary.replace(
      'seq(choice(kw("AVAIL"), kw("AVAILABLE")),',
      'seq(kw("AVAIL"),',
    ),
  ],
  invalid: [
    {
      name: "actual available expression before the measured optimization",
      code: beforeAvailableKeywordBoundary,
      errors: [{ message: /required record field/ }],
    },
    {
      name: "other keyword options and symbols with an optional suffix",
      code: keywordFieldBoundaryFixture(),
      errors: [{ message: /distinct tokens, keyword options/ }],
    },
    {
      name: "required field with multiple value alternatives",
      code: keywordFieldBoundaryFixture(
        undefined,
        'field("target", choice($.identifier, $._access))',
      ),
      errors: [{ message: /complete field and suffix at the caller/ }],
    },
    {
      name: "static enclosing precedence stays at the caller",
      code: keywordFieldBoundaryFixture(
        undefined,
        undefined,
        "",
        (body) => `prec.right("binding", ${body})`,
      ),
      errors: [{ message: /enclosing precedence/ }],
    },
    {
      name: "metadata-looking comments and strings do not restrict the owner",
      code: `const note = "conflicts: ($) => [[$.statement]]";
        // inline: ($) => [$.statement]
        ${keywordFieldBoundaryFixture()}`,
      errors: [{ message: /competing reductions/ }],
    },
  ],
});
const keywordFieldBoundaryDirectory = mkdtempSync(join(tmpdir(), "abl-keyword-field-boundary-"));
try {
  const filename = join(keywordFieldBoundaryDirectory, "grammar", "expressions", "query.js");
  writeFileSync(
    join(keywordFieldBoundaryDirectory, "grammar.js"),
    "export default grammar({ rules: {} });",
  );
  new RuleTester().run(
    "leading-keyword-field-boundary cross-file candidate",
    leadingKeywordFieldBoundary,
    {
      valid: [],
      invalid: [
        {
          cwd: keywordFieldBoundaryDirectory,
          filename,
          code: beforeAvailableKeywordBoundary,
          errors: [{ message: /leading keyword choice/ }],
        },
      ],
    },
  );
  writeFileSync(
    join(keywordFieldBoundaryDirectory, "grammar.js"),
    "export default grammar({ conflicts: ($) => [[$.available_expression]], rules: {} });",
  );
  new RuleTester().run(
    "leading-keyword-field-boundary cross-file conflict",
    leadingKeywordFieldBoundary,
    {
      valid: [
        {
          cwd: keywordFieldBoundaryDirectory,
          filename,
          code: beforeAvailableKeywordBoundary,
        },
      ],
      invalid: [],
    },
  );
  writeFileSync(
    join(keywordFieldBoundaryDirectory, "grammar.js"),
    "export default grammar({ rules: {} });",
  );
  mkdirSync(join(keywordFieldBoundaryDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(keywordFieldBoundaryDirectory, "grammar", "precedences", "query.js"),
    "export default ($) => [[$.available_expression, $.value]];",
  );
  new RuleTester().run(
    "leading-keyword-field-boundary cross-file precedence",
    leadingKeywordFieldBoundary,
    {
      valid: [
        {
          cwd: keywordFieldBoundaryDirectory,
          filename,
          code: beforeAvailableKeywordBoundary,
        },
      ],
      invalid: [],
    },
  );
} finally {
  rmSync(keywordFieldBoundaryDirectory, { recursive: true, force: true });
}

const beforeAssignmentMarkerContext = readFileSync(
  new URL("./fixtures/assignment-marker-context.js", import.meta.url),
  "utf8",
);
const keywordAliasTailFixture = (
  metadata = "precedences: ($) => [[$._qualifier, $._markers]],",
  wrap = (body) => body,
) => `export default grammar({ ${metadata} rules: {
  _markers: ($) => choice(alias(kw("START", {offset: 3}), $.identifier), alias($._kw_stop, $.identifier)),
  clause: ($) => ${wrap('seq("SET", field("value", choice($._expression, $._markers)), optional($.suffix))')},
  other: ($) => choice($._markers, $.string_literal)
} });`;
new RuleTester().run("contextual-keyword-alias-tail-inline", contextualKeywordAliasTailInline, {
  valid: [
    keywordAliasTailFixture(""),
    keywordAliasTailFixture().replaceAll("_markers", "markers"),
    keywordAliasTailFixture().replaceAll("_markers", "__markers"),
    keywordAliasTailFixture().replace(
      "alias($._kw_stop, $.identifier)",
      "alias($._kw_stop, $.stop)",
    ),
    keywordAliasTailFixture().replaceAll("$.identifier", "$._identifier"),
    keywordAliasTailFixture().replace("alias($._kw_stop, $.identifier)", "$.identifier"),
    keywordAliasTailFixture().replace("$._kw_stop", 'kw("START", {offset: 3})'),
    keywordAliasTailFixture().replace('kw("START", {offset: 3})', "kw(keyword)"),
    keywordAliasTailFixture().replace('kw("START", {offset: 3})', 'kw("START", options)'),
    keywordAliasTailFixture().replace(
      'choice(alias(kw("START", {offset: 3}), $.identifier), alias($._kw_stop, $.identifier))',
      "choice(alias($._kw_stop, $.identifier))",
    ),
    keywordAliasTailFixture().replace(
      "choice($._expression, $._markers)",
      "choice($._expression, $._markers, $.number_literal)",
    ),
    keywordAliasTailFixture().replace(
      "choice($._expression, $._markers)",
      "choice($._markers, $._markers)",
    ),
    keywordAliasTailFixture().replace('field("value",', "field(fieldName,"),
    keywordAliasTailFixture().replace("optional($.suffix)", "$.suffix"),
    keywordAliasTailFixture().replace("optional($.suffix)", "optional(seq($.suffix, $.end))"),
    keywordAliasTailFixture().replace("optional($.suffix)", "optional($._markers)"),
    keywordAliasTailFixture().replace("optional($.suffix))", "optional($.suffix), $.end)"),
    keywordAliasTailFixture().replace("choice($._markers, $.string_literal)", "$.string_literal"),
    ...["inline", "conflicts", "supertypes", "externals", "word"].map((metadata) =>
      keywordAliasTailFixture(
        `precedences: ($) => [[$._qualifier, $._markers]], ${metadata}: ($) => [$._markers],`,
      ),
    ),
    keywordAliasTailFixture(
      "precedences: ($) => [[$._qualifier, $._markers]], conflicts: ($) => [[$.clause]],",
    ),
    keywordAliasTailFixture(
      "precedences: ($) => [[$._qualifier, $._markers], [$.clause, $.other]],",
    ),
    ...["alias", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      keywordAliasTailFixture(undefined, (body) =>
        wrapper === "alias"
          ? `alias(${body}, $.option)`
          : wrapper === "prec.dynamic"
            ? `prec.dynamic(1, ${body})`
            : `${wrapper}(${body})`,
      ),
    ),
    keywordAliasTailFixture().replace("$.string_literal", "$[unknown]"),
    keywordAliasTailFixture().replace(
      "clause: ($)",
      "// oxlint-disable-next-line rule-to-test/contextual-keyword-alias-tail-inline\nclause: ($)",
    ),
    keywordAliasTailFixture().replace(
      "_markers: ($)",
      "// oxlint-disable-next-line rule-to-test/contextual-keyword-alias-tail-inline\n_markers: ($)",
    ),
    keywordAliasTailFixture().replace(
      "export default",
      "// oxlint-disable rule-to-test/contextual-keyword-alias-tail-inline\nexport default",
    ),
    keywordAliasTailFixture().replace(
      'field("value", choice($._expression, $._markers)), optional($.suffix)',
      'choice(seq(field("value", $._expression), optional($.suffix)), prec("marker_value", seq(field("value", choice(alias(kw("START", {offset: 3}), $.identifier), alias($._kw_stop, $.identifier))), optional($.suffix))))',
    ),
  ],
  invalid: [
    {
      name: "standalone assignment marker choice before the proven expansion",
      code: beforeAssignmentMarkerContext,
      errors: [
        {
          message: /_bare_marker_identifier joins another value in the right field/,
        },
      ],
    },
    {
      name: "another keyword family retains spelling options and its identifier alias",
      code: keywordAliasTailFixture(),
      errors: [{ message: /complete optional suffix/ }],
    },
    {
      name: "static caller precedence remains around the expanded branches",
      code: keywordAliasTailFixture(undefined, (body) => `prec.right("clause", ${body})`),
      errors: [{ message: /Transfer every helper precedence ordering/ }],
    },
    {
      name: "the marker branch may precede the general value branch",
      code: keywordAliasTailFixture().replace(
        "choice($._expression, $._markers)",
        "choice($._markers, $._expression)",
      ),
      errors: [{ message: /alternative order/ }],
    },
    {
      name: "metadata-looking comments and strings do not restrict the selector",
      code: `// inline: ($) => [$._markers]
        const note = "conflicts: ($) => [[$._markers]]";
        ${keywordAliasTailFixture()}`,
      errors: [{ message: /complete valid and recovery trees/ }],
    },
  ],
});
const keywordAliasTailDirectory = mkdtempSync(join(tmpdir(), "abl-keyword-alias-tail-"));
try {
  const filename = join(keywordAliasTailDirectory, "grammar", "statements", "set.js"),
    code = keywordAliasTailFixture("");
  mkdirSync(join(keywordAliasTailDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(keywordAliasTailDirectory, "grammar.js"),
    "export default grammar({rules: {}});",
  );
  writeFileSync(
    join(keywordAliasTailDirectory, "grammar", "precedences", "markers.js"),
    "export default ($) => [[$._qualifier, $._markers]];",
  );
  new RuleTester().run(
    "contextual-keyword-alias-tail-inline external precedence",
    contextualKeywordAliasTailInline,
    {
      valid: [],
      invalid: [{ cwd: keywordAliasTailDirectory, filename, code, errors: 1 }],
    },
  );
  writeFileSync(
    join(keywordAliasTailDirectory, "grammar.js"),
    "export default grammar({conflicts: ($) => [[$._markers]], rules: {}});",
  );
  new RuleTester().run(
    "contextual-keyword-alias-tail-inline external conflict",
    contextualKeywordAliasTailInline,
    {
      valid: [{ cwd: keywordAliasTailDirectory, filename, code }],
      invalid: [],
    },
  );
} finally {
  rmSync(keywordAliasTailDirectory, { recursive: true, force: true });
}

const beforeKeywordListHead = readFileSync(
  new URL("./fixtures/keyword-list-head.js", import.meta.url),
  "utf8",
);
const keywordListHeadFixture = (
  item = 'field("value", $.__demo_value)',
  separator = "$._kw_and",
  wrap = (body) => body,
) => `export default ({kw}) => ({
  option: ($) => ${wrap(`seq($._kw_using, ${item}, optional($.__demo_tail))`)},
  __demo_tail: ($) => seq(${separator}, ${item}, optional($.__demo_tail)),
  __demo_value: ($) => seq(optional($._frame_selector), $._qualified_identifier)
});`;
new RuleTester().run("keyword-list-head-extraction", keywordListHeadExtraction, {
  valid: [
    `export default ({kw}) => ({
      option: ($) => seq($._kw_using, $.__demo_fields),
      __demo_fields: ($) => seq(field("value", $.__demo_value), optional(seq($._kw_and, $.__demo_fields))),
      __demo_value: ($) => seq(optional($._frame_selector), $._qualified_identifier)
    });`,
    keywordListHeadFixture().replaceAll("__demo_tail", "_demo_tail"),
    keywordListHeadFixture().replaceAll("__demo_tail", "demo_tail"),
    keywordListHeadFixture(undefined, '","'),
    keywordListHeadFixture(undefined, "optional($._kw_and)"),
    keywordListHeadFixture(undefined, 'kw("AND", options)'),
    keywordListHeadFixture(undefined, "kw(separator)"),
    keywordListHeadFixture().replace("seq($._kw_using,", 'seq("(",'),
    keywordListHeadFixture().replace(
      'seq($._kw_using, field("value",',
      'seq($._kw_using, field("other",',
    ),
    keywordListHeadFixture().replace("seq($._kw_and,", "seq($._kw_and, $.extra,"),
    keywordListHeadFixture().replace(
      "optional($.__demo_tail)),\n  __demo_value",
      "$.__demo_tail),\n  __demo_value",
    ),
    keywordListHeadFixture('field("value", optional($.identifier))'),
    keywordListHeadFixture("alias(optional($.identifier), $.name)"),
    keywordListHeadFixture('repeat1(field("value", optional($.identifier)))'),
    keywordListHeadFixture("optional($.identifier), repeat($.other)"),
    keywordListHeadFixture('field("value", $.__demo_tail)'),
    keywordListHeadFixture('field("value", prec.dynamic(1, $.identifier))'),
    keywordListHeadFixture('field("value", token.immediate(/[a-z]+/))'),
    keywordListHeadFixture().replace(
      "__demo_value: ($)",
      "other: ($) => $.__demo_tail, __demo_value: ($)",
    ),
    keywordListHeadFixture().replace("$._frame_selector", "$[unknown]"),
    ...[
      "alias",
      "field",
      "token",
      "token.immediate",
      "prec",
      "prec.left",
      "prec.right",
      "prec.dynamic",
    ].map((wrapper) =>
      keywordListHeadFixture(undefined, undefined, (body) =>
        wrapper === "alias"
          ? `alias(${body}, $.option)`
          : wrapper === "field"
            ? `field("option", ${body})`
            : wrapper.startsWith("prec")
              ? `${wrapper}(1, ${body})`
              : `${wrapper}(${body})`,
      ),
    ),
    keywordListHeadFixture().replace(
      "option: ($)",
      "// oxlint-disable-next-line rule-to-test/keyword-list-head-extraction\noption: ($)",
    ),
    keywordListHeadFixture().replace(
      "__demo_tail: ($)",
      "// oxlint-disable-next-line rule-to-test/keyword-list-head-extraction\n__demo_tail: ($)",
    ),
    keywordListHeadFixture().replace(
      "export default",
      "// oxlint-disable rule-to-test/keyword-list-head-extraction\nexport default",
    ),
    keywordListHeadFixture().replace("optional($.__demo_tail))", 'optional($.__demo_tail), ")")'),
    keywordListHeadFixture()
      .replace("export default ({kw}) => ({", "const unrelated = {")
      .replace(/\}\);$/, "};"),
    ...["inline", "conflicts", "supertypes", "externals", "word", "precedences"].map((metadata) =>
      keywordListHeadFixture()
        .replace(
          "export default ({kw}) => ({",
          `export default grammar({${metadata}: ($) => [[$.__demo_tail]], rules: {`,
        )
        .replace(/\}\);$/, "}});"),
    ),
    keywordListHeadFixture()
      .replace(
        "export default ({kw}) => ({",
        "export default grammar({conflicts: ($) => [[$.option]], rules: {",
      )
      .replace(/\}\);$/, "}});"),
  ],
  invalid: [
    {
      name: "the original record USING head and AND tail before the measured rewrite",
      code: beforeKeywordListHead,
      errors: [
        {
          message: /non-empty item and continuation in __record_using_fields_tail/,
        },
      ],
    },
    {
      name: "keyword selectors retain a reused optional frame value and field scope",
      code: keywordListHeadFixture(),
      errors: [
        {
          message: /optional sequence of its exact keyword separator and that head/,
        },
      ],
    },
    {
      name: "literal keyword calls retain abbreviation options",
      code: keywordListHeadFixture(undefined, 'kw("ALSO", {offset: 3})'),
      errors: [{ message: /keyword options and order/ }],
    },
    {
      name: "the shared head may contain multiple valued fields and aliases",
      code: keywordListHeadFixture(
        'field("left", $.identifier), field("right", alias($._name, $.identifier))',
      ),
      errors: [{ message: /preserve item fields, aliases/ }],
    },
    {
      name: "an optional keyword list keeps its outer wrapper",
      code: keywordListHeadFixture(undefined, undefined, (body) => `optional(${body})`),
      errors: 1,
    },
    {
      name: "metadata-looking comments and strings do not restrict the tail",
      code: `// inline: ($) => [$.__demo_tail]
        const note = "conflicts: ($) => [[$.__demo_tail]]";
        ${keywordListHeadFixture()}`,
      errors: [{ message: /complete valid and recovery trees/ }],
    },
  ],
});
const keywordListHeadDirectory = mkdtempSync(join(tmpdir(), "abl-keyword-list-head-"));
try {
  const filename = join(keywordListHeadDirectory, "grammar", "phrases", "record.js"),
    code = keywordListHeadFixture();
  mkdirSync(join(keywordListHeadDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  writeFileSync(
    join(keywordListHeadDirectory, "grammar.js"),
    "export default grammar({rules: {}});",
  );
  new RuleTester().run("keyword-list-head-extraction external grammar", keywordListHeadExtraction, {
    valid: [],
    invalid: [{ cwd: keywordListHeadDirectory, filename, code, errors: 1 }],
  });
  writeFileSync(
    join(keywordListHeadDirectory, "grammar", "precedences", "record.js"),
    "export default ($) => [[$.__demo_tail, $.other]];",
  );
  new RuleTester().run(
    "keyword-list-head-extraction external precedence",
    keywordListHeadExtraction,
    {
      valid: [{ cwd: keywordListHeadDirectory, filename, code }],
      invalid: [],
    },
  );
  rmSync(join(keywordListHeadDirectory, "grammar", "precedences", "record.js"));
  writeFileSync(
    join(keywordListHeadDirectory, "grammar.js"),
    "export default grammar({conflicts: ($) => [[$.__demo_tail]], rules: {}});",
  );
  new RuleTester().run(
    "keyword-list-head-extraction external conflict",
    keywordListHeadExtraction,
    {
      valid: [{ cwd: keywordListHeadDirectory, filename, code }],
      invalid: [],
    },
  );
} finally {
  rmSync(keywordListHeadDirectory, { recursive: true, force: true });
}

const pairedMarkerFieldBody = `seq(
  $._kw_new, optional($._kw_buffer), field("new_record", $.identifier),
  $._kw_old, optional($._kw_buffer), field("old_record", $.identifier)
)`;
const pairedMarkerFieldFixture = (body = pairedMarkerFieldBody) => `
export default ({kw}) => ({
  root: ($) => alias($.__demo_reference, $.referencing_phrase),
  __demo_reference: ($) => choice(
    ${body},
    seq($._kw_old, optional($._kw_value), field("old_field", $.identifier))
  ),
});`;
new RuleTester().run("paired-marker-field-prefix", pairedMarkerFieldPrefix, {
  valid: [
    pairedMarkerFieldFixture(`seq(
      $.__demo_new_record, $._kw_old, optional($._kw_buffer), field("old_record", $.identifier)
    )`),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$._kw_new", "$._kw_old")),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$._kw_new", "$.identifier")),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$._kw_new", "kw(name)")),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$._kw_new", 'kw("NEW", options)')),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$._kw_new", "token(/NEW/i)")),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$._kw_buffer", "$._kw_value")),
    pairedMarkerFieldFixture(
      pairedMarkerFieldBody
        .replaceAll("$._kw_buffer", 'kw("BUFFER", {offset: 3})')
        .replace("offset: 3", "offset: 4"),
    ),
    pairedMarkerFieldFixture(
      pairedMarkerFieldBody.replace("optional($._kw_buffer)", "$._kw_buffer"),
    ),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace('"new_record"', '"old_record"')),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace('"new_record"', "fieldName")),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$.identifier", "$._expression")),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$.identifier", '$["identifier"]')),
    pairedMarkerFieldFixture(
      pairedMarkerFieldBody.replaceAll("$.identifier", "$.__demo_reference"),
    ),
    pairedMarkerFieldFixture(
      pairedMarkerFieldBody.replace("$.identifier", "alias($.identifier, $.name)"),
    ),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("$._kw_new, ", "")),
    pairedMarkerFieldFixture(pairedMarkerFieldBody.replace("seq(", 'seq("EXTRA", ')),
    ...["alias", "field", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
      pairedMarkerFieldFixture(`${wrapper}(${pairedMarkerFieldBody}, $.label)`),
    ),
    pairedMarkerFieldFixture(`prec(level, ${pairedMarkerFieldBody})`),
    pairedMarkerFieldFixture("seq(...parts)"),
    pairedMarkerFieldFixture().replace(
      "__demo_reference: ($)",
      "// oxlint-disable-next-line rule-to-test/paired-marker-field-prefix\n__demo_reference: ($)",
    ),
    pairedMarkerFieldFixture(
      `// oxlint-disable-next-line rule-to-test/paired-marker-field-prefix\n${pairedMarkerFieldBody}`,
    ),
    pairedMarkerFieldFixture(
      pairedMarkerFieldBody.replace(
        "$._kw_new",
        "// oxlint-disable-next-line rule-to-test/paired-marker-field-prefix\n$._kw_new",
      ),
    ),
    `const unrelated = { reference: ($) => ${pairedMarkerFieldBody} };`,
  ],
  invalid: [
    {
      name: "original ON NEW and OLD BUFFER clauses",
      code: pairedMarkerFieldFixture(),
      errors: [
        {
          message: /extracting the complete new_record prefix into a hidden helper/,
        },
      ],
    },
    {
      name: "static keyword options and an enclosing precedence remain at their scopes",
      code: pairedMarkerFieldFixture(
        `prec.right("reference", ${pairedMarkerFieldBody
          .replace("$._kw_new", 'kw("NEW", {offset: 2})')
          .replace("$._kw_old", 'kw("OLD", {offset: 2})')
          .replaceAll("$._kw_buffer", 'kw("BUFFER", {offset: 3})')})`,
      ),
      errors: [
        {
          message: /large states before actions and compare complete valid and recovery trees/,
        },
      ],
    },
    {
      name: "distinct names with the same compound value symbol",
      code: pairedMarkerFieldFixture(
        pairedMarkerFieldBody.replaceAll("$.identifier", "$._qualified_identifier"),
      ),
      errors: 1,
    },
    {
      name: "other rule directives do not suppress this suggestion",
      code: pairedMarkerFieldFixture().replace(
        "__demo_reference: ($)",
        "// oxlint-disable-next-line rule-to-test/body-extraction\n__demo_reference: ($)",
      ),
      errors: 1,
    },
  ],
});

const optionalFlagChoiceOriginal = readFileSync(
  new URL("./fixtures/optional-flag-choice.js", import.meta.url),
  "utf8",
);
const requiredFlagChoice = `choice(
  seq(alias(kw("BIND"), $.bind), optional(alias(kw("BY-VALUE"), $.by_value))),
  alias(kw("BY-VALUE"), $.by_value)
)`;
const optionalFlagChoiceBody = `seq(optional(alias(kw("APPEND"), $.append)), ${requiredFlagChoice})`;
const optionalFlagChoiceFixture = (body = optionalFlagChoiceBody) => `
export default ({kw}) => ({
  first: ($) => seq("FIRST", optional($.__demo_options)),
  second: ($) => seq("SECOND", optional($.__demo_options)),
  __demo_options: ($) => ${body},
});`;
const optionalFlagChoiceDirectory = mkdtempSync(join(tmpdir(), "abl-optional-flag-choice-"));
const optionalFlagChoiceCase = (code) => ({
  cwd: optionalFlagChoiceDirectory,
  filename: join(optionalFlagChoiceDirectory, "grammar", "statements", "demo.js"),
  code,
});
try {
  new RuleTester().run("optional-flag-choice-extraction", optionalFlagChoiceExtraction, {
    valid: [
      optionalFlagChoiceFixture('seq(optional(alias(kw("APPEND"), $.append)), $.__demo_passing)'),
      optionalFlagChoiceFixture().replace("optional($.__demo_options)", "$.identifier"),
      optionalFlagChoiceFixture().replaceAll("__demo_options", "demo_options"),
      optionalFlagChoiceFixture().replaceAll("__demo_options", "_demo_options"),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace("optional(alias", 'field("flag", alias'),
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace(
          'optional(alias(kw("APPEND"), $.append))',
          'alias(kw("APPEND"), $.append)',
        ),
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace('alias(kw("APPEND"), $.append)', 'kw("APPEND")'),
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace('alias(kw("APPEND"), $.append)', "$.value"),
      ),
      optionalFlagChoiceFixture(optionalFlagChoiceBody.replace('kw("APPEND")', "kw(prefix)")),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace('kw("APPEND")', 'kw("APPEND", options)'),
      ),
      optionalFlagChoiceFixture(optionalFlagChoiceBody.replace('kw("APPEND")', "token(/APPEND/i)")),
      optionalFlagChoiceFixture(optionalFlagChoiceBody.replace("$.append", "$._append")),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace(
          'optional(alias(kw("BY-VALUE"), $.by_value))',
          'alias(kw("BY-VALUE"), $.by_value)',
        ),
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace(
          'optional(alias(kw("BY-VALUE"), $.by_value))',
          'optional(alias(kw("BY-VALUE"), $.different))',
        ),
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace(
          'optional(alias(kw("BY-VALUE"), $.by_value))',
          'optional(alias(kw("BY-VALUE", {offset: 3}), $.by_value))',
        ),
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace(
          'alias(kw("BIND"), $.bind)',
          'alias(kw("BY-VALUE"), $.by_value)',
        ),
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace(
          'alias(kw("APPEND"), $.append)',
          'alias(kw("BIND"), $.bind)',
        ),
      ),
      optionalFlagChoiceFixture(
        'seq(optional(alias(kw("APPEND"), $.append)), optional($.__demo_passing))',
      ),
      optionalFlagChoiceFixture('seq(optional(alias(kw("APPEND"), $.append)), choice(...flags))'),
      optionalFlagChoiceFixture(`prec.right(${optionalFlagChoiceBody})`),
      optionalFlagChoiceFixture(
        `seq("EXTRA", optional(alias(kw("APPEND"), $.append)), ${requiredFlagChoice})`,
      ),
      optionalFlagChoiceFixture().replace("$.__demo_options", '$["__demo_options"]'),
      ...["alias", "field", "token", "token.immediate", "prec.dynamic"].map((wrapper) =>
        optionalFlagChoiceFixture().replace(
          "$.__demo_options",
          `${wrapper}($.__demo_options, $.value)`,
        ),
      ),
      optionalFlagChoiceFixture().replace(
        "__demo_options: ($)",
        "// oxlint-disable-next-line rule-to-test/optional-flag-choice-extraction\n__demo_options: ($)",
      ),
      optionalFlagChoiceFixture(
        `// oxlint-disable-next-line rule-to-test/optional-flag-choice-extraction\n${optionalFlagChoiceBody}`,
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace(
          "choice(",
          "// oxlint-disable-next-line rule-to-test/optional-flag-choice-extraction\nchoice(",
        ),
      ),
      optionalFlagChoiceFixture(
        optionalFlagChoiceBody.replace(
          'optional(alias(kw("APPEND")',
          '// oxlint-disable-next-line rule-to-test/optional-flag-choice-extraction\noptional(alias(kw("APPEND")',
        ),
      ),
      "const unrelated = { flags: ($) => " + optionalFlagChoiceBody + " };",
      ...["inline", "conflicts", "supertypes", "externals", "precedences", "extras"].map((key) =>
        optionalFlagChoiceFixture()
          .replace(
            "export default ({kw}) => ({",
            `export default grammar({${key}: ($) => [[$.__demo_options]], rules: {`,
          )
          .replace(/\}\);$/, "}});"),
      ),
    ].map(optionalFlagChoiceCase),
    invalid: [
      {
        ...optionalFlagChoiceCase(optionalFlagChoiceOriginal),
        name: "the original function table parameter flags before the measured extraction",
        errors: [{ message: /__function_table_options.*4 local uses/ }],
      },
      {
        ...optionalFlagChoiceCase(optionalFlagChoiceFixture()),
        name: "an optional prefix and a required ordered flag suffix",
        errors: [
          {
            message: /extracting the complete nonempty choice into a hidden helper/,
          },
        ],
      },
      {
        ...optionalFlagChoiceCase(
          optionalFlagChoiceFixture(
            optionalFlagChoiceBody.replaceAll('kw("BY-VALUE")', 'kw("BY-VALUE", {offset: 3})'),
          ),
        ),
        name: "matching keyword abbreviation options remain exact",
        errors: [
          {
            message: /Preserve every alias, keyword option, alternative and suffix order/,
          },
        ],
      },
      {
        ...optionalFlagChoiceCase(
          optionalFlagChoiceFixture(
            optionalFlagChoiceBody
              .replaceAll('kw("BIND")', "$._kw_bind")
              .replaceAll('kw("BY-VALUE")', "$._kw_by_value"),
          ),
        ),
        name: "inline keyword references may supply the flags",
        errors: 1,
      },
      {
        ...optionalFlagChoiceCase(
          optionalFlagChoiceFixture().replace(
            "__demo_options: ($)",
            "// oxlint-disable-next-line rule-to-test/body-extraction\n__demo_options: ($)",
          ),
        ),
        name: "a different rule suppression does not hide the candidate",
        errors: [{ message: /LARGE_STATE_COUNT before ACTION_COUNT/ }],
      },
      {
        ...optionalFlagChoiceCase(
          '// inline: ($) => [$.__demo_options]\nconst note = "conflicts: ($) => [[$.__demo_options]]";\n' +
            optionalFlagChoiceFixture(),
        ),
        name: "metadata-looking strings and comments do not restrict the helper",
        errors: [{ message: /complete valid and recovery trees/ }],
      },
    ],
  });

  mkdirSync(join(optionalFlagChoiceDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  for (const key of ["inline", "conflicts", "supertypes", "externals", "precedences", "extras"]) {
    writeFileSync(
      join(optionalFlagChoiceDirectory, "grammar.js"),
      `export default grammar({${key}: ($) => [[$.__demo_options]], rules: {}});`,
    );
    new RuleTester().run(
      `optional-flag-choice-extraction external ${key}`,
      optionalFlagChoiceExtraction,
      {
        valid: [optionalFlagChoiceCase(optionalFlagChoiceFixture())],
        invalid: [],
      },
    );
  }
  writeFileSync(
    join(optionalFlagChoiceDirectory, "grammar.js"),
    "export default grammar({rules: {}});",
  );
  writeFileSync(
    join(optionalFlagChoiceDirectory, "grammar", "precedences", "demo.js"),
    "export default ($) => [[$.__demo_options, $.other]];",
  );
  new RuleTester().run(
    "optional-flag-choice-extraction external precedence file",
    optionalFlagChoiceExtraction,
    {
      valid: [optionalFlagChoiceCase(optionalFlagChoiceFixture())],
      invalid: [],
    },
  );
} finally {
  rmSync(optionalFlagChoiceDirectory, { recursive: true, force: true });
}

const optionalAliasTailOriginal = readFileSync(
  new URL("./fixtures/optional-alias-tail.js", import.meta.url),
  "utf8",
);
const optionalAliasTailChoice = `choice(
  alias(kw("NO-CONVERT"), $.no_convert),
  alias($.__demo_convert, $.convert_phrase)
)`;
const optionalAliasTailBody = `seq(
  kw("DEMO"), optional(kw("FROM")), field("source", $._expression),
  optional(seq(kw("FOR"), field("length", $._expression))),
  kw("TO"), field("target", $._expression), optional(${optionalAliasTailChoice})
)`;
const optionalAliasTailPhrase = `seq(
  kw("CONVERT"), optional(seq(kw("CODEPAGE"), field("codepage", $._expression)))
)`;
const optionalAliasTailFixture = (
  body = optionalAliasTailBody,
  phrase = optionalAliasTailPhrase,
) => `
export default ({kw}) => ({
  root: ($) => seq($.__demo_body, "."),
  __demo_body: ($) => ${body},
  __demo_convert: ($) => ${phrase},
});`;
const optionalAliasTailDirectory = mkdtempSync(join(tmpdir(), "abl-optional-alias-tail-"));
const optionalAliasTailCase = (code) => ({
  cwd: optionalAliasTailDirectory,
  filename: join(optionalAliasTailDirectory, "grammar", "statements", "demo.js"),
  code,
});
try {
  new RuleTester().run("optional-alias-tail-extraction", optionalAliasTailExtraction, {
    valid: [
      optionalAliasTailFixture(
        optionalAliasTailBody.replace(optionalAliasTailChoice, "$.__demo_conversion"),
      ).replace(/\}\);$/, `__demo_conversion: ($) => ${optionalAliasTailChoice}, });`),
      optionalAliasTailFixture().replaceAll("__demo_body", "demo_body"),
      optionalAliasTailFixture().replaceAll("__demo_body", "_demo_body"),
      optionalAliasTailFixture().replace("seq($.__demo_body,", "seq($.identifier,"),
      optionalAliasTailFixture(optionalAliasTailBody.replace('kw("DEMO")', "$.identifier")),
      optionalAliasTailFixture(optionalAliasTailBody.replace('optional(kw("FROM")), ', "")),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace(
          `optional(${optionalAliasTailChoice})`,
          optionalAliasTailChoice,
        ),
      ),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace(
          `optional(${optionalAliasTailChoice})`,
          `optional(${optionalAliasTailChoice}), kw("END")`,
        ),
      ),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace(optionalAliasTailChoice, "choice(...options)"),
      ),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace(
          "alias($.__demo_convert, $.convert_phrase)",
          'alias(kw("CONVERT"), $.convert_phrase)',
        ),
      ),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace('kw("NO-CONVERT")', "$.__demo_convert"),
      ),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace('alias(kw("NO-CONVERT"), $.no_convert)', 'kw("NO-CONVERT")'),
      ),
      optionalAliasTailFixture(optionalAliasTailBody.replace("$.no_convert", "$._no_convert")),
      optionalAliasTailFixture(optionalAliasTailBody.replace("$.no_convert", "$.convert_phrase")),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace("$.__demo_convert", "$.convert_phrase"),
      ),
      optionalAliasTailFixture().replaceAll("__demo_convert", "_demo_convert"),
      optionalAliasTailFixture().replace("__demo_convert: ($)", "__other_convert: ($)"),
      optionalAliasTailFixture(optionalAliasTailBody.replace('kw("NO-CONVERT")', "kw(flag)")),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace('kw("NO-CONVERT")', 'kw("NO-CONVERT", options)'),
      ),
      optionalAliasTailFixture(
        optionalAliasTailBody.replace('kw("NO-CONVERT")', "token(/NO-CONVERT/i)"),
      ),
      optionalAliasTailFixture(optionalAliasTailBody.replace("$.no_convert", '$["no_convert"]')),
      optionalAliasTailFixture().replace("$.__demo_body", '$["__demo_body"]'),
      optionalAliasTailFixture(optionalAliasTailBody.replace("choice(", "choose(")),
      optionalAliasTailFixture(optionalAliasTailBody.replace('kw("FROM")', "$.__demo_body")),
      optionalAliasTailFixture(undefined, 'seq(kw("CONVERT"), $.__demo_body)'),
      optionalAliasTailFixture(undefined, 'seq(kw("CONVERT"), optional($.__demo_convert))'),
      optionalAliasTailFixture(undefined, 'seq(kw("CONVERT"), $.__demo_other)').replace(
        /\}\);$/,
        "__demo_other: ($) => optional($.__demo_convert), });",
      ),
      optionalAliasTailFixture(undefined, 'kw("CONVERT")'),
      optionalAliasTailFixture(undefined, 'seq(kw("CONVERT"))'),
      optionalAliasTailFixture(undefined, 'seq(optional(kw("CONVERT")), optional($.identifier))'),
      optionalAliasTailFixture(undefined, "seq($.identifier, optional($.identifier))"),
      optionalAliasTailFixture(undefined, 'seq(kw("CONVERT"), dynamicParts())'),
      optionalAliasTailFixture(undefined, 'seq(kw("CONVERT"), token(/VALUE/i))'),
      ...["alias", "field", "token", "token.immediate", "prec.dynamic", "prec.right"].flatMap(
        (wrapper) => [
          optionalAliasTailFixture(`${wrapper}(${optionalAliasTailBody}, $.value)`),
          optionalAliasTailFixture(
            optionalAliasTailBody.replace(
              optionalAliasTailChoice,
              `${wrapper}(${optionalAliasTailChoice}, $.value)`,
            ),
          ),
          optionalAliasTailFixture(undefined, `${wrapper}(${optionalAliasTailPhrase}, $.value)`),
          optionalAliasTailFixture().replace("$.__demo_body", `${wrapper}($.__demo_body, $.value)`),
        ],
      ),
      ...["__demo_body: ($)", "__demo_convert: ($)"].map((target) =>
        optionalAliasTailFixture().replace(
          target,
          `// oxlint-disable-next-line rule-to-test/optional-alias-tail-extraction\n${target}`,
        ),
      ),
      optionalAliasTailFixture(
        `// oxlint-disable-next-line rule-to-test/optional-alias-tail-extraction\n${optionalAliasTailBody}`,
      ),
      ...["optional(choice(", "choice(", 'alias(kw("NO-CONVERT")', "alias($.__demo_convert"].map(
        (target) =>
          optionalAliasTailFixture(
            optionalAliasTailBody.replace(
              target,
              `// oxlint-disable-next-line rule-to-test/optional-alias-tail-extraction\n${target}`,
            ),
          ),
      ),
      `const unrelated = { body: ($) => ${optionalAliasTailBody} };`,
      ...[
        "inline",
        "conflicts",
        "supertypes",
        "externals",
        "precedences",
        "extras",
        "word",
      ].flatMap((key) =>
        ["__demo_body", "__demo_convert"].map((name) =>
          optionalAliasTailFixture()
            .replace(
              "export default ({kw}) => ({",
              `export default grammar({${key}: ($) => [[$.${name}]], rules: {`,
            )
            .replace(/\}\);$/, "}});"),
        ),
      ),
    ].map(optionalAliasTailCase),
    invalid: [
      {
        ...optionalAliasTailCase(optionalAliasTailOriginal),
        name: "the original COPY-LOB conversion choice before measured extraction",
        errors: [
          {
            message:
              /__copy_lob_prefix.*optional choice between a named keyword flag and a named compound phrase/,
          },
        ],
      },
      {
        ...optionalAliasTailCase(optionalAliasTailFixture()),
        name: "a mixed alias choice follows independent optional clauses",
        errors: [
          {
            message:
              /complete nonempty choice into a hidden helper, leaving optionality at its current site/,
          },
        ],
      },
      {
        ...optionalAliasTailCase(
          optionalAliasTailFixture(
            optionalAliasTailBody.replace(
              optionalAliasTailChoice,
              'choice(alias($.__demo_convert, $.convert_phrase), alias(kw("NO-CONVERT"), $.no_convert))',
            ),
          ),
        ),
        name: "phrase-first ordering must remain intact",
        errors: [
          {
            message:
              /Preserve every source rule, alias, field, keyword option and alternative order/,
          },
        ],
      },
      {
        ...optionalAliasTailCase(
          optionalAliasTailFixture(
            optionalAliasTailBody.replace('kw("NO-CONVERT")', 'kw("NO-CONVERT", {offset: 4})'),
          ),
        ),
        name: "static abbreviation options are preserved",
        errors: 1,
      },
      {
        ...optionalAliasTailCase(
          optionalAliasTailFixture(
            optionalAliasTailBody.replace('kw("NO-CONVERT")', "$._kw_no_convert"),
            optionalAliasTailPhrase.replace('kw("CONVERT")', "$._kw_convert"),
          ),
        ),
        name: "keyword references can supply the flag and phrase head",
        errors: 1,
      },
      {
        ...optionalAliasTailCase(
          optionalAliasTailFixture().replace(
            "__demo_body: ($)",
            "// oxlint-disable-next-line rule-to-test/body-extraction\n__demo_body: ($)",
          ),
        ),
        name: "another rule's suppression does not hide this suggestion",
        errors: [{ message: /LARGE_STATE_COUNT before ACTION_COUNT/ }],
      },
      {
        ...optionalAliasTailCase(
          '// inline: ($) => [$.__demo_body]\nconst note = "conflicts: ($) => [[$.__demo_convert]]";\n' +
            optionalAliasTailFixture(),
        ),
        name: "metadata-looking comments and strings do not restrict the candidate",
        errors: [{ message: /complete valid and recovery trees/ }],
      },
    ],
  });

  mkdirSync(join(optionalAliasTailDirectory, "grammar", "precedences"), {
    recursive: true,
  });
  for (const key of ["inline", "conflicts", "supertypes", "externals", "precedences", "extras"]) {
    for (const name of ["__demo_body", "__demo_convert"]) {
      writeFileSync(
        join(optionalAliasTailDirectory, "grammar.js"),
        `export default grammar({${key}: ($) => [[$.${name}]], rules: {}});`,
      );
      new RuleTester().run(
        `optional-alias-tail-extraction external ${key} ${name}`,
        optionalAliasTailExtraction,
        {
          valid: [optionalAliasTailCase(optionalAliasTailFixture())],
          invalid: [],
        },
      );
    }
  }
  writeFileSync(
    join(optionalAliasTailDirectory, "grammar.js"),
    "export default grammar({rules: {}});",
  );
  writeFileSync(
    join(optionalAliasTailDirectory, "grammar", "precedences", "demo.js"),
    "export default ($) => [[$.__demo_convert, $.other]];",
  );
  new RuleTester().run(
    "optional-alias-tail-extraction external precedence file",
    optionalAliasTailExtraction,
    {
      valid: [optionalAliasTailCase(optionalAliasTailFixture())],
      invalid: [],
    },
  );
} finally {
  rmSync(optionalAliasTailDirectory, { recursive: true, force: true });
}
