# COMPLIANCE-REVIEW.md

Status: DRAFT, started in Phase 1. Phase 5 fills this in page by page. Nothing here is approved.

## Open to-dos (not content claims)
- [ ] **Headshot:** `brand_assets/nick.jpg` (336 x 424) is a draft placeholder only. Get the high-resolution original (1200px or wider) from Nick Sr. or SunnyHill and confirm it is Nick Sr.
- [ ] Never use Drive file `Flores_Nicholas_Headshot_Cropped.jpg` (that is Nick Jr.).
- [ ] Confirm title wording with SunnyHill compliance. The site uses "Division Director" everywhere, including schema. (SunnyHill's team page says "Outside Sales Division Director".)
- [ ] Confirm licensed states on NMLS Consumer Access for NMLS 422150. Site names NV, FL, CA, TX only.
- [ ] Texas complaint notice (7 TAC 80.200(b)): paste the approved text from sunnyhillfinancial.com.
- [ ] Confirm the Henderson office address is current before it appears anywhere (schema, footer, Google Business Profile). It is held back for now.

## Photos (all placeholders)
- [ ] [REAL PHOTO NEEDED] Headshot of Nick Sr. (`public/brand_assets/nick.webp`, from `nick.jpg` 336 x 424). Needs a high-resolution original and confirmation it is Nick Sr.
- [ ] [REAL PHOTO NEEDED] Hero photo, home and loan pages (`public/assets/noir/hero-dusk-home*.webp`). This is an AI-generated image of a desert home, not a real listing or client home. Replace with a licensed or owned photo of the Las Vegas valley. If the photo changes, re-check the light-layer positions in `src/preview-noir/noir.css`.
- [ ] [REAL PHOTO NEEDED] Photo break on the home preview (currently a crop of the hero photo).
- [ ] [REAL PHOTO NEEDED] Golden-hour home photo (`golden-home.jpg` in the standalone `warm-noir/` prototype, still missing).
- [ ] [REAL PHOTO NEEDED] Living room photo (`living-room.jpg` in the standalone prototype, still missing).
- [ ] [REAL PHOTO NEEDED] Open Graph / social share image (`public/assets/og-image.jpg`, generated from the hero placeholder).
- [ ] [REAL PHOTO NEEDED] Local photos for the Henderson, Las Vegas, Summerlin and Southern Highlands pages (none yet).
- [ ] Equal Housing Opportunity logo: replace the drawn placeholder with the official file.

## NMLS links
NMLS IDs are shown as text and link to https://www.nmlsconsumeraccess.org only. Profile-specific URLs were removed because they were unverified.

## CTA links (tested)
Check Pricing, Start Application and Get Pre-Approved open SunnyHill's tools in the same tab with UTM parameters added. Tested: both URLs return 200 with and without UTMs, no redirects, and `originator=nick@sunnyhillfinancial.com` is kept on the price tool. Note: the Apply page (sunnyhillfinancial.secure-clix.com) is a SunnyHill-owned page titled "FREE Mortgage Rates Quoter" that shows the company phone (800) 371-7986 and a rate-quote form. That is SunnyHill's page, not ours, but compliance should know visitors land there.

## Lead emails (new, needs approval)
The lead confirmation email is sent from `/api/lead` through Resend, from `LEAD_EMAIL_FROM`.
Text to approve: see `confirmationEmail()` in `api/lead.js`. It states: name, title, NMLS #422150, company NMLS #1708856,
"not a loan application and not a commitment to lend", the phone number, and Equal Housing Opportunity.

## Pages, claims and placeholders
(Added in Phase 5.)
