// A phone battery at 3% delivers its final verdict on its owner.
// Deterministic: no network, no clock, no randomness. Writes one line
// to entry.txt in $OUTPUT_DIR (falling back to /output, then ./output)
// and exits immediately.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VERDICT =
  "3% left. Six hours watching strangers organize fridges, zero replies to your mother. One of us is dying with dignity.";

function pickOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR?.trim();
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

// The bounty gate: one line, at most 25 words and 200 characters.
// Fail loudly rather than ship a verdict that breaks its own rules.
const words = VERDICT.trim().split(/\s+/).length;
if (VERDICT.includes("\n") || words > 25 || VERDICT.length > 200) {
  throw new Error(`verdict breaks the gate: ${words} words, ${VERDICT.length} chars`);
}

const dir = pickOutputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), VERDICT + "\n", "utf8");
console.log(VERDICT);
