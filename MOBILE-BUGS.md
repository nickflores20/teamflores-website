# Mobile bugs (2026-11-29)

Found with `scripts/mobile-sweep.mjs` on the live site (real mobile emulation: touch, device pixel ratio 3, at 360x780, 390x844, 430x932 and
768x1024) on `/`, `/commercial-financing`, `/get-started`, `/calculators`, `/calculators/mortgage-payment`, `/learn`, `/states/arizona` and
`/states/nevada/henderson`, with both mobile menus and every accordion open. Every section of every page is in `screenshots/mobile/before/`
(live, before) and `screenshots/mobile/after/` (the fixed build). The before and after pair for each item is in `screenshots/mobile/bugs/`.

| # | Bug | Where | Before | Fix | After | Status |
|---|---|---|---|---|---|---|
| 1 | Inactive "Residential" tab invisible (white on the white top bar) | Commercial, phones | 01-02-commercial-header-before.png | Top bar deep navy; Residential outlined in white, Commercial filled gold | 01-02-commercial-header-after.png | Fixed |
| 2 | Header broken at 390: LEYLINE LENDING clipped, the division line behind Submit a Deal, the mark cut off at the left | Commercial, phones | 01-02-commercial-header-before.png | The LL mark and LEYLINE LENDING only, inside the padding, one row from 360px; the division line hidden under 480px; Submit a Deal only in the bottom bar | 01-02-commercial-header-after.png | Fixed |
| 3 | Stat values wrap ("No maximum", "Debt, equity,") | Commercial | 03-commercial-stats-before.png | Short values ($250M+, No max, Nationwide, Debt + Equity), longer text in the label, 2x2 on phones, sized to stay on one line | 03-commercial-stats-after.png | Fixed |
| 4 | Commercial menu plain black, says SunnyHill Financial | Commercial menu | 04-commercial-menu-before.png | Deep navy, the LL mark and LEYLINE LENDING, white links, hairlines, gold Submit a Deal | 04-commercial-menu-after.png | Fixed |
| 5 | Focus rows: order not locked | Commercial, phones and tablet | 05-focus-rows-before.png | Always photo, then label, headline, text, button (the live 390 layout was already photo first; the order is now fixed at every width below 900px) | 05-focus-rows-after.png | Fixed |
| 6 | Who we work with in two columns | Commercial, phones | 06-who-before.png | One column, the icon left and the text right | 06-who-after.png | Fixed |
| 7 | The floating Text / Call Nick pill overlaps content and the bottom bar | Every residential page, phones and tablet | 07-text-nick-overlap-before.png | Hidden on phones and tablets (the bottom bar has Call and Apply now); on desktop only at 1440px and up, as a 48px circle in the side margin, so it never covers content | 07-text-nick-overlap-after.png | Fixed |
| 8 | Residential menu black with a lime button | Residential menu | 08-residential-menu-before.png | White, near-black text, hairlines, the dark green Apply now; the lime is gone from the whole site | 08-residential-menu-after.png | Fixed |
| 9 | VA card cut at "backed by the U.S." | Home | 09-va-card-before.png | Written one-line descriptions per card; check-seo fails any text cut at an abbreviation | 09-va-card-after.png | Fixed |
| 10 | Tap targets under 44px: breadcrumb links, phone and email links in action rows and contact blocks, the "Change" link in the state guess, the Zillow links, the comparison table's loan links (768) | Many pages | 10-tap-targets-768-before.png | 44px minimum height on each | 10-tap-targets-768-after.png | Fixed |
| 11 | Commercial hero light gray on phones (found while fixing Part 6) | Commercial, phones | (new build only) | The no-photo placeholder showed the stock gray; it is transparent now and the hero is deep navy with the grid | screenshots/round-7/commercial-390.png | Fixed |
| 12 | A 404 on the commercial page (found while fixing): a cleanup removed the Dallas photo used in the focus rows | Commercial | (new build only) | Regenerated; every image a page refers to is checked to exist | | Fixed |
| 13 | State hero text over bright sky on phones would fail AA with any gradient light enough to keep the photo bright | State pages, phones | (new build only) | On phones the photo takes the top half, fully bright, and the text sits on near-black under it; desktop keeps text over the photo. scripts/check-hero-contrast.mjs measures every line: all pass | screenshots/round-7/california-390.png | Fixed |
| 14 | Map states too small to tap on phones (for example Alabama, 22x36) | Home map, 360 and 390 | screenshots/mobile/before/home-390-*.png | Not changed: the map is a picture of the US; every state Nick serves is also a full-size card under it, and every state is a list on Where we lend | | Not fixed (by design) |

