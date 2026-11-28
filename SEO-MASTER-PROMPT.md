# SEO MASTER PROMPT (for Claude Code)

Read FACTS.md first. Then follow this file in order. Stop at every CHECKPOINT and wait for my OK.

## Mission
Make my dad's mortgage website rank on Google, get cited by AI search, look professional, and turn visitors into leads. Do not rebuild from scratch. Improve what exists.

## Hard rules
- Branch: stay on "restructure". Never push to main. Never deploy without asking.
- Never invent reviews, stats, rates, license numbers, addresses, or testimonials. Use placeholders like [REVIEW 1], [VERIFY].
- Reviews: follow the Reviews section in FACTS.md exactly. Show the Zillow rating as a link only. Never copy review text from Zillow, SunnyHill's testimonials page (other loan officers), Reach150 (old firm), or cv3financial.com (a different person). Never add AggregateRating or Review schema. Label company-wide ratings as "SunnyHill Financial", never as Nick's.
- Never state a rate, payment, APR, or "best price" claim anywhere. Do not claim "most competitive rates".
- Replace any "View today's rates" button with "See my options" linking to the SunnyHill price tool in FACTS.md. Do not show rates on the site.
- Never use the phrase "wholesale rates".
- No guarantees ("guaranteed approval", "lowest rates"). No urgency tricks.
- Name a state only if FACTS.md says it is confirmed.
- Never write passwords or logins into any file.
- Keep the existing 18-question lead funnel, Google Sheets Apps Script webhook, and auto confirmation email working. Add to them. Do not replace them.
- Keep the form endpoint swappable so the CRM can take over later.
- Make the "Schedule a call" booking link a single setting (Calendly or Outlook) so it can show real open times.
- Commit in small steps with clear messages.

## Product priority
Only build pages for products SunnyHill offers (see FACTS.md). 
1. FHA and VA (he is priced best here). Lead with these.
2. First-time buyer and Nevada down payment help.
3. Refinance and cash-out refinance.
4. Conventional (fixed and ARM) and jumbo.
5. DSCR, non-QM, USDA, reverse mortgage: do NOT publish. Keep existing DSCR and non-QM pages as drafts with noindex until my dad confirms SunnyHill offers them.

## State and city priority
Nevada first: Henderson (his office), Las Vegas, Summerlin, Southern Highlands. Then FL and CA (his signature licenses), then TX. AZ, TN, VA stay drafts until confirmed in FACTS.md. Reno and Sparks: remove from nav and sitemap and set noindex. His office is in Henderson. The Reno address on Zillow is old.

## Down payment content rule (important)
Sources disagree on Nevada Home Is Possible details. Some say up to 4% as a repaid second mortgage. Others say up to 5% as a grant. Do not state amounts, percentages, or whether it is repaid or forgiven. Explain that Nevada Housing Division programs exist, who they are for in general terms, and link to the official Nevada Housing Division page. Mark any detail [VERIFY WITH NHD].

---

## PHASE 0: AUDIT (done once, re-run at the end)
First read FACTS.md. List every place in the current site that conflicts with it (wrong address, Reno or Sparks pages, DSCR or non-QM pages, rate claims, unverified states, fake or placeholder reviews). Fix or flag each one.
Run Lighthouse on home, one loan page, one city page (mobile). Report Performance, SEO, Accessibility, Best Practices. Save the numbers as BEFORE. Note that SEO shows about 69 only because the draft is noindex.
CHECKPOINT 0: show me the numbers.

