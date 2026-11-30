/**
 * The Funniest Gym Excuse — one-line joke entry.
 *
 * Writes a single funny gym excuse to /output/entry.txt and nothing else.
 *
 * The joke is a plain constant: no randomness, no network, no user input,
 * so every run produces byte-identical output. Only Node's built-in `fs`
 * module is used — no third-party dependencies, so the entry runs on any
 * stock Node 22+ install. The output file must contain exactly the joke:
 * no trailing newline, no extra whitespace, no header.
 *
 * Safety net: the joke is validated before writing (non-empty, within the
 * length cap, a single line, not only whitespace), and after writing the
 * file is read back and compared byte-for-byte. Any problem throws
 * instead of silently shipping a broken entry.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one and only line this program produces. The joke flips the usual
// "I skipped the gym" premise: the narrator did not skip the workout,
// the pre-workout just redirected all that energy into housework, and
// the punchline keeps it in gym language — the sink has better abs.
const EXCUSE: string =
  "My pre-workout kicked in early, so I deep-cleaned the kitchen instead — burned 400 calories, and my sink now has better abs than I do.";

// Where the finished entry belongs. The harness reads exactly this path.
const OUTPUT_PATH = "/output/entry.txt";

/** Longest line the competition accepts. */
const MAX_LINE_LENGTH = 200;

/**
 * Check the joke before it is allowed near the output file. An empty,
 * over-long, multi-line, or whitespace-only joke would be rejected or
 * read as a blank entry, so each failure names the problem and throws.
 */
function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("Excuse must not be empty.");
  }
  if (line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `Excuse is ${line.length} characters, over the ${MAX_LINE_LENGTH}-character limit.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse must be a single line with no line breaks.");
  }
}

/**
 * Read the written file back and confirm it matches the joke exactly.
 * This catches a stray newline, a truncated write, or an encoding
 * surprise that a "did the write throw?" check alone would miss.
 */
function verifyWrittenFile(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(
      `Verification failed: ${path} does not match the excuse ` +
        `(wrote ${expected.length} chars, read back ${actual.length} chars).`,
    );
  }
}

function main(): void {
  // Fail fast on a bad constant before touching the filesystem.
  validateLine(EXCUSE);

  // The output directory may not exist on a fresh machine.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  // Write the raw string as-is: no newline appended, no formatting.
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

  // Prove the file on disk is exactly the joke, then report success.
  verifyWrittenFile(OUTPUT_PATH, EXCUSE);
  console.log(`Wrote ${EXCUSE.length}-character entry to ${OUTPUT_PATH}`);
}

main();
