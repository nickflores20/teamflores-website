# How to turn a state on

The license map on the home page and on `/where-we-lend` shades a state **only** when its row in `src/content/states.js` has
`verified: true`. Nothing is verified today, so the whole map is gray and the list under it says so. Nobody (including me)
should set `verified: true` from memory or from the old notes in that file. A person has to read the official record.

NMLS Consumer Access sits behind a CAPTCHA and its terms forbid copying its data with automated tools, so this step is done by hand.

## Steps, for each state

1. Open https://www.nmlsconsumeraccess.org in a normal browser and pass the CAPTCHA.
2. **Nick's licenses:** choose "Individual", search by NMLS ID **422150**, open the record, and go to the licenses / registrations
   list. **SunnyHill's licenses:** choose "Company", search by NMLS ID **1708856**, and open its list the same way.
3. In each list, find the state. Write down exactly what the record shows: license type, license number, status (for example
   Approved), and the regulator's name. Only a status the record shows as active counts.
4. Open `src/content/states.js` and find the row for that state and scope (`individual` is Nick, `company` is SunnyHill).
   If a state has no row, copy a row of the same scope and change `state`, `name`.
5. Fill in the row from the record (not from the old notes):
   - `licenseNumber`: the number as shown
   - `licenseType`: the type as shown
   - `status`: the status as shown
   - `regulator` and `regulatorLink`: the state regulator's name and its official page, if you have it
   - `verified: true`
   - `note`: the date you checked and your initials
6. Run `npm run build`. The map shades that state, the list under the map gets a line for it, `/where-we-lend` and
   `/disclosures-and-licenses` list it, and a page `/<state>-mortgage-loan-officer` is built for it.
7. Check Texas separately: Texas needs the complaint notice (7 TAC 80.200(b)). Paste the approved text into the page before
   Texas is turned on. See the COMPLIANCE items in `VERIFY-LIST.md`.
8. When every row is done, run `node scripts/list-verify.mjs` to refresh `VERIFY-LIST.md`.

## Rules

- A state you cannot find in the record stays `verified: false`. Do not delete the row.
- Numbers that equal the company NMLS ID (for example in Georgia or Maryland) are suspicious. Check them against the record.
- The old note "CA-DBO 422150" is only Nick's NMLS ID. It is not a California license number.
- If a license has lapsed or is pending, leave the state off.
- To turn a state off, set `verified: false`. The map and lists update from the same file.

## Where the map comes from

`node scripts/build-us-map.mjs` redraws the map shapes from `us-atlas` (ISC license, U.S. Census Bureau boundaries) with `d3-geo`.
Both are used only when that script runs. The shapes are saved in `src/content/us-map.generated.js`, so the browser loads no map library.
