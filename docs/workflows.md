# Workflows

## Change the site
1. Pick an item from [TODO.md](../TODO.md) and read [HANDOFF.md](HANDOFF.md).
2. Branch from `main`.
3. Make the change and run `npm run verify`.
4. For visible changes, run `npm start`, then `npm run audit:browser` in a second terminal.
5. Open a PR. Vercel builds a preview for it.
6. Jonathon reviews the preview and approves. **Merging to `main` publishes to the live site.**
7. Move the item to Done and update the `## Handoff` note in the pull request. See [HANDOFF.md](HANDOFF.md).

## Keep the backlog
- Add new work to `TODO.md` with a priority, owner and dependency. Do not start a second list.
- Take the next unused ID. Never reuse or renumber IDs.
- Record lasting choices in [decisions.md](decisions.md) and lasting facts in [knowledge-base.md](knowledge-base.md).

## Change Guesty settings
Jonathon makes or approves these in the Guesty dashboard. After saving, check the public booking site, then update `src/content.mjs` if a fact changed.

## Audit the live site
Run `/site-audit`. It is read-only and needs a session that can reach both live sites.

## Roll back
Follow [recovery.md](recovery.md).
