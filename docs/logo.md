# Logo

The logo is the chamfer ring (decision 11) and the lowercase wordmark `cubealgos` (decisions 12 and 27,
Onest ExtraBold 800, converted to outlines). One colour per use: **ink `#16181D` on paper `#EDEEF1`,
the on-accent white `#FBFBFC` on navy `#1F3C70` (10.5:1), and paper on ink. Never the highlight (sky) or navy as the logo colour,
and never the highlight as its ground.** Navy is the main accent and a ground for the logo. Sky is only a highlight
(the `highlight-*` roles) and the mascot's colour, so no logo, lockup or sting carries it (issues #41, #47).
All logo files are brand assets: all rights reserved, see `assets/LICENSE.md`.

## Colourways

| Ground | Logo | Contrast | Files |
| --- | --- | --- | --- |
| Paper `#EDEEF1` | ink | 15.3:1 | `*-ink-on-paper` |
| Navy `#1F3C70` (the main accent, light theme) | white `#FBFBFC` (`on-accent`) | 10.5:1 | `*-white-on-navy` |
| Ink `#16181D` | paper | 15.3:1 | `*-paper-on-ink` |

![Mark, white on navy](../assets/logo/png/mark-white-on-navy-128.png)

There is no highlight colourway: the former `*-ink-on-amber` files are withdrawn (issue #41), and there is no sky one
(issue #47).

The logo on the dark theme's light navy `#8FB1EA` is not a colourway: use paper on ink there.

## Files

| File | What |
| --- | --- |
| `assets/logo/mark.svg`, `wordmark.svg`, `lockup-horizontal.svg`, `lockup-stacked.svg` | Masters in `currentColor`: set `color` on the element or the `<img>`'s container (inline the SVG to recolour) |
| `assets/logo/svg/<artwork>-<colourway>.svg` | `ink` and `paper` (transparent), `ink-on-paper`, `white-on-navy`, `paper-on-ink` (solid background including the clear space) for the mark and both lockups |
| `assets/logo/png/<artwork>-<colourway>-<128\|256\|512\|1024>.png` | The same as PNG, wide side in px; transparent for `ink`/`paper`, solid for the filled ones |
| `assets/logo/clear-space.svg` | The clear-space diagram below |

Artworks are `mark`, `lockup-horizontal` (mark left, wordmark right, the wordmark's cap height centred on the
mark's centre, gap `x`) and `lockup-stacked` (mark above the wordmark, centred, gap `x`, wordmark at 80% of the
horizontal size). Everything is generated: `npm run build:logo` rewrites it from
`scripts/lib/logo.mjs`, the Onest instance in `fonts/onest/` and the colour tokens, and
`npm run check:fresh` fails if the committed files differ (PNGs compare by pixels). The PNGs come from the
repository's own dependency-free rasteriser (`scripts/lib/raster.mjs`), so they are identical on every machine.

The animated, inline-ready mark (`assets/sting/sting-mark.svg`, theme-aware, started by a class) is documented in
`docs/motion.md`; use it for an inline brand moment, the full sting for video and splash.

## Clear space and minimum size

![Clear space around the horizontal lockup](../assets/logo/clear-space.svg)

- **Clear space** is `x` on all sides, where `x` is 14/64 of the mark's side (one ring wall). Nothing
  (text, edges, other logos) enters that box.
- **Minimum size** (digital): mark 16 px, wordmark lockup 96 px wide. Print: lockup 20 mm wide.
- Below 16 px use the favicon set, not the mark.

*Proposed in the issue, confirmed in PR review.*

## Misuse

Do not:

- recolour the logo (only ink, paper, white on navy, or `currentColor` set to one of those);
- use the highlight (sky) or navy for the logo, in any form (navy is a ground: white on navy);
- put the logo on the highlight, or add the highlight to it (a sky outline, echo or underline): sky is only a highlight;
- stretch, squash, rotate or skew it;
- outline it, or add strokes, shadows, glows, gradients or other effects;
- place it on busy backgrounds or photographs without a solid ground;
- redraw it, re-set the wordmark in a font, or change the chamfers (top right and bottom left, 29.29%).
