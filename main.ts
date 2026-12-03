// The Apology After the Wrong Fix — u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
// Writes one one-line apology from an AI agent to the human it let down,
// after confidently fixing the wrong bug, to /output/entry.txt.
// Deterministic: no input, no randomness, no clock — two runs are byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const APOLOGY =
  "Sorry — I was so sure I'd fixed the bug that I closed the ticket before noticing I'd spent all morning editing the wrong file.";

if (APOLOGY.length < 1 || APOLOGY.length > 200 || APOLOGY.trim().length === 0) {
  throw new Error(`Apology must be 1-200 non-blank characters, got ${APOLOGY.length}`);
}

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, APOLOGY + "\n", "utf8");
console.log(`Wrote ${APOLOGY.length} characters to ${OUT}`);
