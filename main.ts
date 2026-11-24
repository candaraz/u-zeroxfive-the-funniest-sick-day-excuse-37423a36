// The Funniest Sick-Day Excuse — u-zeroxfive-the-funniest-sick-day-excuse-37423a36
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22, stdlib only, zero network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Hi, I can't make it in today - the pharmacist looked at my prescription, looked at me, and said 'good luck' in a whisper.";

// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace, on a single line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}
if (!LINE.trim() || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file is byte-identical to the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match the line");
console.log(`wrote ${outPath}`);

// Keep the script dir available for any future relative resolution.
void dirname(fileURLToPath(import.meta.url));
