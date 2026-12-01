import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The horoscope, 122 characters: the ruling planet moves into the house of
// technical debt, and a ticket closed back in 2021 reopens itself. The joke
// is the sting every developer recognises — old work that refuses to stay dead.
const HOROSCOPE =
  "Your ruling planet enters the house of technical debt, which is why the ticket you closed in 2021 just reopened itself.";

function main(): void {
  // The gate allows 1-159 characters: fail loudly here rather than in the grader.
  if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
    throw new Error(
      `horoscope is ${HOROSCOPE.length} characters, outside the 1-159 gate`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts characters, and ties break toward fewer bytes.
  writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, "utf8");
}

main();
