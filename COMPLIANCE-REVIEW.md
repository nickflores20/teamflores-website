# COMPLIANCE-REVIEW.md

Status: DRAFT. Nothing here is approved. Every `[[VERIFY]]` tag on the site is listed by owner in `VERIFY-LIST.md`
(regenerate with `npm run build && node scripts/list-verify.mjs > VERIFY-LIST.md`).

## 1. Reviews (needs a compliance decision before launch)

Source: the live Zillow profile and the live Bankrate page, read on 2026-11-07. Review text is copied by script from the
saved page text and re-checked against it (`scripts/build-reviews.mjs`). Nothing was typed from memory or notes.

- **Zillow shows 4.83 out of 5 from 24 reviews.** (The notes said 5.0 and 22. The live page is used.)
- **Only 10 of the 24 loaded.** Zillow's "Show more reviews" returned "Connection error" on every try. The other 14 are not on the site.
  Reviews named in the notes but not loaded: Myra Sarmiento, Onz F., Stephanie. Re-run the build script when they load.
- **Two Zillow reviews are newer than the one the notes called newest** (Anthony Tran, Oct 2025):
  Camille M., Jun 4 2026 (first-time buyer, conventional loan) and Mohammad Tehrani, Jul 23 2026
  (a complaint about a slow refinance). Both are on the site. Showing only positive ones while implying they are all of them
  would break the FTC review rule, so the site says "not every review is shown" and links to every review.
- **Selection rules (written down so nothing is hand-picked):**
  - `/reviews`: every review that could be read, newest first, except the one on hold below.
  - Hero quote: the newest review from a client whose loan closed (today, Camille M.). Labeled as one review, not all.
  - Loan pages: up to 3 newest reviews that match the page's loan type or Zillow loan label. Local pages: matches the reviewer's own city.
    Never chosen by rating.
- **On hold (not shown): `rmilay`, Jan 10 2015.** The text says "My mortgage payment was $800 less than what I was paying before"
  and calls Nick "World Class". A payment amount in an advertisement can trigger Regulation Z disclosures, and it is a superlative.
  Compliance decides. Set `hold` to nothing in `scripts/build-reviews.mjs` to show it.
- **Bankrate:** one review that names Nick (Anna P., Oct 19 2026) is shown. Bankrate lists 17 reviews for SunnyHill Financial the company.
  The Bankrate page also carries pricing claims ("Beats competitors"), which are not repeated here.
- **Not used (about other loan officers):** every review on sunnyhillfinancial.com/learning-center/testimonials names Brian, Brian Cooke,
  Brian Finley, Ryan, or Ben and Tyler. That includes **Bradley W., Ken E., Praveen A.** from the notes. "Verified Client" was not found.
- **Compliance must also check:** Zillow's and Bankrate's terms for republishing reviews, and whether reviews with a
  loan-type label ("Lower than expected" interest rate chips) are shown. Those chips are not displayed.
- **No review or rating schema** is on the site.
- **Nick's public reply on Zillow** (to the July 2026 complaint) says other lenders do not offer his rates, his service is
  "second to none", and he is "the best option". His Zillow About text says "some of the most competitive interest rates available in all of Nevada"
  and lists an old Reno address. These are on Zillow, not on this site, and were not copied. They are rate and superlative claims
  that compliance may want changed.

## 2. States and licenses

- **NMLS Consumer Access was not read.** It shows a CAPTCHA, and its terms forbid copying its data with automated tools.
  Someone must look up NMLS 422150 by hand and set each state in `src/content/states.js` (`verified: true`). A state page is
  built only for a verified state. Today none is verified, so there are none, and `/where-we-lend` lists no states.
- **License numbers on the site: none.** NV 23814 and FL LO58864 (Nick) and the company numbers are in the data file as unverified only.
- **Numbers that equal or contain the company NMLS (1708856), possible placeholders:** DC `MLB1708856`, GA `1708856`, ID `MBL-2081708856`,
  MD `1708856`, MN `MN-MO-1708856`, WA `CL-1708856`. Some states do use the NMLS ID as the license number, so verify each.
