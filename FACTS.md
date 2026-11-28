# FACTS.md
Public info only. Never put passwords or logins in this file or anywhere in the repo.
Sources: NMLS Consumer Access record for NMLS 422150 (pulled 11/28/2026, the source of truth for name and licenses), dad's own email signature (Mar 2026), sunnyhillfinancial.com, Zillow, LinkedIn, Bankrate. Anything marked [VERIFY] needs dad or compliance to confirm.

## Decisions (2026-11-28, from the NMLS record)
- Name: legal name Nicholas Bondoc Flores. NMLS lists "Nick Flores" as an approved other name. Use "Nick Flores" on the site; use "Nicholas Bondoc Flores" in the Disclosures page license section.
- Licenses: see "Individual licenses (NMLS record)" below. The old "only CA, FL, NV, TX" rule is removed.
- Office: show the Henderson office as Nick's local office (one config value, src/config/office.js). VERIFY BEFORE LAUNCH: confirm Henderson is a registered SunnyHill branch on NMLS. Use it in LocalBusiness schema, with SunnyHill's San Francisco main office as the parent company. City pages other than Henderson show no local street address; they say "Serving [City]."
- Reno: allowed as a city page.
- City pages: no loan limits, market stats, rates or dollar figures. Each is unique: county name, 3 to 5 neighborhoods or nearby areas, state homebuyer programs by name only, 4 local FAQs in plain text, links to each loan page.
- URLs: keep the /states/nevada/... structure. Do not change existing URLs.
- Leads: the commercial form uses /api/lead with lead_type stored as its own field. Leads go to Nick@sunnyhillfinancial.com.

