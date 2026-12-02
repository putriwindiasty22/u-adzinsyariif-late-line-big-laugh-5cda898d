// Late Line, Big Laugh — one short funny excuse for being late to work.
// Deterministic: writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only; no network; reads nothing outside the repo.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My GPS rerouted me through my past decisions, and the traffic there was terrible.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Excuse must be 1-140 characters, got ${LINE.length}.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Excuse must not be only whitespace.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Verify what actually landed on disk: exactly one line, 1-140 chars.
const written = readFileSync(outPath, "utf8");
const lines = written.split("\n");
if (lines.length !== 2 || lines[1] !== "" || lines[0] !== LINE) {
  throw new Error("Output must contain exactly one line matching the excuse.");
}
if (lines[0].length < 1 || lines[0].length > 140) {
  throw new Error(`Written excuse must be 1-140 characters, got ${lines[0].length}.`);
}
