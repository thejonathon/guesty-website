@AGENTS.md

## Antigravity / Gemini Reference

- **Repository:** `thejonathon/guesty-website` (`main` is production)
- **Live site:** `https://centralislandhome.com`
- **Booking engine (Guesty):** `https://jtaylormade.guestybookings.com` (property: `/en/properties/6752a56cfde24c00118255ec`)
- **Claude Code Cloud project:** `Central Island Home` (`https://claude.ai/code/project/chan_012crW6Y175rCSsdgcfwCGnY`)
- **Claude Duet channel:** `Websites → #centralislandhomecom`

### Key Commands
- `npm run verify` — builds `dist/` and validates all routes, metadata, and responsive images (`build.mjs` + `scripts/check-site.mjs`).
- `npm run audit:browser` — runs Playwright + Axe audit against `BASE_URL` (defaults to `http://localhost:3000`).
- `/site-audit` (`.claude/commands/site-audit.md`) — read-only live + Guesty handoff audit checklist.

The rules and handoff steps are in `AGENTS.md`, which Antigravity loads on its own.
