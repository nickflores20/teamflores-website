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

## Part 4 and Part 5 (2026-11-28): scores and every URL on https://www.teamfloreslending.com (www is the main version)

Lighthouse mobile, median of 6 runs, gzip static server of the production build.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home `/` | **99** | 100 | 100 | 69 | 0.99 s | 209 ms | 0 |
| `/commercial-financing` | **98** | 100 | 100 | 69 | 2.27 s | 147 ms | 0 |
| `/states/nevada/henderson` | **100** | 100 | 100 | 69 | 0.91 s | 67 ms | 0 |

SEO reads 69 only because every page is `noindex` and robots.txt blocks crawlers until SunnyHill approves. Two fixes made in Part 4: a
"Learn more" link Lighthouse called non-descriptive now carries hidden descriptive text, and on phones the Home hero uses a warm gradient
instead of downloading the photo, so the headline is the LCP element (the photo shows on screens 900px and wider).

Contrast (WCAG AA, 4.5:1 for text): gold #C9A24B on navy #0B1A33 7.24:1; gold on the navy cards #12264A 6.24:1; navy on gold buttons 7.24:1;
white on SunnyHill green #1E771E 5.66:1; green on white 5.66:1; green on cream 5.33:1. All pass.

Checks that pass on the build: one H1, a unique title under 60 characters and a description under 155 on every page, a canonical, Open Graph
tags, alt text and sizes on every image, 72 external links that load, and no rate, APR, payment, percentage or speed claims in page copy.

### Indexable pages (37, in sitemap.xml; noindex until approval)

- https://www.teamfloreslending.com/
- https://www.teamfloreslending.com/buy-a-home
- https://www.teamfloreslending.com/first-time-buyer
- https://www.teamfloreslending.com/down-payment-help
- https://www.teamfloreslending.com/fha-loans
- https://www.teamfloreslending.com/va-loans
- https://www.teamfloreslending.com/refinance
- https://www.teamfloreslending.com/rate-and-term-refinance
- https://www.teamfloreslending.com/va-refinance
- https://www.teamfloreslending.com/cash-out-refinance
- https://www.teamfloreslending.com/conventional-loans
- https://www.teamfloreslending.com/jumbo-loans
- https://www.teamfloreslending.com/states/nevada/henderson
- https://www.teamfloreslending.com/states/nevada/las-vegas
- https://www.teamfloreslending.com/states/nevada/summerlin
- https://www.teamfloreslending.com/states/nevada/north-las-vegas
- https://www.teamfloreslending.com/states/nevada/reno
- https://www.teamfloreslending.com/states/nevada/boulder-city
- https://www.teamfloreslending.com/states/nevada/fha-loans
- https://www.teamfloreslending.com/states/nevada/va-loans
- https://www.teamfloreslending.com/states/nevada/down-payment-help
- https://www.teamfloreslending.com/reviews
- https://www.teamfloreslending.com/where-we-lend
- https://www.teamfloreslending.com/states/nevada
- https://www.teamfloreslending.com/mortgage-calculator
- https://www.teamfloreslending.com/loans
- https://www.teamfloreslending.com/commercial-financing
- https://www.teamfloreslending.com/tools
- https://www.teamfloreslending.com/learn
- https://www.teamfloreslending.com/tools/document-checklist
- https://www.teamfloreslending.com/tools/which-loan
- https://www.teamfloreslending.com/about
- https://www.teamfloreslending.com/contact
- https://www.teamfloreslending.com/privacy
- https://www.teamfloreslending.com/disclosures-and-licenses
- https://www.teamfloreslending.com/terms
- https://www.teamfloreslending.com/accessibility

### Pages kept as noindex drafts (15, not in the sitemap, not linked)

- https://www.teamfloreslending.com/states/nevada/southern-highlands
- https://www.teamfloreslending.com/get-started
- https://www.teamfloreslending.com/states/arizona
- https://www.teamfloreslending.com/states/florida
- https://www.teamfloreslending.com/states/tennessee
- https://www.teamfloreslending.com/states/virginia
- https://www.teamfloreslending.com/states/california
- https://www.teamfloreslending.com/states/oregon
- https://www.teamfloreslending.com/states/texas
- https://www.teamfloreslending.com/states/utah
- https://www.teamfloreslending.com/states/washington
- https://www.teamfloreslending.com/non-qm-loans
- https://www.teamfloreslending.com/dscr-investor-loans
- https://www.teamfloreslending.com/reno-mortgage-loan-officer
- https://www.teamfloreslending.com/sparks-mortgage-loan-officer

