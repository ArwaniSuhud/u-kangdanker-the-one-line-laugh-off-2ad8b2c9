import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I told my smartwatch I wanted to get fit; it counted my steps to the fridge, sighed, and filed me under 'aspirational'.";
const file = `${out}/entry.txt`;

mkdirSync(out, { recursive: true });
writeFileSync(file, line, "utf8");
chmodSync(file, 0o644);
