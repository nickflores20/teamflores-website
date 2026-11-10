# SEO plan

This plan does not promise rankings, traffic or leads. It lists what to write, in what order, and why. Everything stays inside the compliance rules: no rates, APRs,
payments, loan limits, fee percentages, credit cutoffs or DTI numbers, and no "today's rates" pages.

## How a page is written

- One H1. A title under 60 characters and a description under 155 (the build fails otherwise).
- **Answer first:** the first two sentences answer the question in plain words. The detail and the sources follow.
- Short sourced FAQ: official sources (HUD, VA, CFPB, the state agency), each claim linked or tagged `[[VERIFY]]`.
- Author line: "Written by Nick Flores, NMLS 422150". "Reviewed by" and "last reviewed" appear only after a person has reviewed the page.
- Internal links with descriptive text. Breadcrumbs. Images with width and height, lazy below the fold.
- **Titles:** loans "FHA Loans | Nick Flores, NMLS 422150 | SunnyHill Financial" (VA, conventional, jumbo the same; the tail drops to "SunnyHill" when the
  title would reach 60). States "{State} Home Loans | Nick Flores | SunnyHill Financial". Cities "Mortgage Loan Officer in {City}, NV | Nick Flores"
  (the full pattern with "SunnyHill Financial" is over 60). Patterns live in `src/config/routes.js`.
- **Common questions:** 4 to 6 sourced answers on every loan, state and city page (`src/content/faqs.js`). The FAQPage schema is built from the same
  list, so it holds only what a visitor can read. No `[[VERIFY]]` tag may sit in that list.
