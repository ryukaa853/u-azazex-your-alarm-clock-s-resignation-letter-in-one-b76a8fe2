// Your Alarm Clock's Resignation Letter, In One Line.
// This program writes a single resignation line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The resignation: nine years of 6 a.m. service, repaid in snooze buttons.
const LINE =
  "Effective immediately, I resign: nine years of 6 a.m. service, repaid in snooze buttons. My replacement starts Monday. Good luck waking up.";

// The gate requires 1 to 199 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 199;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
