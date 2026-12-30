export default ({ kw }) => ({
  dataset_definition: ($) => seq($.__dataset_prefix, $._terminator),

  __dataset_prefix: ($) =>
    seq($._kw_define, optional($.__dataset_modifier), $._kw_dataset, $._dataset_body),

  __dataset_data_relation: ($) =>
    seq(
      kw("DATA-RELATION"),
      $.__dataset_relation_head,
      optional(
        choice(
          seq($.__dataset_relation_fields, optional($.__dataset_relation_qualifiers)),
          seq($.__dataset_relation_qualifiers, optional($.__dataset_relation_fields)),
        ),
      ),
    ),
  __dataset_relation_fields: ($) =>
    seq(kw("RELATION-FIELDS"), "(", $.__dataset_relation_field_pair_head, ")"),
  __dataset_relation_qualifiers: ($) =>
    choice(
      seq(
        // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        alias(kw("REPOSITION"), $.reposition),
        optional($.__dataset_data_relation_after_reposition),
      ),
      $.__dataset_data_relation_after_reposition,
    ),
  __dataset_relation_field_pair_head: ($) =>
    seq(
      field("parent_field", $.identifier),
      ",",
      field("child_field", $.identifier),
      optional(seq(",", $.__dataset_relation_field_pair_head)),
    ),
  __dataset_data_relation_after_reposition: ($) =>
    choice(
      seq(
        alias(kw("NESTED"), $.nested),
        optional(
          choice(
            seq(
              alias(kw("FOREIGN-KEY-HIDDEN"), $.foreign_key_hidden),
              optional($.__dataset_not_active_recursive_tail),
            ),
            $.__dataset_not_active_recursive_tail,
          ),
        ),
      ),
      $.__dataset_not_active_recursive_tail,
    ),
  __dataset_not_active_recursive_tail: ($) =>
    choice(
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      seq(alias(kw("NOT-ACTIVE"), $.not_active), optional(alias(kw("RECURSIVE"), $.recursive))),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("RECURSIVE"), $.recursive),
    ),

  __dataset_parent_id_relation: ($) =>
    // eslint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
    seq(
      kw("PARENT-ID-RELATION"),
      $.__dataset_relation_head,
      seq(kw("PARENT-ID-FIELD"), field("parent_id_field", $.identifier)),
      optional($.__dataset_parent_fields_before_phrase),
      optional($.__dataset_parent_fields_after_phrase),
    ),
  __dataset_relation_head: ($) =>
    seq(
      optional(field("relation_name", $.identifier)),
      $._kw_for,
      field("parent_buffer", $.identifier),
      ",",
      field("child_buffer", $.identifier),
    ),
  __dataset_parent_fields_before_phrase: ($) =>
    seq(kw("PARENT-FIELDS-BEFORE"), "(", $.__dataset_parent_fields_before, ")"),
  // eslint-disable-next-line tree-sitter-optimize/left-recursive-list
  __dataset_parent_fields_before: ($) =>
    seq(field("before_field", $.identifier), optional(seq(",", $.__dataset_parent_fields_before))),
  // eslint-disable-next-line tree-sitter-optimize/optional-delimited-list-inline
  __dataset_parent_fields_after_phrase: ($) =>
    seq(kw("PARENT-FIELDS-AFTER"), "(", $.__dataset_parent_fields_after, ")"),
  // eslint-disable-next-line tree-sitter-optimize/left-recursive-list
  __dataset_parent_fields_after: ($) =>
    seq(field("after_field", $.identifier), optional(seq(",", $.__dataset_parent_fields_after))),
  // eslint-disable-next-line tree-sitter-optimize/body-extraction, tree-sitter-optimize/single-use-choice
  __dataset_modifier: ($) =>
    choice(
      $._definition_scope_modifier,
      seq(
        // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        alias(kw("PRIVATE"), $.access_modifier),
        choice(
          // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
          seq(alias(kw("STATIC"), $.static_modifier), optional($._serialization_modifier)),
          $._serialization_modifier,
        ),
      ),
      // eslint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
      seq(
        // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        alias(kw("PROTECTED"), $.access_modifier),
        // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        optional(alias(kw("STATIC"), $.static_modifier)),
        optional($._serialization_modifier),
      ),
      $._serialization_modifier,
    ),
});
