export default ({ kw }) => ({
  class_definition: ($) => seq($.__class_prefix, $._terminator),

  // oxlint-disable-next-line tree-sitter-optimize/single-use-keyword-sequence, tree-sitter-optimize/single-use-sequence
  __class_prefix: ($) => seq(optional($.__class_options), $._kw_class, $.__class_body),

  __class_body: ($) =>
    seq(
      field("name", $._type_name),
      optional($.__class_options),
      $.__class_definition_compound_body,
    ),
  __class_definition_compound_body: ($) =>
    seq($.__class_body_opener, $.__class_definition_items, optional($._kw_class)),

  // oxlint-disable-next-line tree-sitter-optimize/body-extraction
  __class_definition_items: ($) =>
    choice(
      prec.right(
        seq(
          choice(
            $.variable_definition,
            $.temp_table_definition,
            $.work_table_definition,
            $.workfile_definition,
            $.stream_definition,
            $.image_definition,
            $.buffer_definition,
            alias($.data_source_class_definition, $.data_source_definition),
            $.query_definition,
            $.dataset_definition,
            $.button_definition,
            $.browse_definition,
            $.frame_definition,
            $.menu_definition,
            $.submenu_definition,
            $.rectangle_definition,
            $.event_definition,
            $.procedure_definition,
            $.function_definition,
            $.function_forward_definition,
            $.var_statement,
            $.property_definition,
            $.method_definition,
            $.constructor_definition,
            $.destructor_definition,
            $.error_scope_statement,
            $.on_statement,
            $.using_statement,
            $.annotation,
            $.global_define_preprocessor_directive,
            $.scoped_define_preprocessor_directive,
            $._if_preprocessor_statement,
            $.message_preprocessor_directive,
            $.undefine_preprocessor_directive,
            $.include_file_reference,
          ),
          $.__class_definition_items,
        ),
      ),
      $._kw_end,
    ),

  method_definition: ($) =>
    choice(
      // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
      seq(
        $.__class_method_definition_prefix,
        $._method_definition_signature,
        $.__class_body_opener,
        alias($.__class_method_body, $.body),
      ),
      // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
      seq($.__class_method_definition_prefix, kw("ABSTRACT"), $._method_header, $._terminator_dot),
    ),
  // oxlint-disable-next-line tree-sitter-optimize/shared-choice
  __class_body_opener: ($) => choice(alias($._colon, ":"), $._terminator_dot),
  __class_method_definition_prefix: ($) =>
    seq($._kw_method, optional($.__class_method_definition_modifiers)),
  __class_method_definition_modifiers: ($) =>
    prec.right(
      seq(
        choice($._method_modifier_no_abstract, $.preprocessor_name),
        optional($.__class_method_definition_modifiers),
      ),
    ),
  constructor_definition: ($) =>
    seq(
      $._kw_constructor,
      // oxlint-disable-next-line tree-sitter-optimize/recurse
      repeat(
        // oxlint-disable-next-line tree-sitter-optimize/choice-subset
        choice(
          // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          alias(kw("PRIVATE"), $.access_modifier),
          alias(kw("PACKAGE-PRIVATE"), $.access_modifier),
          // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          alias(kw("PROTECTED"), $.access_modifier),
          // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          alias(kw("PACKAGE-PROTECTED"), $.access_modifier),
          // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          alias(kw("PUBLIC"), $.access_modifier),
          // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          alias(kw("STATIC"), $.static_modifier),
          $.preprocessor_name,
        ),
      ),
      field("name", $.identifier),
      alias($._method_parameters, $.parameters),
      alias($._colon, ":"),
      alias($.__class_constructor_body, $.body),
    ),

  destructor_definition: ($) =>
    seq(
      $._kw_destructor,
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      optional(alias(kw("PUBLIC"), $.access_modifier)),
      field("name", $.identifier),
      alias($.__class_destructor_parameters, $.parameters),
      alias($._colon, ":"),
      alias($.__class_destructor_body, $.body),
    ),

  _method_parameters: ($) => seq("(", optional($.__class_method_parameter_head), ")"),
  // oxlint-disable-next-line tree-sitter-optimize/left-recursive-list
  __class_method_parameter_head: ($) =>
    seq(
      alias($.__class_method_parameter, $.parameter),
      optional(seq(",", $.__class_method_parameter_head)),
    ),

  __class_method_parameter: ($) =>
    seq(
      optional(field("direction", $._parameter_direction)),
      choice($.__class_named_parameter_body, $.__class_method_table_parameter),
    ),
  // oxlint-disable-next-line tree-sitter-optimize/optional-body-extraction
  __class_method_body: ($) => seq($._compound_body, optional($._kw_method), $._terminator),

  __class_constructor_body: ($) =>
    // oxlint-disable-next-line tree-sitter-optimize/optional-body-extraction
    seq($._compound_body, optional(choice($._kw_constructor, $._kw_method)), $._terminator),

  __class_destructor_body: ($) =>
    // oxlint-disable-next-line tree-sitter-optimize/optional-body-extraction
    seq($._compound_body, optional(choice($._kw_destructor, $._kw_method)), $._terminator),

  __class_destructor_parameters: ($) => seq("(", ")"),

  property_definition: ($) =>
    seq(
      $.__class_property_definition_prefix,
      // oxlint-disable-next-line tree-sitter-optimize/recurse
      repeat1(
        seq(
          $.__class_property_accessor_head,
          optional($.__class_property_accessor_parameters),
          $.__class_property_accessor_tail,
        ),
      ),
    ),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice-sequence
  __class_property_accessor_head: ($) =>
    seq(optional($.__class_property_accessor_modifier), choice($._kw_get, $._kw_set)),

  __class_property_definition_prefix: ($) =>
    seq(
      $._kw_define,
      optional(choice($.__class_property_definition_modifier, $.preprocessor_name)),
      kw("PROPERTY"),
      field("name", $.identifier),
      $.__class_property_type_phrase,
      optional($.__class_property_options),
    ),

  __class_property_options: ($) =>
    prec.right(seq($.__class_property_option, optional($.__class_property_options))),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice
  __class_property_option: ($) =>
    choice(
      $._initial_phrase,
      // oxlint-disable-next-line tree-sitter-optimize/shared-sequence, tree-sitter-optimize/inline-keyword-owner
      seq(kw("SERIALIZE-NAME"), field("serialize_name", $.string_literal)),
      alias($._kw_no_undo, $.no_undo),
      alias($._extent_phrase, $.extent_phrase),
    ),

  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice
  __class_property_accessor_tail: ($) =>
    choice(
      $._terminator_dot,
      // oxlint-disable-next-line tree-sitter-optimize/optional-body-extraction
      seq(
        alias($._colon, ":"),
        $._compound_body,
        // oxlint-disable-next-line tree-sitter-optimize/shared-choice
        optional(choice($._kw_get, $._kw_set)),
        $._terminator,
      ),
    ),

  // oxlint-disable-next-line tree-sitter-optimize/choice-subset
  __class_property_accessor_modifier: ($) =>
    choice(
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("PRIVATE"), $.access_modifier),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("PACKAGE-PRIVATE"), $.access_modifier),
      alias(kw("PROTECTED"), $.access_modifier),
      alias(kw("PACKAGE-PROTECTED"), $.access_modifier),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("PUBLIC"), $.access_modifier),
      $.preprocessor_name,
    ),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice
  __class_property_accessor_parameters: ($) => choice(seq("(", ")"), $.property_set_parameter_list),
  property_set_parameter_list: ($) =>
    // oxlint-disable-next-line tree-sitter-optimize/list-head-extraction
    seq("(", $.property_set_parameter, optional($.__class_property_set_parameter_tail), ")"),
  __class_property_set_parameter_tail: ($) =>
    seq(",", $.property_set_parameter, optional($.__class_property_set_parameter_tail)),

  property_set_parameter: ($) =>
    seq(optional(field("direction", $._parameter_direction)), $.__class_named_parameter_body),
  __class_named_parameter_body: ($) =>
    seq(
      field("name", $.identifier),
      $.__class_method_variable_type_phrase,
      optional(alias($._kw_no_undo, $.no_undo)),
    ),

  // oxlint-disable-next-line tree-sitter-optimize/body-extraction
  __class_option: ($) =>
    choice(
      seq($._kw_inherits, field("super", $._type_name)),
      // oxlint-disable-next-line tree-sitter-optimize/list-head-extraction
      seq(kw("IMPLEMENTS"), field("interface", $._type_name), optional($.__class_implements_tail)),
      alias(kw("USE-WIDGET-POOL"), $.use_widget_pool),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("ABSTRACT"), $.abstract),
      alias(kw("FINAL"), $.final),
      alias(kw("SERIALIZABLE"), $.serializable),
    ),
  __class_options: ($) => prec.right(seq($.__class_option, optional($.__class_options))),

  // oxlint-disable-next-line tree-sitter-optimize/body-extraction, tree-sitter-optimize/single-use-choice
  __class_property_definition_modifier: ($) =>
    choice(
      // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
      seq(
        $._member_access_modifier,
        optional($.__class_property_class_modifier),
        optional(choice($.__class_property_modifier_tail, $._serialization_modifier)),
      ),
      // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
      seq(
        $.__class_property_class_modifier,
        optional($._member_access_modifier),
        // oxlint-disable-next-line tree-sitter-optimize/intra-rule-shared-choice
        optional(choice($.__class_property_modifier_tail, $._serialization_modifier)),
      ),
      // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction, tree-sitter-optimize/inline-keyword-owner, tree-sitter-optimize/standalone-flag-tail-inline
      $.__class_property_modifier_tail,
      $._serialization_modifier,
    ),
  __class_property_modifier_tail: ($) =>
    // oxlint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
    seq(
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("OVERRIDE"), $.override_modifier),
      optional($._member_access_modifier),
      optional($._serialization_modifier),
    ),
  // oxlint-disable-next-line tree-sitter-optimize/choice-subset
  __class_property_class_modifier: ($) =>
    choice(
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("STATIC"), $.static_modifier),
      alias(kw("ABSTRACT"), $.abstract_modifier),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("FINAL"), $.final_modifier),
    ),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-keyword-sequence, tree-sitter-optimize/single-use-sequence
  __class_property_type_phrase: ($) => seq(optional($._kw_as), $._class_type),
  __class_implements_tail: ($) =>
    seq(",", field("interface", $._type_name), optional($.__class_implements_tail)),

  // oxlint-disable-next-line tree-sitter-optimize/body-extraction, tree-sitter-optimize/choice-subset, tree-sitter-optimize/single-use-shared-choice-inline
  _method_modifier_no_abstract: ($) =>
    choice(
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("PRIVATE"), $.access_modifier),
      alias(kw("PACKAGE-PRIVATE"), $.access_modifier),
      alias(kw("PROTECTED"), $.access_modifier),
      alias(kw("PACKAGE-PROTECTED"), $.access_modifier),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("PUBLIC"), $.access_modifier),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("STATIC"), $.static_modifier),
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("OVERRIDE"), $.override_modifier),
      alias(kw("FINAL"), $.final_modifier),
    ),

  _method_return_type: ($) =>
    choice(
      field("type", alias($._kw_void, $.identifier)),
      seq($._class_type, optional($.__class_method_return_extent_phrase)),
    ),
  // oxlint-disable-next-line tree-sitter-optimize/shared-sequence, tree-sitter-optimize/single-use-sequence
  __class_method_return_extent_phrase: ($) =>
    seq($._kw_extent, optional(field("size", $._extent_size))),
  // Keep extent associativity scoped to each AS/LIKE parameter alternative.
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice, tree-sitter-optimize/body-extraction
  __class_method_variable_type_phrase: ($) =>
    choice(
      seq(
        $._kw_as,
        $._class_type,
        optional(
          prec.right(
            "class_method_extent",
            seq($._kw_extent, optional(field("size", $._extent_size))),
          ),
        ),
      ),
      seq(
        $._kw_like,
        field("like", $._qualified_identifier),
        optional(
          prec.right(
            "class_method_extent",
            seq($._kw_extent, optional(field("size", $._extent_size))),
          ),
        ),
      ),
    ),

  // oxlint-disable-next-line tree-sitter-optimize/body-extraction, tree-sitter-optimize/single-use-choice
  __class_method_table_parameter: ($) =>
    choice(
      // oxlint-disable-next-line tree-sitter-optimize/shared-sequence
      seq(
        $._kw_buffer,
        field("buffer", $.identifier),
        $._kw_for,
        field("table", $._qualified_identifier),
      ),
      seq(
        $._kw_table,
        optional(field("for", $._kw_for)),
        field("table", $._qualified_identifier),
        optional($.__class_table_options),
      ),
      seq($._table_handle_value, optional($.__class_handle_options)),
      seq(
        $._kw_dataset,
        optional(field("for", $._kw_for)),
        field("dataset", $._qualified_identifier),
        optional($.__class_table_options),
      ),
      seq(
        $._kw_dataset_handle,
        field("dataset_handle", $.identifier),
        optional($.__class_handle_options),
      ),
    ),
  __class_table_options: ($) =>
    prec.right(seq($.__class_table_option, optional($.__class_table_options))),
  // oxlint-disable-next-line tree-sitter-optimize/single-use-choice
  __class_table_option: ($) =>
    choice(
      // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("APPEND"), $.append),
      alias(kw("BIND"), $.bind),
      alias(kw("BY-VALUE"), $.by_value),
      alias(kw("BY-REFERENCE"), $.by_reference),
    ),
  __class_handle_options: ($) =>
    prec.right(
      seq(
        choice(
          // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          alias(kw("BIND"), $.bind),
          // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          alias(kw("BY-VALUE"), $.by_value),
          // oxlint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          alias(kw("BY-REFERENCE"), $.by_reference),
        ),
        optional($.__class_handle_options),
      ),
    ),
});
