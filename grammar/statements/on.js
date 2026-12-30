const ON_WIDGET_EVENTS = [
  "AFTER-FILL",
  "AFTER-ROW-FILL",
  "ANY-KEY",
  "ANY-PRINTABLE",
  "BACK-TAB",
  "BACKSPACE",
  "BEFORE-FILL",
  "BEFORE-ROW-FILL",
  "BELL",
  "CHOOSE",
  "CLEAR",
  "CLOSE",
  "CONNECT",
  "CURSOR-DOWN",
  "CURSOR-LEFT",
  "CURSOR-RIGHT",
  "CURSOR-UP",
  "DEFAULT-ACTION",
  "DELETE-CHARACTER",
  "DOWN",
  "END-ERROR",
  "ENDKEY",
  "ENTRY",
  "ERROR",
  "FIND-FAILED",
  "GO",
  "HELP",
  "LEAVE",
  "LEFT",
  "LEFT-MOUSE-CLICK",
  "LEFT-MOUSE-DBLCLICK",
  "LEFT-MOUSE-DOWN",
  "LEFT-MOUSE-UP",
  "MIDDLE-MOUSE-CLICK",
  "MIDDLE-MOUSE-DBLCLICK",
  "MIDDLE-MOUSE-DOWN",
  "MIDDLE-MOUSE-UP",
  "MOUSE-EXTEND-CLICK",
  "MOUSE-EXTEND-DBLCLICK",
  "MOUSE-EXTEND-DOWN",
  "MOUSE-EXTEND-UP",
  "MOUSE-MENU-CLICK",
  "MOUSE-MENU-DBLCLICK",
  "MOUSE-MENU-DOWN",
  "MOUSE-MENU-UP",
  "MOUSE-MOVE-CLICK",
  "MOUSE-MOVE-DBLCLICK",
  "MOUSE-MOVE-DOWN",
  "MOUSE-MOVE-UP",
  "MOUSE-SELECT-CLICK",
  "MOUSE-SELECT-DBLCLICK",
  "MOUSE-SELECT-DOWN",
  "MOUSE-SELECT-UP",
  "NEXT-FRAME",
  "OFF-END",
  "PREV-FRAME",
  "PROCEDURE-COMPLETE",
  "READ-RESPONSE",
  "RECALL",
  "RETURN",
  "RIGHT",
  "RIGHT-MOUSE-CLICK",
  "RIGHT-MOUSE-DBLCLICK",
  "RIGHT-MOUSE-DOWN",
  "RIGHT-MOUSE-UP",
  "ROW-CREATE",
  "ROW-DELETE",
  "ROW-UPDATE",
  "SELECT",
  "SYNCHRONIZE",
  "TAB",
  "U1",
  "U2",
  "U3",
  "U4",
  "U5",
  "U6",
  "U7",
  "U8",
  "U9",
  "U10",
  "UP",
  "VALUE-CHANGED",
  "WINDOW-CLOSE",
];

