// main.ts — entrypoint: render the 27 November 2026 front page and write it
// to /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png when set).
// The output directory is created with mkdirSync only; it is never deleted,
// because in the grading sandbox /output is a mounted volume.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderPage } from "./draw.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const png = renderPage();
writeFileSync(join(outDir, "entry.png"), png);
console.log(`wrote ${join(outDir, "entry.png")} (${png.length} bytes)`);
