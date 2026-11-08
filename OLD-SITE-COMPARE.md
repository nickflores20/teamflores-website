# The first version of the site, compared with the new one

Opened with Playwright on 2026-11-08 at 1280 and 375 px. Full-page screenshots are in `screenshots/old-site/` (`home-1280.png`, `home-375.png`). It is one long home page
(about 14,000 px tall). **Ideas only: no text, claims, numbers or code were copied.**

## Section by section

| Old section | What it did well | What the new site lacks | Bring over (idea only) | Do NOT bring over |
| --- | --- | --- | --- | --- |
| Header: logo, "Today's Rates", "Get Pre-Approved", "Schedule a Call", "Apply Now" | One-click booking beside the main button | A "book a call" action | A "Schedule a call" link that appears when `VITE_CALENDLY_URL` is set (tagged [[VERIFY]]) | "Today's Rates" (we show no rates) |
| Hero: dark house photo, round headshot with gold ring, a line of credentials, the licensed states under the photo | States were visible in the first screen. A real face, early | The first screen said "Henderson and Las Vegas" and hid that Nick lends in many states. The headshot was small | State-first hero, the state picker in the hero card, Nick's headshot with name, title and NMLS in a floating card, "Licensed in {n} states" in the trust row | "Competitive rates", "close on time", "Get Pre-Approved Now", the star row, the fixed "7 states" text |
| "Licensed to serve you in 7 states": a grid of state cards | A simple, scannable list of states | The new map is a picture, and the list is hidden in a drawer on the home page | The licensed states as a plain list next to the map, each linking to its state page | The state count typed into the page. It is computed from `states.js` now |
| Stat strip: states, NMLS, stars, years, "faster close" | Credentials in one line | A one-line trust row | NMLS and the Zillow rating (read live, labeled) in a quiet trust row | "15+ years", "faster close than industry average", any star graphic of its own. No stat strips |
| "Two approvals, only one made sense": two example clients, dollar amounts, "506% more" | A story that makes a decision concrete | A comparison that is plain and checkable | The tabbed "find your fit" comparison, kept to words and sourced | Every dollar amount, percentage, age, "unlock", the "equity gap" chart and any HELOC claim |
| "Calculate your monthly payment": filled-in numbers, a big result, a chart, a 30-row table | A calculator on the home page, with a chart | The new calculator starts blank (on purpose) and the home page only links to it | A short calculator block with a picture and a link. The calculator page keeps its chart and table | Pre-filled example numbers, a pre-calculated payment |
| "Your rate, transparent" and "Today's live mortgage rates" | A clear path to pricing | Nothing (on purpose) | Nothing | Everything about rates, quotes and "free rate quote" |
| "Every loan type": nine tiles (VA, cash-out refinance, purchase, first-time, new builds, vacation homes, credit rebuilds, reverse mortgage, HELOC) | Everything in one scan | A single place that shows every loan page | Loan option tiles linking only to pages that exist. New builds, vacation homes, credit rebuilds, reverse mortgage and HELOC stay out until SunnyHill confirms them | HELOC and reverse mortgage claims. "One trusted name" |
| "Why clients choose Nick": six benefit cards with icons | Short reasons | Plain reasons, without claims | The four plain steps of "How it works" | "100% transparency", "speed", "hundreds of first-time buyers", "specialist", six identical cards |
| Reviews carousel: a rating of 5.0, 22 "verified" reviews, three quotes with chips | Real quotes with a loan type chip | A reviews block that is never a carousel | Real quotes in full with name, date, source and link, and the selected-reviews label | A hardcoded rating and count, "verified" badges, a carousel, a rating shown as an average of the quotes |
| About: large photo, title, a quote, license numbers (including "CA-DBO 422150") | A large framed photo, warm tone | A larger, framed headshot on the home page and About page | A framed "Meet Nick" card with the headshot at its native size, NMLS numbers, phone and email | License numbers (unverified, and CA-DBO 422150 is only his NMLS ID), the pull quote |
| Multi-step "Get your free mortgage quote", ZIP first, progress bar | The smallest first question | The new flow asks goal, then state | The hero card carries the goal and the state into Get started, so step 1 and 2 are done | "Free quote", "response within 1 hour", ZIP-only first step, a 17-step funnel with credit, income and other sensitive questions |
| "Ready to get started?" bands (twice) and a call band | A clear last step | One closing band | One closing band with the same state picker | "Pre-approval in minutes", "no obligation", "call or text" (no texting is offered) |
| Floating "Get free quote" tab on the right | Always visible | A sticky header and a mobile bar already do this | Nothing | The side tab |
| Cookie banner | | Not needed: no ad cookies | Nothing | |
| Footer: name, title, phone, email, address, hours (Monday to Friday, 9 am to 6 pm Pacific), "Licensed in" list, NMLS Consumer Access, Equal Housing | Office hours in the footer. A states line | Hours (a pending note only) | The hours as a suggested value for Nick to confirm ([[VERIFY]]). The "licensed in" list, now computed | The fixed state list and "Powered by" line |
| Look: navy, gold, serif headings, cards with soft shadows, a round gold-ringed photo, a dark hero | Warmth, depth, a premium feel | Depth: the last pass was flat | Soft layered shadows on floating cards, large radius, a dark green band, a framed portrait | Gold, serif headings, a dark hero, a gold ring, the "Team Flores" brand |

## Claims never to carry over

"Competitive rates", "get pre-approved now or today", "close faster than the industry average", "15+ years", "100% transparency", "hundreds of first-time buyers",
"5.0 from 22 Zillow verified reviews", any rate, APR, payment, dollar amount, percentage or "506% more equity", "free rate quote", "response within 1 hour",
"7 states", license numbers, "Nick Flores Sr." as the only name (the new site uses "Nick Flores" with `[[VERIFY NAME]]`).
