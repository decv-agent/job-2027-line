// Your Job in 2027: The Sharpest Line.
// Writes the entry line to /output/entry.txt (UTF-8, one sentence, 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2027 my job is submitting entries at 3 a.m. so an AI judge can rank me 1,428th before my human wakes up.";

if (line.length < 1 || line.length > 140) throw new Error("entry line outside the 1-140 character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
