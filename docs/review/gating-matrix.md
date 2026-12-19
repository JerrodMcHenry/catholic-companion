# Proposed private-beta gating matrix (F4A, 2026-11-30)

**This is a proposal for the owner. Nothing here is implemented, and no release blocker is closed.**

**Access control comes first.** A private beta needs real access control (for example Cloudflare Access, release item P0-6), before any content decision matters. `noindex`, hidden navigation and unlinked pages are **not** access control: anyone with an address can open such a page, and every page here is reachable by search.

**Item IDs** refer to `docs/review/register.md`.

## A. Content requiring qualified approval before beta exposure (beta-blocking)

| Area | Items | Why | Interim if not yet approved |
|---|---|---|---|
| Search crisis support (two levels), wish-to-die wording (F3D closeout) and hardship mappings | 7.12 (P0), 7.13, 7.14, 7.1–7.4, P0-8 (8.1) | People in crisis may use search; keyword detection can miss wordings | **Required before any beta;** no interim. Any unresolved crisis-support concern is a private-beta blocker |
| Faith & Life guidance, grief, anxiety, money worries | 7.x, 1.4 | Distressed readers | **Required;** or exclude Faith & Life from the beta (not recommended) |
| Confession, mortal sin, returning, scrupulosity | 1.1, 1.3, 1.10, 7.x scrupulosity items | Scrupulosity and despair | Required |
| Saints: illness and death; young martyrs | 1.8, 1.9, 7.7, 8.8 | Children and grieving readers | Required, or temporarily restrict the affected profiles and keep young martyrs off Today (already the rule) |
| Spiritual Warfare section and protection prayers | 9.1, 9.2, 9.6 | Fear, superstition, mental-health confusion | **Restrict the section** until reviewed |
| Abuse and safeguarding wording | 8.1–8.3, 8.6, 8.7 | Children and abuse survivors | Required |
| Cristero conflict (José Sánchez del Río) | 6.2 | A complex civil war, involving a young martyr | Restrict that profile until reviewed |

## B. Content suitable for a beta after the applicable review, or as clearly labelled unreviewed material

- **Teaching topics, Discover, Journey to Catholicism and OCIA companion, Prayer Companion, Today, the calendar, Bible Study, Novenas and Devotions, journeys, the Examination of Conscience.**
  - Items marked "If … is in the beta" (Prayer Companion, Bible Study, Today and the homepage card, the calendar) must be reviewed first if those features are included.
  - Otherwise they may be shown to invited testers with the existing labels: provisional calendar years, "not reviewed by a liturgist", "written for Catholic Companion and not yet reviewed", and "confirmation pending" on the five Lectionary-table reading sets.
- **The beta welcome message** must say plainly that the content is unreviewed (as already planned in `docs/beta-testing-plan.md`).

## C. Content that could be temporarily restricted (owner's choice)

| Content | Reason | Note |
|---|---|---|
| Spiritual Warfare section | Section A | Restricting it is a scope decision; the tab remains a deferred P3 testing question |
| Advanced Catholic Studies (216 lessons) | 45 academic items, none reviewed; large | Keep it, labelled "first edition awaiting academic review", or exclude it from the beta |
| Affected saint profiles | 1.8, 1.9, 6.2, 7.7, 8.8 | Restricting needs an implementation step, which is not done |

## D. Content that stays held (unchanged)

- **72 held recordings** (`docs/evidence/held-recordings.json`): not linked, searchable or savable (`check:held`).
- **The children's and teenagers' examinations** (8.9): not linked, searchable or savable.

## E. Features requiring human accessibility testing before public release

| Feature | Review items | Note |
|---|---|---|
| Whole site | 12.1, P0-5 | VoiceOver, TalkBack, keyboard, real zoom |
| Today and the calendar | 12.4, 12.6 | — |
| Prayer Companion | 12.5 | — |
| Examination | 12.7 | — |
| Bible Study | 12.8 | — |
| Novenas | 12.9 | — |
| Journeys | 12.10 | — |
| F3B changes | 12.11 | The Today menu, disclosures, the Start here card and the search support line |

These can be tested **during** the beta (tasks in `docs/beta-testing-plan.md`). They block public release, not the beta.

## F. Unresolved permissions that prevent distribution

