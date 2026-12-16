/* 7:04 Platform: writes the recipe to entry.txt (800-char gate; grams sum to 10.00g). */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `7:04 Platform — inspired-by Bleu, a kitchen perfume
Rain on a navy coat, collar up, train doors sighing open. First spray: grapefruit peel snapped over ice. Then ginger heat, cedar like a warm-shaved pencil, incense like platform steam. Bottle that arc:
Grapefruit 2.30g, lemon 1.50g, mint 0.30g, ginger 0.70g, cedarwood 2.70g, sandalwood 1.80g, incense 0.70g = 10.00g concentrate.
Test: 2.00g + 10.00g perfumer's alcohol (~17%), amber glass. Base first, ginger/mint next, citrus last. Rest 48h, add alcohol, macerate dark 14 days, shake daily week 1. Blotter days 7/14; harsh citrus = rest longer.
Wear: two sprays, chest and coat lining, never rub. Patch-test inner elbow 24h; stop if itchy/red; keep lemon skin out of sun.
Not the real Bleu — your own last train home.
`;

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
} catch {
  mkdirSync(".", { recursive: true });
  writeFileSync("entry.txt", text, "utf8");
}