## PHASE 1: DESIGN PREVIEW
- Build the Warm Noir direction as a separate preview route (/preview-noir) first. Do not touch the live design until I approve.
- Write a short design direction in CLAUDE.md: tone, font pairing, color palette with one accent, spacing scale, component rules.
- Style target: trustworthy, local, personal. A neighbor who is also a mortgage expert. Not a stock bank template.
- Avoid: Inter or system fonts, purple gradients, identical white cards with the same shadow on every section, a centered hero with two buttons and nothing else.
- Must have: real headshot slot, one clear promise in the hero, one primary button, trust bar (individual NMLS, company NMLS, Equal Housing logo, review count placeholder), clear section rhythm, subtle motion, strong mobile layout, tappable phone number, sticky mobile call button.
- Reduce the stacked CTAs at the bottom of pages to one clear CTA plus the form.
- Make VERIFY boxes small and clearly marked as draft so program pages do not look unfinished.
CHECKPOINT 1: screenshots of home and one loan page at 375px and 1280px.

## PHASE 2: TECHNICAL SEO
- Titles under 60 characters. Format: "[Topic] in Nevada | Nick Flores Sr." Keep the full SunnyHill name in schema and social tags.
- Meta descriptions under 155 characters, unique, include the main keyword and a reason to click.
- One H1 per page. Clean H2 and H3 order. H2s are the questions a borrower would type.
- Answer each question in the first sentence under its heading. Keep answers in visible text. Open the first FAQ answer by default or render answers as plain text, not hidden in accordions.
- Flat URLs: /fha-loans, /va-loans, /first-time-buyer, /refinance, /henderson-mortgage-loan-officer, and so on. Add 301 redirects from every old URL in vercel.json.
- sitemap.xml generated in the prerender script. Include only indexable pages.
- robots.txt: draft stays Disallow: / and noindex. Launch version allows Googlebot, Bingbot, OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot, Google-Extended. Write the launch version to robots.launch.txt so I can swap it in.
- Canonical tag on every page. Open Graph and Twitter tags with a real image.
- Server-rendered text: confirm all page text is in the prerendered HTML. The calculator must show static intro text and a static example result so crawlers can read it.
- Fix the local preview bug where no-trailing-slash routes serve the home HTML (causes hydration errors #418 and #425).
- Images: convert headshot and logo to WebP, set width and height, lazy load below the fold, preload the hero image and fonts, self-host fonts if possible, remove render blocking CSS.
- Target mobile Performance 90+. Reduce unused JavaScript and total blocking time (home mobile was about 920ms).
- Fix accessible name mismatch on the logo link (aria-label must contain the visible text).
- Alt text on every meaningful image.
- 404 page with links to main pages.
CHECKPOINT 2: Lighthouse AFTER numbers for the same three pages.

## PHASE 3: PAGE MAP AND CONTENT
Build or rewrite these pages. Each page targets one loan type or one place. No swapped-city-name copy. Every page needs unique, useful content, 700 words or more of real substance, one clear CTA, and links to related pages.

Loan pages (priority order):
1. /fha-loans  (Nevada FHA loans, who they fit, credit and down payment basics in plain words, FHA limits linked to HUD, what documents to gather)
2. /va-loans  (Nevada VA loans, entitlement basics, funding fee overview linked to VA, local angle for Nellis Air Force Base families, PCS moves)
3. /first-time-buyer
4. /nevada-down-payment-assistance (follow the down payment content rule above)
5. /refinance
6. /cash-out-refinance
7. /conventional-loans, /jumbo-loans
(Do not publish /non-qm-loans or /dscr-investor-loans. Keep as noindex drafts.)

Local pages (Nevada):
- /henderson-mortgage-loan-officer
- /las-vegas-mortgage-loan-officer
- /summerlin-mortgage-loan-officer
- /southern-highlands-mortgage-loan-officer
Each local page must include: real local context (neighborhood types, typical property types, HOA and property tax notes marked [VERIFY], nearby areas), FHA and VA angle, a short "how I work with realtors here" section, FAQ with 5 real questions, link to the calculator and the right loan pages. Do not invent local statistics.

Other pages:
- /about (use the company-approved bio in FACTS.md as the base. Add only facts dad confirms. Show NMLS, confirmed licenses, headshot, link to Zillow profile and the NMLS page)
- /realtor-partners (what realtors get: fast pre-approvals, communication, clear timelines, co-marketing only if compliance allows)
- /mortgage-calculator and /affordability-calculator (educational estimate, static example text, disclaimer)
- /contact (form, phone, email, service area, hours placeholder)
- /privacy-disclosures
- /blog (index plus post template with author box)

Internal linking: loan page to calculator to blog to pre-approval. Local page to loan pages and back.

## PHASE 4: SCHEMA (JSON-LD, validate every one)
Use placeholders for anything not confirmed. Add the Henderson address (from FACTS.md) only after my dad confirms it is current. Leave opening hours out until confirmed. No AggregateRating or Review schema.

Home and contact (FinancialService + Organization):
{
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "@id": "https://[DOMAIN]/#business",
  "name": "Nick Flores Sr. | SunnyHill Financial",
  "url": "https://[DOMAIN]/",
  "telephone": "+1-702-497-6370",
  "email": "Nick@SunnyhillFinancial.com",
  "areaServed": [{"@type": "State", "name": "Nevada"}],
  "parentOrganization": {"@type": "Organization", "name": "SunnyHill Financial, Inc."},
  "identifier": "NMLS 422150"
}
Add other states to areaServed only when confirmed.

About page (Person):
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://[DOMAIN]/about#nick",
  "name": "Nick Flores Sr.",
  "jobTitle": "Mortgage Division Director",
  "worksFor": {"@id": "https://[DOMAIN]/#business"},
  "identifier": "NMLS 422150"
}

