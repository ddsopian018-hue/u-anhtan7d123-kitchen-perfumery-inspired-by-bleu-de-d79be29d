/* Blue Hour: writes the perfume recipe to entry.txt (800-char gate). */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Blue Hour — a Bleu-inspired kitchen perfume (10.00g concentrate)
Grapefruit 2.40g (24%), lemon 1.60g (16%), mint 0.40g (4%), ginger 0.60g (6%), cedarwood 2.60g (26%), sandalwood 1.70g (17%), incense 0.70g (7%): bright citrus over dry woody smoke.
Test batch, divide by 5: 2.00g concentrate + 10.00g perfumer's alcohol (~17% parfum) in amber glass.
Mix base first (sandalwood, cedarwood, incense), then ginger and mint, citrus last. Swirl, rest 48 hours, add alcohol, shake gently.
Macerate dark/cool 14 days, shake daily week one. Blotter-test days 7 and 14; if citrus bites, rest another week, don't add more. Too minty? Halve mint next batch, add it to grapefruit.
Patch test: dab inside your elbow, wait 24 hours, and stop if it itches or reddens; keep sprayed skin out of sun (lemon).
`;

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
} catch {
  mkdirSync(".", { recursive: true });
  writeFileSync("entry.txt", text, "utf8");
}
