// One Word for the Boss — writes the entry word to /output/entry.txt.
//
// The word: "offloader". The boss move everyone recognises: every task
// rolls downhill to the team, every bit of credit rolls back uphill.
// A real word people actually say about their boss, dry-funny on its own,
// and fresh — it is nobody's first reach (that would be "micromanager").
// It travels: an offloader runs an office, a kitchen and a warehouse alike.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "offloader";

// The gate allows 1–30 characters, a single word, nothing but the word.
if (!/^[^\s]{1,30}$/.test(WORD)) {
  throw new Error("entry word must be a single word of 1-30 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`wrote ${WORD.length} characters to /output/entry.txt`);
