# To-do

The one prioritized backlog for this project. Last reviewed 2026-12-22 against `main` at `310dba2`.

- **P0** guests are affected now. **P1** affects bookings or trust. **P2** makes the site easier to run or grow.
- **Owner:** *Claude* can finish it in a pull request. *Jonathon* needs his login, a decision, or an approval.
- When an item is done, move it to **Done** with its date and PR. How the list is kept: [workflows](docs/workflows.md).
- This repository is public. Keep credentials, legal or permit matters, and guest details out of this file.

## P0

| ID | To-do | Owner | Depends on | Why, and the risk of waiting |
|---|---|---|---|---|
| T1 | Stop the contact form losing messages | Claude, after Jonathon picks Q1 | Q1 | Submitting shows "submitted successfully", but the message is only stored in the visitor's own browser (`src/main.js`, `saveSubmissionToDatabase`). A test submission on 2026-12-22 sent no network request. Every inquiry sent this way is lost. The `/contact/` intro also claims messages are saved to a "reservations database". |

## P1

| ID | To-do | Owner | Depends on | Why, and the risk of waiting |
|---|---|---|---|---|
| T2 | Save the Guesty booking site edits (name, About us, homepage text) | Jonathon | None | Not confirmed saved. If the editor tab was closed, they need to be entered again. |
| T3 | Upload the booking site logo (PNG) and homepage photo in Guesty | Jonathon | T2, same editor | **Tracked in the "Guesty company logo upload" thread. Do not duplicate.** Guesty does not display the SVG. |
| T4 | Match the Guesty listing to the website: 6 guests, no air mattresses, 1 dog under 20 lb | Jonathon | None | Guesty was last seen at 8 guests. The drafted About us text says "up to two dogs" and needs the same fix. A guest could book on the wrong terms. |
| T5 | Turn on booking-click tracking | Jonathon creates the GA4 property, Claude verifies | GA4 measurement ID | `GA_MEASUREMENT_ID` is not among the Vercel project's variables. Without it, `trackAnalyticsEvent` sends nothing, so "Book" clicks are not counted. |
| T6 | Check that `www.centralislandhome.com` works | Claude checks from Jonathon's computer, Jonathon changes DNS if needed | None | Only the bare domain is attached to the Vercel project. The `www` address may fail. |
| T7 | Close or merge PRs #2, #4 and #5 | Jonathon approves | None | See [Open pull requests](#open-pull-requests). Merging an old one could undo newer work. |
| T8 | Run `/site-audit` on the live site and the Guesty handoff | Claude, from Jonathon's computer | T2 to T4 for the final pass | Cloud sessions cannot open either site, so production has not been checked in this review. |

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
| T22 | Use or disconnect the Neon database | Jonathon, then Claude | Q1, Q2 | It is connected to the Vercel project, but nothing in the code uses it. Unused credentials are unneeded exposure. |

## Open pull requests

| PR | State | Recommendation |
|---|---|---|
| [#2 Water background on every page](https://github.com/thejonathon/guesty-website/pull/2) | Conflicts with `main` | Close. `main` already shows the sea on every page. |
| [#4 Vercel Web Analytics](https://github.com/thejonathon/guesty-website/pull/4) | Merges cleanly | Close. `main` already loads Vercel's analytics script on Vercel builds, so merging would load it twice. |
| [#5 Shared agent instructions](https://github.com/thejonathon/guesty-website/pull/5) | Conflicts with `main` | Close. PRs #8 and #11 cover the shared instructions and handoff log. Its tool-selection rules can be copied over if wanted. |

## Questions for Jonathon

1. **Q1:** How should contact messages reach you? Blocks T1.
2. **Q2:** Should the guestbook be a real feature, or come off the menu until it is? Blocks T13.
3. **Q3:** Does this repository need to be public? Blocks T21.

## Suggested order

T1 first. Then T2, T3 and T4 in one Guesty sitting, followed by T7, T5, T6 and T8. Do T9 before the other code work so each later change is checked automatically.

## Done

Nothing yet. Work before 2026-12-22 is in the [handoff log](docs/HANDOFF.md).
