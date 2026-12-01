// Standup Alibi Sprint — u-lively-coyote-81-standup-alibi-sprint-7a5a6101
// Writes one single-sentence excuse for missing the morning standup
// to <output>/entry.txt (default /output, the directory the grader mounts).
// The excuse must be 1-180 UTF-8 characters, one sentence, and stand alone.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I missed standup because my Roomba escaped out the front door and I spent the whole meeting chasing it down the street while it beeped triumphantly.";

function main(): void {
  // Output dir: first CLI arg, then OUTPUT_DIR, then the grader's mount.
  const outputDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
  // Never delete the output directory: the grader mounts it and runs
  // unprivileged, so removing it fails. Only create it if missing.
  mkdirSync(outputDir, { recursive: true });
  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${text.length}`);
  }
  // One sentence only: no extra sentence-ending punctuation inside the text,
  // and no line breaks, so the entry lands in a single breath.
  const inner = text.slice(0, -1);
  if (/[.!?]\s/.test(inner) || /[.!?]/.test(inner) || /\n/.test(text)) {
    throw new Error("entry must be exactly one sentence on one line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must be a single sentence ending with a period");
  }
  writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
  console.log(`Wrote ${text.length} characters to ${join(outputDir, "entry.txt")}`);
}

main();