export default ({ kw }) => ({
  on_statement: ($) =>
    prec.right(
      seq(
        $._kw_on,
        choice(
          seq($.__on_ui_events, $.__on_ui_event_target, $.__on_trigger_action),
          choice(
            seq(
              $.__on_database_event_head,
              // eslint-disable-next-line tree-sitter-optimize/nested-field-body-extraction
              seq(
                field("object", $._qualified_identifier),
                optional($.__on_database_event_tail),
                choice($.__on_revert_action, $._statement),
              ),
            ),
            seq(
              field("event", $._kw_delete),
              $._kw_of,
              field("widget", alias($._frame_browse_menu_widget, $.widget_phrase)),
              // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
              optional(alias(kw("ANYWHERE"), $.anywhere)),
              $.__on_trigger_action,
            ),
          ),
          seq(
            field("event", $.__on_key_label),
            field("function", alias($.__on_key_function, $.key_function)),
            $._terminator,
          ),
          $.__on_web_notify_branch,
        ),
      ),
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-field-choice-sequence
  __on_database_event_head: ($) =>
    seq(
      field("event", choice($._kw_delete, $._kw_create, $._kw_find, $._kw_write, $._kw_assign)),
      $._kw_of,
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __on_ui_event_target: ($) =>
    choice(
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("ANYWHERE"), $.anywhere),
      // eslint-disable-next-line tree-sitter-optimize/non-empty-tail-extraction
      seq(alias($.__on_of_phrase, $.of_phrase), optional($.__on_ui_event_widgets_tail)),
    ),
  // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
  __on_ui_anywhere_branch: ($) => seq($.__on_ui_events, alias(kw("ANYWHERE"), $.anywhere)),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __on_database_event_tail: ($) =>
    choice(
      seq(
        alias($.__on_referencing_phrase, $.referencing_phrase),
        // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
        optional(alias(kw("OVERRIDE"), $.override)),
      ),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("OVERRIDE"), $.override),
    ),
  __on_web_notify_branch: ($) =>
    seq(
      field("event", alias($.__on_web_notify_event, $.string_literal)),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("ANYWHERE"), $.anywhere),
      $._statement,
    ),
  // eslint-disable-next-line tree-sitter-optimize/body-extraction
  __on_trigger_action: ($) =>
    choice(
      $.__on_revert_action,
      seq(field("function", alias($.__on_ui_key_function, $.key_function)), $._terminator),
      $._statement,
      // eslint-disable-next-line tree-sitter-optimize/optional-body-extraction
      seq(
        alias($.persistent, "PERSISTENT"),
        $._kw_run,
        field("procedure", $.identifier),
        optional($.__on_persistent_run_suffix),
        $._terminator,
      ),
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __on_persistent_run_suffix: ($) =>
    choice(
      seq($.arguments, optional(choice($.__on_persistent_run_context, $.arguments))),
      $.__on_persistent_run_context,
    ),
  __on_persistent_run_context: ($) =>
    seq(alias($.__on_in_phrase, $.in_phrase), optional($.arguments)),
  __on_in_phrase: ($) => seq($._kw_in, field("context", $.__on_context_value)),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice, tree-sitter-optimize/single-use-field-choice
  __on_context_value: ($) =>
    choice($.system_handle_identifier, $.object_access, $._qualified_identifier),
  __on_revert_action: ($) => seq(alias(kw("REVERT"), $.revert), $._terminator),
  // __on_key_label accepts both $.__on_ui_event_name tokens (TAB, ENDKEY, etc.)
  // and plain $._events (F1, F10, etc.).
  __on_key_label: ($) => choice(alias($.__on_ui_event_name, $.identifier), $._events),
  // eslint-disable-next-line tree-sitter-optimize/body-extraction
  __on_key_function: ($) =>
    choice(
      kw("ABORT"),
      kw("BACKSPACE"),
      $._kw_back_tab,
      $._kw_bell,
      $._kw_clear,
      kw("CURSOR-DOWN"),
      kw("CURSOR-LEFT"),
      kw("CURSOR-RIGHT"),
      kw("CURSOR-UP"),
      kw("DELETE-CHARACTER"),
      $._kw_end,
      $._kw_end_error,
      $._kw_endkey,
      kw("ENTER-MENUBAR"),
      $._kw_error,
      $._kw_go,
      $._kw_help,
      kw("HOME"),
      kw("INSERT-MODE"),
      kw("LEFT-END"),
      $._kw_next_frame,
      $._kw_prev_frame,
      kw("RECALL"),
      $._kw_return,
      kw("RIGHT-END"),
      kw("SCROLL-MODE"),
      $._kw_stop,
      $._kw_tab,
    ),
  // eslint-disable-next-line tree-sitter-optimize/broad-dispatcher
  __on_ui_key_function: ($) =>
    choice(
      $._kw_back_tab,
      $._kw_end_error,
      $._kw_endkey,
      $._kw_go,
      $._kw_help,
      $._kw_next_frame,
      $._kw_prev_frame,
      $._kw_tab,
    ),
  __on_web_notify_event: ($) => token(/["']WEB-NOTIFY["']/i),
  __on_ui_event_name: ($) =>
    choice(...ON_WIDGET_EVENTS.map((word) => kw(word, { precedence: "keyword", alias: false }))),
  // eslint-disable-next-line tree-sitter-optimize/single-use-choice
  __on_ui_event: ($) => choice($.__on_key_label, alias(token(choice("+", "-")), $.identifier)),
  __on_ui_events: ($) => seq(field("event", $.__on_ui_event), optional(seq(",", $.__on_ui_events))),
  __on_ui_event_widgets_tail: ($) =>
    choice(
      seq(
        $._kw_or,
        seq(
          $.__on_ui_events,
          // eslint-disable-next-line tree-sitter-optimize/phrase-alias-extraction
          alias($.__on_of_phrase, $.of_phrase),
        ),
        optional($.__on_ui_event_widgets_tail),
      ),
      // eslint-disable-next-line tree-sitter-optimize/inline-keyword-owner
      alias(kw("ANYWHERE"), $.anywhere),
    ),
  __on_of_phrase: ($) =>
    // eslint-disable-next-line tree-sitter-optimize/list-head-extraction
    seq($._kw_of, field("widget", $.widget_phrase), optional($.__on_of_widget_tail)),
  // eslint-disable-next-line tree-sitter-optimize/tail-extraction
  __on_of_widget_tail: ($) =>
    seq(",", field("widget", $.widget_phrase), optional($.__on_of_widget_tail)),
  // eslint-disable-next-line tree-sitter-optimize/body-extraction
  __on_referencing_phrase: ($) =>
    choice(
      seq(
        $.__on_referencing_new_record,
        $._kw_old,
        optional($._kw_buffer),
        field("old_record", $.identifier),
      ),
      seq($._kw_old, optional($._kw_value), field("old_field", $.identifier)),
    ),
  // eslint-disable-next-line tree-sitter-optimize/single-use-sequence
  __on_referencing_new_record: ($) =>
    seq($._kw_new, optional($._kw_buffer), field("new_record", $.identifier)),
});
