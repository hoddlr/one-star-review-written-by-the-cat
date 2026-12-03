// One-Star Review, Written by the Cat
// Entry for make.fun competition u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Writes a single ~20-word one-star review, in a house cat's voice, to /output/entry.txt.
// Deterministic: no network, no randomness, no time, no environment input.
// The review itself: one concrete home-office insult (the keyboard spot taken
// for a video call), escalating to being shushed off the warm laptop, and
// landing on the cat's verdict — it lives here too.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW =
  "One star. He stole my keyboard spot for a video call, shushed me off the warm laptop. I live here too.";

// Sealed gate: /output/entry.txt must be UTF-8 text of 1-130 characters,
// not only whitespace. Fail loudly here rather than shipping an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 130 || REVIEW.trim().length === 0) {
  throw new Error(`Review fails the gate: ${REVIEW.length} characters`);
}
if (REVIEW.includes("\n")) {
  throw new Error("Review must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, REVIEW, "utf8");
