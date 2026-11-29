# Source Verification Phase: Baseline, Access Limits, and Plan (2026-11-26)

Durable record for the source-grounded teaching, apologetics, and multimedia phase. Batch reports and evidence records will be added under `docs/evidence/` as each batch completes. Status here is AI-assisted research only; no qualified human review has occurred.

## Baseline (verified against the repository)

| Item | Count |
|---|---|
| Topics | 185 (1,020 explanation paragraphs; every topic has a summary and explanation) |
| Resources | 415: 99 documents, 90 other-tradition sources, 158 articles, 44 books, 17 videos, 3 podcasts, 4 directories |
| Common objections | 41 (38 topics) |
| Debate topics | 37; 21 have Church Fathers entries (29 entries); 118 Catholic responses labeled by authority |
| Spiritual Warfare topics | 10 |
| Catechism references | 513 (validated against the vatican.va page map) |
| Built pages / tests / search checks | 220 / 14 / 303 |

There is no CLAUDE.md; project instructions are in AGENTS.md.

## Existing citation capability

- Each topic has a `teaching` block: Catechism paragraphs (linked to vatican.va), Scripture passages (linked to the NABRE chapter at USCCB), and Church documents (resource ids).
- Explanation paragraphs carry inline parenthetical references, for example "(CCC 2467; John 14:6)". These are plain text, not links.
- Debate topics label every Catholic response by authority (dogma, doctrine, theological opinion, pastoral reflection, apologetic argument) and list Fathers entries with author, work, note, and URL.
- Earlier batches verified Catechism quotations and Fathers quotations against their sources and rewrote all NABRE quotations as paraphrase (see `docs/content-log.md`).
- There is no claim-level evidence record yet; evidence is scattered across `content-log.md` batch notes.

## Existing video capability and status

- Resource type `video` (17) and `podcast` (3). Videos appear in each topic's "Recommended resources" list; there is no Watch & Learn section, and no duration, presenter, or timestamp fields.
- **No published video has had its content reviewed.** All 17 were verified by metadata only (YouTube oEmbed title and channel, or the publisher page). Under this phase's standard none counts as approved.
- Multimedia human-review queue: 21 candidates in `docs/content-log.md` ("Multimedia: human-review queue").

## Teacher coverage today

| Teacher | Resources | Named in topic text |
|---|---|---|
| Fulton Sheen | 0 | 0 |
| Robert Barron | 6 (3 videos) | 0 |
| Chad Ripperger | 1 (Virtues list) | 0 |
| Sam Shamoun | 0 | 0 |
| Mike Schmitz | 5 (3 videos) | 1 |
| Trent Horn | 4 | 0 |
| Jimmy Akin | 9 (2 videos) | 0 |
| Brant Pitre | 1 (video) | 0 |
| Scott Hahn | 2 | 0 |
| Joe Heschmeyer | 1 | 0 |

## Research access (tested 2026-11-26)

