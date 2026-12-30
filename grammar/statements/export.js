export default ({ kw }) => ({
  export_statement: ($) => seq($.__export_statement_body, $._terminator),
  __export_statement_body: ($) =>
    seq(
      $.__export_statement_head,
      optional(seq(optional($.delimiter_phrase), $._expression_list, optional($.__export_tail))),
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-keyword-sequence
  __export_statement_head: ($) => seq(kw("EXPORT"), optional($._stream_phrase)),

  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __export_tail: ($) =>
    choice(
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      seq(
        seq($._kw_except, $._import_export_except_names),
        optional(alias(kw("NO-LOBS"), $.no_lobs)),
      ),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("NO-LOBS"), $.no_lobs),
    ),
});
