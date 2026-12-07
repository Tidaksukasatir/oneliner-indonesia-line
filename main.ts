// Indonesia in One Line — make.fun entry
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// A single line promoting Indonesia to the world: one concrete,
// unforgettable moment — a dawn horse ride across the ash sea of
// Mount Bromo — that makes someone who has never been there want to
// book a flight. The program writes exactly that one line to
// /output/entry.txt and nothing else: no setup, no lists, no extra text.

import { mkdirSync, writeFileSync } from "node:fs";

// The line. One sentence, 179 characters, well under the 280-character
// cap. It names Indonesia outright, and it shows one concrete thing a
// reader can stand in — a horse ride across grey ash at 4 a.m., a
// smoking crater, the sun rising over Java — instead of a stack of
// adjectives. The closing turn ("that sunrise is why you book the
// flight") is the booking nudge: the trip feels close, possible, and
// worth the flight, and it sounds like someone who was actually there
// at dawn, not a travel-ad slogan.
const LINE =
  "At 4 a.m. on Mount Bromo in Indonesia, you ride a horse across a sea of grey ash while the crater smokes and the sun rises over Java — and that sunrise is why you book the flight.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate is strict: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse to write anything that would
// fail it instead of silently shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters; must be 1-280`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
