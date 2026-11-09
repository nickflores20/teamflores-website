# Stock images

## Where this stands

Nine Pexels photos are on the site (2026-11-08), chosen and downloaded by hand. Their sources are in `ASSETS.md` and `assets/stock-inbox/sources.json`.
- **Not used:** the desk photo (5520296) because a contract on it is readable and the laptop keyboard is not a US layout, and the blue dusk house (35174505), held back for the dark band (decided in the design critique).
- **Edited:** the golden-hour aerial (6794794) has its bottom 20 percent cropped off to remove a stop sign (cropped out, not blurred or painted over). The pool aerial (14869680) has its saturation lowered a little more than the shared grade.
- **Pexels License (read 2026-11-08):** free for commercial use, no attribution required, editing allowed. Not allowed: showing identifiable people in a bad light, implying a person or brand endorses us, selling unaltered copies, reselling on stock sites, using a photo in a trademark or business name. No footer credit is needed because the API was not used.

## What to download

Free-license photos from **Unsplash** and **Pexels**. Open each site's license page and read it first (https://unsplash.com/license and https://www.pexels.com/license/).
Both let you use photos on a website without asking. Do not use anything marked as restricted, and do not use a photo of a recognizable person.

Pick 6 to 10. One per slot (the file name decides where it goes). Search ideas in brackets:

| Slot (file name) | What to look for | Where it is used |
| --- | --- | --- |
| `front-door` | A closed front door, warm light [front door house] | Conventional and cash-out pages, home page "Buying" tab, nothing else |
| `suburban-house` | A warm, quiet house exterior, no sign, no people [suburban house exterior] | FHA page, "Access my equity" tab, Get started done screen |
| `desert-house` | A desert-toned home exterior, no sign, no people [desert home exterior] | Jumbo page, Las Vegas page |
| `kitchen` | A kitchen counter, daylight, no people [kitchen counter] | Refinance and rate-and-term pages, "Refinancing" tab |
| `keys` | Keys, or hands only holding keys, no faces [hands holding keys] | Down payment help page |
| `boxes` | A moving box in a bright room, no people [moving box] | First-time buyer page |
| `street` | A quiet residential street [quiet street houses] | VA pages |
| `hills` | Desert hills at golden hour, no buildings [desert hills golden hour] | Henderson page, Where we lend |

## Rules (these come from the brief)

- **No recognizable faces.** Nick is the only person shown by face. A hand holding keys is fine.
- **Never** put a stock person next to a review or call anyone a client.
- **No** casino, Las Vegas Strip or tourist images. **No** flags or military images (the VA pages use a plain street). **No** fake sold signs or company signs.
- At least **1200 px wide**. Smaller photos are refused, not enlarged.
- Do not edit the photo. The script applies one light color grade to all of them.

## How to add them

1. Save each photo as `assets/stock-inbox/<slot>.jpg` (or `.png`, `.webp`).
2. Create `assets/stock-inbox/sources.json`, one entry per photo:
   ```json
   {
     "front-door": {
       "alt": "A front door with a warm light beside it",
       "url": "https://unsplash.com/photos/...",
       "photographer": "Name shown on the photo page",
       "site": "Unsplash",
       "license": "Unsplash License",
       "date": "2026-11-08"
     }
   }
   ```
   The alt text is plain words that say what the photo shows.
3. Run `node scripts/make-stock.mjs`. It color-grades each photo the same light way (a touch less saturation, a very slight warm shift), crops a 4:1 banner and a 4:3 tile,
   writes AVIF and WebP at several widths into `public/stock/`, writes `src/content/stock.json`, and fills in the stock table in `ASSETS.md` (file, source URL, photographer, license, date).
4. Run `npm run build` and look at the pages.

Every image gets a width, a height and a `srcset`, loads lazily below the fold, and has plain alt text.

## Where each photo is used (v6)

| Slot | Where |
| --- | --- |
| hero (7710011) | Home hero (bleeds right); Buy a home header |
| front-door | Home tile "Buying"; Down payment help, VA loans, rate-and-term header |
| kitchen | Home tile "Refinancing"; Conventional, VA refinance header |
| living-room | Home tile "Access my equity"; Jumbo, cash-out header |
| keys | Home how-it-works; Get started done screen |
| countryside | FHA, Refinance header; every state page outside the Southwest |
| aerial-pools | State pages for NV, AZ, CA, TX, FL |
| aerial-golden | Where we lend header |
| boxes | First-time buyer header |
| 35174505 (dusk) | not used: it does not work on the deep green band |
Photos are never captioned as a real place, never next to reviews, never called clients. Empty slots: none of the nine; the closing-photo and office slots stay hidden unless VITE_PHOTO_SLOTS=on.

## Round 3 (2026-11-09): new photos and videos

Kept: living-room-blue (Curtis Adams 36777534), family (Alena Darmel 7642040, stock people, faces not shown), key-hand (Kindel Media 7578975, stock people; the key is stamped "KW1 USA", so it is only shown small, never above 800 px wide), kitchen-white (Curtis Adams 7601136; a small decor word "eat" on a shelf is too small to read at any size shown).

Rejected photos: Lesia Burlachenko 40356535, the farmhouse (reads Scandinavian, dark tile roof, white picket fence; out of place for U.S. buyers and not quiet enough as a background). Erik Mclean 12551268, the tree-lined road (dark, heavy moody grade, power lines and street signs).

Videos kept (two, on different pages): aerial-sunset (Vitaliy Haiduk 32258385) for the Where we lend header, aerial-hills (Gel Shawn Kamp 18275473) for the state page headers. Rejected: Midtrack 2764128 (flat-roof concrete houses that read non-U.S., dull light), Yue Zhou 5340369 (gets dark and flare-heavy, no clean 8 to 12 second window), Florian Delee apartment door (very dark, blown-out doorway, does not grade warm and bright). The two files for Vitaliy Haiduk and Florian Delee carry a different number in the file name than the page ID in the credits (13757204 and 14861582); they were matched by length (8.6 s and 17.5 s), not by name.

Files in Downloads for videos have no "pexels-" prefix (they are named by ID), so they were matched by ID or length and copied from the credits list only.
