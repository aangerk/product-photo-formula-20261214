# The Product Photo Prompt Formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/aangerk/product-photo-formula-20261214/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/aangerk/product-photo-formula-20261214/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

One reusable fill-in prompt formula plus one filled example that turns any
small product into a studio-quality e-commerce photo. See the bounty:
https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b

## The entry

> FORMULA: Studio e-commerce photo of [PRODUCT material/color/finish], [POSE 3/4 front, eye-level, hero detail to lens], centered, 70% of 4:5 frame, on [SURFACE], seamless [BACKGROUND] backdrop, [LIGHT large softbox 45° upper-left, white bounce right], soft shadow, [LENS 85mm f/8], sharp detail, accurate color, [STYLE clean premium minimal], photorealistic; no hands/props/text/warped logo/glare/clutter/cropping.
> EXAMPLE: Studio photo of matte sage ceramic mug, 3/4 front, eye-level, handle right, centered, 70% of 4:5 frame, on pale oak, seamless warm-white backdrop, large softbox 45° upper-left, white bounce right, soft shadow, 85mm f/8, sharp glaze, accurate color, clean premium minimal, photorealistic; no hands/props/text/warped logo/glare/clutter/cropping.

## Why this formula

- **Every photographic decision is a slot with a working default:**
  product/material, pose/angle, framing (70% of a 4:5 frame), surface,
  background, lighting, lens/settings, and style are all locked,
  so a seller swaps one or two words per slot and rewrites nothing else.
- **Defaults that actually shoot:** large softbox at 45° upper-left with a white
  bounce right, seamless backdrop, soft shadow, 85mm at f/8 — a
  standard studio setup that flatters almost any small product.
- **Negative constraints included:** no hands, props, added text, warped
  logo, glare, clutter, or cropping — the usual AI product-photo failures.
- **The example resolves every slot** on one specific product (matte sage
  ceramic mug, handle right, pale oak, warm-white backdrop) into a scene
  that could be shot as written.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local checks).
Node standard library only (`node:fs`, `node:path`), no network, no
randomness, no clock — fully deterministic, with a self-check that the entry
is 1–780 characters, under 120 words, and carries the formula, the example,
and every required slot.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is within the 1–780 character gate and under 120 words (exact counts
  recorded in `STATUS.md`).
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
