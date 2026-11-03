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

## AFTER

(filled in at the end of Phase 2 and again before launch)
