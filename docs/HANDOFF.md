# Central Island Home — Cross-Agent Handoff

How work passes between Claude (cloud, local and Duet), Antigravity and Codex on `thejonathon/guesty-website`. The short rules every tool loads are in [AGENTS.md](../AGENTS.md).

## How it works

Nothing passes between the tools automatically. Each one pushes its work and a note to GitHub, and Jonathon tells the next tool to pick it up.

| Step | Who | What happens |
|---|---|---|
| 1. Claim | Tool A | Branches from `origin/main`, makes a first commit, and opens a draft pull request. |
| 2. Work | Tool A | Is the only tool changing that branch. |
| 3. Hand over | Tool A | Pushes everything and updates the `## Handoff` note in the pull request description. |
| 4. Switch | Jonathon | Pastes the sentence below into Tool B. |
| 5. Pick up | Tool B | Checks out the branch, reads the note, runs `npm run verify`, then changes `Working now` to its own name. |
| 6. Finish | Tool B | Marks the pull request ready. Jonathon reviews the preview and decides whether to merge. |

Sentence for Jonathon to paste, with the real number:

```
Pick up pull request #NUMBER in thejonathon/guesty-website. Follow the handoff steps in AGENTS.md.
```

## Handoff note

Copy this into the pull request description:

```markdown
## Handoff
- Working now: Claude | Antigravity | Codex | nobody
- Next: Claude | Antigravity | Codex | Jonathon, and the one thing to do
- Changed:
- Tested: what was run and the result, and what was not tested
- Left to do:
- Risks or open questions:
```

## Which tool for what

**Assumption, not yet confirmed by Jonathon.** Any tool can do any task. This is only a default.

| Tool | Default work |
|---|---|
| Claude | Planning, research, documentation, site audits, and changes made while Jonathon is away from the computer |
| Antigravity | Visual and layout work on Jonathon's computer, checked in a browser |
| Codex | Small, clearly described fixes, and a second review of another tool's pull request |

## When something is off

| Situation | What to do |
|---|---|
| The note and the code disagree | Trust the code, then correct the note. |
| A tool stopped without a note | Read the commits and the diff, write the missing note, then continue. |
| Two tools changed the same thing | Stop. Jonathon picks one pull request to keep. |
| The tool cannot edit pull requests | Put the same note in the last commit message and push. |
| The work has no pull request, such as a Guesty setting | Add a short entry to the log below. |
| A tool does not seem to know these rules | Pull the latest `main` and start a new session. |

## Why it works this way

Proposed 2027-01-01, accepted when its pull request merges.

- **Reason:** The steps were only in `CLAUDE.md` and `GEMINI.md`, which Codex does not read. A log entry on an unmerged branch was also invisible to the other tools, and entries added on two branches conflicted (pull requests 12 and 13).
- **Not chosen:** A log entry for every pull request (conflicts), or an automated handoff (more to maintain than one pasted sentence).
- **Tradeoff:** Jonathon starts each switch by hand, and the notes live on GitHub rather than in a file.

Sessions on Jonathon's computer can still add to `D:\Development\_context\HANDOFF.md`, but the other tools cannot rely on it.

## Open items
- **Guesty Admin — Booking website header logo:** Upload one of the transparent wide PNGs (`output/logos/central-island-home-logo-{a,b,c}-wide.png`, generated locally, gitignored) under **Channels → Booking website → `⋮` → Edit Booking Website → General settings → Upload your company's logo**, then **Save**. (Guesty's booking website logo is separate from the Account company logo and requires PNG; the old SVG returns HTTP 404.)
- **Guesty Admin — Listing facts sync:** Update max guests `8 → 6`, remove `"2 Air mattresss"`, and align pet policy to **up to 2 dogs, any size** (Jonathon, 2026-12-29; `centralislandhome.com` updated on `fix/pet-policy-two-dogs`). Check Vrbo and Airbnb show the same after the Guesty change.
- **Scheduled `/site-audit`:** Add the weekly read-only `/site-audit` Scheduled Task in Claude Duet `#centralislandhomecom` (or Claude Code Scheduled) targeting `thejonathon/guesty-website` (`main`).
- **Optional WSL `gh` auth:** Grant **Pull requests: Read & write** and **Contents: Read & write** on `thejonathon/guesty-website` to the WSL fine-grained PAT if WSL agents need to open PRs directly (Windows `gh` CLI is already authenticated).

## Log (newest first)

Only for work that has no pull request. Entries before 2027 also cover pull requests.

- **2026-12-31 | Claude Duet | `fix/pet-policy-two-dogs`:** Pet policy copy changed from one dog under 20 lb to up to two dogs of any size (Jonathon, 2026-12-29) on the pet guide (meta + intro + policy card), location page "With your dog" card, FAQ answer and `/site-audit` checklist. Guest limit already reads six everywhere; no change. Pet fee stays "Guesty shows the fee", no amount. **Next:** Jonathon merges; Guesty listing still needs 6 guests and the two-dog rule (open item above). PR #12 also says "1 dog under 20 lb" in `TODO.md` T4 and `docs/knowledge-base.md`; fix there before or after merge.

- **2026-12-21 | Antigravity | `chore/cross-agent-handoff`:** Added this in-repo `docs/HANDOFF.md`, created repo-level `GEMINI.md` (`@AGENTS.md` + handoff protocol), and added the Cross-Agent Handoff section to `CLAUDE.md` so Antigravity, local Claude Code, Claude Code Cloud, and Claude Duet share one handoff trail. Prior verified work on `2026-12-21`: generated 3 pure-vector SVGs + 3 transparent `3×` retina wide PNGs (`192px` tall) in gitignored `output/logos/`; granted the `@thejonathon` Claude GitHub App access to `thejonathon/guesty-website`; created & pinned the `Central Island Home` Claude Code Project (`https://claude.ai/code/project/chan_012crW6Y175rCSsdgcfwCGnY`). **Next:** Jonathon reviews & merges this PR, finishes the Guesty Admin updates above, and adds the weekly `/site-audit` task.

- **2026-12-20 | Antigravity | PR #9 (`8243a55`) & PR #8 (`2944b2c`):** Merged PR #8 (Claude Code, Antigravity, and scheduled-task config: `CLAUDE.md`, `.claude/settings.json`, `.claude/commands/site-audit.md`, trimmed `.mcp.json` and `.gitignore`). Ran read-only `/site-audit` dry run against `centralislandhome.com` and `jtaylormade.guestybookings.com`. Merged PR #9 fixing the `/faq/` Guesty terms link (`/en/terms`), `/guide/` `setupScrollReveal();` copy leak, `body.page-sea` dark-background override against Guesty's `search-bar-production.css` (keeping `html` transparent so WebGL sea stage stays visible; verified `15/15` checks `axe: 0` + ocean visible at 390/768/1440), and `.claude/commands/site-audit.md`.
