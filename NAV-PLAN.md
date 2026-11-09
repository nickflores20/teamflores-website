# Navigation and layout plan

## What I could and could not study

I opened all eight pages you listed (home, purchase get-started, refinance get-started, home loans, FHA, VA, calculators,
first-time homebuyer) with Playwright at 1280 and 375 px. Every one returned the same page, titled "Unable to Process Request"
(the site refuses automated browsers; a plain page fetch got HTTP 403). The screenshots in `screenshots/rocket-study/` show only
that error page. I did not try to get around the block (no disguised browser, no proxy), because that would be bypassing the
site's own access control.

So **nothing below was observed on the reference site.** The "reference pattern" column comes from your brief and from the
standard way large mortgage lenders build these parts. Treat "follows closely" as "follows the pattern you described", not as a
measured match of spacing or type scale. If you can send screenshots of the pages (or save them from your own browser into
`screenshots/rocket-study/`), I will compare against them and tighten spacing, sizes and proportions.

Never copied or used: the reference brand's logo, red, photos, illustrations, wording or code. The name does not appear on the site.

## Pattern by pattern

| Pattern | Reference pattern (from your brief) | What we build | What we leave out |
| --- | --- | --- | --- |
| Top bar | Thin bar above the header with a phone number and one action button | White bar: "Nick Flores, Division Director, NMLS #422150" at the left, phone link, green "Apply now" button | Log in, account links, language switcher |
| Header | Sticky; logo at the left, tabs, one primary button | Sticky two-part header: top bar plus logo and tabs. Banner for the DRAFT notice sits above and scrolls away | Search box, user menu |
| Main tabs | Buy, Refinance, Home equity, Loan options, Calculators, Rates, Learn | Buy, Refinance, Home equity, Loan options, Calculators, Reviews, About, Talk to Nick | A "Rates" tab (we show no rates). "Talk to Nick" takes its place with phone and email |
| Mega menu | Opens under a tab: a "Get started" link and a "Popular" list; opens on hover, closes on leave | Same. Opens on hover, click, touch or Enter/Space; closes on Escape, outside click or leaving; focus returns to the tab | Promo images, ads, multi-level flyouts |
| Mobile menu | Menu button, accordion sections, sticky bottom bar | Menu button opens a full-screen sheet with accordion sections; sticky bottom bar with Call and Apply now | Bottom tab bar with icons |
| Hero | One headline, a line of support, a primary button, a person or product image on the right | Plain headline, one support line, "Get started" and phone link, Nick's headshot on the right | Rate teasers, "as low as" claims, awards, stat strips |
| Quick path tabs | Tabs under the hero: Buying, Refinancing, Access my equity, each with a short blurb and a link | Same three tabs, two lines and one link each (keyboard arrow keys switch tabs) | Rate inputs inside the tabs |
| "Find your fit" | Tabbed comparison of loan types with a few rows | Tabbed comparison: FHA, VA, conventional; and cash-out refinance vs keeping your loan. Rows: best for, how it works, how you pay. Every cell sourced or tagged | Credit scores, percentages, limits, monthly payment examples |
| Goal links | A row of three goals with a link each | Three text blocks: veterans, first-time buyers, equity | Decorative cards, icons in circles |
| Calculator block | A calculator teaser beside an illustration | A short block with a simple illustration drawn in code and a link. Fields blank | Example numbers, live results on the home page |
| Reviews | Rating plus quotes | Newest three real reviews, link to all, the line that not every review is shown | Carousel, star graphics, awards |
| Meet the person | Short bio near the end | "Meet Nick": headshot, two or three plain sentences, phone, email, both NMLS numbers | Video, press logos |
| Where we lend | State availability | A U.S. map generated at build time, lit only for verified states, plus a text list | Any state shown as licensed before it is verified |
| Guided "Get started" | One question per screen with a progress bar and back button | `/get-started`: type of loan, state, timing, contact details, done screen | Asking for SSN, date of birth, income, credit or account numbers; telling anyone they are approved or qualified |
| Loan page | H1, summary, button, short sections, what you need, next steps, FAQ, related loans | One template for every loan, buyer, refinance and local page: H1, summary, Get started and phone, short sections, "Is this right for you?", "What you need", "Next steps", FAQ, matching reviews, related loans | Filler paragraphs. Thin pages stay short |
| Footer | Several link columns, legal links, licensing line | Four columns (Loan options, Buy and refinance, SunnyHill and Nick, Legal and support), NMLS numbers, "Not a commitment to lend", NMLS Consumer Access link, Equal Housing text | App-store badges, social icons |
| Type scale | Large bold sans headlines, generous space, smaller regular body | Schibsted Grotesk (bold) for headings, Public Sans for body, both self-hosted; large headlines, 18px body | Display serifs, italics, system fonts |
| Buttons | Simple rounded, solid, one primary per area | 8px radius, solid green, white text, press scale 0.97 | Pills, gradients, drop shadows |
| Surfaces | White page, thin dividers, minimal shadow | White page, 1px dividers, flat surfaces, no shadows except none | Cards with shadows, glass, gradients |
| Motion | Menu open, tab change, small fades | 180ms page fade, section fades, menu open, tab switch, button press. Ease-out, under 300ms, off under reduced motion | Scroll hijacking, parallax, counters |

## Navigation map (every link is a real page)

- **Buy:** Buy a home (first-time buyer page), Down payment help, Henderson, Las Vegas, Summerlin, Southern Highlands. Get started: `/get-started`.
- **Refinance:** Refinance, Rate-and-term refinance (`/rate-and-term-refinance`), VA refinance (`/va-refinance`), Cash-out refinance. Get started: `/get-started`.
- **Home equity:** Cash-out refinance only. No home equity loan or HELOC is claimed.
- **Loan options:** FHA, VA, Conventional, Jumbo, Fixed and adjustable rate (on the conventional page).
- **Calculators, Reviews, About:** plain links.
- **Talk to Nick:** phone, email, link to the contact page.
- **Footer only:** Where we lend, Disclosures and licenses, Privacy policy, Terms, Accessibility, Talk to us.

## Added later

- `/va-refinance` and `/rate-and-term-refinance` are real pages now and are linked from the Refinance menu and the footer.
- `/states/<state>` pages exist for the states Nick is licensed in. They are reached from the map, the list under it and the home page list, not from the main nav.
- `/get-started?state=NV` opens the flow with the state already chosen. State pages use it.

## Home v6 (state-first, premium lender structure)

1. Hero: warm full-width band. Headline and a floating Get started card (segmented goal, state dropdown ordered Nick's states, other SunnyHill states, all others) on the left; the house photo bleeding off the right edge with a Your loan officer card on it. Below: a trust row (live Zillow rating, NMLS number, "Licensed in n states" computed from states.js, logo) and one selected review with its label. The card sends `?goal=buy|refinance|equity&state=XX` to /get-started, which opens at the first unanswered question.
2. Three photo tiles (Buying, Refinancing, Access my equity), one tall and two stacked.
3. Comparison tables in tabs (warm band).
4. Sticky how it works: heading and photo stay, the four steps light as they scroll in.
5. Deep green band: the license map.
6. Calculators: the picture left, the words right. No numbers.
7. Selected reviews (no photos near them).
8. Meet Nick in a warm frame, headshot at its own size.
9. Closing green band: Start with your state.
Inner pages: header with text left and a 4:3 photo right, then the article, then the green Talk with Nick band with a white form card.
