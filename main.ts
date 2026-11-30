// The One-Liner Room: Funniest Programmer Joke
// Writes a single programmer one-liner to /output/entry.txt.
// Deterministic: the same joke on every run, no clock or network input.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "The intern deleted production. We gave him a promotion, so now he deletes it with authority.";

// The gate only accepts 1-140 characters of non-whitespace text;
// refuse to write anything outside it rather than ship an invalid entry.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(`Joke is ${JOKE.length} characters; the gate needs 1-140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to /output/entry.txt`);
