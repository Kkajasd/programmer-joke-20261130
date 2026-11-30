// The One-Liner Room: Funniest Programmer Joke — make.fun entry
// (program/v1, Node stdlib only). Writes one joke line to
// /output/entry.txt. No network, deterministic: the same bytes on every
// run. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: the setup must not announce where the laugh is coming from,
// so the joke opens as a boast about trusting the code and only the last
// few words — ruining a weekend in advance — spring the trap. Every
// programmer who has shipped on a Friday recognises it at once.
const ENTRY =
  "We deploy on Fridays because nothing says 'I trust my code' like ruining a weekend in advance.";

// Gate, mirroring the competition rules: UTF-8 text, 1-140 characters,
// not only whitespace, a single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