- **"CA-DBO 422150" is Nick's NMLS ID, not a California license number.** It was removed from the site.
- **No number on file:** AL, CO, OR, TN, TX, WI (company); AZ and CA (Nick). SunnyHill's site lists 24 places it says it serves:
  AL, AZ, CA, CO, DC, FL, GA, ID, IL, IA, MD, MI, MN, NV, NC, OH, OR, PA, TN, TX, UT, VA, WA, WI. None is used until checked.
- **Texas:** if Texas is ever named, add the complaint notice (7 TAC 80.200(b)). A tag marks the spot.

## 3. Photos (none shown by default; slots appear only with VITE_PHOTO_SLOTS=on)
- [ ] [REAL PHOTO NEEDED] Headshot of Nick Sr. `public/brand_assets/nick.webp` is the old 336 x 424 photo. Get a high-resolution original and confirm it is Nick Sr.
- [ ] Never use Drive file `Flores_Nicholas_Headshot_Cropped.jpg` (that is Nick Jr.).
- [ ] [REAL PHOTO NEEDED] The Henderson office (home page slot).
- [ ] [REAL PHOTO NEEDED] A client closing, with the client's permission (About page slot).
- [ ] Equal Housing Opportunity logo: replace the drawn placeholder with the official file.
- The AI-generated desert-home photo and the hero light effects were removed. The social share image (`public/assets/og-image.jpg`) is now plain text on a solid color.

## 4. Claims and sources
Every outside source link was opened and read (not just checked for a 200). What each page actually supports:

| Source | Supports | Does not support, so reworded or tagged |
|---|---|---|
| HUD, hud.gov/buying/loans | FHA is part of HUD and insures the loan. Down payment "as low as 3.5%." FHA has helped people since 1934. | First-time and repeat buyers, owner-occupancy, mortgage insurance. Tagged `HUD`. |
| HUD limit lookup | Look up FHA limits by county. | Nothing else needed. |
| HUD counselors page | A network of participating housing counseling agencies. | "Approved" and "free." Both removed. |
| VA home loans page | VA-backed loans, COE, buy/build/improve/refinance, and a separate VA direct loan. | "VA does not lend" (not true for the direct loan). Reworded and tagged. |
| VA COE page | A COE confirms eligibility to a lender; how to request one. | |
| VA funding fee page | A one-time funding fee, and some borrowers do not pay it. | Percentages (not repeated). |
| CFPB buying page | Loan Estimate explainer, HUD-certified counselor link, closing-scam warning. | "Free guide for first-time buyers" and a fee-scam claim. Removed. |
| CFPB Loan Estimate page | Request several Loan Estimates to compare. | |
| housing.nv.gov | Agency home page only. | Down payment help is not on it. The program site is homeispossiblenv.org, now the source. |
| homeispossiblenv.org (Nevada Housing Division) | Home Is Possible program, down payment help, lender list, homebuyer classes. | Amounts, terms, and eligibility are not repeated. Tagged `NHD`. |

## 5. Other items for compliance
- Contact block on every page: "Nick Flores, NMLS 422150, (702) 497-6370, Nick@sunnyhillfinancial.com, 871 Coronado Center Drive, Suite 200, Office 230, Henderson NV".
  The office, suite, office number and hours are tagged for Nick to confirm. "Office 230" came from the request, not FACTS.md.
- Titles: "Division Director" everywhere. SunnyHill's team page says "Outside Sales Division Director".
- The footer, the privacy page and each page carry "Not a commitment to lend. Subject to underwriting approval.", Equal Housing Opportunity,
  both NMLS IDs, and a link to NMLS Consumer Access. A rate and APR disclaimer area is tagged for compliance to fill.
- Calculator: nothing is pre-filled. Results appear only after a visitor types a price, a down payment, and a rate.
- Lead emails: sent from `/api/lead` through Resend (`confirmationEmail()` in `api/lead.js`). Text needs approval.
- CTA links: Check Pricing opens SunnyHill's price tool, Start Application and Get Pre-Approved open the Apply page, in the same tab with UTM parameters.
  The Apply page (secure-clix.com) is titled "FREE Mortgage Rates Quoter", shows (800) 371-7986, and a rate quote form. It is SunnyHill's page.
- No rankings, "best", "top", "#1", "faster than industry average", bilingual or Spanish claims, years of experience, or awards are on the site.
  The "Mary and Dan" comparison and the "506%" badge are not on this site.
