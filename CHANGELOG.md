# Changelog

All notable changes to this repository are documented here, in the
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format.

## [Unreleased]

## [2.1.0] - 2026-12-20

### Changed

- The highlight moves from amber to sky (#47). Remapped roles, light / dark:
  - `highlight-fill` (`--color-highlight-fill`): amber `#D9831A` / `#D9831A` → sky `#67A5D9` / `#B5DEF7`.
  - `highlight-soft` (`--color-highlight-soft`): `#EBE1D7` / `#392B1C` → `#DDE5EE` / `#293037`.
  - `on-highlight` (`--color-on-highlight`) stays ink `#16181D` (6.7:1 on sky, 12.5:1 on `#B5DEF7`).
  - Sky `#67A5D9` (OKLCH 0.70 / 0.10 / 245) is the navy's chroma at a lighter lightness. The dark theme has its own shade, the pale sky `#B5DEF7`, read from the single primitive `sky-dark`; its soft ground `#293037` is 12% of it over ink.
  - No code change is needed: anything on the `highlight-*` roles turns sky.
- The mascot takes the highlight colour: the fish body is sky `#67A5D9` and the band (`fish-band`) `#C5D8EA`, 70% paper over sky, in every static and animated SVG and in the GIF and WebM exports. The white fish for a highlight ground stays in `assets/fish/on-amber/` and `assets/fish/animated/on-amber/` (folder names kept so no path breaks) (#47).
- The amber rule and the on-amber rule are now the highlight rule and the on-highlight rule (token descriptions, `check:tokens`, `check:contrast`, `docs/guidelines.md`); `check:contrast` fails sky or `sky-dark` as text or a boundary on paper. `docs/contrast.md`, `docs/guidelines.md`, `docs/mascot.md`, `docs/logo.md` and `docs/motion.md` updated; the published ratios now include sky on ink (6.7:1), on paper (2.3:1) and ink on sky (6.7:1) (#47).
- `dist/json/tokens.json` carries `$deprecated` and `dist/css/tokens.css` a `/* deprecated: ... */` comment on deprecated tokens (#47).

### Added

- Primitives `sky` `#67A5D9`, `sky-dark` `#B5DEF7`, `sky-soft` `#DDE5EE` and `sky-soft-dark` `#293037`, and the semantic `accent-on-highlight` (`--color-accent-on-highlight`, white on the highlight, decoration only) (#47).

### Deprecated

- `color.primitive.amber`, `amber-soft`, `amber-soft-dark` and `color.accent-on-amber` are aliases of `sky`, `sky-soft`, `sky-soft-dark` and `accent-on-highlight` and resolve to the sky values; they are removed in the next minor or major release (#47).

## [2.0.0] - 2026-12-20

### Changed

- **BREAKING:** navy is the main accent, amber becomes the highlight colour (#41). Remapped roles, both themes (light / dark):
  - `accent-fill` (`--color-accent-fill`): amber `#D9831A` / `#D9831A` → navy `#1F3C70` / `#8FB1EA`.
  - `accent-text` (`--color-accent-text`): `#9A5A0B` / `#E8A452` → `#1F3C70` / `#8FB1EA`.
  - `on-accent` (`--color-on-accent`): ink `#16181D` / `#16181D` → white `#FBFBFC` / ink `#16181D`.
  - `focus` (`--color-focus`): `#9A5A0B` / `#E8A452` → `#1F3C70` / `#8FB1EA`.
  - What to change: anything that used `accent-fill` for an amber highlight (badge, marker, decoration) moves to the new `highlight-fill`, and its text from `on-accent` to `on-highlight`; anything that relied on amber `accent-text` now shows navy. Buttons and links on `accent-fill` / `accent-text` / `on-accent` become navy without a code change.
- **BREAKING:** no amber in the logo or the sting; amber is only a highlight (`highlight-*` roles) and the mascot's colour (#41). The sting's echo draws in the accent instead of amber: navy `#1F3C70` on paper (`sting-paper*`), the light navy `#8FB1EA` on ink (`sting-ink*`), the on-accent white `#FBFBFC` on navy (`sting-navy*`, where the mark is white too). The mark-only sting (`assets/sting/sting-mark.svg`) reads its echo from `var(--cas-echo, var(--color-accent-fill, #1F3C70))` instead of `var(--color-accent-fill, #D9831A)`: the echo follows the navy accent, and as `<img>` its fallback is navy; on a navy fill set `--cas-echo: var(--color-on-accent)`. The chamfer wipe's panel and the text-rise underline are navy (`accent-fill`) in `docs/guidelines.md`.
- The amber rule and the on-amber rule now apply to `highlight-fill` and `on-highlight` and say amber is a highlight, never decoration (token descriptions, `check:tokens`, `check:contrast`, `docs/guidelines.md`); `docs/contrast.md` and `tokens/contrast-pairs.json` regenerated with the navy pairs, every text pair at 4.5:1 and every boundary pair at 3:1 (#41).
- `scripts/check-sting-frames.mjs` finds the echo by its position outside the mark, not by its colour, since on navy the echo is the mark's own white (#41).
- `docs/mascot.md`: the fish keep amber and are checked against navy grounds (3.7:1 on `#1F3C70`; not on the dark theme's light navy) (#41).
- `CLA.md` and `CONTRIBUTING.md`: brand-asset contributions are now stated as not covered by the CLA and accepted only under a separate written agreement, replacing the "gift of rights" wording, which is not a legal term (UrhG §29(1): copyright cannot be transferred) (#39).

### Added

- Navy primitives `navy` `#1F3C70` (light) and `navy-dark` `#8FB1EA` (dark), and amber soft primitives `amber-soft` `#EBE1D7` and `amber-soft-dark` `#392B1C` (#41).
- Highlight roles for amber in both themes: `highlight-fill` (`--color-highlight-fill`, amber), `on-highlight` (`--color-on-highlight`, ink) and `highlight-soft` (`--color-highlight-soft`, `#EBE1D7` / `#392B1C`) (#41).
- The logo on navy: the `white-on-navy` colourway, the on-accent white `#FBFBFC` on navy (10.5:1), SVG and PNG, mark and both lockups (#41).
- The sting on navy: `sting-navy` animated SVG, stills, GIF, MP4 and WebM at 16:9, 9:16 and 1:1, white mark and white echo (#41).

### Removed

- **BREAKING:** the `ink-on-amber` logo colourway (`assets/logo/svg/*-ink-on-amber.svg`, `assets/logo/png/*-ink-on-amber-*.png`) and the amber sting (`assets/sting/sting-amber*`: SVG, stills, GIF, MP4, WebM); the logo is not placed on amber (#41). Use `white-on-navy` or `sting-navy*` for a coloured ground.

## [1.1.0] - 2026-10-02

### Added

- Mark-only, theme-aware logo sting for inline use: `assets/sting/sting-mark.svg` (the chamfer mark, `currentColor`, echo `var(--color-accent-fill, #D9831A)`, 1800 ms once, generated from the same keyframe tracks as the full sting, `cas-` prefixed so it can be inlined safely, paused until `.is-playing`, still frame under reduced motion) and `sting-mark-still.svg`; both ship in `sting-vX.Y.Z.zip`; documented in `docs/motion.md` (#34).

## [1.0.0] - 2026-10-01

### Added

- Brand guidelines `docs/guidelines.md` (palette, type, logo, fish, motion, voice, licensing) and `npm run check:docs`, run by the `changelog-check` workflow: dead relative links, hex colours not in the tokens, a stale contrast table (#13).
- Licence split: Apache-2.0 for code, all rights reserved for brand assets (#1).
- Repo conventions: README, CLAUDE.md, commit-msg hook (#2).
- DTCG source tokens (colour with light and dark themes, typography, spacing, radius, motion) in
  `tokens/`, and `npm run check:tokens` to validate them (#4).
- Style Dictionary build (`npm run build`) with committed outputs in `dist/` (`css/tokens.css`,
  `json/tokens.json`, `motion/motion.json`) and `npm run check:fresh` (#5).
- WCAG 2.2 AA contrast check for both themes (`npm run check:contrast`), the declared pairs in
  `tokens/contrast-pairs.json`, the generated table `docs/contrast.md`, and unit tests (#6).
- Verification CI on GitHub-hosted runners: `build`, `contrast`, `licence-check`, `branch-lint`,
  `lint-history` and `changelog-check` workflows, the Node scripts behind them in `tool/`, the
  commit baseline (the 2023 commit) and the licence exceptions file (#7).
- `chamfer` tokens (`sm` 6px, `md` 9px, `lg` 16px) emitted as `--chamfer-*`, with the clip-path pattern
  and a focus-ring pattern that survives `clip-path` documented in the README (#22).
- `focus` colour role (the amber-family text colour), checked as a 3:1 boundary on bg and card in both
  themes; the chamfer focus-ring pattern uses it with a 2px gap (#22).
- Logo masters (chamfer mark, outlined `cubealgos` wordmark, horizontal and stacked lockups) with
  `ink`, `paper`, `ink-on-paper`, `ink-on-amber` and `paper-on-ink` colourways, PNG exports at 128 to 1024 px,
  `docs/logo.md` (clear space, minimum size, misuse), the Onest ExtraBold source and OFL text, and
  `npm run build:logo`; `check:fresh` now covers generated assets (#8).
- Favicon and app icon set from the mark in `assets/favicon/` (`favicon.svg` with dark mode, `favicon.ico`
  16/32/48, apple-touch, 192/512 and maskable icons, manifest and head snippets), generated by
  `npm run build:icons` (#9).
- Logo sting "Draw + Ping" in `assets/sting/` for paper, ink and amber: self-contained animated SVGs,
  reduced-motion stills (SVG, PNG), looping GIFs (3.2 s) and MP4/WebM at 16:9, 9:16 and 1:1 (24 fps);
  `npm run build:sting`, local `npm run render:sting` (own frame renderer + ffmpeg), `npm run check:sting-frames`,
  and `docs/motion.md` (#10).
- Clownfish masters: the seven poses (idle, swimming, happy, confused, sad, asleep, dead) as key-frame SVGs in two
  colour versions (`assets/fish/`, `assets/fish/on-amber/`), generated by `npm run build:fish` from
  `scripts/fishkit.mjs`, covered by `npm run check:fresh` and `test/fish.test.mjs`, documented in `docs/mascot.md` (#11).
- Clownfish animations: animated SVGs for the seven poses in both colour versions (`assets/fish/animated/`),
  `assets/fish/fish.css` (`.fish--<pose>`, motion tokens with fallbacks), key frames under reduced motion, looping
  512 px GIF and transparent WebM exports on paper and ink (`assets/fish/animated/social/`); `npm run render:fish`
  (local, ffmpeg), `npm run check:fish-motion` (headless Chrome) and the export header checks in `check:fresh` (#12).
- Release packaging: `npm run package` builds `tokens.css`, `tokens.json`, `motion.json`, `logo-vX.Y.Z.zip`, `fish-vX.Y.Z.zip`, `sting-vX.Y.Z.zip` and `SHA256SUMS` reproducibly into the gitignored `release/`; the tag-triggered `release` workflow publishes them (never deploys); `docs/releasing.md` (#14).

### Removed

- The 2023 brand files, recoverable from the `legacy-2023` tag (#3).