Also: BreadcrumbList on inner pages, Article (with author and dates) on blog posts, WebSite on home. Do not rely on schema to win AI citations. Treat it as upkeep. FAQ rich results no longer show in Google for most sites, so write FAQs for readers.

## PHASE 5: COMPLIANCE (build it in, then flag for review)
- Individual NMLS ID and company NMLS ID on every page, linked to NMLS Consumer Access.
- Wherever his name sits next to mortgage services, show his NMLS ID (Oregon requires this on websites).
- Equal Housing Opportunity logo and statement.
- State license numbers only for confirmed states. Use his personal numbers (NV #23814, FL #LO58864, CA-DBO #422150) and the company numbers from FACTS.md.
- If Texas is named anywhere, include the Texas complaint notice (7 TAC 80.200(b)) text from FACTS.md [VERIFY WITH COMPLIANCE].
- "Not a commitment to lend" and "educational estimate only" lines near forms and calculators.
- Rate or APR disclaimer area with placeholder text for compliance to fill.
- Privacy policy, terms, SMS and call consent language on the form [VERIFY WITH COMPLIANCE].
- Top-of-file code comment in footer: COMPLIANCE REVIEW REQUIRED BEFORE LAUNCH
- Write COMPLIANCE-REVIEW.md listing every page, every claim that needs approval, and every placeholder.
CHECKPOINT 5: show me COMPLIANCE-REVIEW.md.

## PHASE 6: CONVERSION
- Keep the 18-question funnel. Add a short "Get pre-approved" form (name, phone, email, loan type, timeline) on every page. The funnel stays as the longer option.
- Tappable phone and email on mobile. Sticky mobile call button.
- Calculator result ends with "Talk to Nick".
- GA4 events: form_start, form_submit, call_click, email_click, calculator_use. Use a placeholder measurement ID.
- Thank-you page with next steps (so conversions can be tracked).
- Keep SSN blocking in the lead endpoint.
- Tell me where the CRM will plug in later.

## PHASE 7: BLOG (Markdown files, static build, no new dependencies)
Write 12 drafts first. Every post: author box with NMLS, first-sentence answers under question headings, internal link to a loan page, sources named (HUD, VA, CFPB, Fannie Mae, Freddie Mac, Nevada Housing Division), [VERIFY] on any fact that needs his review. No invented statistics.

Post ideas:
1. How much do I need to put down for an FHA loan in Nevada?
2. FHA vs conventional: which fits a first-time buyer?
3. Can I use a VA loan to buy in Henderson?
4. VA loan guide for Nellis Air Force Base families
5. What credit score do I need for an FHA loan?
6. How does Nevada down payment assistance work?
7. Buying a home in Las Vegas with a gift for the down payment
8. What documents does a lender need for a pre-approval?
9. Pre-qualified vs pre-approved: what is the difference?
10. How long does a mortgage take to close in Las Vegas?
11. What is mortgage insurance on an FHA loan?
12. How do I buy a home if I am self-employed in Nevada?
13. What closing costs should a Las Vegas buyer expect?
14. HOA fees and your mortgage in Henderson and Summerlin
15. Should I refinance my FHA loan?
16. How to compare loan estimates side by side
17. What happens between pre-approval and closing?
18. How realtors and loan officers work together on a tight timeline
19. First-time buyer mistakes to avoid in Southern Nevada
20. Buying a home when you relocate to Las Vegas

## PHASE 8: OFF-SITE (write OFF-SITE-SEO.md, I do these by hand)
Google Business Profile
- Primary category: Mortgage lender. Add Mortgage broker and loan provider categories only if accurate.
- Description with NMLS, services, and service area. No rate claims.
- Decide: show address or hide it as a service-area business. Use real details only.
- Add photos, services, and 2 to 3 posts a month.
- Ask every closed client for a review. Keywords in reviews help ("mortgage loan officer in Henderson"). Never offer gifts for reviews. Check with compliance on review rules.
Profiles to claim and keep identical (same name, address, phone everywhere)
- Fix Zillow first: it shows an old Reno address and links to the SunnyHill price tool. Update it to the Henderson office and add the new website once it launches.
- Zillow, Yelp, BBB, Expertise.com, Birdeye, Experience.com, WalletHub, ThreeBestRated, Yably, local Chamber of Commerce.
- Link every profile to the matching page on the site.
Links
- Realtor partners link to the site from their agent pages. Offer them a co-written guest post.
- Local sponsorships and community pages.
Search tools
- Google Search Console and Bing Webmaster Tools. Submit sitemap at launch.
- Use the GA4 "AI Assistant" channel report to watch AI referrals.
AI search check (monthly, keep a dated log)
- Ask ChatGPT: "I am buying a home in Henderson, NV. Who should I use for a mortgage?"
- Ask: "Who are the best mortgage brokers in Las Vegas, NV?"
- Repeat for FHA and VA. Write down every site cited. Look for sites that keep showing up.

## PHASE 9: LAUNCH CHECKLIST (do not skip)
- [ ] NMLS IDs verified on NMLS Consumer Access
- [ ] States on site match NMLS record
- [ ] SunnyHill compliance approved the site
- [ ] Real headshot, bio, reviews added (no placeholders left)
- [ ] All [VERIFY] tags cleared
- [ ] Redirects tested
- [ ] sitemap.xml and robots.launch.txt in place
- [ ] noindex removed ONLY after my approval
- [ ] Schema validated
- [ ] Lighthouse mobile 90+ on home and two inner pages
- [ ] GA4 and Search Console connected
- [ ] Form submits to the sheet and sends the confirmation email
- [ ] Final BEFORE and AFTER Lighthouse report written to SEO-RESULTS.md

## 90 DAY PLAN (write to SEO-ROADMAP.md)
Days 1 to 14: design approved, technical fixes, core pages, compliance review.
Days 15 to 30: launch, claim Google Business Profile and profiles, submit sitemap, first 6 posts live.
Days 31 to 60: 6 more posts, local pages for confirmed states, collect reviews, first AI search check.
Days 61 to 90: review Search Console queries, rewrite pages that rank on page 2, add realtor links, second AI search check.
Set expectations: local keywords often move in 3 to 6 months. Real pipeline can take 9 to 12.

## FINISH EACH PHASE WITH
A short summary of what changed, what is still a placeholder, and what I need to do by hand.
