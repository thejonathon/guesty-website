# To-do

The one prioritized backlog for this project. Last reviewed 2026-12-22 against `main` at `310dba2`.

- **P0** guests are affected now. **P1** affects bookings or trust. **P2** makes the site easier to run or grow.
- **Owner:** *Claude* can finish it in a pull request. *Jonathon* needs his login, a decision, or an approval.
- When an item is done, move it to **Done** with its date and PR. How the list is kept: [workflows](docs/workflows.md).
- This repository is public. Keep credentials, legal or permit matters, and guest details out of this file.

## P0

None open.

## P1

| ID | To-do | Owner | Depends on | Why, and the risk of waiting |
|---|---|---|---|---|
| T2 | Save the Guesty booking site edits (name, About us, homepage text) | Jonathon | None | Not confirmed saved. If the editor tab was closed, they need to be entered again. |
| T3 | Upload the booking site logo (PNG) and homepage photo in Guesty | Jonathon | T2, same editor | **Tracked in the "Guesty company logo upload" thread. Do not duplicate.** Guesty does not display the SVG. |
| T4 | Match the Guesty listing to the website: 6 guests, no air mattresses, up to two dogs of any size | Jonathon | None | Guesty was last seen at 8 guests. The drafted About us text already says "up to two dogs". A guest could book on the wrong terms. |
| T5 | Check that booking clicks arrive in the existing Google Analytics property (`G-EDRC2PY6R2`) | Claude checks the site, Jonathon checks the Realtime report | None | The Google tag is on the live site and page visits are arriving (2027-01-01). `booking_cta_click` events have not been confirmed, so clicks could be going uncounted. Do not create another property. |
| T7 | Close or merge PRs #2, #4 and #5 | Jonathon approves | None | See [Open pull requests](#open-pull-requests). Merging an old one could undo newer work. |
| T8 | Run `/site-audit` on the live site and the Guesty handoff | Claude | T2 to T4 for the final pass | Production was not checked in the 2026-12-22 review. Cloud sessions can open both sites since 2027-01-01. |

## P2

| ID | To-do | Owner | Depends on | Why |
|---|---|---|---|---|
| T9 | Run `npm run verify` and the browser audit on every PR | Claude | None | There is no CI. A broken build is only caught if an agent remembers to check. |
| T10 | Protect `main` on GitHub (require a PR and passing checks) | Jonathon | T9 | `main` deploys to production and is not protected. |
| T11 | Extend `scripts/browser-audit.mjs` to all 12 pages and the tablet size | Claude | None | It covers 6 pages at 2 sizes. Contact, guestbook and the four area guides are missed. |
| T12 | Schedule the weekly `/site-audit` | Claude, after Jonathon approves | T8 | No scheduled task exists in this project. It needs a setup that can reach the live sites. |
| T13 | Decide what happens to the guestbook | Jonathon, then Claude | Q2 | It is in the main menu, but notes vanish on refresh. |
| T14 | Set up Google Search Console and submit the sitemap | Jonathon | None | Needed to see whether the area guides bring in search traffic. |
| T15 | Move the booking site to `book.centralislandhome.com` and match its colors | Jonathon | T2, DNS access | Guests currently leave for a `guestybookings.com` address. |
| T16 | Set up a business email and replace the personal one on the site | Jonathon, then Claude | None | A personal address is shown on the site and in this public repository. |
| T17 | Correct the `/guide/` page | Claude | None | It describes a booking calendar iframe that is no longer in the code. |
| T18 | Confirm the site and all listings describe the space and what is shared the same way | Jonathon | None | The site's search data says "entire home". Mismatched listings lead to complaints. |
| T19 | Remove unused packages | Claude | T9 | `eslint`, `imagemin`, `lighthouse`, `postcss-preset-env`, `autoprefixer` and the Newsreader font are not used by any script. `npm audit` reports 58 issues, all in development packages. None ship to visitors. |
| T20 | Add security headers and self-host Three.js | Claude | T9 | `vercel.json` sets no headers, and the ocean loads from a public CDN. |
| T21 | Decide whether this repository should stay public, and tidy old files | Jonathon, then Claude | Q3 | It contains Guesty admin screenshots, failed-render images and 14 MB of preview artifacts. |
| T22 | Use or disconnect the Neon database | Jonathon, then Claude | Q2 | It is connected to the Vercel project, but nothing in the code uses it. Unused credentials are unneeded exposure. |
| T23 | Fix two display bugs: the bottom of letters is cut off in the Contact page heading on tablet and desktop, and the phone menu cuts off "Contact" | Claude | None | Seen in local screenshots on 2026-12-22. Both were there before the contact form was replaced. |

## Open pull requests

| PR | State | Recommendation |
|---|---|---|
| [#2 Water background on every page](https://github.com/thejonathon/guesty-website/pull/2) | Conflicts with `main` | Close. `main` already shows the sea on every page. |
| [#4 Vercel Web Analytics](https://github.com/thejonathon/guesty-website/pull/4) | Merges cleanly | Close. `main` already loads Vercel's analytics script on Vercel builds, so merging would load it twice. |
| [#5 Shared agent instructions](https://github.com/thejonathon/guesty-website/pull/5) | Conflicts with `main` | Close. PRs #8, #11 and #14 cover the shared instructions and handoff process. Its tool-selection rules can be copied over if wanted. |

## Questions for Jonathon

1. **Q2:** Should the guestbook be a real feature, or come off the menu until it is? Blocks T13.
2. **Q3:** Does this repository need to be public? Blocks T21.

## Suggested order

T2, T3 and T4 in one Guesty sitting, followed by T7, T5 and T8. Do T9 before the other code work so each later change is checked automatically.

## Done

| ID | To-do | Finished |
|---|---|---|
| T1 | Stop the contact form losing messages. Replaced with an email button. | 2026-12-22, [PR #12](https://github.com/thejonathon/guesty-website/pull/12), live once merged |
| T6 | Check that `www.centralislandhome.com` works. It redirects to the main address. | 2027-01-01, checked in [PR #12](https://github.com/thejonathon/guesty-website/pull/12) |

Work before 2026-12-22 is in the [handoff log](docs/HANDOFF.md).
