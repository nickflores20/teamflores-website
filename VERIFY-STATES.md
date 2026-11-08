# How to verify the states

The map, the lists and the state pages come from one file: `src/content/states.js`.

## Where things stand

- The owner gave the lists. They are marked `status: 'owner-confirmed'` (`ownerConfirmed: true`, `verified: false`).
  - **Nick Flores (NMLS 422150), 10 states:** AZ, CA, FL, NV, OR, TN, TX, UT, VA, WA.
  - **SunnyHill Financial (NMLS 1708856), 26 jurisdictions:** AL, AZ, CA, CO, DC, FL, GA, ID, IL, IN, IA, LA, MD, MI, MN, NV, NC, OH, OR, PA, TN, TX, UT, VA, WA, WI.
  - **Washington** was added by the owner for the mockup. It carries a `[[VERIFY NICK WA]]` note. Confirm Nick holds a Washington license before launch.
- In **mock mode** (the default, see `MOCKUP-MODE.md`) an owner-confirmed state counts as licensed, so the map is lit. With mock mode off,
  only `verified: true` rows count, and the map goes gray until a person verifies each state.
- License numbers are not shown anywhere. Each is still a `[[VERIFY]]`.
- No copy contains a state count. Counts come from this file.

## Look up each state (a person does this, by hand)

NMLS Consumer Access sits behind a CAPTCHA and its terms forbid copying its data with automated tools.

1. Open https://www.nmlsconsumeraccess.org in a normal browser and pass the CAPTCHA.
2. **Nick:** choose "Individual", search NMLS ID **422150**, open the record, and go to the state licenses / registrations list.
3. **SunnyHill:** choose "Company", search NMLS ID **1708856**, and open its list the same way.
4. For each state, write down exactly what the record shows: license type, license number, status (it must show an active status such as
   Approved), and the regulator.
5. In `src/content/states.js`, find the row for that state and scope (`individual` is Nick, `company` is SunnyHill) and set:
   `licenseNumber` (as shown), `licenseType` (as shown), `status` (as shown), `regulator` and `regulatorLink` if you have them, and
   `verified: true`. Put the date you checked and your initials in `note`. Do not use the numbers in `legacyNote`: they are old and unverified.
6. A state the record does not show stays `verified: false`. Do not delete the row. If a state the owner listed is **not** in the record, remove
   it from the `NICK` or `COMPANY` list at the top of the file, and tell the owner.
7. Run `npm run build`. The map, the lists, `/where-we-lend`, `/disclosures-and-licenses` and `/states/<state>` update.
8. Texas needs the complaint notice (7 TAC 80.200(b)). Paste the approved text into the Texas state page and the disclosures page.
9. When every row is done, run `npm run verify:list` to refresh `VERIFY-LIST.md`.

## Rules

- A license that has lapsed or is pending does not count. Leave the state off.
- Numbers that equal or contain the company NMLS ID (Georgia, Maryland, Idaho, Minnesota, Washington, DC in the old notes) are suspicious.
  Check them against the record.
- To turn a state off, set `verified: false` (and take it out of the lists if the owner no longer confirms it).

## Where the map comes from

`node scripts/build-us-map.mjs` redraws the shapes from `us-atlas` (ISC license, U.S. Census Bureau boundaries) with `d3-geo`. Both are used only
when that script runs. The shapes are saved in `src/content/us-map.generated.js`, so the browser loads no map library.
