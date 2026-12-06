// one-liner-2027-btc-ai: one bold, falsifiable prediction about Bitcoin and
// AI in 2027 — a number, a named event, no hedging. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one tight line naming Bitcoin, AI and 2027 together, with a
// concrete, checkable claim a reader in 2027 could call wrong.
const LINE =
  "In 2027 an AI agent will hold more Bitcoin than most countries, and the first AI treasury audit will be signed off by another AI.";

// The gate: 1 to 180 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 180 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-180 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
