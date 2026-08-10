import { parser } from "./syntax.grammar";
import {
  LRLanguage,
  LanguageSupport,
  delimitedIndent,
  foldInside,
  foldNodeProp,
  indentNodeProp,
  syntaxTree,
} from "@codemirror/language";
import { styleTags, tags as t } from "@lezer/highlight";
import { BUILTINS } from "./builtins";

// Type-only, so it is erased at build time and `@codemirror/autocomplete` stays
// a dev dependency: the website already supplies `autocompletion()` by way of
// CodeMirror's `basicSetup`, and a second copy of the package would be dead
// weight in the bundle.
import type {
  CompletionContext,
  CompletionResult,
} from "@codemirror/autocomplete";

const builtinCompletions = BUILTINS.map((label) => ({
  label,
  type: /^@[A-Z]/.test(label) ? "type" : "function",
}));

// Anchored at the `@` rather than at a word boundary, so that `@ali` narrows to
// `@alignCast` and `@alignOf`. The bare `@` alternative offers the whole list as
// soon as one is typed.
const builtinPrefix = /@[A-Za-z0-9_]*/;

// `@` also opens a quoted identifier (`@"if"`), and occurs freely in strings and
// comments; a builtin cannot appear in any of them.
const nonCode = new Set([
  "QuotedIdentifier",
  "String",
  "MultilineString",
  "Char",
  "LineComment",
  "SectionComment",
  "DocComment",
  "ContainerDocComment",
]);

function completeBuiltin(context: CompletionContext): CompletionResult | null {
  const token = context.matchBefore(builtinPrefix);
  if (!token) return null;

  const node = syntaxTree(context.state).resolveInner(token.from, 1);
  if (nonCode.has(node.name)) return null;

  return {
    from: token.from,
    options: builtinCompletions,
    validFor: builtinPrefix,
  };
}

export const zigLanguage = LRLanguage.define({
  name: "zig",
  parser: parser.configure({
    props: [
      styleTags({
        Keyword: t.keyword,
        PrimitiveType: t.typeName,
        BooleanLiteral: t.bool,
        NullLiteral: t.null,
        UndefinedLiteral: t.atom,
        Builtin: t.macroName,
        Identifier: t.variableName,
        QuotedIdentifier: t.special(t.variableName),
        "String MultilineString": t.string,
        Char: t.character,
        Integer: t.number,
        Float: t.float,
        "LineComment SectionComment": t.lineComment,
        "DocComment ContainerDocComment": t.docComment,
        Operator: t.operator,
        "( )": t.paren,
        "[ ]": t.squareBracket,
        "{ }": t.brace,
      }),
      indentNodeProp.add({
        Block: delimitedIndent({ closing: "}" }),
        Parens: delimitedIndent({ closing: ")" }),
        Brackets: delimitedIndent({ closing: "]" }),
      }),
      foldNodeProp.add({
        "Block Parens Brackets": foldInside,
      }),
    ],
  }),
  languageData: {
    commentTokens: { line: "//" },
    closeBrackets: { brackets: ["(", "[", "{", '"', "'"] },
    indentOnInput: /^\s*[\}\)\]]$/,
    autocomplete: completeBuiltin,
  },
});

export function zig() {
  return new LanguageSupport(zigLanguage);
}
