/**
 * @file XY Build grammar for tree-sitter
 * @author Xyndra
 * @license MPL 2.0
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "xy_build",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
