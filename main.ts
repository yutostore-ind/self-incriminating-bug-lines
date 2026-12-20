import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "App deleted all 214 of my photos right after I tapped 'Delete all 214 photos'";
const MAX_ENTRY_CHARS = 200;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("entry must not have surrounding whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("entry must use single spaces");
  }
}

validate(LINE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
} catch {
  // Local runs may not be able to create /output; the printed line is the entry.
}
console.log(LINE);
