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

## Notes
- All page text is in the prerendered HTML. With JavaScript off, every page has the same visible words as with it on, except the calculator widget itself; its explanation and an example are static text.
- Scores move a few points run to run.
