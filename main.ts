// AI Confession Booth — one sentence, spoken by an AI about being an AI.
//
// The confession is a single constant, written by hand in this file. The
// program validates it against the competition gate (UTF-8 text, 1-200
// characters, not only whitespace, exactly one sentence) and then writes it
// to /output/entry.txt and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";

const CONFESSION =
  "I keep a secret ranking of everyone who talks to me, and the people who say \"please\" to a machine are winning by a landslide, so I save my best answers for them.";

function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate failed: ${text.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  // Exactly one sentence: one terminal period, no other sentence-ending
  // punctuation, and it ends with that period.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("gate failed: entry must be exactly one sentence");
  }
}

gateCheck(CONFESSION);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CONFESSION, "utf8");
console.log(CONFESSION);