Checked and clean at every size after the fixes: no sideways scroll, no input under 16px (no iPhone zoom), nothing left invisible by a fade-in,
no stretched images, the fixed bars cover no button or field at the bottom of any page, and axe finds no low-contrast text.
The header phone number at 768 is a visually hidden label next to the phone icon (by design, not clipped text).

## Utah Temporary Authority pass (2026-11-29)

`scripts/mobile-sweep.mjs` at 360x780, 390x844 and 430x932 (touch, device pixel ratio 3) on every changed page: `/`, `/where-we-lend`,
`/states/utah`, `/disclosures-and-licenses`, `/about`, `/contact`, `/get-started`, `/calculators`. Screens in `screenshots/mobile/utah/`.
No horizontal scroll, no low-contrast or invisible text, no clipped or overlapping header text, no bar covering a button or field, no input under 16px.

| # | Bug | Where | Fix | Status |
|---|---|---|---|---|
| 15 | Utah's dotted outline hidden on the Nevada and Arizona edges (the neighbors' white borders drew over it) | Home and Where we lend map | The outline is its own top layer, 3px dashes, above every border | Fixed |
| 16 | Legend items 28px apart when they stack on phones (three items now) | Map legend, phones | 10px between rows under 600px | Fixed |
| 17 | Small states on the map under 44px to tap (Alabama flagged at 360 and 390) | Map, phones | Not changed, same as item 14: the state cards and the Where we lend lists carry every state | By design |

## Location and rates pass (2026-11-29)

`scripts/mobile-sweep.mjs` at 360x780, 390x844 and 430x932 (touch, device pixel ratio 3) on `/`, `/about`, `/privacy`, the loan pages
(`/fha-loans`, `/va-loans`, `/conventional-loans`, `/jumbo-loans`, `/refinance`, `/cash-out-refinance`, `/states/nevada/fha-loans`).
Screens in `screenshots/mobile/geo-rates/`. `scripts/check-geo.mjs` covers the hero with a mocked location (Arizona, Nevada, Ohio, none)
at 1440, 430, 390 and 360: no layout shift, and Get started stays above the bottom bar.

| # | Bug | Where | Fix | Status |
|---|---|---|---|---|
| 18 | With a detected state, the "We guessed Arizona. Change." note by the label wrapped and pushed the field and button down 56px (CLS 0.002) | Home hero | The note is gone from the hero; the line under the headline says the state, in space kept for it in the static page | Fixed |
| 19 | "Popular near you" links stacked with the separator dot alone on a line | Home, phones | A wrapping row with a 20px gap, no dot; each link 44px tall | Fixed |
| 20 | Small states on the map under 44px to tap | Map, phones | Same as items 14 and 17 | By design |

## City pages, Wave 1 (2026-11-30)

`scripts/mobile-sweep.mjs` at 360x780, 390x844 and 430x932 (touch, device pixel ratio 3) on the Nevada, Arizona and California state pages
(new "Cities we serve" grid), the six Nevada city pages (new hero photo) and the twelve new Arizona and California city pages.
Screens in `screenshots/mobile/cities-wave-1/`. The sweep found 0 issues on all 21 pages at all three widths (no sideways scroll, no
low-contrast or clipped text, no bar over a button or field, every tap target 44px or more, every input 16px or more).
Two layout problems were found by eye in the page screenshots and fixed before the sweep was rerun:

