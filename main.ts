import { mkdirSync, writeFileSync } from "node:fs";

// One sentence per line; the entry is the lines joined with single spaces.
const lines = [
  "Bitcoin trades near $46,800.",
  "The facts: 24-hour range $43,400-$47,400, up 6-7% on about $46B volume; weekend low $40,953, lowest since January 2024; down 38% in 30 days from the 4 December high of $53,637.",
  "Driver: a 7 December Reuters report that AI could break encryption, a tail-risk scare that hit a market already sliding into thin year-end liquidity.",
  "The scare is unproven and years from mattering, while the sell-off's speed — not its cause — is what usually marks a local low.",
  "Call for Christmas Day: $48,000, range $43,000-$52,000, confidence 55%.",
  "Assumptions: no credible quantum demonstration; no forced selling into year-end.",
  "Falsifier: a daily close below $40,953, or a demonstrated encryption break.",
];

const text = lines.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
