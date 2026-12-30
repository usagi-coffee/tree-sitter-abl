export default ({ kw }) => ({
  // eslint-disable-next-line tree-sitter-optimize/sequence-subset
  preselect_phrase: ($) =>
    seq(
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      kw("PRESELECT"),
      $.preselect_record_list,
      optional(
        prec.right(
          seq(
            optional($._kw_break),
            // eslint-disable-next-line tree-sitter-optimize/recurse
            repeat1(
              choice(
                seq(
                  $._kw_by,
                  field("by", $._expression),
                  // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
                  optional(kw("DESCENDING", { offset: 4 })),
                ),
                // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
                seq($._collate_body, optional(kw("DESCENDING", { offset: 4 }))),
              ),
            ),
          ),
        ),
      ),
    ),
});
