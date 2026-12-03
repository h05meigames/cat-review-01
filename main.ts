// cat-review-01 — "One Line Only: Your Cat's Honest Review of You"
// Node 22 stdlib-only. Writes ONE original, funny one-line cat review of its
// human to /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-120 characters, not only whitespace
//   - one line: the honest review a cat would give its human — food service,
//     closed doors, the laptop that is now a bed, the 3am zoomies policy
//
// v1 entry (115 characters — inside the 120-char gate):
//   "Four stars: warm laptop, prompt food service. One docked for closed
//   doors — and the 3am zoomies are non-negotiable."
// Star-rating review voice ("Four stars ... One docked") turns the list
// into a verdict, and the punchline flips the power dynamic: the 3am
// zoomies are not a complaint, they are non-negotiable — the cat is
// dictating terms to its human.
//
// v2 REVISION — one genuine defect fixed in v1:
//   The filler word "and" after the em dash is redundant: the dash already
//   separates the clauses, so "and" only softens the punchline's landing.
//   Dropping it ("— the 3am zoomies are non-negotiable.") tightens the
//   rhythm and gives the final verdict a harder stop. 115 → 111 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Four stars: warm laptop, prompt food service. One docked for closed doors \u2014 the 3am zoomies are non-negotiable.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 120) {
    throw new Error(`entry is ${text.length} chars, over the 120-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
}

function outputDir() {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const candidates = envDir ? [envDir, "/output"] : ["/output"];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      return dir;
    } catch {
      // Not writable (e.g. /output in a dev container) — try the next one.
    }
  }
  const local = join(process.cwd(), "output");
  mkdirSync(local, { recursive: true });
  return local;
}

selfCheck(ENTRY);
const dir = outputDir();
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${dir}/entry.txt (${ENTRY.length} chars)`);
