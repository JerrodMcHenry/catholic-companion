# Qualified review: preparation and execution plan

**F4A (2026-11-30)** prepared the review; **F4B (2026-12-01)** turned it into an execution plan.

**Nothing here is a review.** No reviewer, priest, parish, publisher or rights holder has been contacted, and nothing has been approved, sent or paid for. The owner controls all external communication. Catholic Companion is under feature freeze (`docs/feature-freeze.md`).

## What is here

| File | Use |
|---|---|
| [`register.md`](register.md), [`register.csv`](register.csv) | All 176 review items and 19 release blockers, with severity, discipline, beta and public gating, sources and qualifications. **Generated:** edit `docs/review-packages.md`, then run `npm run review:register` |
| [`packages/`](packages/) | Ten reviewer packages: scope, exact routes and files, questions, sources, limitations, effort estimate and the recording form. **Generated** |
| [`parish-review-package.md`](parish-review-package.md) | **Proposed first review:** an OCIA director and a parish priest. The OCIA Companion, its 43 subjects, *Why become Catholic?*, the rites, sacramental preparation and apologetics |
| [`feedback-process.md`](feedback-process.md) | How a review is sent, recorded and corrected, and when re-review is needed |
| [`tracker.md`](tracker.md) | The owner's coordination sheet (edit by hand) |
| [`gating-matrix.md`](gating-matrix.md) | Private-beta gating, including the proposed minimal beta scope (F4B) |
| `../permissions-inventory.md` | The rights table (19 rows) and the draft inquiries A–F (none sent) |

## Reconciled inventory (2026-12-01)

**176 review items** in 12 source packages, all "Not started":
- **28** block a private beta (7.13 raised to P0-beta in F5A), and **7** more block one if their feature is included;
- **112** block public release (7.13 included since F5A).

The items that block a beta outright are 1.1, 1.3, 1.4, 1.8–1.10; 6.2; 7.1–7.4, 7.6–7.9 and 7.12–7.14; 8.1–8.3 and 8.6–8.9; and 9.1, 9.2 and 9.6. The complete list is in `register.md`.

**19 release blockers**: P0-1 to P0-10 and P1-1 to P1-9 in `docs/release-readiness.md`. None is closed.

| Source package | Items | Block a beta |
|---|---|---|
| 1 Priest (pastoral) | 15 | 6 |
| 2 Theology | 20 | 0 (+2 if the feature is in the beta) |
| 3 OCIA | 8 | 0 |
| 4 Liturgy | 14 | 0 (+1) |
| 5 Canon law | 6 | 0 |
| 6 History and interreligious | 10 | 1 (+1) |
| 7 Clinical | 14 | 11 |
| 8 Safeguarding | 10 | 7 |
| 9 Deliverance | 6 | 3 |
| 10 Copyright | 16 | 0 (+2) |
| 11 Academic | 45 | 0 |
| 12 Accessibility | 12 | 0 (+1) |

## Workstreams

Effort figures are planning estimates only, not quotes or commitments.

