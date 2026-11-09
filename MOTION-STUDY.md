# Motion study

Run on 2026-11-09 with `scripts/motion-study.mjs`: Playwright at 1440 wide, a frame every 400 ms for 8 seconds at the top of each page and at three scroll
positions (a quarter, half and three quarters of the way down). Each run is saved as a contact sheet of 20 frames (left to right, top to bottom) in
`screenshots/motion-study/<site>-<position>.jpg`. Nothing was clicked and nothing was worked around. Ideas only: no code, text, images or branding is
copied, and no other company is named anywhere on the site.

Skipped: sofi.com (answered 403, a block, so it was not worked around) and vu.com (the connection failed with an HTTP/2 protocol error). The other nine
loaded.

## What each site does with motion

| Site | What moves by itself | What to borrow as an idea | What to avoid |
| --- | --- | --- | --- |
| apple.com (MacBook Air page) | One short entrance in the first 2 seconds (the product eases open, the background tint shifts), then the page rests completely. Later sections are scroll-linked (text color and position follow the scroll). | Spend the motion up front, finish quickly, then go calm. The page is never busy while you read. | Scroll-scrubbed sections. We removed ours on purpose. |
| stripe.com | A slow flowing ribbon of color behind the headline, and a row of partner marks drifting slowly sideways at the bottom. | A slow, edge-faded marquee is the right way to show proof, because the item size is small and the speed is low. | The animated gradient ribbon (heavy, and against our no-gradients rule). |
| mercury.com | Almost nothing: a large cinematic still photo with the headline over it. Any drift is too slight to see in 8 seconds. | One strong, calm image does the work. Stillness reads as confidence. | Nothing to avoid; it is the argument for keeping our scene slow. |
| wealthfront.com | Nothing in the first 8 seconds: a static hero with a product image. The motion is further down the page. | Restraint above the fold. | Dense claims next to motion (and any rate figure, which we may not show). |
| betterment.com | The hero swaps itself between two scenes on a timer (a photo, then a product card). | Product cards that sit on a clean field. | Auto-advancing slides. Our content never advances on its own; only illustrations loop, and every loop pauses on hover, focus and with the Pause button. |
| ramp.com | A product storyboard that plays on a loop inside one framed stage: cards assemble, a table appears, the scene is replaced by the next, with a cursor moving through it. | One stage that crossfades through scenes is exactly how a "how it works" should run. Each scene builds in a clear order. | The moving cursor, and the density. Our four scenes are simple drawings with no numbers. |
| linear.app | A staged reveal inside one dark panel: the panel fades up, then a second card slides in a second or two later. Then it holds. | Sequence inside a scene (one thing at a time) instead of everything at once. Our chat bubbles, check marks and house lines now arrive in order. | The dark, glowing look. |
| better.com | The placeholder text in the search box types through example questions on a loop, and the green background breathes very slowly. | A tiny amount of life in the main input is enough to say "ask me". Our counterpart is the state word in the headline that cycles through Nick's states, with a ring on the matching chip. | The breathing gradient (against our rules). |
| compass.com | Nothing by itself at the top: a still photo with a search box. Below it, a rail of cards the visitor moves with arrow buttons. | A rail moved by the visitor, with clear arrow buttons. Our reviews have the same two buttons. | Nothing. |

## What it taught us

1. Pages that feel premium spend their motion early and briefly, then rest. Ambient motion works when there is only one slow thing at a time.
   We already cap it at two moving things on screen, chosen by priority, and a visitor can stop all of it.
2. Slow, edge-faded marquees are for small items. A row of long review text is harder to read while it moves, so ours must be slower than the studied
   logo rows, and must stop on hover, focus and touch.
3. A looping illustration inside one stage, built in a clear order, is the most useful loop for a product that is a service. Ours does that, with no
   numbers and no cursor.
4. Auto-advancing slides, scroll-scrubbed sections, animated gradients and cursors are the four things to leave out. We have none of them.
5. A still, strong image (the Mercury and Compass pages) is not a weakness. Our hero photo drifts only 5 percent over 24 seconds, and the header video
   fades in over its poster, so the picture is never worse than a still.

## What we changed because of it

- **Reviews marquee slower:** one loop is now 110 seconds (it was 80). Long text needs a slower belt than a row of logos.
- **Header video fades in slower:** 800 ms over its poster, so it reads as the same picture coming alive, not a swap.
- **Kept as is, on purpose:** the two-moving-things limit, which is stricter than anything studied; the Pause motion button; no auto-advancing content.
- **Not adopted:** scroll-scrubbed sections, animated gradients, a moving cursor, dark glow, auto carousels.

## Biggest remaining gap

The studied pages keep the hero almost still. Ours has the headline word cycling, the photo drifting and three pieces bobbing. The two-things limit counts
the photo scene (drift and bob together) as one thing and the headline as the other, so it passes its own rule, but it is the busiest part of the site. If
it ever reads as too much, remove the bob first: it is the weakest of the three and the only one that is not in the studied pages in any form.
