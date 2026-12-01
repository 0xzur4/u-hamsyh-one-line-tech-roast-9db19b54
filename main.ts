// main.ts — writes one original tech roast to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). The roast is a single line of 1-160 Unicode code points:
// setup, then the turn lands on the AI itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The AI promised to do my job for me, then asked me to write the prompt that does it.";

// Guard: the entry must be one line of 1-160 Unicode code points.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 160 || line.includes("\n")) {
  throw new Error(`line is invalid: ${codePoints} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line with no trailing newline, so the file is exactly one line.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// The turn: the tool that was supposed to replace the human needs the human
// to describe the job first. 84 code points, one breath, no wasted words.
console.log(`${codePoints} chars: ${line}`);
