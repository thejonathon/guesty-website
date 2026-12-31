Run a read-only IT audit of Central Island Home (`https://centralislandhome.com`) and its Guesty booking handoff (`https://jtaylormade.guestybookings.com`).

## Rules
- Stay strictly read-only: do **not** edit `main`, do **not** push or deploy, and do **not** submit any Guesty booking or contact forms.
- Follow all rules in `AGENTS.md` and `CLAUDE.md`.

## Checklist
1. **Local build verification:** Run `npm run verify` and confirm all routes and responsive images pass.
2. **Live site routes (`https://centralislandhome.com`):**
   - Fetch `https://centralislandhome.com/sitemap.xml` and check every route (plus `/guide/` and `/contact/`) at desktop (`1440x1000`), tablet (`768x1024`), and mobile (`390x844`).
   - Report any non-200 HTTP status, broken images (`naturalWidth === 0`), horizontal overflow, JS `pageerror` or console errors, failed network requests, and serious/critical Axe accessibility violations (excluding `#search-widget_IO312PWQ` and `.calendar-frame`).
   - On `/gallery/`, scroll the horizontal photo rail (or `HEAD`-check offscreen `loading="lazy"` images) so un-scrolled rail images are not falsely reported as broken.
   - Confirm `/_vercel/insights/script.js` returns HTTP 200, verify `#search-widget_IO312PWQ` loads on `#booking` (`.calendar-frame` is legacy/optional), and confirm `body.page-sea` keeps its dark background (`rgb(3, 47, 61)`) with zero serious/critical Axe contrast violations even after scrolling to `#booking`.
3. **Guesty handoff (`https://jtaylormade.guestybookings.com`):**
   - Inspect `/en/properties?minOccupancy=1&adults=1`, `/en/properties/6752a56cfde24c00118255ec`, and `/en/terms`.
   - Confirm the `/faq/` reservation terms link resolves to `/en/terms` (no soft 404).
   - Verify the header logo (`Logo of the website | Home`) loads with HTTP 200 and `naturalWidth > 0`.
   - Flag any broken assets, 404 pages, or fact/policy mismatches (3 bedrooms, 2 baths, sleeps 6, up to 2 dogs of any size, no air mattress) between `centralislandhome.com` and Guesty.
4. **Report:** Output a concise, severity-ordered summary (**P0 Critical**, **P1 High**, **P2 Medium**, **Verified Passing**) split into **Guesty Admin actions** vs **Repository code fixes**.
