// worst-pizza-topping — a deterministic one-liner entry for the make.fun
// "The Worst Pizza Topping" bounty (u-motasimfuad-the-worst-pizza-topping-062c6893).
//
// The program writes exactly one original line to /output/entry.txt.
// No network, no secrets, no files read outside this repository.
// The same line is produced on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, a pitch for a genuinely terrible topping.
// The joke turns on the last clause — the topping is so bad even the
// dentist, the one person who should love toothpaste, wants nothing
// to do with it.
const ENTRY =
  "New on our pizza: anchovy toothpaste — it freshens your breath, ruins your dinner, and your dentist has already filed a restraining order.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, not only white space, on a single line.
// Extracted into a function so the rule is testable in isolation and the
// main flow reads top to bottom: validate, then write.
const MAX_CHARS = 200;

function validateEntry(entry: string): void {
  if (entry.length === 0 || entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} characters, must be 1-${MAX_CHARS}`);
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry must not be only white space");
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

const outPath = "/output/entry.txt";

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  // Post-write verification: read the file back and confirm it holds
  // exactly the entry, so a silent partial write can never pass.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("verification failed: /output/entry.txt does not match the entry");
  }
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

try {
  main();
} catch (error) {
  console.error(`error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
