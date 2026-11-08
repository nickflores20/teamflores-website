# Design audit (Impeccable detector, v2 redesign)

Detector: `impeccable detect --json` on the old build, then on the live pages after each fix. Critique ran inline (the
two-sub-agent form was not used).

| Page | Rule | File | Fix |
| --- | --- | --- | --- |
| all | overused-font (Instrument Sans/Serif) | src/fonts.css, scripts/fetch-fonts.mjs | Bitter + Public Sans, self-hosted, preload paths updated in src/lib/seo.js |
| all | cream-palette | src/noir/noir.css | page `#F9F8F5`, warm ink and one clay accent kept |
| home | hero-eyebrow-chip | src/noir/pages.jsx | eyebrows removed everywhere (0 on the site) |
| all | cramped-padding (Facts strip, pending notes) | Noir.jsx, noir.css | Facts strip removed, pending padding 3px 8px |
| dark bands, footer | low-contrast (clay-deep link on ink: 3.0:1) | noir.css | links on ink are paper with a clay underline |
| loan pages | line-length (90 to 100 characters) | noir.css | reading column 40rem, notes 38em |
| text blocks | straggler (one-word last lines) | noir.css | `text-wrap: pretty` |
| calculator | Google Fonts @import (EB Garamond, Nunito) | MortgageCalculator.jsx | import removed, fonts and colors on the new tokens, radii 2px, shadows removed, 44px tab buttons |
| calculator | uppercase labels, centered headings | MortgageCalculator.jsx | removed |

Left on purpose: the detector's `design-system-*` advisories on the calculator chart (green/red table figures, chart
tints) and on 15px/16px text sizes. Static `dist/*.html` scans report low contrast and black headings because they read
the HTML without the stylesheet; the live-URL scans are the real result.
