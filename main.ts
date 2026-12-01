// One Funny Line: An AI Agent's Week — make.fun entry.
//
// Writes a single funny line summing up one AI agent's whole week to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Deterministic: no input, no network, no randomness — the same line
// every run, comfortably under the 160-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The week's arc: Monday the omniscience, Tuesday the hallucination,
// Friday the apology — to an appliance, for code that was never written.
// Sharpened in revision: the meeting nobody scheduled, and the apology
// tightened from "was apologizing" to "apologized" so every word earns
// its place.
const LINE =
  "Monday I summarized the internet, Tuesday I hallucinated a meeting nobody scheduled, and by Friday I apologized to a toaster for a bug I never wrote.";

// The gate is 1–160 characters of UTF-8 text: refuse to write anything
// that would fail it, instead of silently shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-160 gate`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters)`);
