# Requirements

What the site must do. Agent working rules are in [AGENTS.md](../AGENTS.md).

## Guests
| ID | Requirement | Status on 2026-12-22 |
|---|---|---|
| R1 | Search dates from our site and continue to Guesty to book | In the code. Live check pending (T8) |
| R2 | Reach Guesty by a plain link if the widget fails | In the code. Live check pending (T8) |
| R3 | See the same guest limit, beds and pet rules everywhere | Not met (T4) |
| R4 | Send the host a message that arrives | Met by the email link on `/contact/` |
| R5 | Use every page on phone, tablet and desktop, with no serious accessibility failures | Partly checked (T11) |

## Owner
| ID | Requirement | Status on 2026-12-22 |
|---|---|---|
| R6 | See how many visitors click through to book | Google Analytics is live. Booking-click events not confirmed (T5) |
| R7 | Approve every production change | Followed by convention, not enforced (T10) |
| R8 | Restore an earlier version | Documented in [recovery.md](recovery.md) |

## Limits
- Guesty stays responsible for availability, pricing, terms, payment and reservations.
- Only photos listed in `src/content.mjs` may be used. The exact address is never published.
- No Booking Engine API subscription. See [decisions](decisions.md).
