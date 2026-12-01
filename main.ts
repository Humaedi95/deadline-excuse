// The Funniest Deadline Excuse — a single-line excuse writer.
// Writes exactly one line (1–120 UTF-8 characters) to /output/entry.txt.
// The excuse is a fixed, hand-written string, so every run produces
// byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "My cat napped on my keyboard and autocorrect turned my report into a love letter to the office printer.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, EXCUSE + "\n", "utf8");
console.log(`Wrote ${[...EXCUSE].length} characters to ${OUT}`);
