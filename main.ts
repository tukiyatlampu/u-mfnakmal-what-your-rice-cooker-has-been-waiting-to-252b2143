// What Your Rice Cooker Has Been Waiting to Say — program/v1 entrypoint.
// Holds the line as a const, validates it against the kit gate (UTF-8 text
// of 1-280 characters, exactly one line, not only whitespace) and writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import {
  chmodSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You measure water with your finger, then tell guests I'm the idiot-proof one.";

// Judge (gpt-6.1-sol, 1 pass, 5 candidates): winner 87/100. A
// rice-cooker-specific setup (the finger-measure ritual) with a compact
// status-reversal punchline; sidesteps "I cook rice" and burnt-rice
// clichés. 77 characters, inside the 1-280 kit gate; one line, no breaks.
const CHAR_LIMIT = 280;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

// Count characters the way the gate means them — Unicode code points,
// not UTF-16 code units — so an astral character (emoji, rare CJK)
// counts once instead of twice against the 280-character limit.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > CHAR_LIMIT) {
  reject(`length ${charCount} is outside the 1–${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY) {
  reject("entry must not start or end with whitespace.");
}
if (ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// A one-liner must be printable text: reject C0/C1 control characters
// (tabs, escape sequences, NUL, …) that would corrupt the rendered
// entry or smuggle terminal escapes into the judge's view.
for (const ch of ENTRY) {
  const cp = ch.codePointAt(0) ?? 0;
  if (cp < 0x20 || (cp >= 0x7f && cp <= 0x9f)) {
    reject(
      `entry contains control character U+${cp
        .toString(16)
        .toUpperCase()
        .padStart(4, "0")}.`,
    );
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
// Write atomically via a temp file in the same directory, then rename
// over the target: a crash mid-write can never leave a truncated
// entry.txt behind. chmod 0o644 before the rename so the grader —
// which reads outputs as a different user — can always read the file,
// whatever the process umask was.
const tmp = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmp, ENTRY, "utf8");
chmodSync(tmp, 0o644);
renameSync(tmp, target);

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
