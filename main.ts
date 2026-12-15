// One Line: The Funniest Reason You Are Running Late Today
// Coordinator revision: re-read against the judge brief after a local run;
// concrete culprit and ransom twist already land, so the entry text
// is kept byte-identical after the revision run.
//
// Craft notes:
// - Drafted a dozen excuses and cut the stock traffic / alarm / overslept
//   lines the brief explicitly warns against.
// - The winner gives the delay a concrete culprit (a Roomba), a physical
//   act (swallowed the keys, so leaving was genuinely impossible), and a
//   ransom demand that flips the appliance from helper to kidnapper.
// - "Trail of crumbs" is the vivid detail: it is both the payment and the
//   one thing a vacuum robot would plausibly want more of.
// - One sentence, no setup, punch word ("ransom") saved for the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My Roomba swallowed my keys and demanded a trail of crumbs as ransom.";

// The gate reads entry.txt from the output directory: honour the harness
// variable when present, otherwise fall back to the fixed /output path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
