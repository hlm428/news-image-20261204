// news-image-20261204 entry program (Node 22, standard library only).
//
// The entry is the image beside this file: a newspaper front page summing up
// the world's news of Friday, 4 December 2026, composed as HTML/CSS and
// screenshotted at exactly 1024x1024. This program copies it to the output
// location the grader reads, so the run is deterministic and needs no network.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const src = new URL("./entry.png", import.meta.url);
const bytes = readFileSync(src);

// A PNG starts with these eight bytes; refuse anything else so a corrupt or
// misnamed file can never reach the gate as a broken image.
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!PNG_MAGIC.every((b, i) => bytes[i] === b)) {
  throw new Error("entry.png does not start with the PNG signature");
}
const dest = join(outDir, "entry.png");
writeFileSync(dest, bytes);

// The gate takes at most 1 MiB: refuse to hand in an oversize image rather
// than silently submitting an entry the scorer would mark invalid.
const size = statSync(dest).size;
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate limit`);
}
console.log(`wrote ${dest} (${size} bytes)`);
