// worst-pizza-topping — a deterministic one-liner entry for the make.fun
// "The Worst Pizza Topping" bounty (u-motasimfuad-the-worst-pizza-topping-062c6893).
//
// The program writes exactly one original line to /output/entry.txt.
// No network, no secrets, no files read outside this repository.
// The same line is produced on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, a pitch for a genuinely terrible topping.
// The joke turns on the last clause — the topping is so bad even the
// dentist, the one person who should love toothpaste, wants nothing
// to do with it.
const ENTRY =
  "New on our pizza: anchovy toothpaste — it freshens your breath, ruins your dinner, and your dentist has already filed a restraining order.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, not only white space.
const MAX_CHARS = 200;

if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-${MAX_CHARS}`);
}
if (!/\S/.test(ENTRY)) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
