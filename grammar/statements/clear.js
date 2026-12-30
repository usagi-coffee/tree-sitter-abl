export default ({ kw }) => ({
  clear_statement: ($) => seq($.__clear_prefix, $._terminator),
  __clear_prefix: ($) =>
    // eslint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
    seq(
      $._kw_clear,
      optional($._frame_identifier_phrase),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      optional(alias(kw("ALL"), $.all)),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      optional(alias(kw("NO-PAUSE"), $.no_pause)),
    ),
});
