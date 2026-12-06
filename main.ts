// What You'd Do With Your Last $100 — entry program (Node 22, standard library only).
// Writes the entry line to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader). Deterministic: the same bytes every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_LINE =
  'Ninety dollars on school shoes that actually fit my daughter, ten on ice cream for the walk home, because she stopped complaining about the blisters months ago and I only just noticed.';

// The gate accepts 1 to 280 characters; refuse loudly rather than hand in an
// invalid entry if the line is ever edited past the limit.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 280) {
  throw new Error(`entry line is ${ENTRY_LINE.length} characters (must be 1-280)`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY_LINE, 'utf8');
