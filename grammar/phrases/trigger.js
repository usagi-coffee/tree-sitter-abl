export default ({ kw }) => ({
  trigger_phrase: ($) =>
    choice(seq($._kw_triggers, $.__triggers_body), seq($._kw_on, $.__trigger_event_list)),

  __triggers_body: ($) => prec.right(seq(":", $.__triggers_entries, optional($._kw_triggers))),
  __triggers_entries: ($) => choice(seq($.__triggers_entry, $.__triggers_entries), $._kw_end),
  __triggers_entry: ($) =>
    seq(
      $._kw_on,
      field("event", $.__trigger_event_list),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      optional(alias(kw("ANYWHERE"), $.anywhere)),
      $.__trigger_action,
    ),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice
  __trigger_action: ($) =>
    choice(alias(seq(kw("DO"), $.__trigger_body_tail), $.trigger_body), $.__persistent_trigger),

  // oxlint-disable-next-line tree-sitter-optimize/left-recursive-list
  __trigger_event_list: ($) => seq($._events, optional(seq(",", $.__trigger_event_list))),

  __trigger_body_tail: ($) =>
    choice(
      seq(
        seq(
          field("variable", $.identifier),
          "=",
          // oxlint-disable-next-line tree-sitter-optimize/shared-field-marker
          field("start", $._expression),
          $._kw_to,
          field("end", $._expression),
        ),
        optional($.__trigger_body_after_loop),
      ),
      $.__trigger_body_after_loop,
    ),
  // oxlint-disable-next-line tree-sitter-optimize/multi-use-required-tail-choice-inline
  __trigger_body_after_loop: ($) =>
    choice(seq($.__trigger_down_phrase, $.__trigger_body_block), $.__trigger_body_block),
  __trigger_body_block: ($) => seq(":", $._compound_body, "."),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-keyword-sequence, tree-sitter-optimize/single-use-sequence
  __trigger_down_phrase: ($) =>
    // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
    seq($._kw_down, optional($._kw_to), optional(field("down", $._expression))),

  __persistent_trigger: ($) =>
    // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
    seq(
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      kw("PERSISTENT"),
      $._kw_run,
      field("procedure", $.__persistent_trigger_procedure),
      optional($.__persistent_trigger_tail),
      optional($._terminator_dot),
    ),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice, tree-sitter-optimize/single-use-field-choice
  __persistent_trigger_procedure: ($) =>
    choice($._qualified_identifier, $.string_literal, $._aliased_value_expression),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice
  __persistent_trigger_tail: ($) =>
    choice(
      seq($._kw_in, field("handle", $._expression), optional($.__persistent_trigger_parameters)),
      $.__persistent_trigger_parameters,
    ),
  // Keep a shared parameter-list reduction to limit action-table growth.
  // oxlint-disable-next-line tree-sitter-optimize/closing-delimiter-hoist, tree-sitter-optimize/multi-use-private-delimited-field-inline
  __persistent_trigger_parameters: ($) => seq("(", field("parameters", $._expressions), ")"),
});
