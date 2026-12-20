# Cube Algos brand guidelines

How to use the Cube Algos brand: palette, type, logo, the clownfish, motion, voice and licensing.
Everything here is either generated from the files in this repository or links to the page that holds
the detail, so the rules and the files cannot drift apart. The tokens (`tokens/*.json`, built to
`dist/`) are the source of truth for every colour, size and duration; if this page and a token file
ever disagree, the token file wins and this page is the bug.

![The Cube Algos horizontal lockup, ink on paper](../assets/logo/png/lockup-horizontal-ink-on-paper-512.png)

**Contents:** [Palette](#palette) · [Typography](#typography) · [Shape](#shape-chamfer-and-spacing) ·
[Logo](#logo) · [The fish](#the-fish) · [Motion](#motion) · [Voice and copy](#voice-and-copy-rules) ·
[Licensing](#licensing-of-the-brand) · [Putting it together](#putting-it-together-a-one-page-layout)

## Palette

Ten colours make the brand: navy is the main accent, amber the highlight. Use the token names in code
(`dist/css/tokens.css`); the hex values are for design tools.

| Colour | Hex | Token | Role |
| --- | --- | --- | --- |
| Paper | `#EDEEF1` | `color.primitive.paper` | Light ground; text on ink |
| Ink | `#16181D` | `color.primitive.ink` | Text on paper, the dark ground, text on amber |
| Navy | `#1F3C70` | `color.primitive.navy` | The main accent: buttons, links, active states, focus (9.3:1 on paper) |
| Muted | `#5A5F6B` | `color.primitive.muted` | Secondary text on paper (5.5:1) |
| Grid | `#CDD0D6` | `color.primitive.grid` | Hairlines and edges on paper; decoration |
| Amber | `#D9831A` | `color.primitive.amber` | The highlight: badges, markers, highlighted items, and the mascot; never decoration |
| Amber soft | `#EBE1D7` | `color.primitive.amber-soft` | A soft highlight ground for text: 12% amber over paper |
| Signal text | `#9A5A0B` | `color.primitive.signal-text` | Amber as text on paper (4.7:1); no role uses it since the navy accent |
| Fish band | `#E7CEB0` | `color.primitive.fish-band` | The clownfish band: 70% paper over amber; decoration |
| White | `#FBFBFC` | `color.primitive.on-amber-white` | The light card surface; text and the logo on navy (`on-accent`); the on-amber fish body |

The dark theme needs values of its own, because the light ones fail on ink: card `#23262D`, muted
`#9AA0AC`, rule `#2E323B`, the light navy `#8FB1EA` (`navy-dark`, 8.2:1 on ink) and amber soft
`#392B1C` (`amber-soft-dark`, 18% amber over ink). The amber text value `#E8A452` stays as a
primitive, but no role uses it any more.

### Semantic roles

Use roles, not primitives, in interfaces. The CSS custom properties switch with the visitor's theme
(`prefers-color-scheme`), or with `data-theme="light"` / `data-theme="dark"` on `<html>`.

| Role (CSS property) | Light | Dark | Use |
| --- | --- | --- | --- |
| `bg` (`--color-bg`) | `#EDEEF1` | `#16181D` | Page background |
| `card` (`--color-card`) | `#FBFBFC` | `#23262D` | Cards, panels |
| `fg` (`--color-fg`) | `#16181D` | `#EDEEF1` | Body text |
| `muted` (`--color-muted`) | `#5A5F6B` | `#9AA0AC` | Secondary text |
| `rule` (`--color-rule`) | `#CDD0D6` | `#2E323B` | Hairlines; decoration |
| `accent-fill` (`--color-accent-fill`) | `#1F3C70` | `#8FB1EA` | The main accent: buttons, active states; a UI boundary |
| `accent-text` (`--color-accent-text`) | `#1F3C70` | `#8FB1EA` | Accent text and links |
| `on-accent` (`--color-on-accent`) | `#FBFBFC` | `#16181D` | Text and icons on a navy fill |
| `focus` (`--color-focus`) | `#1F3C70` | `#8FB1EA` | Focus rings (3:1 against bg and card) |
| `highlight-fill` (`--color-highlight-fill`) | `#D9831A` | `#D9831A` | The amber highlight: badges, markers, highlighted items; never decoration |
| `on-highlight` (`--color-on-highlight`) | `#16181D` | `#16181D` | Text and icons on an amber fill |
| `highlight-soft` (`--color-highlight-soft`) | `#EBE1D7` | `#392B1C` | A soft amber ground for highlighted text |

### The two rules

Navy carries the interface and the brand: buttons, links, active states, the focus ring, the logo's
ground, the sting's echo and transitions. Amber only highlights something (a badge, a marker, a
highlighted item), and it is the fish's colour. Two rules keep amber in that place:

1. **Amber is only a highlight, never decoration, text or a boundary on paper.** Use it through
   `highlight-fill` for badges and markers and `highlight-soft` for a highlighted text ground; the fish
   are amber too. No logo, lockup, sting or transition carries amber: they use navy, ink, paper and
   white (issue #41). It is 2.5:1 on paper, so it is never text and never a UI boundary on the
   light ground; on ink it is 6.1:1, on navy 3.7:1. On the light ground a highlight carries its
   meaning in its ink text or icon (`on-highlight`), never in the amber shape alone: at 2.5:1 on
   paper and 2.8:1 on the light card, an amber-only dot or bar is below the 3:1 a graphical object
   needs. Accent text is navy (`accent-text`), never amber; the main button is navy (`accent-fill`),
   not amber.
2. **On amber, text is ink, and white is decoration.** Text and icons on an amber highlight fill are
   ink (`on-highlight`, 6.1:1); the logo is never placed on amber. White (`#FBFBFC`) on amber is 2.8:1,
   so it is decoration only (the on-amber fish's body), never text. On navy, by contrast, text is
   white in the light theme and ink on the dark theme's light navy (`on-accent`).

### Contrast

Text needs 4.5:1; large text (at least 24 px, or 18.66 px bold) and UI boundaries need 3:1;
decoration has no threshold and is listed so the exemption stays visible. This is the table from
[`contrast.md`](contrast.md), which `npm run check:contrast` regenerates; `npm run check:docs` fails
if this copy is stale.

| Pair (fg/bg) | Theme | Kind | Foreground | Background | Ratio | Required | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `fg/bg` | light | text | `#16181D` | `#EDEEF1` | 15.31:1 | 4.5:1 | pass |
| `fg/bg` | dark | text | `#EDEEF1` | `#16181D` | 15.31:1 | 4.5:1 | pass |
| `fg/card` | light | text | `#16181D` | `#FBFBFC` | 17.17:1 | 4.5:1 | pass |
| `fg/card` | dark | text | `#EDEEF1` | `#23262D` | 13.05:1 | 4.5:1 | pass |
| `muted/bg` | light | text | `#5A5F6B` | `#EDEEF1` | 5.51:1 | 4.5:1 | pass |
| `muted/bg` | dark | text | `#9AA0AC` | `#16181D` | 6.76:1 | 4.5:1 | pass |
| `muted/card` | light | text | `#5A5F6B` | `#FBFBFC` | 6.18:1 | 4.5:1 | pass |
| `muted/card` | dark | text | `#9AA0AC` | `#23262D` | 5.77:1 | 4.5:1 | pass |
| `accent-text/bg` | light | text | `#1F3C70` | `#EDEEF1` | 9.34:1 | 4.5:1 | pass |
| `accent-text/bg` | dark | text | `#8FB1EA` | `#16181D` | 8.16:1 | 4.5:1 | pass |
| `accent-text/card` | light | text | `#1F3C70` | `#FBFBFC` | 10.47:1 | 4.5:1 | pass |
| `accent-text/card` | dark | text | `#8FB1EA` | `#23262D` | 6.96:1 | 4.5:1 | pass |
| `on-accent/accent-fill` | light | text | `#FBFBFC` | `#1F3C70` | 10.47:1 | 4.5:1 | pass |
| `on-accent/accent-fill` | dark | text | `#16181D` | `#8FB1EA` | 8.16:1 | 4.5:1 | pass |
| `accent-fill/bg` | light | boundary | `#1F3C70` | `#EDEEF1` | 9.34:1 | 3:1 | pass |
| `accent-fill/bg` | dark | boundary | `#8FB1EA` | `#16181D` | 8.16:1 | 3:1 | pass |
| `accent-fill/card` | light | boundary | `#1F3C70` | `#FBFBFC` | 10.47:1 | 3:1 | pass |
| `accent-fill/card` | dark | boundary | `#8FB1EA` | `#23262D` | 6.96:1 | 3:1 | pass |
| `focus/bg` | light | boundary | `#1F3C70` | `#EDEEF1` | 9.34:1 | 3:1 | pass |
| `focus/bg` | dark | boundary | `#8FB1EA` | `#16181D` | 8.16:1 | 3:1 | pass |
| `focus/card` | light | boundary | `#1F3C70` | `#FBFBFC` | 10.47:1 | 3:1 | pass |
| `focus/card` | dark | boundary | `#8FB1EA` | `#23262D` | 6.96:1 | 3:1 | pass |
| `on-highlight/highlight-fill` | light | text | `#16181D` | `#D9831A` | 6.10:1 | 4.5:1 | pass |
| `on-highlight/highlight-fill` | dark | text | `#16181D` | `#D9831A` | 6.10:1 | 4.5:1 | pass |
| `fg/highlight-fill` | light | text | `#16181D` | `#D9831A` | 6.10:1 | 4.5:1 | pass |
| `fg/highlight-fill` | dark | decoration | `#EDEEF1` | `#D9831A` | 2.51:1 | n/a | exempt |
| `fg/highlight-soft` | light | text | `#16181D` | `#EBE1D7` | 13.77:1 | 4.5:1 | pass |
| `fg/highlight-soft` | dark | text | `#EDEEF1` | `#392B1C` | 11.78:1 | 4.5:1 | pass |
| `muted/highlight-soft` | light | text | `#5A5F6B` | `#EBE1D7` | 4.96:1 | 4.5:1 | pass |
| `muted/highlight-soft` | dark | text | `#9AA0AC` | `#392B1C` | 5.21:1 | 4.5:1 | pass |
| `accent-text/highlight-soft` | light | text | `#1F3C70` | `#EBE1D7` | 8.40:1 | 4.5:1 | pass |
| `accent-text/highlight-soft` | dark | text | `#8FB1EA` | `#392B1C` | 6.28:1 | 4.5:1 | pass |
| `highlight-fill/accent-fill` | light | boundary | `#D9831A` | `#1F3C70` | 3.72:1 | 3:1 | pass |
| `highlight-fill/accent-fill` | dark | decoration | `#D9831A` | `#8FB1EA` | 1.34:1 | n/a | exempt |
| `rule/bg` | light | decoration | `#CDD0D6` | `#EDEEF1` | 1.33:1 | n/a | exempt |
| `rule/bg` | dark | decoration | `#2E323B` | `#16181D` | 1.38:1 | n/a | exempt |
| `highlight-fill/bg` | light | decoration | `#D9831A` | `#EDEEF1` | 2.51:1 | n/a | exempt |
| `highlight-fill/bg` | dark | decoration | `#D9831A` | `#16181D` | 6.10:1 | n/a | exempt |
| `accent-on-amber/highlight-fill` | light | decoration | `#FBFBFC` | `#D9831A` | 2.82:1 | n/a | exempt |
| `accent-on-amber/highlight-fill` | dark | decoration | `#FBFBFC` | `#D9831A` | 2.82:1 | n/a | exempt |

## Typography

| Use | Font | Weight |
| --- | --- | --- |
| Display and headings | **Onest** | 800 |
| Body text | **Onest** | 400 |
| Labels and code | **DM Mono** | 400 |

Both are licensed under the SIL Open Font License 1.1 with no Reserved Font Name, so they may be
subset, self-hosted and used commercially without conditions (the OFL text for Onest is in
[`assets/fonts/OFL.txt`](../assets/fonts/OFL.txt)). Self-host the fonts rather than loading them from
a third party. Fallbacks: `--font-family-sans` is Onest, `system-ui`, `sans-serif`;
`--font-family-mono` is DM Mono, `ui-monospace`, `monospace`.

| Step | Size | Line height | Tracking | Font |
| --- | --- | --- | --- | --- |
| display | 3.5rem | 1.05 | -0.02em | Onest 800 |
| h1 | 2.5rem | 1.1 | -0.015em | Onest 800 |
| h2 | 1.875rem | 1.2 | -0.01em | Onest 800 |
| h3 | 1.375rem | 1.3 | -0.005em | Onest 800 |
| body | 1rem | 1.6 | 0 | Onest 400 |
| small | 0.875rem | 1.5 | 0 | Onest 400 |
| label | 0.75rem | 1.2 | 0.08em | DM Mono 400 |

**German glyphs:** both families render Ä Ö Ü ä ö ü ß correctly. Check a German headline with all
three umlauts and ß in any new layout, and set German text with `lang="de"` so hyphenation and
quotes follow the language.

## Shape: chamfer and spacing

Corners are cut, not rounded. The top-right and bottom-left corners are cut (as in the mark); the other
two stay square. Sizes: `--chamfer-sm` 6 px (tags, inline controls), `--chamfer-md` 9 px (buttons,
inputs), `--chamfer-lg` 16 px (cards, panels). The `clip-path` pattern, and a focus ring that survives
the clipping, are in the README's [Chamfer section](../README.md#chamfer). Spacing is a 4 px base:
steps 1, 2, 3, 4, 6, 8, 12, 16, 24 are 4, 8, 12, 16, 24, 32, 48, 64 and 96 px. Radii exist only as
`none` (0), `sm` (2 px) and `full` (pills, avatars); prefer the chamfer.

## Logo

The logo is the chamfer ring (a square ring cut at the top right and bottom left) and the lowercase
wordmark `cubealgos`, one word, in Onest 800 converted to outlines. In running text the company is
still written "Cube Algos". Full detail, files and the clear-space diagram: [`logo.md`](logo.md).

| Lockup | Use | Preview |
| --- | --- | --- |
| Mark | Small spaces, avatars, app icons | ![Mark](../assets/logo/png/mark-ink-on-paper-128.png) |
| Horizontal lockup | Default: mark left, wordmark right | ![Horizontal lockup](../assets/logo/png/lockup-horizontal-ink-on-paper-256.png) |
| Stacked lockup | Square and narrow spaces: mark above wordmark | ![Stacked lockup](../assets/logo/png/lockup-stacked-ink-on-paper-256.png) |
| Wordmark | Only where the mark already appears nearby | `assets/logo/wordmark.svg` |

**Colourways: one colour per use, never amber, never navy.** The logo itself is ink, paper, or the
on-accent white on navy; navy is a ground, and amber is neither colour nor ground for the logo.

| Ground | Logo colour | File suffix |
| --- | --- | --- |
| Paper `#EDEEF1` | ink | `ink-on-paper` |
| Navy `#1F3C70` | white `#FBFBFC`, `on-accent` (10.5:1) | `white-on-navy` |
| Ink `#16181D` | paper | `paper-on-ink` |
| Transparent, you choose the ground | `ink` or `paper` | `ink`, `paper` |

![Mark, ink on paper](../assets/logo/png/mark-ink-on-paper-128.png)
![Mark, white on navy](../assets/logo/png/mark-white-on-navy-128.png)
![Mark, paper on ink](../assets/logo/png/mark-paper-on-ink-128.png)

**Clear space:** `x` on all sides, where `x` is one ring wall (14/64 of the mark's side). Nothing
enters that box.

![Clear space around the horizontal lockup](../assets/logo/clear-space.svg)

**Minimum size:** mark 16 px, wordmark lockup 96 px wide (print: lockup 20 mm wide). Below 16 px use
the favicon set in `assets/favicon/`.

**Misuse.** Do not recolour the logo, use amber or navy for it in any form, put it on amber or add
amber to it, stretch, squash, rotate or skew it, outline it or add strokes, shadows, glows, gradients
or other effects, place it on a busy background or photograph without a solid ground, or redraw it,
re-set the wordmark in a font or change the chamfers.

## The fish

The secondary character is a chubby clownfish with a forked tail, called "the clownfish" or "the
fish": a generic clownfish, never a specific film character. Detail and files: [`mascot.md`](mascot.md).

![The clownfish, idle](../assets/fish/idle.svg)

**Silhouette rules.**

- One flat silhouette in every pose: a body with all four corners cut (the logo's language), a forked
  triangle tail and one vertical band. The silhouette alone must say "fish" and "cute".
- No outlines and no drawn details. Draw nothing on top of a shape except the eyes: two ink bar eyes by
  default.
- Between poses only the eyes, the posture and small extras outside the shape change (the `?`, the
  `z Z`, a tear).

**Two colour versions only.**

| Version | Body | Band | Eyes | For |
| --- | --- | --- | --- | --- |
| Standard (`assets/fish/`) | amber `#D9831A` | `#E7CEB0` | ink `#16181D` | every background except amber and the dark theme's light navy `#8FB1EA` |
| On amber (`assets/fish/on-amber/`) | white `#FBFBFC` | `#E7CEB0` | ink | amber backgrounds |

The fish keep amber with the navy accent. On the light theme's navy (`#1F3C70`) the standard fish
reads at 3.7:1; on the dark theme's light navy (`#8FB1EA`) it is only 1.3:1, so there it sits on the
page ground, not on an accent fill (checked in [`mascot.md`](mascot.md)).

**Poses and the states they mark.**

| Pose | State | Pose | State |
| --- | --- | --- | --- |
| idle | default | confused | 404 page |
| swimming | loading | sad | errors that are not a 404 |
| happy | sent, saved | asleep | empty states |
| dead | crashes and fatal errors | | |

Static SVGs are in `assets/fish/<pose>.svg`, animated ones in `assets/fish/animated/`, loops for
social media (GIF, WebM) in `assets/fish/animated/social/`.

## Motion

The system is **"Draw, then press"**, one language for interfaces and video:

- Lines draw, shapes fill.
- A press marks completion: scale 1.04 to 1.06 (the token is 1.05), never a bounce.
- Calm in between.
- The echo and transitions are in the accent (navy), never amber; amber appears only where something is
  highlighted.
- Still is fine: under `prefers-reduced-motion: reduce` nothing animates and the key frame shows.

### Durations

Source: `tokens/motion.json`; for video tools `dist/motion/motion.json` carries the same values.

| Token | ms | Frames at 24 fps | Frames at 60 fps | Use |
| --- | --- | --- | --- | --- |
| instant | 100 | 2 | 6 | Hover colour, focus ring |
| quick | 200 | 5 | 12 | Button press, small toggles |
| base | 300 | 7 | 18 | Cards, panels, menus |
| press | 120 | 3 | 7 | The completion press |
| echo | 700 | 17 | 42 | The echo after a meaningful completion |
| draw | 900 | 22 | 54 | Lines and outlines being drawn |
| wipe | 1000 | 24 | 60 | Chamfer wipe: 500 in, 500 out |
| sting | 1800 | 43 | 108 | The full logo sting |

### Easings

| Token | Value | Use |
| --- | --- | --- |
| draw | `cubic-bezier(.65,0,.35,1)` | Things being built: strokes and wipes |
| settle | `cubic-bezier(.2,.8,.3,1)` | Things arriving and settling: card text, the press |
| echo | `cubic-bezier(.1,.6,.3,1)` | The echo leaving the mark |
| ease-out | `cubic-bezier(.3,0,.2,1)` | Hover, focus and small UI responses |

None overshoots, so nothing bounces.

### Transitions

- **The chamfer wipe:** a navy panel (`accent-fill`) with the logo's chamfer crosses the frame; scenes switch at its
  centre. 500 ms in and 500 ms out (1000 ms in all).
- **Text rise:** lines rise into place with a small stagger, and a navy underline (`accent-fill`) is
  drawn left to right.

### The logo sting

"Draw + Ping" with a single echo, 1800 ms: the outline draws (0 to 900 ms), the shape fills
(850 to 1100 ms), one echo leaves the mark (scale 1 to 1.75, fading) while the mark presses to 1.06,
and the wordmark slides in (1200 to 1500 ms). The GIF loops at 3.2 s. The echo draws in the accent, never
amber: navy on paper, the light navy on ink, and on navy the mark and the echo are both the on-accent white. Files, frame table and recipe: [`motion.md`](motion.md).

![The sting's final frame](../assets/sting/sting-paper-still.png)

### Video structure

16:9 and 9:16 share one timeline: **sting, wipe, headline, wipe, the fish swims in with a line, wipe,
end card.** Sting videos exist on paper, ink and navy at 16:9, 9:16 and 1:1 in `assets/sting/`.

## Voice and copy rules

- **First person "I".** Kevin is visible as the person behind Cube Algos; the company name stays
  "Cube Algos".
- **German uses the formal "Sie".**
- **Concrete over abstract.** Say what is built, for whom, by when.
- **No claim that cannot be backed.** **No invented numbers.**
- **No response-time promises**, anywhere.
- **Prices are shown net, as "from".**
- **Accessibility wording (German):** say "barrierearm" or "auf Barrierefreiheit ausgelegt", never
  "barrierefrei gebaut", which reads as a legal conformity promise.
- **The German name of the idea check is "Erstgespräch mit Konzept"** (English: "Idea check").
- **Error and empty states:** short, kind, never jokey about a real problem.

### Water and tech double meanings

To honour the fish, the copy uses words that read as both tech and water, **sparingly: at most one per
section, and only where the plain meaning is already the right word.**

- **Use:** flow, workflow, launch, drift (out of date), stream, ship; German Abläufe, im Fluss,
  einfließen, "So läuft es ab", Stapellauf (only if it fits).
- **Avoid:** anything that becomes a pun or a joke; any water idiom that means struggling (afloat, keep
  your head above water, über Wasser halten, ins Schwimmen geraten); water words in error states, except
  the 404's "swam off".

## Licensing of the brand

Two licences, split on purpose:

| What | Licence | Free to use? |
| --- | --- | --- |
| Code: design-token sources, build and generator scripts, CI, docs tooling | Apache-2.0 + CLA ([`LICENSE`](../LICENSE), [`NOTICE`](../NOTICE), [`CLA.md`](../CLA.md)) | Yes, under Apache-2.0 |
| Assets: logos, wordmark, clownfish, favicons, stings, animations | All rights reserved, trademarks ([`assets/LICENSE.md`](../assets/LICENSE.md)) | No |

You may show the logo or wordmark **unmodified** to refer to Cube Algos. Anything else (recolouring,
animating, redrawing, using the mascot, using an asset in your own product or brand, redistributing
the files) needs written permission from hello@cubealgos.de. The fonts are separate and are OFL
(see Typography).

## Putting it together: a one-page layout

1. Copy `tokens.css` from a release (or `dist/css/tokens.css`) and self-host Onest and DM Mono.
2. Set the page on `--color-bg` and `--color-fg` in Onest 400, the headline in Onest 800 at the
   display step, and use the horizontal lockup (ink on paper, or paper on ink in the dark theme) top
   left with clear space `x` around it.
3. Make the main button a navy fill (`--color-accent-fill`) with `--color-on-accent` text (white in
   light, ink in dark) and a medium chamfer; give it the focus ring from the README. Links use
   `--color-accent-text`.
4. Use amber only as a highlight: a badge or marker on `--color-highlight-fill` with
   `--color-on-highlight` text, a highlighted block on `--color-highlight-soft`. Never amber text.
5. Use the idle fish in the hero and the matching pose for any error or empty state.

```css
@import "tokens.css";
body { background: var(--color-bg); color: var(--color-fg); font-family: var(--font-family-sans); font-weight: 400; }
h1 { font-weight: 800; font-size: 3.5rem; line-height: 1.05; letter-spacing: -0.02em; }
.button {
  --c: var(--chamfer-md);
  background: var(--color-accent-fill); color: var(--color-on-accent);
  clip-path: polygon(0 0, calc(100% - var(--c)) 0, 100% var(--c), 100% 100%, var(--c) 100%, 0 calc(100% - var(--c)));
  transition: background-color var(--duration-instant) var(--ease-out);
}
.badge { background: var(--color-highlight-fill); color: var(--color-on-highlight); }
```
