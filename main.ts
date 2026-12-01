import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The horoscope, 106 characters: the ruling planet moves into the house of
// technical debt, and a ticket closed back in 2021 reopens itself. The joke
// is the sting every developer recognises — old work that refuses to stay dead.
// Revision 2: "which is why" became a colon, so the cause lands as a reveal
// instead of an explanation. Same astrology vocabulary, same second-person
// predictive voice, thirteen characters tighter.
const HOROSCOPE =
  "Your ruling planet enters the house of technical debt: the ticket you closed in 2021 just reopened itself.";

function main(): void {
  // The gate allows 1-159 characters: fail loudly here rather than in the grader.
  if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
    throw new Error(
      `horoscope is ${HOROSCOPE.length} characters, outside the 1-159 gate`,
    );
  }
  if (HOROSCOPE.includes("\n")) {
    throw new Error("horoscope must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the gate counts characters, and ties break toward fewer bytes.
  writeFileSync(outPath, HOROSCOPE, "utf8");
  // Verify what actually landed on disk: exact content, no trailing newline.
  const written = readFileSync(outPath, "utf8");
  if (written !== HOROSCOPE) {
    throw new Error(
      `entry.txt mismatch: wrote ${HOROSCOPE.length} characters, read back ${written.length}`,
    );
  }
}

main();
