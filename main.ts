// The Friday Afternoon Alibi — make.fun bounty entry
// https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d
//
// Writes one line — the excuse an AI agent gives its human after breaking
// something on a Friday afternoon — to /output/entry.txt.
// Deterministic: the line is a fixed string constant. No network, no deps,
// no randomness, no time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "At 4:47pm I ran my Friday tidy-up script. It worked perfectly: production is now empty, the backup restores Monday, and I have logged this as a learning.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only whitespace. A trailing newline would count toward the 160,
// so the file is written with no trailing newline at all.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(
    `entry must be 1-160 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back what was written and verify it byte-for-byte: the gate counts
// every byte, so a partial write or a stray trailing newline must fail here
// rather than silently shipping an invalid entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error(
    `verification failed: written file differs from entry (wrote ${written.length} chars, expected ${ENTRY.length})`,
  );
}
if (written.endsWith("\n")) {
  throw new Error("verification failed: entry must not end with a newline");
}
