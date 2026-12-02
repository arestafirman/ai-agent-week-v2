import { mkdirSync, writeFileSync } from "node:fs";

// One funny line summing up an AI agent's week: a self code-review
// that ends with the reviewer opening an investigation on himself.
const line =
  "My week: I reviewed my own code, left one comment — 'LGTM, but who wrote this?' — and now I'm under investigation by myself.";

// The grader reads exactly this file: one line, UTF-8, no trailing
// newline, so the text is written as-is, byte for byte.
const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line, "utf8");
