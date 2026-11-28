# SEO-RESULTS.md

Lighthouse, mobile emulation, run against the local production build (`npm run build && npm run preview`).
Pages use trailing slashes because `vite preview` serves the home HTML for routes without one (known preview bug, fixed in Phase 2).
SEO shows 69 only because the draft is `noindex` (the "page is blocked from indexing" check). Scores vary a few points run to run.

## BEFORE (start of Phase 0, branch `restructure`)

| Page | Performance | SEO | Accessibility | Best practices | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home `/` | 81 | 69 | 100 | 100 | 1.7 s | 560 ms | 0 |
| FHA loan page | 84 | 69 | 100 | 100 | 1.9 s | 540 ms | 0.008 |
| Las Vegas city page | 84 | 69 | 100 | 100 | 1.5 s | 600 ms | 0.012 |

Earlier single runs: Home 77, FHA 92 (variance). Desktop Home 98.

## AFTER Phase 2 (technical SEO, current live design)

| Page | Performance | SEO | Accessibility | Best practices | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home `/` | **98** | 69 | 100 | 100 | 0.8 s | 130 ms | 0 |
| FHA loan page `/fha-loans` | **91** | 69 | 100 | 100 | 1.7 s | 250 ms | 0 |
| Las Vegas page `/las-vegas-mortgage-loan-officer` | **93** | 69 | 100 | 100 | 1.6 s | 160 ms | 0 |

Change vs BEFORE: Performance +17 (home), +7 (loan), +9 (city). Mobile Performance is 90+ on all three.
SEO is still 69 only because the draft is `noindex` (`is-crawlable`). Re-run after launch.

## Design preview (Phase 1 condition, `/preview-noir/`)

| Page | Performance | SEO | Accessibility | Best practices | LCP | TBT |
|---|---|---|---|---|---|---|
| `/preview-noir/` | 91 | 69 | 100 | 100 | 2.4 s | 300 ms |
| `/preview-noir/fha-loans/` | 96 | 69 | 100 | 100 | 2.3 s | 180 ms |

What fixed it: the first run was 66 and 70 (LCP 4.4 to 5.0 s). Causes: render-blocking Google Fonts CSS (now self-hosted and preloaded),
a CSS color filter on the full-screen photo (now baked into the WebP), a 2000 px photo on phones (now a 1100 px WebP),
and the camera animation starting before first paint (now starts after load).

## BEFORE, round 2 (2026-11-28, start of the FACTS.md and SEO-MASTER-PROMPT.md pass, branch `restructure`, commit 9ac2d6e)

Home `/`, Lighthouse mobile, median of 6 runs, gzip static server of `dist/` (`node scripts/lh-median.mjs scripts/gzserve.mjs / 6`).
Two sets of 6 were run because the first was slowed by other programs on this machine (Chrome, Steam and Spotify were busy).

| Run | Performance | SEO | Accessibility | Best practices | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Set 1 (runs 70, 50, 62, 59, 71, 82) | 70 | 69 | 100 | 100 | 1.78 s | 1490 ms | 0.003 |
| Set 2 | **92** | 69 | 100 | 100 | 1.74 s | 276 ms | 0.003 |

Set 2 is the BEFORE number. The same build scored 99 on 2026-11-09 on a quiet machine. SEO is 69 only because the draft is `noindex`.

## AFTER, round 2 (2026-11-28, end of Phases 1 to 3 of this pass)

Home `/`, Lighthouse mobile, median of 6 runs, same method as BEFORE round 2.

| Run | Performance | SEO | Accessibility | Best practices | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| First AFTER set (before the fix below) | 78 to 82 | 69 | 100 | 100 | 4.2 s | 216 to 315 ms | 0 |
| **Final** | **90** (an earlier set the same build scored 91) | 69 | 100 | 100 | 3.0 s | 236 ms | 0 |

What happened: showing only the four FACTS.md states took six chips out of the hero, which moved the hero photo up into the first screen on
phones, so the photo became the LCP element (before, it was the headline text). Two things made that photo slow: on phones the 2x sharpness
rule stacked on the phone's pixel ratio (the 1600 px file was fetched), and the preload asked for different sizes than the image itself.
Fixed: one shared `HERO_SIZES` string for the image and its preload, 2x on desktop and 1x the device width on phones (still at least twice
the CSS width). LCP is still 3.0 s in Lighthouse's slow 4G simulation because the photo now shares the first screen with fonts and scripts;
on the real network every one of those files arrives in under 100 ms. Performance stays at 90 or above. SEO is 69 only because of `noindex`.

## LCP fix (2026-11-28, after the NMLS license decisions)

Home `/`, Lighthouse mobile, median of 6 runs, same method.

| Performance | SEO | Accessibility | Best practices | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| **98** | 69 | 100 | 100 | **0.99 s** | 206 ms | 0 |

The hero photo has a preload, `fetchpriority="high"` and `loading="eager"` (never lazy), with the same sizes string as the image. The preload
now sits first in the head, ahead of the two font preloads, so the photo is requested first. With all nine licensed states back in the hero
chips, the photo sits just below the first screen on phones again, and the headline text is the LCP element. SEO is 69 only because of noindex.

## Notes
- All page text is in the prerendered HTML. With JavaScript off, every page has the same visible words as with it on, except the calculator widget itself; its explanation and an example are static text.
- Scores move a few points run to run.
