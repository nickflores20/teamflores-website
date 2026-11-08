# AUDIT-REPORT.md

Audit of the whole project on 2026-11-07 (branch `restructure`). Severity: High, Medium, Low.
Tools: ESLint 9 with react, react-hooks and jsx-a11y; axe-core 4.10 on every page at 1280px; sideways-scroll, small-text and tap-target
checks at 375, 768 and 1280px; a build-time internal link, title, description and H1 check; a live external link check;
Lighthouse mobile; and a read of every outside source page. SonarCloud was **skipped**: `SONAR_TOKEN` is not set.

| # | Issue | File | Severity | Fix | Status |
|---|---|---|---|---|---|
| 1 | Source pages did not support the claims made. HUD's FHA page has no first-time/repeat, owner-occupancy or mortgage-insurance text. VA's page shows a separate VA direct loan, so "VA does not lend" was wrong. housing.nv.gov's home page has nothing on down payment help. The CFPB page does not cover fee scams. HUD's counselor page does not say "approved" or "free". | `src/content/articles.js` | High | Reworded to what each page says, tagged the rest, switched the Nevada source to homeispossiblenv.org | Fixed |
| 2 | Example numbers in the calculator (price, down payment, 6% rate, tax, insurance, mortgage insurance rate) | `MortgageCalculator.jsx` | High | All fields start blank. Results show only after a price, down payment and rate are typed | Fixed |
| 3 | Two designs on one site (navy and Warm Noir) | `src/pages`, `src/components`, `index.css` | High | Everything is Warm Noir. Old pages, components, CSS, and Tailwind, PostCSS and Autoprefixer removed | Fixed |
| 4 | Unverified license numbers shown in the footer (NV, FL, "CA-DBO 422150" which is only Nick's NMLS ID) | footer | High | No license numbers on the site. Data kept in `states.js`, unverified | Fixed |
| 5 | Licensed states cannot be verified. NMLS Consumer Access has a CAPTCHA and forbids automated copying | `src/content/states.js` | High | Data file built with every row unverified. No state pages until a person verifies each one | Needs your call |
| 6 | Reviews: the notes were out of date and partly about other loan officers (see COMPLIANCE-REVIEW.md) | `src/content/reviews.js` | High | Built from the live pages. Other officers' reviews excluded. One review held | Needs your call |
| 7 | Six company license numbers equal or contain the company NMLS (DC, GA, ID, MD, MN, WA) | `states.js` | Medium | Flagged in the data file | Needs your call |
| 8 | Calculator labels not tied to their inputs (6) | `MortgageCalculator.jsx` | Medium | `htmlFor` and `id` added | Fixed |
| 9 | Calculator text contrast (2 places) | `MortgageCalculator.jsx` | Medium | Darker colors | Fixed |
| 10 | Top bar, draft banner and mobile bar outside landmarks (axe "region") | `Noir.jsx` | Medium | `header` and `aside` landmarks | Fixed |
| 11 | ESLint not installed. 38 problems once run (set-state-in-effect x2, label control x6, `fetchpriority`, unused import, scripts missing browser globals) | project | Medium | ESLint added as a dev dependency. 0 problems now. `npm run lint` | Fixed |
| 12 | Footer links 40px tall, a CTA link 28px tall | `noir.css` | Low | 44px | Fixed |
| 13 | Dev server hydration warning (a comment node in the page root) | `entry-client.jsx` | Low | Check for an element child | Fixed |
| 14 | Bankrate page moved (301) | `reviews.js` | Low | Link updated | Fixed |
| 15 | AI-generated hero photo, glows, camera motion, Pause button | `noir.css` | Medium | Removed. The hero is text and a real-photo slot. The social image is plain text | Fixed |
| 16 | Social share image used the AI photo | `og-image.jpg` | Low | Replaced | Fixed |
| 17 | External links (94 unique): all load. SunnyHill's price tool answered 429 only because the checker sent many requests. NMLS answers 403 to bots and opens in a browser | all pages | Low | `scripts/check-links.mjs` marks these as notes | OK |
| 18 | Internal links: none broken, none point at redirects (23 pages) | all pages | | Checked at every build | OK |
| 19 | Console errors: 0 on all 23 pages. Sideways scroll: none at 375, 768, 1280 | all pages | | | OK |
| 20 | axe: 0 violations on all pages, including the calculator with results showing | all pages | | | OK |
| 21 | Lighthouse mobile: home 100, FHA 99, Henderson 100, reviews 100 (Accessibility 100, Best Practices 100). SEO shows 69 only because of the draft `noindex` | | | | OK |
| 22 | Outside our control: Nick's Zillow reply and About text make rate and superlative claims, and show an old Reno address. SunnyHill's Apply page is titled "FREE Mortgage Rates Quoter" | Zillow, secure-clix.com | Medium | Not copied. Listed in COMPLIANCE-REVIEW.md | Needs your call |
| 23 | Summerlin and Southern Highlands pages are thin (no local facts in FACTS.md) | `articles.js` | Medium | Built, but `noindex` and out of the sitemap until Nick adds details | Needs your call |
| 24 | Old docs (`DEMO_NOTES.md`, `TODO_FOR_HUMAN.md`) described pages that no longer exist | docs | Low | Replaced | Fixed |
