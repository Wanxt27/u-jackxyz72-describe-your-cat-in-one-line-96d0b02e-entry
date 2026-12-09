// Describe Your Cat in One Line — entry program (v2).
// Writes one single-line description of Miso the cat to /output/entry.txt.
// The gate requires UTF-8 text of 1-200 characters, one line only.
// v2 adds a pre-write gate check so a bad line fails loudly instead of
// silently producing an invalid entry.
// v3 writes atomically: the line goes to a temp file inside /output first
// and is then renamed over entry.txt, so a partial write can never leave
// a truncated entry behind. The output directory itself is never removed.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "Miso, a one-eyed orange tabby, screams at the bathroom door for an hour, then walks away the second I open it — every single morning, like clockwork.";

function checkGate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${chars.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

checkGate(ENTRY_LINE);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const tmpPath = `${outDir}/.entry.txt.tmp`;
writeFileSync(tmpPath, ENTRY_LINE, "utf8");
renameSync(tmpPath, `${outDir}/entry.txt`);
console.log(`wrote /output/entry.txt (${[...ENTRY_LINE].length} chars, 1 line)`);
