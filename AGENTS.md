# Central Island Home agent rules

- Work on a feature branch. `main` is production and must not be rewritten or force-pushed.
- Use only the property images explicitly listed in `src/content.mjs`. Never copy the entire `photos/` directory.
- Do not invent property amenities, ratings, distances, policies, bed sizes, occupancy, or an exact address.
- Keep Guesty responsible for availability, pricing, terms, payment, and reservation completion.
- One implementation agent owns edits. Research and review agents remain read-only and return evidence to the orchestrator.
- Before presenting a preview, run `npm run verify`, test the five routes, and compare settled local and Vercel screenshots at 390x844, 768x1024, and 1440x1000.
- A Vercel preview must reference the expected branch and commit. Production requires explicit user approval.
- Recovery checks must start from a clean clone or worktree at an immutable tag and prove the site builds without ignored local files.
- Never push directly to `main` or deploy to production without Jonathon's approval. Merging to `main` publishes the live site.
- Never commit `dist/`, `output/`, `.env*`, `.vercel/`, `.claude/settings.local.json`, or personal local files.
- Keep checks of `https://centralislandhome.com` and `https://jtaylormade.guestybookings.com` read-only. Never submit booking forms or change live Guesty data.

## Project instructions

Every tool reads this file, so shared rules go here only. `CLAUDE.md` and `GEMINI.md` hold notes for one tool.

Goal: Run and improve the Central Island Home website so guests can find the home and book it through Guesty.

Before starting:
- Read `TODO.md` and the docs folder (decisions, requirements, workflows, knowledge-base) if they exist.
- State missing information, assumptions, risks and dependencies that affect the work.
- Ask focused questions when requirements are unclear.

While working:
- Prefer the simplest option that is easy to maintain. Explain the reason and the tradeoffs.
- Keep the Guesty search widget on the site. Do not propose the paid Booking Engine API unless Jonathon asks.
- The repository is public. Never put passwords, keys, guest details or private matters in it, including pull requests.
- Make changes through pull requests. Do not merge or publish without Jonathon's approval.

When finished:
- Update `TODO.md` and the relevant docs file, and record important decisions.
- Tell Jonathon in plain language what changed, what was tested and what they need to do.

When giving setup steps: name the exact box, and give the complete text to paste.

## Handoff between Claude, Antigravity and Codex

The pull request is the handoff. One task has one branch, one pull request and one tool working on it at a time. Full steps and the note to copy: [docs/HANDOFF.md](docs/HANDOFF.md).

**Start**
1. Run `git fetch origin` and read the open pull requests, including each `## Handoff` note.
2. If a pull request already covers the task, continue on its branch only when its note says `Next: <your tool>` or Jonathon tells you to. Otherwise stop and ask Jonathon.
3. If none does, branch from `origin/main` and open a draft pull request after the first commit. That shows the other tools the task is taken.

**Stop or hand over**
1. Commit and push everything. Work that exists only on one computer cannot be handed over.
2. Update the `## Handoff` note in the pull request description.
3. Give Jonathon the sentence to paste into the next tool.
