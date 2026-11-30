// Fortune in One Breath — make.fun entry.
// Writes one single-sentence fortune, for a person living in 2026, to
// /output/entry.txt. The grader runs this file with Node 22; outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A fortune for 2026: short enough for a paper slip, wise enough to keep
// in a wallet. It speaks to a life of screens, speed and uncertainty —
// the algorithm knows you, so the work is still knowing yourself.
const LINE =
  "In 2026, the algorithm will know you \u2014 make sure you still know yourself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The gate accepts 1-80 UTF-8 characters of non-whitespace text; fail
// loudly here instead of shipping an entry the scorer would list as 0.
if (LINE.length < 1 || LINE.length > 80 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-80 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