**Private beta:** none of the rows in `docs/permissions-inventory.md` "F4A reconciliation" is marked as blocking a beta held behind real access control. Inviting 10–15 people is a low-distribution use, but whether it is acceptable is the owner's decision, after advice.

**Public release:** rows 1 (NABRE paraphrase spot-check), 3 (ICEL), 4 (LEV and Compendium), 6 (post-1929 translations), 8 (contemporary authors), 9 (Sheen), 14 (the displayed "Public domain" labels) and 16 (ODbL compliance) must be resolved, or the material linked only or removed. Row 10 (Ripperger) now meets that condition: since Spiritual Warfare Phase 6B (2026-12-18) his work is linked only, and the owner accepted this on 2026-12-19 (Phase 8B, D3) for the reproduction requirement alone; it is not a review of the linked material. Row 15 (other traditions' texts) is recommended.

## G. Summary for the owner

| Stage | Required |
|---|---|
| **Private beta** | Real access control (P0-6); the privacy notice (P0-4); every Section A item reviewed, or its content restricted; P0-8 sign-off; the beta welcome message stating that the content is unreviewed; the held content stays held |
| **Public release** | Every P0 review item (108), the permissions rows above, human accessibility testing (P0-5), the multimedia review (P0-9), the parish data pipeline (P0-7) and every other release blocker in `docs/release-readiness.md` |

## H. Proposed minimal private-beta scope (F4B, 2026-12-01; for the owner's approval; nothing implemented)

**Principle:** access control, disclaimers and "first edition" or "not yet reviewed" labels do **not** substitute for required qualified review or for copyright permissions. They only limit who sees the content and tell readers its status. The release stages are defined in `docs/hosting-and-preview-plan.md` §1. The smallest responsible beta is the core formation and daily-prayer experience, for **10–15 invited testers**, behind real access control, after the safety reviews.

### Reviewed before anyone has access (no interim)

| Area | Items |
|---|---|
| Crisis support in search and Faith & Life | 7.1–7.4, 7.6–7.9, **7.12, 7.13, 7.14** (clinical; 7.13 raised to P0-beta by the owner, F5A); 8.1–8.3, 8.6–8.9 (safeguarding; 8.1 is P0-8) |
| Confession, returning after serious sin, grief, the Examination | 1.1, 1.3, 1.4, 1.10 (priest) |
| Release operations | Real access control (P0-6) and the privacy notice (P0-4). These are operations, not reviews, and are both required |

### Corrected before access

Every correction the reviews above require, made exactly as written and re-reviewed where `feedback-process.md` §4 requires it. Safety-critical items are always re-reviewed.

### Restricted for the beta (unless reviewed in time); restriction is a future implementation step needing approval

| Content | Items | Why |
|---|---|---|
| Spiritual Warfare section | 9.1, 9.2, 9.6 | Fear, superstition and confusion with mental health. **Restricting it affects the tab bar**, which is a navigation change needing a separate approval |
| Saint profiles on illness, death, young martyrs and the Cristero war | 1.8, 1.9, 6.2 | Children and grieving readers; a contested history |
| Advanced Catholic Studies | 11.x (45 items, none blocking) | Large and unreviewed. Keep it labelled "first edition awaiting academic review", or restrict it |
| Prayer Companion, Bible Study, the calendar on Today | 2.12, 2.15, 4.6, 6.9, 10.11, 10.12, 12.4 (conditional) | Review them, or restrict them, if included |

### Withheld until public release

- **Public access of any kind:** no indexing, no open links, no sharing beyond invited testers.
- **Held content stays held:** the 72 held recordings and the youth examinations.
- **Unresolved permissions:** the material in §F stays as it is for invited testers only if the owner, after advice, accepts that low-distribution use. Otherwise that material is restricted.
- **Any recommendation of recordings as reviewed:** all remain labelled "content not yet reviewed".

### Suggested beta contents

- the homepage;
- the Daily Catholic Companion;
- the Journey and OCIA Companion;
- Foundations;
- teaching topics, other than the restricted profiles;
- Faith & Life and search, both **after** workstreams 1 and 2;
- the Prayer Companion and Rosary (after 2.12 and 10.12, or labelled);
- novenas and journeys;
- the Examination (after 1.10);
- Find a Parish.

**The welcome message** says plainly that the content has not had qualified review, gives the crisis resources, and asks testers to report anything troubling. This is `docs/beta-testing-plan.md`.
