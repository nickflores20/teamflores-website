# Photo shot list

Ten photos of Nick Flores and the Henderson office that anyone can take on a phone. Real people and real places only. Nothing here is on the site yet: every slot stays
off (`VITE_PHOTO_SLOTS` unset) until a real file arrives. Save originals at full size; the site build resizes them.

General rules for all ten:
- Phone held level, at chest height, in landscape unless a shot says portrait. Tap the screen to set focus on the main subject.
- Use the back camera, not the front one. Wipe the lens first.
- Shoot near a window, or outside in the hour after sunrise or before sunset. Never use the flash.
- Do not edit faces, bodies or backgrounds. No filters. A little cropping is fine.
- Anyone who is recognizable needs to say yes first (see "Permission" on each shot). Keep the yes in writing.
- No client documents, screens with client names, license plates or house numbers in any frame.

| # | Photo | Framing | Light | Avoid | Who must give permission |
| --- | --- | --- | --- | --- | --- |
| 1 | Nick at his desk | Waist up, desk and one window behind, Nick looking at the camera, portrait or landscape | Window light from the side, no overhead glare | Papers or screens with client details, messy cables, a bright window behind him | Nick |
| 2 | Nick on a call | Over-the-shoulder or side view, phone to his ear, a small smile, hands visible | Same window light | Showing a name or number on the screen, a staged "headset" pose | Nick |
| 3 | The office exterior | Wide shot from across the parking lot showing the entrance and the suite door, straight on | Overcast or early morning, shadows soft | Cars with readable plates, other tenants' signs filling the frame | The building owner or manager, if they ask; Nick for the suite |
| 4 | The office doorway and sign | Close shot of the door with the suite number and company name, straight on, level | Even daylight | Glare on glass, a crooked angle | The building owner or manager, if they ask |
| 5 | Handshake with a client | Hands and shoulders only, or both faces if the client agrees, in front of the office or a table | Soft daylight | Any paperwork showing, a staged "keys" prop | Written permission from the client, and SunnyHill compliance |
| 6 | A client signing day | Over-the-shoulder at a table, pen and a closed folder, no readable pages | Window light | Visible numbers, names, signatures | Written permission from the client, and SunnyHill compliance |
| 7 | A Henderson street | Wide, at eye level, a quiet residential or main street in daytime, no people close up | Golden hour, low sun from behind or to the side | Brand logos, house numbers, license plates, anything that identifies a specific home | None for public streets; avoid private driveways |
| 8 | A front door | A real client's front door, straight on, closed, plain | Even daylight | House number, the address, a "sold" sign unless it is a real listing partner and they agree | The homeowner, in writing |
| 9 | Nick meeting a real estate agent | Two people at a table, coffee cups, a closed laptop, landscape | Window light | Showing listings or client names on screen | The agent, in writing |
| 10 | Nick, a second headshot | Portrait, chest up, plain wall or the office, shot at eye level from about two meters away | Soft window light on his face, no hard shadow | A busy background, a tilted head, a forced smile | Nick |

Priority if only a few get shot: 10 (a sharper headshot replaces the 336 px one), then 3, then 1.

For a "sold" sign: only if the sign belongs to a real listing partner, the home is a real closing, and both the partner and the homeowner agree in writing. Otherwise skip it.

## How these replace the stock photos

The stock photos on the site (see ASSETS.md, rows marked STOCK PEOPLE for the ones with people) are stand-ins. The Pexels license gives no model releases, so the people in them are shown as lifestyle images only: never next to a review, never in Meet Nick, never called clients, never given a name or a story. When a real photo from this list arrives, it goes in its slot and the stock photo comes out. The swap list is `src/config/hero-photos.js` (hero) and `src/noir/stock.jsx` (page headers).

Order to shoot them, for the most visible gain: 10 (headshot, replaces the 336 px one), 1, 3, 2, 9, 4, 7. Items 5, 6 and 8 need written permission from a client, so leave them until a real closing offers one.