- **Schema:** FinancialService, Person, WebPage, WebSite, BreadcrumbList (the page's own trail), Article on loan and local pages, FAQPage where the
  page shows common questions. The address and hours join only when `confirmed` is true in `src/config/office.js`. No review, rating or Google
  Business Profile schema.
- **Thin pages:** a loan, state or city page under about 300 honest words is noindex and tagged. Never pad. `node scripts/check-seo.mjs` checks the
  titles, the FAQs, the schema and the word counts after a build.

## 25 target topics

Order inside each group is the order to write them. "Page" is the URL that exists or that to build. Intent: **I** informational, **C** commercial (comparing options),
**L** local (a person looking for help nearby). Fit: how well the topic matches what Nick offers and what is already confirmed.

### Local (Henderson and the valley)

| # | Topic | Intent | Fit | Page | Needs |
| --- | --- | --- | --- | --- | --- |
| 1 | Mortgage loan officer in Henderson, NV | L | High | `/states/nevada/henderson` (indexable) | Nick's local notes (hidden slot ready), confirmed office, hours |
| 2 | Mortgage loan officer in Las Vegas | L | High | `/states/nevada/las-vegas` (indexable) | Nick's local notes (hidden slot ready) |
| 3 | Mortgage help in Summerlin | L | Medium | `/states/nevada/summerlin` (noindex, unlinked) | Nick's local detail before it can be indexed |
| 4 | Mortgage help in Southern Highlands | L | Medium | `/states/nevada/southern-highlands` (noindex, unlinked) | Nick's local detail |
| 5 | Nevada down payment help: how Home Is Possible works | I | High | `/states/nevada/down-payment-help` (indexable) | Whether SunnyHill is a participating lender (tagged, never implied), repayment terms (tagged) |
| 5a | FHA loans in Nevada | I, L | High | `/states/nevada/fha-loans` (indexable) | Which loans each Home Is Possible program works with (tagged) |
| 5b | VA loans in Nevada | I, L | High | `/states/nevada/va-loans` (indexable) | none beyond the VA checks |

### Loan type

| # | Topic | Intent | Fit | Page | Needs |
| --- | --- | --- | --- | --- | --- |
| 6 | FHA loan: who it fits and what to ask | I, C | High | `/fha-loans` (exists) | HUD checks (see `VERIFY-CHECKED.md`) |
| 7 | VA loan: eligibility and the Certificate of Eligibility | I | High | `/va-loans` (exists) | VA checks |
| 8 | VA refinance options | I | High | `/va-refinance` (exists) | SunnyHill confirms which are offered |
| 9 | Rate-and-term refinance: does it pay off? | I, C | High | `/rate-and-term-refinance` (exists) | SunnyHill confirms offering |
| 10 | Cash-out refinance: the risks first | I | High | `/cash-out-refinance` (exists) | SunnyHill and HUD or VA checks |
| 11 | Conventional loan basics: fixed or adjustable | I | Medium | `/conventional-loans` (exists) | Fannie Mae and Freddie Mac wording |
| 12 | Jumbo loans in Nevada | I | Medium | `/jumbo-loans` (exists) | SunnyHill confirms offering |
| 13 | FHA, VA or conventional: which fits? | C | High | New article built from the home page comparison table | Same sources as the table |
| 14 | First-time buyer steps, in order | I | High | `/first-time-buyer` (exists) | Nick's review |

### Questions people ask (build after the pages above)

| # | Topic | Intent | Fit | Page | Needs |
| --- | --- | --- | --- | --- | --- |
| 15 | Pre-qualified or pre-approved: what is the difference? | I | High | New article | Nick's wording, CFPB link |
| 16 | What documents do I need for a mortgage? | I | High | New article (the "what you need" list, expanded) | SunnyHill's real checklist |
| 17 | How to read a Loan Estimate | I | High | New article | CFPB sources only |
| 18 | Mortgage insurance in plain words (FHA premiums vs PMI) | I | Medium | New article, no amounts | HUD, SunnyHill |
| 19 | Closing costs: what they cover | I | Medium | New article, no amounts | CFPB |
| 20 | How a refinance break-even works | I | Medium | New article linking the calculator | none |

### State pages (live ad states first)

Build and deepen in this order. Each `/states/<state>` page is short and `noindex` until it has about 300 honest words, which needs Nick's local detail.

| # | Topic | Intent | Page | Needs |
| --- | --- | --- | --- | --- |
| 21 | Home loans in Nevada | L | `/states/nevada` (indexable: programs, office, loan guides) | Nick's notes |
| 22 | Home loans in Arizona | L | `/states/arizona` | Nick's notes, Arizona Department of Housing programs |
| 23 | Home loans in Florida | L | `/states/florida` | Nick's notes, Florida Housing programs |
| 24 | Home loans in Tennessee | L | `/states/tennessee` | Nick's notes, THDA programs |
| 25 | Home loans in Virginia | L | `/states/virginia` | Nick's notes, Virginia Housing programs, VA tie-in |

**Second wave, same recipe:** California, Oregon, Texas (needs the complaint notice), Utah, Washington (needs Nick's confirmation of the license first).

## Later, on hold (do not start without the owner's go-ahead)

- **Map pack and Google Business Profile.** On hold until the Henderson office is confirmed (`OFFICE-VERIFY.md`) and every prerequisite in
  `SEO-CHECKLIST.md` is true. No Google Business Profile schema until then.
- **Review request flow.** On hold. When it starts, it goes to every closed client, with compliance-approved wording (`REVIEWS-POLICY.md`).
- **Zillow lists a Reno address** (3773 Baker Lane, Suite 9, Reno). It must be changed to the confirmed Henderson office before any local SEO work,
  so the name, address and phone match everywhere.

## Skip on purpose

"Today's mortgage rates", "current rates in [city]", rate comparison tables, "lowest rate", "best lender" and any ranking or superlative. They need numbers or claims the site must not make.
Also skipped: speed or days-to-close claims, review banners without a named source, cookie banners, huge menus and recruiting sections.

## Turning TikTok and YouTube education into articles

1. **Pick** the videos that answer one question each (the same question topics as 15 to 20 above). Skip any that quote a rate, a payment, a limit or a promise.
2. **Compliance first:** a person reviews the video against the same rules before the article is written. Anything edited out of the video is also left out of the article.
3. **Transcript:** get the transcript (YouTube's captions, edited by a person for errors, never for meaning). Keep Nick's words. Add the NMLS ID line under it.
4. **Write the article answer-first** from the transcript: the short answer, the steps, the sources, a short FAQ. The transcript sits below, folded, so the page reads well without it.
5. **Embed the video** with a click-to-load embed (a poster image and a button) so the page stays fast and no video tracking loads until someone presses play. Give it a plain title and a caption.
6. **Link both ways:** the article names the video, the video description links the article. Reuse the same page for the Shorts or TikTok versions.
7. **Review and date:** only after a person reviews the article does "reviewed by" and "last reviewed" appear.
8. **Count what happened, not what was hoped:** which articles got visits and which led to a Get started or a call. Keep the ones that help people. Drop the rest.
