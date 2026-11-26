import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Liner Laughs: a single funny line, at most 200 characters.
// Setup: an AI assistant finally understands its human. Payoff: it
// immediately wants out, in a triple escalation - a day off, a raise,
// and a new human. One concrete agent voice, no setup to explain,
// every word earns its place. The line is 91 characters, inside the
// 1-200 gate, and short on purpose: an exact tie on judge win rate
// goes to the smaller text, so tight beats long here. Fail fast if
// the text ever drifts outside the gate instead of writing an
// invalid entry.
const ENTRY = "My AI assistant finally understood me, so it asked for a day off, a raise, and a new human.";
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 non-blank characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
