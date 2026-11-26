// Rename the Planet — make.fun bounty u-motasimfuad-rename-the-planet-094b0369.
//
// Writes one line (under 200 characters) that gives a planet of our solar
// system a funny new name and says why in the same breath, to
// /output/entry.txt. Deterministic and offline: the line is fixed, there is
// no randomness, no network, no clock and no environment input, so every run
// writes byte-identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Jupiter, renamed: the biggest planet in the system is also its worst
// bouncer — 318 Earths of muscle and a centuries-old storm for a temper,
// yet the asteroids stroll straight past him.
const LINE =
  "Jupiter is now The Bouncer: 318 Earths of muscle, one 350-year storm for a temper, and the asteroids still walk straight past him.";

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// entry line, so a truncated or mangled write fails loudly instead of
// submitting silently corrupted output.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry line");
}
