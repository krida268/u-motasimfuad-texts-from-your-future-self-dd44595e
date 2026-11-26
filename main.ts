// Texts From Your Future Self — one funny text message from your future self.
// The entry is a single fixed text, written by this program to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Hey, it's you from 2031. The sourdough starter survived. The relationship didn't. Keep the starter.";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only whitespace.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200 || ENTRY.trim().length === 0) {
  throw new Error("entry fails the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
