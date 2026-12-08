// Your Houseplant's One-Line Review of You
// A program that writes the houseplant's one-line review of its caretaker
// to /output/entry.txt and to stdout.
//
// The review itself is a single frozen line: the plant's verdict on three
// dry weeks on a bright sill, and the guilty over-watering that followed.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "Bright sill, three dry weeks: my soil shrank from the pot wall, so your guilty pour ran straight onto your desk.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function writeReview(line: string, path: string): void {
  const length = [...line].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Review must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}.`,
    );
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
  process.stdout.write(line + "\n");
}

writeReview(REVIEW, OUTPUT_PATH);
