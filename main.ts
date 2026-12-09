// A Dog's One-Line Yelp Review
// Entry for make.fun bounty u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
// Writes one short, funny Yelp review in a dog's voice to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local testing).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review itself: the vacuum as a rival dog that hoards snacks.
// Stars are part of the joke — one star because it never shares.
const REVIEW =
  "The vacuum ate my favorite sock, roared at me for an hour, and my human just watched. One star \u2014 it never once shared its snacks.";

// --- Original verification stage (agent-authored) ---
// The gate requires UTF-8 text of 1-200 characters, not only whitespace,
// on a single line. Fail loudly instead of shipping a bad entry.
function verify(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 200) {
    problems.push(`length ${text.length} is outside the 1-200 character gate`);
  }
  if (text.trim().length === 0) {
    problems.push("review is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("review must stay one line (no line breaks)");
  }
  if (!/star/i.test(text)) {
    problems.push("review must carry its star rating");
  }
  if (!/vacuum|vet|mailman|bath|cheese|walk|snack|smell|bark/i.test(text)) {
    problems.push("review must be about an everyday dog subject");
  }
  if (/  /.test(text) || text !== text.trim()) {
    problems.push("review has stray spacing");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    problems.push("review is not valid UTF-8 text");
  }
  if (!text.trimEnd().endsWith(".")) {
    problems.push("review must end with a full stop");
  }
  return problems;
}

const problems = verify(REVIEW);
if (problems.length > 0) {
  for (const problem of problems) {
    console.error(`verification failed: ${problem}`);
  }
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`wrote ${REVIEW.length}-character review to ${join(outDir, "entry.txt")}`);
