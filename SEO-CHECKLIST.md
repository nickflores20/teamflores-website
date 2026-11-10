# SEO checklist for people

Each item says who does it: **[NICK]**, **[SUNNYHILL]** (company marketing, compliance or legal), **[COMPLIANCE]**, **[WEB]** (whoever maintains the site).
Nothing here promises a ranking. These steps make the site and the business easy to find, check and trust.

## Google Business Profile for the Henderson office (on hold)

**On hold, with the map pack work and the review request flow, until the owner says go.** **Do not create it until every prerequisite is true.** A profile for an address that does not qualify can be suspended.

- [ ] **[NICK]** The office is real and **staffed during the hours you will list**. Visitors can find someone there.
- [ ] **[NICK]** A **direct phone number** answered at that office (the site uses (702) 497-6370).
- [ ] **[NICK]** If the address is a **shared suite**, there is **clear signage** with the business name at the door or in the lobby directory.
- [ ] **[NICK]** The address is a real street address. **No virtual office, mailbox or PO box.**
- [ ] **[SUNNYHILL]** The profile uses the **real business name only, with no keywords added** (no "Best Mortgage Henderson").
- [ ] **[SUNNYHILL]** SunnyHill Financial **approves it and confirms no profile already exists** for that address or person, so there is no duplicate.
- [ ] **[NICK]** Confirm the exact suite and office number. (The site shows 871 Coronado Center Drive, Suite 200, Office 230, Henderson NV. It is tagged for Nick to confirm.)
- [ ] **[NICK]** Verify the profile (Google sends a postcard or a video request) and keep the hours current.

## Search tools

- [ ] **[WEB]** Add the final domain to **Google Search Console** (domain property) and submit `sitemap.xml` after launch.
- [ ] **[WEB]** Add it to **Bing Webmaster Tools** and submit the sitemap.
- [ ] **[WEB]** Check Search Console's page indexing and Core Web Vitals reports every month.

## Same name, address and phone everywhere

Search engines and people compare these. They must match the site exactly.

- [ ] **[NICK]** **Zillow lists a Reno address. Fix this first.** The live Zillow profile (read on 2026-11-08) shows **"Nicholas Flores" at 3773 Baker Lane Suite 9, Reno, NV 89509** and "Division Director in Reno, NV".
  The site says Nick Flores Sr., Henderson. Fix the Zillow profile (name as Nick uses it, the Henderson address once confirmed) so they match.
- [ ] **[NICK]** **Bankrate** (SunnyHill Financial's page): name, address, phone.
- [ ] **[SUNNYHILL]** **NMLS Consumer Access:** the office address on record for Nick and for the company.
- [ ] **[NICK]** **LinkedIn:** name, title (Division Director), company, Henderson. Give the URL so it can be added to the site's schema (`VITE_LINKEDIN_URL`).
- [ ] **[SUNNYHILL]** The company website (sunnyhillfinancial.com) lists the same office details.

## Reviews (the request flow is on hold)

- [ ] **[NICK]** **Send a review request to every closed client, never only the happy ones.** Use one message, send it the same way every time, and do not offer anything in return.
- [ ] **[COMPLIANCE]** Approve the request wording and the "selected reviews" label (`REVIEWS-POLICY.md`).
- [ ] **[NICK]** Reply to reviews only with wording compliance has approved. The public Zillow reply to the 2026-07-23 review needs review and likely an edit before anything is shown (`VERIFY-LIST.md`).
- [ ] **[WEB]** Run `npm run reviews:live` before launch and after each batch of new reviews.

## Local links

- [ ] **[NICK]** Ask **real estate agent partners** you actually work with to link to the Henderson, Las Vegas and state pages from their own sites or bio pages, with plain link text.
- [ ] **[NICK]** Add the site to the real profiles that exist: Zillow, the company site, NMLS, LinkedIn, chamber of commerce if a member.
- [ ] **[SUNNYHILL]** No paid links, no link swaps, no directories that sell placement.

## Content and facts

- [ ] **[NICK]** Send local notes for Henderson and Las Vegas (each page has a hidden "Local notes from Nick" slot, `localNotes` in `src/content/articles.js`), and for Summerlin, Southern Highlands and each state page other than Nevada, so the thin pages can be indexed (`SEO-PLAN.md`).
- [ ] **[SUNNYHILL]** Say whether SunnyHill is a participating Home Is Possible lender. Until then the Nevada down payment page says it does not claim so.
- [ ] **[WEB]** After each build, run `node scripts/check-seo.mjs` (titles, common questions, schema, word counts).
- [ ] **[NICK]** Review each page, then fill in "reviewed by" and "last reviewed" (they stay hidden until a person has).
- [ ] **[COMPLIANCE]** Review the TikTok and YouTube scripts before any becomes an article (`SEO-PLAN.md`).

## Before launch

- [ ] **[COMPLIANCE]** Follow `LAUNCH-CHECKLIST.md`. The build refuses to go live while any `[[VERIFY]]` tag or mock mode remains.
