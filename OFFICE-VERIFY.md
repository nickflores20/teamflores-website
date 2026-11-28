# Office and links to confirm

For SunnyHill Financial and Nick Flores Sr. Nothing below is published as fact until it is confirmed. The office card on the site
(`src/noir/OfficeCard.jsx`, facts in `src/config/office.js`) shows the Henderson address with notes next to each open item in dev, and the
schema leaves out the address and hours while `confirmed` is false.

## For SunnyHill Financial

1. **Is Henderson a registered branch?** SunnyHill's own contact page lists only the San Francisco office (600 California St, Suite 12-032).
   Please confirm the Henderson office is a registered branch location, list it on sunnyhillfinancial.com, and approve the wording on this site.
2. **Which application link and campaign tag?** The header "Apply now" button goes to `https://sunnyhillfinancial.secure-clix.com/` with the
   campaign tag `utm_campaign=nv-lead-gen` (it is in `src/config/site.js` as `APPLY_URL`, unchanged). The tag reads Nevada-only, but the site
   serves every state where Nick is licensed. Nick's Zillow profile lists a different link (`sunnyhillfinancial.pos.yoursonar.com`). Please say
   which link and which tag to use for all states.
3. **Name, address and phone must match everywhere:** this site, NMLS, Zillow and any future Google Business Profile.

## For Nick Flores Sr.

1. **The address details.** 871 Coronado Center Drive, Suite 200, Henderson, NV 89052 is a multi-tenant office building. Please confirm the suite,
   the office number (the old site said Office 230; the map listing shows Suite 200 only), the floor, the signage visitors will see, and parking.
2. **Hours.** The site shows "Monday to Friday, 9am to 6pm Pacific", taken from the old site. Confirm or correct.
3. **By appointment?** Say whether visits are by appointment only. The note only shows once that is set.
4. **Zillow.** Nick's Zillow lender profile lists a Reno address (3773 Baker Lane, Suite 9, Reno, NV 89509). It must be updated to match the
   Henderson office.
5. **Name.** The first site used "Nick Flores Sr."; this site uses "Nick Flores". Confirm which to show.

## Decision (2026-11-28)

The owner decided to show the Henderson office as Nick's local office and to use it in the LocalBusiness schema now, with SunnyHill's San
Francisco main office as the parent company. The address is one value, `OFFICE_ADDRESS` in `src/config/office.js`. **VERIFY BEFORE LAUNCH:
confirm Henderson is a registered SunnyHill branch on NMLS.** If it is not, set `OFFICE_ADDRESS` to `null` and the address leaves every page,
the footer and the schema. The hours stay out of the schema until Nick confirms them.
