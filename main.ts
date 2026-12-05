// job-in-2027-01 — "Your Job in 2027: The Sharpest Line" (make.fun).
//
// One line, one job, one accountable moment. The AI does the fast,
// confident part of the work; a named human still owns the signature
// when the confident output turns out wrong. That is the 2027 that
// survives past generic doom: not the job disappearing, but the
// liability staying exactly where it always was.
//
// The job is the pharmacist — the daily work is a signature on a dose.
// The AI fills; the human signs. 120 characters, one sentence.
//
// The program writes that single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or ./output/entry.txt next to this file when the variable is unset,
// so a plain local run still lands somewhere sensible).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "By 2027 the AI will fill every prescription in seconds, but the pharmacist still signs when its confident dose is wrong.";

const MAX_CHARS = 140;

function resolveOutputDir(): string {
  const fromEnv = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (fromEnv.length > 0) {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function validate(line: string): void {
  const chars = Array.from(line);
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars.length}`);
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  const line = ENTRY_LINE;
  validate(line);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

main();
