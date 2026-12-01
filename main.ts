// Funniest One-Line Programmer Horoscope — make.fun entry
// Writes one horoscope line (1-159 chars) to /output/entry.txt.
// The grader runs this with Node 22; the output directory is /output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The stars say a stranger will review your code this week and ask why you wrote it that way; the stranger is you, and you will have no answer.";

// writeEntry: single place that persists the horoscope line.
// Explicit utf8 so the sealed scorer reads it as UTF-8 text.
function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, { encoding: "utf8" });
}

function main(): void {
  writeEntry(ENTRY);
}

main();
