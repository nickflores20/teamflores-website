# COMPLIANCE-REVIEW.md

Status: DRAFT, started in Phase 1. Phase 5 fills this in page by page. Nothing here is approved.

## Open to-dos (not content claims)
- [ ] **Headshot:** `brand_assets/nick.jpg` (336 x 424) is a draft placeholder only. Get the high-resolution original (1200px or wider) from Nick Sr. or SunnyHill and confirm it is Nick Sr.
- [ ] Never use Drive file `Flores_Nicholas_Headshot_Cropped.jpg` (that is Nick Jr.).
- [ ] Confirm title wording with SunnyHill compliance. The site uses "Division Director" everywhere, including schema. (SunnyHill's team page says "Outside Sales Division Director".)
- [ ] Confirm licensed states on NMLS Consumer Access for NMLS 422150. Site names NV, FL, CA, TX only.
- [ ] Texas complaint notice (7 TAC 80.200(b)): paste the approved text from sunnyhillfinancial.com.
- [ ] Confirm the Henderson office address is current before it appears anywhere (schema, footer, Google Business Profile). It is held back for now.

## Lead emails (new, needs approval)
The lead confirmation email is sent from `/api/lead` through Resend, from `LEAD_EMAIL_FROM`.
Text to approve: see `confirmationEmail()` in `api/lead.js`. It states: name, title, NMLS #422150, company NMLS #1708856,
"not a loan application and not a commitment to lend", the phone number, and Equal Housing Opportunity.

## Pages, claims and placeholders
(Added in Phase 5.)
