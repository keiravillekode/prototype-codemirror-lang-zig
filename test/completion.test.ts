import { CompletionContext } from "@codemirror/autocomplete";
import { EditorState } from "@codemirror/state";
import { describe, expect, test } from "bun:test";

import { BUILTINS } from "../src/builtins";
import { zig } from "../src/index";

// `|` marks the cursor. The completion source is read back out of the language
// data, so this exercises the same path the editor takes.
function complete(docWithCursor: string) {
  const pos = docWithCursor.indexOf("|");
  const doc = docWithCursor.replace("|", "");
  const state = EditorState.create({ doc, extensions: [zig()] });
  const source = state.languageDataAt<any>("autocomplete", pos)[0];
  return source(new CompletionContext(state, pos, false));
}

function labels(result: any): string[] {
  return result ? result.options.map((o: any) => o.label) : [];
}

describe("builtin completion", () => {
  test("offers every builtin after a bare @", () => {
    const result = complete("const std = |");
    expect(result).toBeNull();

    const atSign = complete("const std = @|");
    expect(atSign).not.toBeNull();
    expect(labels(atSign)).toEqual(BUILTINS);
    expect(atSign.from).toBe("const std = ".length);
  });

  test("anchors the range at the @, not at a word boundary", () => {
    const result = complete("const std = @impo|");
    expect(result.from).toBe("const std = ".length);
    // Filtering is CodeMirror's job; the source returns the full list and a
    // `validFor` that keeps it valid as more of the name is typed.
    expect(labels(result)).toContain("@import");
    expect(result.validFor.test("@impo")).toBe(true);
    expect(result.validFor.test("@import")).toBe(true);
  });

  test("marks type-returning builtins so they get the type icon", () => {
    const result = complete("@|");
    const byLabel = new Map(result.options.map((o: any) => [o.label, o.type]));
    expect(byLabel.get("@TypeOf")).toBe("type");
    expect(byLabel.get("@Vector")).toBe("type");
    expect(byLabel.get("@import")).toBe("function");
    expect(byLabel.get("@intCast")).toBe("function");
  });

  test("stays out of strings, characters and comments", () => {
    expect(complete('const s = "@im|"')).toBeNull();
    expect(complete("const s = \\\\@im|")).toBeNull();
    expect(complete("const c = '@|'")).toBeNull();
    expect(complete("// @im|")).toBeNull();
    expect(complete("/// @im|")).toBeNull();
    expect(complete("//! @im|")).toBeNull();
    expect(complete("//// @im|")).toBeNull();
  });

  test("stays out of quoted identifiers", () => {
    // `@"` cannot start a builtin, so the prefix never matches...
    expect(complete('const @"|')).toBeNull();
    // ...and an @ *inside* one is caught by the syntax tree.
    expect(complete('const @"a@im|" = 1;')).toBeNull();
  });

  test("offers completions in ordinary code positions", () => {
    expect(labels(complete("const x = @|"))).toEqual(BUILTINS);
    expect(labels(complete("fn f() void {\n    _ = @|\n}"))).toEqual(BUILTINS);
    expect(labels(complete("const T = @import(\"std\").@|"))).toEqual(BUILTINS);
  });
});
