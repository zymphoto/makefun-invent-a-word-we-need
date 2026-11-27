import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Invent a Word We Need — make.fun bounty entry.
// One invented English word and its one-line definition, written to
// /output/entry.txt for the judge to compare.
//
// The word: "showergument" — shower + argument. Checked against the
// web before building: no dictionary, word list, or prior coinage
// uses it. (Tabnesia and roomnesia were both already taken.)
//
// The entry (76 characters, 78 bytes UTF-8 — the em dash is 3 bytes;
// the trailing newline makes the file 77 characters, still far
// inside the 1–140 gate): the argument everyone has rehearsed under
// running water — and always won.
const LINE =
  "Showergument — an argument you rehearse in the shower, which you always win.";

// The gate: /output/entry.txt must be UTF-8 text of 1–140 characters,
// not only whitespace (counted as Unicode code points). Fail loudly
// rather than submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error("LINE must be 1-140 characters of non-whitespace text");
}

process.umask(0o022);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", { encoding: "utf8", mode: 0o644 });
// make.fun collects outputs as another user, so leave them
// world-readable regardless of this machine's umask.
// Best effort only: the grader may run as a different user on a
// pre-created /output it does not own, so a chmod failure must
// never fail the run.
try { chmodSync("/output", 0o755); } catch {}
try { chmodSync("/output/entry.txt", 0o644); } catch {}
