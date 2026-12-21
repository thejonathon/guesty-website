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

### Guardrails for Scheduled Tasks / Cloud Routines
- Always create a feature branch off `main` and open a Pull Request for code changes. Never push directly to `main`, never force-push, and never deploy to production without explicit user approval.
- Never commit `dist/`, `.env*`, `.vercel/`, `.claude/settings.local.json`, or personal local files.
- Keep live checks against `https://centralislandhome.com` and `https://jtaylormade.guestybookings.com` strictly read-only — never submit booking forms or modify live Guesty data.
- Use `/site-audit` (`.claude/commands/site-audit.md`) for recurring health and handoff audits.

### Cross-Agent Handoff (Antigravity ↔ Claude Code)
- **Start:** Read `docs/HANDOFF.md`, run `git fetch origin && git log -n 5 --oneline`, and check open PRs (`gh pr list --state open`) so you see work from Antigravity, local Claude Code, Claude Code Cloud (`Central Island Home`), and Claude Duet (`#centralislandhomecom`). If running locally, also read `D:\Development\_context\HANDOFF.md` (`/mnt/d/Development/_context/HANDOFF.md`).
- **End:** Prepend a short, verified entry (newest first: date, agent, branch/PR, what changed, what's left, next agent) to `docs/HANDOFF.md` on your feature branch / PR description. If running locally, also append to `D:\Development\_context\HANDOFF.md`.
- **Hygiene:** Never write secrets, API keys, tokens, `.env*` values, or personal local files into `docs/HANDOFF.md`.
