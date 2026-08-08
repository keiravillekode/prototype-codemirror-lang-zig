#!/usr/bin/env node

// Development helper: parse a tree of .zig files with the grammar in
// src/syntax.grammar and report every error node the parser produces.
//
// The test/cases files check that individual constructs produce the right tree;
// this checks that a large body of real Zig produces no errors at all. Point it
// at a checkout of the Exercism Zig track, or at Zig's own standard library.
//
//   node tools/parse-corpus.mjs <dir-or-file>...

import { buildParser } from "@lezer/generator";
import * as fs from "fs";
import * as path from "path";

const roots = process.argv.slice(2);
if (roots.length === 0) {
  console.error("usage: node tools/parse-corpus.mjs <dir-or-file>...");
  process.exit(2);
}

const parser = buildParser(
  fs.readFileSync(path.join("src", "syntax.grammar"), "utf8")
);

function* zigFiles(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) {
    if (target.endsWith(".zig")) yield target;
    return;
  }
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    yield* zigFiles(path.join(target, entry.name));
  }
}

function lineAndColumn(source, offset) {
  const before = source.slice(0, offset);
  const line = before.split("\n").length;
  return `${line}:${offset - before.lastIndexOf("\n")}`;
}

let files = 0;
let failures = 0;

for (const root of roots) {
  for (const file of zigFiles(root)) {
    files += 1;
    const source = fs.readFileSync(file, "utf8");
    const errors = [];
    parser.parse(source).iterate({
      enter: (node) => {
        if (node.type.isError) errors.push(node.from);
      },
    });
    if (errors.length > 0) {
      failures += 1;
      for (const offset of errors.slice(0, 5)) {
        const excerpt = source.slice(offset, source.indexOf("\n", offset) + 1 || undefined);
        console.log(`${file}:${lineAndColumn(source, offset)}: ${excerpt.trim()}`);
      }
      if (errors.length > 5) {
        console.log(`${file}: ... and ${errors.length - 5} more`);
      }
    }
  }
}

console.log(`\n${files} file(s) parsed, ${failures} with errors`);
process.exit(failures === 0 ? 0 : 1);