| # | Workstream | Items and blockers | Reviewer and qualification | Package | Effort (estimate) | Beta? |
|---|---|---|---|---|---|---|
| 1 | Clinical and crisis support | 7.1–7.14 (P0-2) | Licensed mental-health clinician with crisis-response experience | `packages/01` | 6–12 h | **Yes** |
| 2 | Safeguarding | 8.1–8.10 (P0-2, P0-8) | Safeguarding professional, ideally with diocesan experience | `packages/01` | 4–8 h | **Yes** |
| 3 | Priest and pastoral (with deliverance) | 1.1–1.15; 9.1–9.6 | Parish priest; deliverance items by a priest experienced in authorized deliverance ministry | `packages/03`, `packages/02` | 7–13 h | **Yes** (1.x, 9.x) |
| 4 | Doctrine and theology | 2.1–2.20 (P0-1) | Theologian (licentiate or doctorate) or an experienced diocesan catechist | `packages/04` | 5–11 h | If the feature is in the beta |
| 5 | OCIA and catechetical | 3.1–3.8 (P0-1) | Parish or diocesan OCIA director | `parish-review-package.md`, `packages/05` | 4–6 h | Recommended |
| 6 | Liturgical and ritual | 4.1–4.14 (P1-4) | Liturgist or diocesan worship office, **with the current U.S. ritual books** | `packages/06` | 3–6 h | If the calendar or Prayer Companion is in the beta |
| 7 | Canonical | 5.1–5.6 | Canon lawyer, or a priest with a canon-law licentiate | `packages/06` | 1–3 h | No |
| 8 | Apologetics and ecumenical fairness | 6.1–6.10, 2.6, 2.19, 3.7 (P1-9) | Church historian; readers from the traditions described (Protestant, Orthodox, Jewish, Muslim and others); a theologian for 2.19 | `packages/07`, plus 2.19 in `packages/04` | 4–8 h, plus readers' time | 6.2 (beta-blocking) and 2.19 recommended |
| 9 | Advanced academic content | 11.1–11.45 | Philosophy and theology faculty, by subject | `packages/08` | 51–101 h | No (or restrict) |
| 10 | Multimedia | P0-9, P1-8; 1.14, 3.5, 7.5 | Package reviewers by subject, and the owner | `../evidence/multimedia.md` queue | 25 homepage recordings ~5–8 h; Rosary recordings ~2–4 h; 72 held recordings later | Only reviewed recordings recommended |
| 11 | Copyright and permissions | 10.1–10.16 (P0-3) | Copyright attorney or permissions professional; rights holders answer the owner's inquiries | `packages/09`, `../permissions-inventory.md` | 4–8 h, plus replies | No (see the gating matrix §F) |
| 12 | Accessibility and usability | 12.1–12.12 (P0-5, P1-5) | Accessibility specialist; screen-reader users (VoiceOver, TalkBack); older adults | `packages/10`, `../beta-testing-plan.md` | 15–30 h | During the beta |
| 13 | Privacy and deployment | P0-4, P0-6, P0-7, P0-10, P1-1–P1-3, P1-6, P1-7 | Owner and developer; optional privacy or legal advice | `../release-readiness.md` | Owner time | **Yes** (P0-4, P0-6) |

**One reviewer can cover several workstreams:**
- **A parish priest** can cover 3 (pastoral), most of 5 if he is involved in OCIA, and part of 6 (liturgy). With a canon-law licentiate he can also cover 7.
- **A diocesan worship office** often covers 5 (OCIA) and 6 (liturgy) together.
- **A theologian** can cover 4 and 2.19, and advise on 8.
- **The clinical and safeguarding reviewers** (1 and 2) are different professions, but can review the same package together.
- **Academic review (9)** needs several people, by subject.

## Recommended sequence

1. **Before any private beta.**
   - Workstreams 1 and 2: clinical and safeguarding, which include the crisis-support search. **7.12, 7.13 and 7.14 are all mandatory before a beta.**
   - Workstream 3's beta-blocking items: 1.1, 1.3, 1.4, 1.8–1.10, and 9.1, 9.2 and 9.6, or else Spiritual Warfare is restricted.
   - 6.2, or that profile is restricted.
   - Workstream 13: access control and the privacy notice.
2. **First parish review** (`parish-review-package.md`), in parallel with step 1: the OCIA director and parish priest. Workstream 6 follows with the ritual book, for the rites (3.8, P1-4).
3. **During the private beta.**
   - Workstream 4: doctrine, starting with 2.19, the P0 items and the debate labels (2.6).
   - Workstream 8: fairness readers.
   - Workstream 12: accessibility testers.
   - Workstream 10: the homepage recordings.
4. **Before public release.**
   - Workstream 11: permissions, with the owner's decisions on drafts A–F.
   - Workstream 7: canon law.
   - Workstream 9: academic, subject by subject, or keep Advanced Studies restricted.
   - The rest of 10 and 13.

**Apply corrections between steps** (`feedback-process.md` §4), so later reviewers see corrected text.

Labels such as "first edition" or "not yet reviewed", and disclaimers, never replace a required review or a copyright permission.

**Totals (planning estimates):**

| Stage | Estimate |
|---|---|
| Minimum private-beta review (the beta-blocking items in workstreams 1–3 and 6.2) | About 15–30 reviewer hours, plus the parish review (about 7–11 hours) |
| Comprehensive public-release review | About 120–230 reviewer hours, dominated by Advanced Studies |

**Volunteer or paid work:**
- **Often volunteer:** pastoral, OCIA and liturgical review.
- **Usually paid:** clinical, safeguarding, legal and academic review.
- No pricing or availability is assumed.

## Owner decisions needed

1. Whom to approach first, and when. The parish review and the clinical and safeguarding review are recommended first.
2. Whether and how to compensate the professional reviewers.
3. The private-beta scope (`gating-matrix.md`, "Proposed minimal private-beta scope").
4. Which permission inquiries (A–F) to send, after advice.
5. Who maintains the calendar and the corrections process after launch.
