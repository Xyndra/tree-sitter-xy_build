/**
 * @file XY Build grammar for tree-sitter
 * @author Xyndra
 * @license MPL 2.0
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "xy_build",

  extras: $ => [$.comment, /\s/],

  rules: {
    source_file: $ => repeat($.entry),
    entry: $ => seq(
      field("key", choice($.known_ident, $.unknown_ident)),
      ":",
      choice(
        field("value", choice($.known_ident, $.unknown_ident)),
        repeat1($.entry)
      ),
      ";"
    ),
    unknown_ident: $ => /"[^":\s]*"/,
    known_ident: $ => /[^":;\s\/]+/,
    comment: $ => choice(/\/\/[^\n]*/, /\/\*[^\*]*?\*\//),
  }
});
