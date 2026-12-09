// Describe Your Cat in One Line — entry program (v1).
// Writes one single-line description of Miso the cat to /output/entry.txt.
// The gate requires UTF-8 text of 1-200 characters, one line only.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "Miso, a one-eyed orange tabby, screams at the bathroom door for an hour, then walks away the second I open it — every single morning, like clockwork.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY_LINE, "utf8");
