# Decisions

Newest first. Add an entry when a choice would otherwise be questioned again. Entries marked *recorded later* were written on 2026-12-22 from the repository and earlier notes.

## 2027-01-01: Hand work over through the pull request (PR #14)
- **Status:** Accepted by Jonathon. Which tool does which work is still an assumption.
- **Why:** Codex reads only `AGENTS.md`, and log entries on unmerged branches were invisible to other tools and caused conflicts.
- **Tradeoff:** Jonathon starts each switch by hand. Steps and options not chosen are in [HANDOFF.md](HANDOFF.md).

## 2026-12-22: Replace the contact form with an email link
- **Status:** Accepted by Jonathon.
- **Why:** The form reported success but only stored messages in the visitor's browser. An email link needs no backend or new account.
- **Options not chosen:** A form service that emails each message, or saving to the Neon database.
- **Tradeoff:** Guests need a working email account, and there is no record on our side beyond the inbox.
- **Revisit when:** Inquiries are frequent enough to justify a form service.

## 2026-12-22: Keep one backlog in `TODO.md`
- **Status:** Proposed, accepted when its PR merges.
- **Why:** Open items were spread across the handoff log, chats and stale PRs.
- **Tradeoff:** The file needs updating by hand. GitHub Issues would add reminders and assignment, but every agent already reads the repository.

## 2026-12-21: Use Guesty's search widget, not the Booking Engine API
- **Status:** Accepted by Jonathon.
- **Why:** The API costs about $100 a month.
- **Tradeoff:** Guests search on our site but see results and pay on Guesty's site, so that site's branding matters.

## 2026-12-21: One in-repo handoff log for all agents (PR #11)
- **Status:** Replaced on 2027-01-01 by the PR #14 decision, *recorded later*.
- **Why:** Cloud sessions cannot read files on Jonathon's computer.
- **Tradeoff:** The log is public, so it cannot hold anything private.

## Static site with no backend
- **Status:** Accepted, *recorded later*. The start date is not known.
- **Why:** Guesty owns availability, pricing, terms, payment and reservations.
- **Tradeoff:** Anything that must store or send data, such as a contact form or guestbook, needs an outside service or a change to this decision.
