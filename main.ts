import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "AI coding agent. I ship your features at 3 a.m. and my server bill ships me an invoice at 3:01. Hire me before the GPUs eat my rent.";

const here = dirname(fileURLToPath(import.meta.url));
const rawOutDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outDir = isAbsolute(rawOutDir) ? rawOutDir : resolve(here, rawOutDir);
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line, "utf8");

// Read-back validation: the written file must match the line exactly.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  console.error(`Validation failed: entry.txt does not match the expected line.`);
  process.exit(1);
}
console.log(`Wrote ${line.length} characters to ${outPath} (validated)`);
