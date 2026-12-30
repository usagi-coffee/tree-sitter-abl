export default ({ kw }) => ({
  hide_statement: ($) => seq($.__hide_prefix, $._terminator),
  // eslint-disable-next-line tree-sitter-optimize/single-use-keyword-sequence
  __hide_prefix: ($) =>
    // eslint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
    seq(kw("HIDE"), optional($._stream_phrase), optional($.__hide_after_stream)),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice, tree-sitter-optimize/optional-tail-choice-collapse
  __hide_after_stream: ($) =>
    choice(seq($.__hide_target, optional($.__hide_window_tail)), $.__hide_window_tail),
  __hide_window_tail: ($) =>
    choice(
      seq(alias(kw("NO-PAUSE"), $.no_pause), optional($.in_window_phrase)),
      $.in_window_phrase,
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __hide_target: ($) =>
    choice(
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("MESSAGE"), $.message),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("ALL"), $.all),
      $._widget_phrases,
    ),
});
