# Knowledge base

Facts that are easy to get wrong. Checked on 2026-12-22 unless noted.

## Where things live
| What | Where |
|---|---|
| Live site | `https://centralislandhome.com`, on Vercel project `guesty-website` |
| Booking site | `https://jtaylormade.guestybookings.com`, managed by Guesty |
| Page copy, photo list, contact email | `src/content.mjs` |
| Page layouts, FAQ and search data | `src/templates.mjs` |
| Guestbook, gallery, widget loader, tracking | `src/main.js` |

## Property facts used on the site
Three bedrooms (one king, one queen, two twin beds), two baths, six guests, up to two dogs of any size with a fee, James Island. Guesty must match (T4).

## Gotchas
- **Two logos in Guesty.** The account logo and the booking website logo are separate settings. The booking website needs a PNG.
- **Analytics.** Google Analytics is live as `G-EDRC2PY6R2` (seen in the live page on 2027-01-01). Do not create a second property. The ID comes from `GA_MEASUREMENT_ID` when the site is built, so a build without it, such as a local one, sends nothing to Google. `Book` links send `booking_cta_click`, but searches inside the Guesty widget are not tracked by our code. Vercel's script counts page views separately.
- **Cloud sessions can open the live site and the Guesty booking site** since 2027-01-01, when both were added to the cloud environment's allowed domains. Keep checks read-only.
- **The guestbook does not save anything,** by design. The page says so.
- **`npm run verify` checks page structure only.** It does not test the widget or live links.
