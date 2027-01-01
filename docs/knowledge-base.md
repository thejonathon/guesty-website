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
- **Analytics.** Vercel's script counts page views. Booking clicks are only sent when `GA_MEASUREMENT_ID` is set at build time.
- **Cloud sessions can open the live site and the Guesty booking site** since 2027-01-01, when both were added to the cloud environment's allowed domains. Keep checks read-only.
- **The guestbook does not save anything,** by design. The page says so.
- **`npm run verify` checks page structure only.** It does not test the widget or live links.
