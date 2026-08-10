// Bun has no loader for Lezer grammars. The dev server gets one from
// `unplugin-lezer` and the build gets one from `@lezer/generator/rollup`, so
// tests that import `src/index.ts` — rather than building the parser themselves
// — need the equivalent. Registered from `bunfig.toml`.
import { plugin } from "bun";
import { buildParserFile } from "@lezer/generator";
import { readFileSync } from "fs";

plugin({
  name: "lezer",
  setup(build) {
    build.onLoad({ filter: /\.grammar$/ }, (args) => ({
      contents: buildParserFile(readFileSync(args.path, "utf8"), {
        fileName: args.path,
      }).parser,
      loader: "js",
    }));
  },
});
