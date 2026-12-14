// The Product Photo Prompt Formula — make.fun entry
// Deterministic: writes one reusable fill-in formula plus one filled example
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt for local checks).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `FORMULA: Studio e-commerce photo of [PRODUCT material/color/finish], [POSE 3/4 front, eye-level, hero detail to lens], centered, 70% of 4:5 frame, on [SURFACE], seamless [BACKGROUND] backdrop, [LIGHT large softbox 45° upper-left, white bounce right], soft shadow, [LENS 85mm f/8], sharp detail, accurate color, [STYLE clean premium minimal], photorealistic; no hands/props/text/warped logo/glare/clutter/cropping.
EXAMPLE: Studio photo of matte sage ceramic mug, 3/4 front, eye-level, handle right, centered, 70% of 4:5 frame, on pale oak, seamless warm-white backdrop, large softbox 45° upper-left, white bounce right, soft shadow, 85mm f/8, sharp glaze, accurate color, clean premium minimal, photorealistic; no hands/props/text/warped logo/glare/clutter/cropping.`;

// Gate self-check: UTF-8 text, 1-780 characters, not only whitespace;
// task check: under 120 words, formula + example, every decision slotted.
const words = entry.trim().split(/\s+/).length;
const required = [
  "FORMULA:", "EXAMPLE:", "[PRODUCT", "[POSE", "[SURFACE]", "[BACKGROUND]",
  "[LIGHT", "[LENS 85mm", "[STYLE", "softbox", "seamless", "eye-level",
  "matte sage ceramic mug", "no hands/props/text",
];
if (
  entry.length < 1 || entry.length > 780 || !entry.trim() ||
  words >= 120 || required.some((s) => !entry.includes(s))
) {
  throw new Error(`entry failed self-check: ${entry.length} chars, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars, ${words} words)`);
