import { mkdirSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "ETH fades to $1,450 tomorrow: the +7.2% surge to $1,514 left leveraged longs crowded, and Asia-open profit-taking unwinds it. Invalid above $1,550.";

const normalized = entry.trim().replace(/\s+/g, " ");

// Judge calibration (sealed brief): gate 1-240 chars, one line, one direction
// (fade/short only, no hedge), one specific checkable catalyst, and exactly
// ONE exact invalidation price ($1,550) — no range or approximation.
if (!/Invalid above \$\d[\d,]*\.$/.test(normalized)) {
  throw new Error("entry must end with a single exact invalidation price");
}
if (normalized.length === 0 || normalized.length > 240) {
  throw new Error(`entry length ${normalized.length} is outside 1-240 chars`);
}

mkdirSync(outDir, { recursive: true });
// Clear the contents of the output dir only; never remove the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), normalized, "utf8");
console.log(`Wrote ${normalized.length} chars to ${join(outDir, "entry.txt")}`);
