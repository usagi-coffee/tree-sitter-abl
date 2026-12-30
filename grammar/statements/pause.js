export default ({ kw }) => ({
  pause_statement: ($) => seq($.__pause_prefix, $._terminator),
  __pause_prefix: ($) =>
    // eslint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
    seq(
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      kw("PAUSE"),
      optional(field("duration", $._expression)),
      optional(alias(kw("BEFORE-HIDE"), $.before_hide)),
      optional($.__pause_message_window_tail),
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice, tree-sitter-optimize/optional-tail-choice-collapse
  __pause_message_window_tail: ($) =>
    choice(seq($.__pause_message, optional($.in_window_phrase)), $.in_window_phrase),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __pause_message: ($) =>
    choice(
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      seq(kw("MESSAGE"), field("message", $.string_literal)),
      alias(kw("NO-MESSAGE"), $.no_message),
    ),
});
