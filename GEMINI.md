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

### Guardrails
- Always work on a feature branch off `main` and open a PR. Never push directly to `main`, never force-push, and never deploy to production without explicit user approval.
- Never commit `dist/`, `output/`, `.env*`, `.vercel/`, `.claude/settings.local.json`, or personal local files.
- Keep live checks against `https://centralislandhome.com` and `https://jtaylormade.guestybookings.com` strictly read-only — never submit booking forms or modify live Guesty data.

### Cross-Agent Handoff (Antigravity ↔ Claude Code)
- **Start:** Read `docs/HANDOFF.md`, run `git fetch origin && git log -n 5 --oneline`, and check open PRs (`gh pr list --state open`) so you see work from Antigravity, local Claude Code, Claude Code Cloud (`Central Island Home`), and Claude Duet (`#centralislandhomecom`). If running locally, also read `D:\Development\_context\HANDOFF.md` (`/mnt/d/Development/_context/HANDOFF.md`).
- **End:** Prepend a short, verified entry (newest first: date, agent, branch/PR, what changed, what's left, next agent) to `docs/HANDOFF.md` on your feature branch / PR description. If running locally, also append to `D:\Development\_context\HANDOFF.md`.
- **Hygiene:** Never write secrets, API keys, tokens, `.env*` values, or personal local files into `docs/HANDOFF.md`.
