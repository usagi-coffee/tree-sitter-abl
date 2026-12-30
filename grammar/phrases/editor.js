export default ({ kw }) => ({
  editor_phrase: ($) =>
    seq($._kw_editor, optional($.__editor_options), $.__editor_size, optional($.__editor_options)),
  __editor_options: ($) => prec.right(seq($.__editor_option, optional($.__editor_options))),
  // eslint-disable-next-line tree-sitter-optimize/body-extraction
  __editor_option: ($) =>
    choice(
      // eslint-disable-next-line tree-sitter-optimize/shared-sequence
      seq(kw("BUFFER-CHARS"), field("buffer_chars", $.number_literal)),
      // eslint-disable-next-line tree-sitter-optimize/shared-sequence
      seq(kw("BUFFER-LINES"), field("buffer_lines", $.number_literal)),
      alias($._kw_large, $.large),
      // eslint-disable-next-line tree-sitter-optimize/shared-sequence
      seq($._kw_max_chars, field("max_chars", $.number_literal)),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("NO-BOX"), $.no_box),
      alias($._kw_no_word_wrap, $.no_word_wrap),
      $._scrollbar_option,
      $._tooltip_phrase,
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __editor_size: ($) =>
    choice(
      $.size_phrase,
      // eslint-disable-next-line tree-sitter-optimize/shared-sequence, tree-sitter-optimize/sequence-subset
      seq(
        // eslint-disable-next-line tree-sitter-optimize/shared-valued-fragment
        kw("INNER-CHARS"),
        // eslint-disable-next-line tree-sitter-optimize/shared-field-marker
        field("inner_chars", $.number_literal),
        // eslint-disable-next-line tree-sitter-optimize/shared-valued-fragment
        $._kw_inner_lines,
        field("inner_lines", $.number_literal),
      ),
      seq(
        // eslint-disable-next-line tree-sitter-optimize/shared-valued-fragment
        $._kw_inner_lines,
        field("inner_lines", $.number_literal),
        $._inner_chars_value,
      ),
    ),
});
