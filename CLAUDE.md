@AGENTS.md

## Claude Code & Scheduled Tasks Reference

- **Repository:** `thejonathon/guesty-website` (`main` is production)
- **Live site:** `https://centralislandhome.com`
- **Booking engine (Guesty):** `https://jtaylormade.guestybookings.com` (property: `/en/properties/6752a56cfde24c00118255ec`)
- **Cloud environment setup:** `.agents/environment.json` runs `npm ci --no-audit --no-fund && npx playwright install chromium`.

### Architecture
- Static Node.js site generator (`build.mjs` → `dist/`) hosted on Vercel.
- Source files live in `src/`:
  - `src/content.mjs` — site metadata, approved photo list, and page copy
  - `src/templates.mjs` — HTML templates for all routes
  - `src/styles.css` — styling
  - `src/main.js` — gallery rail, Guesty search widget loader, analytics events, contact form
  - `src/ocean.js` — WebGL ocean canvas
- No backend or database: Guesty owns availability, pricing, terms, payment, and reservation completion.

### Key Commands
- `npm run verify` — builds `dist/` and validates all routes, metadata, and responsive images (`build.mjs` + `scripts/check-site.mjs`).
- `npm run audit:browser` — runs Playwright + Axe audit against `BASE_URL` (defaults to `http://localhost:3000`).
- `npm start` — serves `dist/` locally on port `3000`.

### Scheduled tasks and cloud sessions
- The rules and handoff steps in `AGENTS.md` apply here too.
- Use `/site-audit` (`.claude/commands/site-audit.md`) for recurring health and handoff audits.
- Cloud sessions cannot read files on Jonathon's computer. Anything they need must be pushed to GitHub.
