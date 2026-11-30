// Defend Your Weirdest Food Combo in One Line — make.fun program/v1 entry.
// Writes one line (max 199 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line is a fixed, hand-written defence: no network, no randomness,
// no files read — the output is fully deterministic. The joke lands on
// the twist: the combo is defended like a court case, with the crunch
// as the defendant and a second jar as the legal team. Line is 181
// chars, inside the 199-char cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Peanut butter on a pickle: the crunch files a noise complaint, the salt pays the fine, and my tongue signs the peace treaty. Weird? Yes. Defensible in court? I brought a second jar.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to entry.txt`);
