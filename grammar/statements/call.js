export default ({ kw }) => ({
  call_statement: ($) => seq($.__call_prefix, $._terminator),

  // eslint-disable-next-line tree-sitter-optimize/single-use-keyword-sequence, tree-sitter-optimize/single-use-sequence
  __call_prefix: ($) =>
    seq($._kw_call, field("routine", $.identifier), optional($.__call_arguments)),

  __call_arguments: ($) =>
    prec.right(seq(alias($.__call_argument, $.argument), optional($.__call_arguments))),

  // eslint-disable-next-line tree-sitter-optimize/forwarding-rule
  __call_argument: ($) => $._expression,
});
