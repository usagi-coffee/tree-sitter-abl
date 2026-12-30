export default ({ kw }) => ({
  submenu_definition: ($) => seq($.__submenu_prefix, $._terminator),

  // eslint-disable-next-line tree-sitter-optimize/single-use-keyword-sequence, tree-sitter-optimize/single-use-sequence
  __submenu_prefix: ($) => seq($._define_private_prefix, $._kw_sub_menu, $.__submenu_body),

  __submenu_body: ($) => seq(field("name", $.identifier), optional($.__submenu_options)),
  __submenu_options: ($) => prec.right(seq($.__submenu_option, optional($.__submenu_options))),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __submenu_option: ($) =>
    choice(
      $._color_font_option,
      alias(kw("SUB-MENU-HELP"), $.submenu_help),
      // eslint-disable-next-line tree-sitter-optimize/shared-sequence
      seq($._kw_like, field("like", $.identifier)),
      alias($.__submenu_element, $.menu_element),
    ),
  // eslint-disable-next-line tree-sitter-optimize/choice-subset
  __submenu_element: ($) =>
    choice(
      $._aliased_menu_item,
      // eslint-disable-next-line tree-sitter-optimize/shared-item-alias
      alias($._menu_submenu, $.submenu_item),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("RULE"), $.rule),
      alias($._kw_skip, $.skip),
    ),
});
