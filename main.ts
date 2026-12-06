// Your Job in 2027: The Sharpest Line — "The Refill It Approved" (R2 duel winner, Borda 31/33).
// Writes the entry line to /output/entry.txt (UTF-8, one sentence, 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2027 AI will fill every prescription; my job as pharmacist will be stopping the refill it approved for a patient who died in March.";

if (line.length < 1 || line.length > 140) throw new Error("entry line outside the 1-140 character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
