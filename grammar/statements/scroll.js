export default ({ kw }) => ({
  scroll_statement: ($) => seq($.__scroll_prefix, $._terminator),
  __scroll_prefix: ($) =>
    // eslint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
    seq(
      $._kw_scroll,
      optional(alias(kw("FROM-CURRENT"), $.from_current)),
      optional($.__scroll_direction),
      optional($.frame_phrase),
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __scroll_direction: ($) => choice(alias($._kw_up, $.up), alias($._kw_down, $.down)),
});