www is the main version. Vercel's domain settings send teamfloreslending.com to www in one hop; vercel.json has no host redirect, so there is no loop.

### Re-check after the round of fixes (2026-11-28)

Lighthouse mobile, median of 6 runs, production build with the www domain, the LeyLine logo, the brighter hero and the commercial menu.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home `/` | **98** | 100 | 100 | 69 | 0.96 s | 213 ms | 0 |
| `/commercial-financing` | **98** | 100 | 100 | 69 | 2.42 s | 67 ms | 0 |
| `/states/nevada/henderson` | **99** | 100 | 100 | 69 | 1.39 s | 129 ms | 0 |

New contrast pairs: Submit a Deal gold on navy 7.24:1 (hover navy on gold 7.24:1); hero headline over the left cream gradient, worst case
over the photo's darkest roofs, 11.21:1; the green "Nevada" 4.67:1 to 5.14:1 (large text, needs 3:1); intro links gold on navy 7.24:1.

### Design pass (2026-11-28): serif headings, warm residential palette, all-navy commercial page, new photos

Lighthouse mobile, median of 6 runs, production build.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home `/` | **99** | 100 | 100 | 69 | 0.99 s | 163 ms | 0 |
| `/commercial-financing` | **96** | 100 | 100 | 69 | 2.72 s | 44 ms | 0 |
| `/states/nevada/henderson` | **100** | 100 | 100 | 69 | 0.91 s | 57 ms | 0 |

Fixes made while measuring: the serif (Fraunces, 18 KB) is preloaded with font-display: optional, so headings never reflow (the first
measurement showed a 0.025 layout shift from the font swap); the "Start here" eyebrow on the green band is cream (5.16:1; the yellow was
3.41:1); the commercial hero photo is preloaded and phones fetch the 800px file (it sits under an 84 percent navy wash).

Contrast on both themes passes WCAG AA for all text: heading deep green on cream 12.44:1; eyebrows green on cream 5.29:1, on pale yellow
5.16:1, gold on deep green 8.02:1, cream on green 5.16:1; white on the green icon circles 5.66:1; gold on the lighter navy 6.29:1; body text
on navy 11.26:1 to 12.95:1; navy on gold step numbers 7.24:1. The large gold quote marks on the review cards are decorative (2.24:1).

### Design round 2 (2026-11-28)

Lighthouse mobile, median of 6 runs: Home performance 97, accessibility 100, best practices 100, LCP 1.00 s, CLS 0;
/commercial-financing performance 96, accessibility 100, best practices 100 (after fixing the footer logo aspect ratio), LCP 2.68 s, CLS 0.
axe clean on all 52 routes, no sideways scroll at 375, 768 or 1280. Contrast unchanged from the design pass (all text AA); the line over the
crane photo is large text (about 40px) over navy at 72 to 92 percent on its left side.

### Design reset (2026-11-28)

Lighthouse mobile, median of 5 runs:

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | **99** | 100 | 100 | 69 | 0.99 s | 99 ms | 0 |
| `/commercial-financing` | **97** | 100 | 100 | 69 | 2.42 s | 109 ms | 0 |
| `/states/arizona` | **95** | 100 | 100 | 69 | 2.79 s | 105 ms | 0 |
| `/states/nevada/henderson` | **100** | 100 | 100 | 69 | 0.92 s | 56 ms | 0 |

SEO is 69 everywhere because of noindex (on purpose until SunnyHill approves). Arizona runs 92 to 95; its LCP is the skyline photo beside
the headline, now preloaded. One font file (Inter, 47 KB) replaces three. axe clean on all 52 routes, no sideways scroll.

