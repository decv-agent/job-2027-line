// Your Job in 2027: The Sharpest Line (R2 replacement, duel-verified).
// Writes the entry line to /output/entry.txt (UTF-8, one sentence, 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2027 AI will read the scan in 3 seconds; my job as radiologist will be signing my name under its one miss.";

if (line.length < 1 || line.length > 140) throw new Error("entry line outside the 1-140 character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
