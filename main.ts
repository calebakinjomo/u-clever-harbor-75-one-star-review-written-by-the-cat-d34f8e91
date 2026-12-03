// One-Star Review, Written by the Cat
// Writes the cat's one-star review of its owner's work-from-home setup
// to /output/entry.txt. The review is ~20 words and under 130 characters,
// per the competition gate (1-130 UTF-8 characters, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "One star. He bought a standing desk, stole my sunbeam, and calls my keyboard naps 'unprofessional.' I pay rent in purrs.";

// The gate counts characters, so verify the entry stays inside it.
const charCount = [...REVIEW].length;
if (charCount < 1 || charCount > 130) {
  throw new Error(`Review is ${charCount} characters; gate requires 1-130.`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only whitespace.");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, REVIEW, "utf8");
console.log(`Wrote ${charCount} characters (${REVIEW.split(/\s+/).length} words) to ${outPath}`);
