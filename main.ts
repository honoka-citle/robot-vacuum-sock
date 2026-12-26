import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the bundled picture — a round robot vacuum and one lone
// striped sock locked in a western standoff on a living room rug,
// brush raised like a gunslinger's hand, a lint tumbleweed between
// them — to the output directory. Wordless: the duel staging and
// the sock's defiant posture carry the joke. Deterministic.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
