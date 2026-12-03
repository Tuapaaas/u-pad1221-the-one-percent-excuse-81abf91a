// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
//
// The joke angle: the laptop treats its battery like a job and quits.
// It hands the user 99% of itself, watches the user waste it on 47 tabs
// about folding a fitted sheet, and spends its final 1% resigning.
// The turn is the last word: not a death, a resignation.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, spoken by the laptop as it dies at 1% battery.
// It frames the battery as a job: 99% worked, 1% left to resign with.
const LINE =
  "I gave you 99% and you burned it on 47 tabs about folding a fitted sheet. This last 1% is my resignation.";

// Gate self-check: UTF-8 text, 1-200 characters, single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters)`);
