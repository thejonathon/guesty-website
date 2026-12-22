# Central Island Home — Cross-Agent Handoff

Shared handoff log for **every** agent working on `thejonathon/guesty-website`:
- **Antigravity** (Windows local)
- **Claude Code** (local WSL / VS Code)
- **Claude Code Cloud** (`Central Island Home` project: `https://claude.ai/code/project/chan_012crW6Y175rCSsdgcfwCGnY`)
- **Claude Duet** (`Websites → #centralislandhomecom`)

Cloud sessions cannot read `D:\Development\_context\HANDOFF.md`, so this in-repo file (plus GitHub branches/PRs) is the shared source of truth between local and cloud work.

## Protocol
1. **Start:** Read this file, run `git fetch origin && git log -n 5 --oneline`, and check open PRs (`gh pr list --state open`). Local sessions also read `D:\Development\_context\HANDOFF.md` (`/mnt/d/Development/_context/HANDOFF.md`).
2. **Work:** Always use a feature branch off `main`. Never push directly to `main`, never force-push, and never deploy to production without explicit user approval.
3. **End:** Prepend one short entry to the **Log** below (newest first) on your feature branch / PR: date, agent, branch/PR, what changed (verified), what's left, and who picks it up next. Local sessions also append to `D:\Development\_context\HANDOFF.md`.
4. **Never write secrets here:** No API keys, tokens, `.env*` values, credentials, or personal/untracked local files.

## Open items
Open work is tracked in [TODO.md](../TODO.md), including the Guesty updates and the weekly audit that used to be listed here.
- **Optional WSL `gh` auth:** Grant **Pull requests: Read & write** and **Contents: Read & write** on `thejonathon/guesty-website` to the WSL fine-grained PAT if WSL agents need to open PRs directly (Windows `gh` CLI is already authenticated).

## Log (newest first)

- **2026-12-22 | Claude Code Cloud | `claude/project-thread-ib8dpg`:** Added `TODO.md` (prioritized backlog) and seeded `docs/decisions.md`, `docs/requirements.md`, `docs/workflows.md` and `docs/knowledge-base.md`. Moved the open items above into `TODO.md`. Replaced the contact form, which never sent messages, with an email button (T1, chosen by Jonathon). `npm run verify` passed (12 routes). The live site was not checked, because cloud sessions cannot reach it. **Next:** Jonathon reviews and merges PR #12, then answers the questions in `TODO.md`.

- **2026-12-21 | Antigravity | `chore/cross-agent-handoff`:** Added this in-repo `docs/HANDOFF.md`, created repo-level `GEMINI.md` (`@AGENTS.md` + handoff protocol), and added the Cross-Agent Handoff section to `CLAUDE.md` so Antigravity, local Claude Code, Claude Code Cloud, and Claude Duet share one handoff trail. Prior verified work on `2026-12-21`: generated 3 pure-vector SVGs + 3 transparent `3×` retina wide PNGs (`192px` tall) in gitignored `output/logos/`; granted the `@thejonathon` Claude GitHub App access to `thejonathon/guesty-website`; created & pinned the `Central Island Home` Claude Code Project (`https://claude.ai/code/project/chan_012crW6Y175rCSsdgcfwCGnY`). **Next:** Jonathon reviews & merges this PR, finishes the Guesty Admin updates above, and adds the weekly `/site-audit` task.

- **2026-12-20 | Antigravity | PR #9 (`8243a55`) & PR #8 (`2944b2c`):** Merged PR #8 (Claude Code, Antigravity, and scheduled-task config: `CLAUDE.md`, `.claude/settings.json`, `.claude/commands/site-audit.md`, trimmed `.mcp.json` and `.gitignore`). Ran read-only `/site-audit` dry run against `centralislandhome.com` and `jtaylormade.guestybookings.com`. Merged PR #9 fixing the `/faq/` Guesty terms link (`/en/terms`), `/guide/` `setupScrollReveal();` copy leak, `body.page-sea` dark-background override against Guesty's `search-bar-production.css` (keeping `html` transparent so WebGL sea stage stays visible; verified `15/15` checks `axe: 0` + ocean visible at 390/768/1440), and `.claude/commands/site-audit.md`.
