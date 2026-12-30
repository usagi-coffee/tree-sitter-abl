export default ({ kw }) => ({
  menu_definition: ($) => seq($.__menu_prefix, $._terminator),

  // eslint-disable-next-line tree-sitter-optimize/single-use-sequence
  __menu_prefix: ($) => seq($._define_scope_prefix, $._kw_menu, $.__menu_body),

  // eslint-disable-next-line tree-sitter-optimize/scoped-declaration-body-inline
  __menu_body: ($) => seq(field("name", $.identifier), optional($.__menu_options)),
  __menu_options: ($) => prec.right(seq($.__menu_option, optional($.__menu_options))),
  // eslint-disable-next-line tree-sitter-optimize/body-extraction
  __menu_option: ($) =>
    choice(
      $._color_font_option,
      // eslint-disable-next-line tree-sitter-optimize/shared-sequence
      seq($._kw_title, field("title", $._expression)),
      // eslint-disable-next-line tree-sitter-optimize/shared-sequence
      seq($._kw_like, field("like", $.identifier)),
      alias(kw("MENUBAR"), $.menubar),
      $._aliased_menu_item,
      alias($._menu_submenu, $.submenu_item),
      alias(kw("RULE"), $.rule),
      alias($._kw_skip, $.skip),
    ),
});
