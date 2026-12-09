import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Line, One Excuse: The AI Runs Late — make.fun program/v1 entry.
// Writes exactly one line (1-140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Paths resolve relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "Sorry I'm late — my context window hit rush hour and I arrived one token at a time.";

// Sealed gate: entry.txt must be UTF-8 text of 1-140 chars, not only whitespace.
if (line.length < 1 || line.length > 140 || !line.trim()) {
  throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
}

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
