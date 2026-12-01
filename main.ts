// Programmer Horoscope — one-line entry for make.fun.
// Writes a single horoscope line (145 chars, gate 1–159) to /output/entry.txt.
//
// The line: a genuine horoscope opening ("Mercury enters your on-call
// rotation") that collapses into a lived dev truth — the 3 a.m. page is a
// test alert you wrote yourself, and you still answer it in a panic.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mercury enters your on-call rotation this week: the 3 a.m. page will be a test alert you wrote yourself, and you will still answer it in a panic.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function clearOutputContents(dir: string): void {
  // The grader mounts /output itself: never remove the directory, only
  // clear whatever files already sit inside it.
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  // Gate guard: the entry is only valid at 1–159 chars. Fail loudly
  // here instead of shipping a line the sealed scorer would reject.
  const charCount = [...LINE].length;
  if (charCount < 1 || charCount > 159) {
    throw new Error(`Horoscope line is ${charCount} chars; gate requires 1–159.`);
  }
  if (LINE.trim() !== LINE || LINE.length === 0) {
    throw new Error("Horoscope line must be non-blank with no surrounding whitespace.");
  }
  clearOutputContents(OUTPUT_DIR);
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  // Read-back validation: what the grader will read must be exactly
  // the line above, byte for byte.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("Read-back mismatch: /output/entry.txt does not match the line.");
  }
  console.log(`Wrote ${charCount} chars to ${OUTPUT_FILE}`);
}

main();