## Loan officer
- Name: Nick Flores (legal name Nicholas Bondoc Flores; "Nick Flores" is an approved other name on NMLS). The first site used "Nick Flores Sr."
- Title: Division Director, SunnyHill Financial (SunnyHill's team page says "Outside Sales Division Director". Ask which title compliance wants.)
- Individual NMLS ID: 422150
- Individual state licenses: see "Individual licenses (NMLS record)" below. (His old email signature listed NV #23814, FL #LO58864, CA-DBO #422150; the NMLS record replaces those.)
- Signature line: "Licensed by Nevada Dept. of Business & Industry/Mortgage Lending Division"
- Phone: 702-497-6370
- Email: Nick@SunnyhillFinancial.com
- Office: 871 Coronado Center Drive, Suite 200, Henderson, NV 89052 (from his March 2026 signature) [VERIFY still current before using in schema or Google Business Profile]
- WARNING: His Zillow profile still shows an old Reno address (3773 Baker Lane Suite 9, Reno, NV 89509). Fix Zillow so name, address, phone match everywhere.
- WARNING: Drive file "Flores_Nicholas_Headshot_Cropped.jpg" is Nick Jr., not his dad. Do not use it.
- Headshot: SunnyHill hosts one at https://www.sunnyhillfinancial.com/pictures/block_pictures_thumbs/3202/nick.jpg (thumbnail, low resolution). Ask dad or SunnyHill for the original file.

## Individual licenses (NMLS record for NMLS 422150, pulled 11/28/2026)
- Arizona: Loan Originator License LO-2013475
- California (DFPI): Mortgage Loan Originator License CA-DOC422150
- Florida: Mortgage Loan Originator License LO58864
- Nevada: Mortgage Loan Originator License NMLO-1201568
- Oregon: Mortgage Loan Originator License, NMLS 422150 (no separate state number)
- Tennessee: Mortgage Loan Originator License 422150
- Texas (SML): Mortgage Loan Originator, NMLS 422150 (no separate state number)
- Virginia: Mortgage Loan Originator License MLO-79932VA
- Washington: Mortgage Loan Originator License MLO-422150
- Utah (DRE): Temporary Authority only, not a full license. Show "Utah: Temporary Authority to operate" [VERIFY with compliance]. No Utah city pages yet.
- If TX is named, add the Texas complaint notice (7 TAC 80.200(b)). SunnyHill's site has the approved text at sunnyhillfinancial.com/texas-notice. [VERIFY with compliance]

## Company
- Legal name: SunnyHill Financial, Inc. (mortgage broker, not a direct lender)
- Company NMLS ID: 1708856 (confirmed in his own signature; ignore 1708865, a typo on third-party sites)
- Main office: 600 California St, Suite 12-032, San Francisco, CA 94108
- Company phone: 510-288-9800

## Company state license numbers (from sunnyhillfinancial.com, verify before launch)
AZ 0951179 | CA DRE 02058287 | CA DFPI 60DBO99712 | DC MLB1708856 | FL MLD2608
GA [VERIFY: 71319 or 1708856] | ID MBL-2081708856 | IL MB.6850225 | IA 2023-0138
MD 1708856 | MI FL0022770 / SR0024602 | MN MN-MO-1708856 | NV 5570
NC B-190746 | OH RM.804604.000 | PA 76238 | UT 10993905 | VA MC-8002 | WA CL-1708856
IN 78287 (issued 08/19/2026, not yet on SunnyHill public list)
[VERIFY, no number found]: AL, CO, LA, OR, TN, TX, WI

## Products SunnyHill actually offers (from sunnyhillfinancial.com/loan-types)
- Fixed rate: 30, 20, 15, 10 year
- Jumbo (fixed and ARM)
- FHA and VA
- ARMs: 10/6, 7/6, 5/6
- Bankrate's review says no USDA and no investor-specific loans.
- RULE: Do NOT publish DSCR, non-QM, or USDA pages unless dad confirms SunnyHill offers them. Keep any existing DSCR and non-QM pages as drafts with noindex.
- Dad's bio lists these specialties: VA loans, cash out refinance, home purchase, vacation homes, first time buyer, new builds, credit rebuilds, reverse mortgage. [VERIFY reverse mortgage and vacation homes before building pages]

## Bio text (company-approved, safe to use as the base)
"Nicholas Flores is committed to providing his clients the highest level of service for home loans along with some of the most competitive interest rates available in all of the states he holds a license in. Nick's goal is to create lasting relationships with each of his clients so that he may continue providing excellent service for many years to come."
- Do not repeat the "most competitive interest rates" claim without compliance approval. It is a rate claim.
- Career timeline (third party, RocketReach) [VERIFY with dad before using any years]: UNLV 2004 to 2006; owner Legacy Financial 2006 to 2009; Cross Country Mortgage 2011 to 2012; branch manager 2012 to 2018; COO and mortgage broker, Grand Lending Group 2018 to 2022; branch manager, Laser MTG 2022 to 2024; Division Director, SunnyHill 2024 to now.

## Reviews and ratings
- Zillow lender profile: https://www.zillow.com/lender-profile/floresnick/ (about 4.8 stars, 24 reviews when I looked). Link to it. Do not copy the review text.
- Company level (NOT his personal rating): Google about 185 to 200 reviews, 4.9 to 5.0. Bankrate 5 stars, about 150 reviews. Always label these "SunnyHill Financial", never "Nick".
- DO NOT USE: testimonials on SunnyHill's Testimonials page. They are about other loan officers (Brian Cooke, Brian Finley, others).
- DO NOT USE: Reach150 reviews. They are about his old firm, Grand Lending Group.
- DO NOT USE: "Nick Flowers" reviews on cv3financial.com. That is a different person.
- LinkedIn recommendation exists (from a past client). Need that client's written OK and compliance approval before quoting.
- Do not add AggregateRating or Review schema. Google does not show stars for a business reviewing itself.
- Ask 3 to 5 recent clients for permission to publish a short quote. Compliance must approve.

## Links dad's team already uses (use these instead of publishing rates)
- Price your loan / rate quote: https://sunnyhillfinancial.pos.yoursonar.com/rates?originator=nick%40sunnyhillfinancial.com
- Apply now: https://sunnyhillfinancial.secure-clix.com/
- Replace "View today's rates" with "See my options". It opens the price tool. Do not show rates on the site.
- Dad asked that "Schedule a call" connect to his calendar (Calendly or Outlook) so people pick a real time. Keep the booking link a setting.
- Dad's lead sources: LeadPops, Bankrate, Zillow, Redfin, MyLeadBuy.

## Positioning (from my own notes)
Public brand: trusted Las Vegas mortgage expert who helps buyers, families, and realtors understand the home buying process.
Audiences in order: first-time buyers, realtors, local Las Vegas families, self-employed buyers.
Strongest products: FHA and VA (priced #1 at his standard scenario). Not competitive on Conventional. Bankrate's editors say SunnyHill is a good fit for VA and government loan borrowers.

## Existing site facts
- Live: teamflores-website.vercel.app (React, Vite, Tailwind). 18-question lead form, Google Sheets Apps Script webhook, auto confirmation email. Keep it all working.
- Dad's feedback so far: connect rates tool to real market data (do not publish rates, link to the price tool), connect booking to calendar, add text follow-up later.

## Still needed from my dad (ask before launch)
1. High resolution headshot (1200px or wider)
2. Confirm Henderson is a registered SunnyHill branch on NMLS, and fix Zillow
3. Confirm title wording and bio facts, including years in business
4. 3 to 5 clients who OK a published quote
5. Final domain and whether a LeadPops site already uses it
6. Done 11/28/2026: state list read from his NMLS record (above)
7. Does SunnyHill offer DSCR, non-QM, reverse mortgage, vacation home loans?
8. SunnyHill compliance contact for site review

## Footer rules
- Show individual NMLS ID and company NMLS ID on every page.
- Show his state license numbers from the NMLS record (above), and Utah as Temporary Authority.
- Link to NMLS Consumer Access (https://www.nmlsconsumeraccess.org).
- Show Equal Housing Opportunity logo and statement.
- Add code comment at top of footer: COMPLIANCE REVIEW REQUIRED BEFORE LAUNCH
