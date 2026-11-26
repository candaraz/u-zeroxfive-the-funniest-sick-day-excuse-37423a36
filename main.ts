// The Funniest Sick-Day Excuse — entry program (program/v1, Node 22).
//
// The excuse itself lives in entry.txt beside this file. This program
// copies that file, byte for byte, into the directory the grader names
// through MAKEFUN_OUTPUT_DIR, so the sealed gate reads exactly the line
// that ships in this repository — nothing generated, nothing fetched.

const fs = require("node:fs");
const path = require("node:path");

// Every path is resolved from this script's own directory, never from
// whatever working directory the grader happens to launch us in.
const scriptDir = __dirname;
const entrySource = path.join(scriptDir, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryTarget = path.join(outputDir, "entry.txt");

// Empty the output directory's contents (never the directory itself, so
// a grader-mounted /output stays put), then write the entry as the only
// file. Reading and writing Buffers keeps the copy byte-exact, and the
// run is deterministic: same input file, same output bytes, every time.
function run(): void {
  const payload = fs.readFileSync(entrySource);
  fs.mkdirSync(outputDir, { recursive: true });
  for (const name of fs.readdirSync(outputDir)) {
    fs.rmSync(path.join(outputDir, name), { recursive: true, force: true });
  }
  fs.writeFileSync(entryTarget, payload);
}

run();