Contrast (WCAG AA for all text): #141414 on white 18.42:1, on #F5F3EF 16.62:1; gray text #595959 7.00:1 and 6.32:1; green links 5.66:1 and
5.10:1; white on the green button 7.93:1, on the green card 13.30:1, on navy 17.36:1; commercial body #3D4757 9.39:1, gray labels 5.99:1;
the gold step numbers use a deeper gold (#8C6A22, 5.00:1); navy on the gold button 7.24:1; the hero note on navy 11.29:1. The small gold icons
and divider lines (#C9A24B) are decorative. Screenshots: screenshots/design-reset/.

### Round 6 (2026-11-28)

Lighthouse mobile, median of 7 runs (this machine ran about 2 points slower than in the design reset: the design-reset build measured 97 on Home
the same day, against 99 before):

| Page | Performance | Accessibility | Best practices | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| `/` | **98** | 100 | 100 | 1.02 s | 171 ms | 0 |
| `/calculators/mortgage-payment` | **99** | 100 | 100 | 0.92 s | 142 ms | 0 |
| `/commercial-financing` | **91** | 100 | 100 | 2.98 s | 167 ms | 0 |
| `/states/arizona` | **94** | 100 | 100 | 2.71 s | 155 ms | 0 |

Below 95 on two pages: on /commercial-financing and the state pages the largest thing on a phone screen is now the full-bleed skyline photo
(round 6 asked for it), so LCP waits on that image and on the first layout. Both are preloaded. The way to 95+ there is to show the photo from
tablet width up and a solid dark hero on phones; not done without the owner's say.

Fixes made while measuring: the calculator, Learn, commercial and Get started pages load as their own chunks (loaded before hydration on their
own routes, so the prerendered HTML matches); the browser no longer rebuilds the JSON-LD on client-side moves (the prerendered page has its
own); the calculator page text moved out of the main bundle (main JS 108 KB to 85 KB gzipped); Nick's photo is preloaded on Home and shows as
a 120px row on phones so the headline is the largest element. axe clean on all 73 routes; no sideways scroll; tap targets 44px; the
Residential switch on the commercial header is white (the green was 3.36:1 on deep navy). Calculators: scripts/check-calculators.mjs passes
(normal, zero, blank, huge, junk and negative inputs on all ten). Screenshots: screenshots/round-6/.

### Residential intake (2026-11-29)

`/get-started` (the 17-step intake), Lighthouse mobile, median of 5 runs: performance **100**, accessibility 100, best practices 100,
LCP 0.91 s, TBT 47 ms, CLS 0. axe clean on all 73 routes. scripts/check-intake.mjs passes (every branch: purchase, refinance, VA, HELOC,
reverse, not sure and new build with every optional step skipped; an out-of-state zip; keyboard; refresh; the delivered and fallback
outcomes; /api/lead intercepted so no lead is sent). The footer now has a visually hidden h2 so its column headings follow the page's
heading order. The phone bar and Text Nick are hidden on /get-started (the intake has its own buttons at the bottom of each step).
Screenshots: screenshots/intake/.

### Round 7 and the mobile pass (2026-11-29)

Lighthouse mobile, median of 5 runs (accessibility and best practices 100 on all, CLS 0):

| Page | Performance | LCP | TBT |
|---|---|---|---|
| `/` | **98** | 1.07 s | 158 ms |
| `/commercial-financing` | **99** | 0.92 s | 125 ms |
| `/states/arizona` | **95** | 2.71 s | 139 ms |
| `/states/california` | **95** | 2.71 s | 156 ms |
| `/get-started` | **100** | 0.91 s | 43 ms |

The commercial page went from 91 to 99 with the phone hero in deep navy and the grid (the photo loads from 768px up). State pages show
a square crop of the skyline on phones, asked for at 60 percent of the screen width (a 3x phone still gets the 960px file).
axe clean on all 73 routes at 390 and 1280; no sideways scroll at 375, 390, 768 or 1280. scripts/check-hero-contrast.mjs: every line of
text on all ten state heroes and the commercial hero passes AA against the actual pixels at 1440 and 390. MOBILE-BUGS.md lists the
mobile pass. Screenshots: screenshots/round-7/ and screenshots/mobile/.

## Notes
- All page text is in the prerendered HTML. With JavaScript off, every page has the same visible words as with it on, except the calculator widget itself; its explanation and an example are static text.
- Scores move a few points run to run.
