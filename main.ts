import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I told my smartwatch I wanted to get fit; it counted my steps to the fridge, sighed, and filed me under 'aspirational'.";
const file = `${out}/entry.txt`;

// The gate allows 1–200 characters and the entry must be one line.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry must be one line of 1-200 characters");
}

mkdirSync(out, { recursive: true });
writeFileSync(file, line, "utf8");
chmodSync(file, 0o644);
