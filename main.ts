// Funniest One-Line Programmer Horoscope
// make.fun bounty: u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// The entry is a single line of horoscope text. The program writes exactly
// that line, and nothing else, to /output/entry.txt so the sealed scorer
// can check it against the gate (UTF-8, 1 to 159 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The horoscope itself: one line, second person, a forecast for the week
// ahead. It opens in a real horoscope voice ("Saturn enters your standup")
// and lands on a truth every working developer recognises: saying
// "no blockers" in standup while quietly stuck on a ticket nobody owns.
const HOROSCOPE =
  "Saturn enters your standup this week: you will report no blockers " +
  "while quietly blocked by a ticket nobody has owned since 2023.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Enforce the gate from the kit's RULES.txt before writing anything:
  // the sealed scorer accepts UTF-8 text of 1 to 159 characters, and
  // nothing that is only whitespace. A line that breaks the gate must
  // fail here, loudly, instead of shipping an invalid entry.
  const characters = [...HOROSCOPE].length;
  if (characters < 1 || characters > 159) {
    throw new Error(
      `horoscope is ${characters} characters; the gate allows 1 to 159`,
    );
  }
  if (HOROSCOPE.trim().length === 0 || HOROSCOPE.includes("\n")) {
    throw new Error("horoscope must be a single non-blank line");
  }

  // Make sure the output directory exists. Never remove /output itself:
  // only create it when it is missing, then write the file inside it.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  // Write the line exactly as it is, with no trailing newline, so the
  // file's character count is the line's character count.
  writeFileSync(OUTPUT_PATH, HOROSCOPE, "utf8");

  console.log(`wrote ${HOROSCOPE.length} characters to ${OUTPUT_PATH}`);
}

main();