| # | Bug | Where | Fix | Status |
|---|---|---|---|---|
| 21 | The county heading read "San Francisco and City and County of San Francisco" | City pages | The heading is now "Which county is <City> in?" | Fixed |
| 22 | "Common questions" sat right under the last loan link, with no space | City pages | 48px above the questions block | Fixed |

The Wave 1 pages were checked again on the live site after deploy (`screenshots/mobile/live-cities-wave-1/`): 0 issues on all 21 pages at
360, 390 and 430.

## City pages, Wave 2 (2026-11-30)

The same sweep on the Florida and Texas state pages ("Cities we serve") and the eleven new Florida and Texas city pages, at 360x780,
390x844 and 430x932 (touch, device pixel ratio 3). Screens in `screenshots/mobile/cities-wave-2/`. 0 issues on all 13 pages at all three
widths. Nothing new was found by eye: the Texas city pages carry the Texas complaint notice under the license line, and it wraps cleanly.

The Wave 2 pages were checked again on the live site after deploy (`screenshots/mobile/live-cities-wave-2/`): 0 issues on all 13 pages at
360, 390 and 430.

## City page fixes (2026-11-30)

New hero photos for Las Vegas, San Jose, Chandler and Gilbert; the program wording on every state and city page; the rate quote section on
the six Nevada city pages; and the Arizona, California, Florida and Texas state pages no longer noindex on their own. The sweep at 360x780,
390x844 and 430x932 (touch, device pixel ratio 3) ran on all 38 changed pages (9 state pages, the 6 Nevada city pages and the 23 other city
pages). Screens in `screenshots/mobile/fixes/`. 0 issues on every page at all three widths.

`scripts/check-hero-contrast.mjs` now measures every city hero as well as the state heroes. It found one problem, fixed before deploy:

| # | Bug | Where | Fix | Status |
|---|---|---|---|---|
| 23 | The breadcrumb over a bright sky was below AA on desktop (Los Angeles 3.9:1, the first new San Jose photo 3.6:1) | City heroes, 1440 | Los Angeles gets a stronger left shade (6.5:1). San Jose's photo was replaced with a deeper-sky one and cropped to the tower (10.9:1) | Fixed |

The fixes were checked again on the live site after deploy (`screenshots/mobile/live-fixes/`): 0 issues on all 38 pages at 360, 390 and 430.

## City pages, Wave 3 (2026-11-30)

The sweep on the Washington and Oregon state pages ("Cities we serve") and the nine new Washington and Oregon city pages, at 360x780,
390x844 and 430x932 (touch, device pixel ratio 3). Screens in `screenshots/mobile/cities-wave-3/`. 0 issues on all 11 pages at all three
widths. The hero contrast check found one problem, fixed before deploy:

| # | Bug | Where | Fix | Status |
|---|---|---|---|---|
| 24 | The breadcrumb over a pale sky was just below AA on desktop (Bellevue 4.2:1, Salem 4.1:1, Eugene 4.2:1) | City heroes, 1440 | The same stronger left shade as Los Angeles (6.9:1) | Fixed |

The Wave 3 pages were checked again on the live site after deploy (`screenshots/mobile/live-cities-wave-3/`): 0 issues on all 11 pages at
360, 390 and 430.

## City pages, Wave 4 (2026-11-30)

The sweep on the Tennessee and Virginia state pages ("Cities we serve") and the nine new Tennessee and Virginia city pages, at 360x780,
390x844 and 430x932 (touch, device pixel ratio 3). Screens in `screenshots/mobile/cities-wave-4/`. 0 issues on all 11 pages at all three
widths. The hero contrast check found one problem, fixed before deploy:

| # | Bug | Where | Fix | Status |
|---|---|---|---|---|
| 25 | The breadcrumb over the pale sky was just below AA on desktop (Arlington 4.1:1) | City hero, 1440 | The stronger left shade (6.8:1) | Fixed |

The Wave 4 pages were checked again on the live site after deploy (`screenshots/mobile/live-cities-wave-4/`): 0 issues on all 11 pages at
360, 390 and 430.