| Source | Access | Consequence |
|---|---|---|
| YouTube videos | Metadata only. Caption tracks return empty to scripts (YouTube now requires a proof-of-origin token, an anti-bot measure that will not be circumvented); the "Show transcript" panel loads empty in the browser, as in Batch 15. I cannot watch or listen to recordings. | YouTube-only videos cannot be content-reviewed by AI. They need a human viewer, or a publisher-hosted transcript. |
| Catholic Answers audio pages (Counsel of Trent, Catholic Answers Focus, Jimmy Akin) | Full published transcripts on the page (confirmed). | Can be approved as "full content reviewed (published transcript; not listened to)". |
| Catholic Answers articles, Word on Fire articles, Answering Islam (Shamoun's written articles) | Readable. | Usable for expert explanations in answer text. |
| Ascension pages | 403 to scripts; earlier, some pages had no transcript. | Browser reading may work per page; videos as YouTube above. |
| Fulton Sheen books | Mostly in copyright; archive.org copies are lending-library scans that require sign-in; fultonsheen.com refuses automated reading. Public-domain status of early works must not be assumed. | Largely blocked unless the project owner supplies the books or a human reviews them. |
| Fr. Ripperger | Free texts readable (Virtues list read in Phase D). Conferences are "PenanceWare" audio without transcripts; books are paid. | Largely blocked; most of his material needs human listening or reading. |
| Vatican (Catechism, councils, encyclicals), New Advent, CCEL | Readable. | Primary authorities and Fathers can be verified. |
| USCCB | Some pages refuse automated reading. | Use the browser or alternate official copies. |

## Proposed minimal implementation

1. **Evidence records:** one Markdown file per batch under `docs/evidence/`, with a concise table per topic (claim, source, exact location, support type, authority, limits, status). No database.
2. **Watch & Learn:** on topic pages, show approved video and podcast resources in a short section after the teaching block, with a jump link near the answer when present. Add two optional fields to `Resource`: `duration` and `presenter`; segment links carry their timestamp in the URL plus a `segment` note. Nothing appears when a topic has no approved video.
3. **Candidate videos** stay in `docs/evidence/video-candidates.md`, never in the app.
4. **Inline citations:** keep the existing parenthetical style; expert attributions are written inline ("Bishop Barron argues…") with the source in that topic's resources. Optional: turn inline "CCC 123" references into links (a small render-time function).

## Batch plan

Batches 1–8 as specified (foundations; Scripture, Tradition and authority; Mary and the saints; salvation and sacraments; the 41 objections; Spiritual Warfare; practical life; remaining topics and reconciliation), each through the seven gates, with a report and evidence file. A realistic pace is one batch per working session.

## Decisions requested from the project owner

1. The 17 metadata-only videos already published: keep them as ordinary recommended resources but exclude them from Watch & Learn and add them to the candidate queue (recommended), or remove them until reviewed.
2. Video approval standard: approve videos whose publisher-hosted transcript was read in full, labeled "transcript reviewed, not watched"; YouTube-only videos wait for a human viewer, for whom a review sheet will be prepared.
3. Schema: add optional `duration` and `presenter` to `Resource`, and a Watch & Learn section on topic pages.
4. Access to blocked material: whether the owner can supply Sheen and Ripperger books, or review their recordings, since most of their work cannot be read here.
5. Batch cadence: proceed through batches without pausing, stopping only for decisions that require approval under section 23.

## Progress

| Batch | Status |
|---|---|
| 0 Baseline and plan | Complete (this document) |
| Decisions | Approved 2026-11-26 (three-level multimedia framework; schema fields `presenter`, `duration`, `review`, `segment`; Watch & Learn; clickable citations; batches without pausing) |
| 1 Foundations | Complete 2026-11-26: `docs/evidence/batch-1.md`, `docs/evidence/multimedia.md` |
| 1 follow-up | Complete 2026-11-26 (`docs/evidence/batch-2.md`, Part A) |
| 2 Scripture, Tradition, and Church authority | Complete 2026-11-26: `docs/evidence/batch-2.md` |
| 3 Mary and the saints | Complete 2026-11-26: `docs/evidence/batch-3.md` |
| 4 Salvation and the sacraments | Complete 2026-11-26: `docs/evidence/batch-4.md` |
| 5 Common objections | Complete 2026-11-26: `docs/evidence/batch-5.md` (41-objection reconciliation) |
| 6 Spiritual Warfare | Complete 2026-11-26: `docs/evidence/batch-6.md` |
| 7 Practical Catholic life | Complete 2026-11-26: `docs/evidence/batch-7.md` (includes the Batch 8 inventory for practical topics) |
| Faith & Life Phase 4 | Complete 2026-11-26: focused reconciliation recorded in `docs/faith-and-life-plan.md` |
| Journey to Catholicism | Proposal 2026-11-26: `docs/journey-to-catholicism-plan.md` (not implemented) |
| Faith & Life Phase 3 | Complete 2026-11-26: `docs/evidence/faith-and-life-phase-3.md` (four new topics; independent verification; all flagged for pastoral review). Next milestone: `docs/journey-to-catholicism-plan.md` |
| Faith & Life Phase 2 | Complete 2026-11-26: `docs/evidence/faith-and-life-phase-2.md` (eight new topics; independent verification; all flagged for pastoral review) |
| 8 Final reconciliation | Complete 2026-11-26: `docs/evidence/batch-8.md` (status of all 185 topics, 41 objections, release readiness); `docs/faith-and-life-plan.md` |

### Standing items (approved 2026-11-26 with Batch 2)

1. Sam Shamoun: use his legitimately published written articles (for example on answeringislam.org) as research sources even though no official YouTube channel is confirmed.
2. Keep newly verified claims distinct from claims relying on earlier research (ledger below); before final completion (Batch 8), reconcile every significant claim that has not had adequate substantive verification.
3. Recheck existing Protestant and Orthodox quotations and representations in the apologetics batches (Batches 3 and 5 for the topics they cover).
4. Mark secondary citations as secondary. Example: F. F. Bruce's "chief steward" line is quoted as Jimmy Akin quotes it; Bruce's book has not been checked. Evidence files record "secondary (via …)" in the support column.
5. Theological, pastoral, and permissions review requirements stay open in `docs/review-checklist.md`.

### Standing items added with Batch 3 approval (2026-11-26)

6. Strengthen the historical claims on the Assumption and the Immaculate Conception with original sources (Assumption done in Batch 5 with Shoemaker 2002 and Epiphanius via Williams; Immaculate Conception still rests partly on the Catholic Encyclopedia for Scotus and the medieval opponents) (Epiphanius, Panarion 78–79; the Transitus texts; Scotus, Ordinatio III d.3) and reliable modern scholarship (for example Stephen Shoemaker's work on the Dormition traditions), rather than relying only on the 1907–1910 Catholic Encyclopedia. Planned for Batch 8 reconciliation.
7. Continue looking for Sam Shamoun's recent Catholic apologetics in legitimate publications, written material, original recordings, and authorized appearances. Searches in Batches 3 and 4 found none; his older Answering Islam articles do not represent his current teaching.
8. Every paragraph explaining a historical disagreement ends with what the Church teaches today. Applied in Batch 4 to the Immaculate Conception and canon-history paragraphs; to be checked across all topics in Batch 8.
9. Search: topic-first results for ordinary questions (303 regression checks) and resource-first results for searches naming a presenter, title, podcast, or video (`scratchpad/tools/resource-search.mjs`, 14 checks). Both passed after the Batch 3 weight change.
10. Inventoried-only topics (for example `hail-mary`, `the-rosary`, and the Batch 2 and Batch 4 topics listed as "rely on earlier verification" in each evidence file) are not counted as newly verified; they are listed for Batch 8 reconciliation.

### Standing items added with Batch 5 approval (2026-11-26)

11. The five objections relying entirely on earlier research (25, 26, 29, 32, 41 in `docs/evidence/batch-5.md`) get substantive attention in Batch 8.
12. Verification is recorded per claim: checking one claim in an answer does not verify the whole answer. Evidence files map individual claims.
13. Two kinds of quotation check are kept distinct: word-for-word match with the source, and whether the source's context supports the use made of it. Evidence files say which was done.
14. Still open: Immaculate Conception history (Scotus and the medieval opponents rest on the Catholic Encyclopedia), the Joint Declaration §41 limitation, the Confession video review, the USCCB abuse-page quotation, and permissions concerns.
15. Sam Shamoun: no further effort on channel ownership; promising items stay in the manual review queue.
16. Independent theological, pastoral, and permissions review requirements remain open (`docs/review-checklist.md`).

### Verification ledger (honest counts)

Counts describe what was checked against sources during this phase, not whole topics, unless stated. Everything else relies on earlier phases (`docs/content-log.md`), which are AI-assisted as well.

| | Batch 1 | Batch 1 follow-up and Batch 2 | Batch 3 | Batch 4 | Batch 5 | Batch 6 | Batch 7 | Batch 8 |
|---|---|---|---|---|---|---|---|---|
| Topics with new or revised text checked this phase | 8 of 17 | 10 (who-is-jesus, why-did-god-create-us, hell, problem-of-evil, what-is-sacred-tradition, what-is-the-pope, sola-scriptura, peter-the-rock, catholic-bible-books; apostolic-succession for one wording fix only) | 5 (who-is-mary, why-honor-mary, mother-of-god, immaculate-conception, praying-directly-to-god) | 9 (how-are-we-saved, faith-and-works, real-presence, mass-as-sacrifice, baptism, why-confess-to-a-priest, how-to-go-to-confession, purgatory, marriage-sacrament) | 11 (who-is-mary, ten-commandments, the-rosary, divinity-of-jesus, catholic-and-orthodox-differences, what-is-dogma, faith-and-science, what-is-the-church, plus the three Batch 4 follow-ups) | 9 of 10 Spiritual Warfare topics (angels had a duplicate removed only) | 14 of 45 practical topics; quotations in all 45 machine-checked, unmatched ones checked by hand | 6 corrected (council-of-nicaea, bishops-priests-deacons, how-catholics-decide-right-and-wrong, immaculate-conception, problem-of-evil, how-to-pray) plus single-quotation fixes in 4; all 1,015 quotations in 185 topics machine-matched |
| Topics in scope relying entirely on earlier verification for their text | 7 of 17, plus the 8 homepage answers | 14 of 19 Batch 2 topics (5 gained videos only) | 5 of 10 for explanation text (debate quotations in 7 topics re-checked) | 15 of 24 (6 gained videos only) | 5 of 41 objections (25, 26, 29, 32, 41) | 1 (exorcism-and-deliverance; its law quotations re-verified) | 27 partially verified (quotations only) plus the 41-part Mass guide | Final tally: 60 class A, 59 class B, 66 class C (see batch-8.md §2) |
| Attributed expert explanations added and independently checked | 5 | 11 | 3 | 14 | 5 (plus Newman and Shoemaker as cited scholarship) | 3 (Ripperger ×2, Schmitz ×1) plus Aquinas ×3 and Ignatius (Gallagher trans.) as primary sources | 3 Schmitz (2 new sources) plus de Sales ×2, Thérèse ×2, Augustine, RVM 1, SC 66 as primary sources | 1 (Catholic Answers tract); primary sources Eusebius, Socrates, VS 53 |
| Corrections of previously published errors | 3 | 1, plus three NABRE-close paraphrases reworded | 0 (two citation errors in new text caught before publication) | 1 wording correction (NABRE-close paraphrase of 1 Corinthians 3:15, two places) | 2 (Vos estis 2019 wording updated to the 2023 law; Assumption narrative dating revised from the 1907 encyclopedia to Shoemaker) | 4 wording corrections (inexact DPP 217 quotation; CCC 1770 grammar; three NABRE-close paraphrases) | 7 (CCC 2088 quotation; Lent U.S. framing; O Antiphon dates; DPP 205 fragment; OCIA and RVM citation scope; two NABRE-close paraphrases) | 9 (Nicaea ×3 sourcing and quotation; IC attribution; Qur'an 33:40; Profession of Faith attribution; DV 11/CCC 107; Isaiah 55:8 paraphrase; crisis-referral gap) |
| Media content-reviewed (Level 2 or 3) | 0 | 3 (all publisher transcripts or full texts; none listened to) | 3 (publisher transcripts or full text) | 3 upgraded (publisher transcripts) | 0 new (Akin trial page has no transcript) | 0 (sensitive recordings withheld) | 0 (10 new Level 1; one Confession video kept in review queue) | 0 (inventory audit: 109 L1, 9 L2, 0 L3) |
| Whole topics re-verified paragraph by paragraph | 0 | 0 (who-is-jesus comes closest: 6 of 8 paragraphs new or revised) | 0 | 0 | 0; but opposing-position quotations re-checked in all 23 remaining debate topics (73 of 73 genuine quotations match) | 0 (all ten read in full for tone by the verifier) | 0 (16 topics read in full for tone by the verifier) | 0 |

No topic is "verified" in the sense of qualified human review.

### Implementation notes (2026-11-26)

- `lib/citations.ts`: links references already written in answer text, using only the app's own Catechism and Scripture reference data; `[cite:resource-id]` marks an attributed expert explanation (unknown ids fail the build). Tested in `lib/citations.test.ts`.
- `components/segments.tsx` renders linked text; `MediaList` (in `components/cards.tsx`) renders Watch & Learn with the review label.
- Citation linker audit (2026-11-26): when the app's own data disagree (one Catechism number on two pages, one book name at two addresses) the reference stays plain; tests cover this. `scratchpad/tools/check-inline-cites.mjs` checks every produced link against independent data (1,233 links, 0 problems).
- Search ranking (Batch 3): resource titles weigh 5, below topic keywords (6), matching the documented intent that an external resource never outranks the topic it supports.
- Search sections now point to the destinations that hold them (fixes stale `/explore#…` anchors left from the navigation change).

### Journey to Catholicism (2026-11-26)

One new topic (`what-did-jesus-teach`) and four paragraph additions, researched from primary texts (Catechism, Veritatis Splendor, Gaudete et Exsultate, Code of Canon Law, Compendium appendices, USCCB lists; Scripture context in the WEB), then checked by an independent agent: one error (canon 873) and five should-fix items, all corrected. No attributed teacher explanation was added (no accessible text found). Record: `docs/evidence/journey-to-catholicism.md`. AI-assisted only; not qualified human review.
