import { parser } from "./syntax.grammar";
import {
  LRLanguage,
  LanguageSupport,
  delimitedIndent,
  foldInside,
  foldNodeProp,
  indentNodeProp,
} from "@codemirror/language";
import { styleTags, tags as t } from "@lezer/highlight";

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
  },
});

export function zig() {
  return new LanguageSupport(zigLanguage);
}
