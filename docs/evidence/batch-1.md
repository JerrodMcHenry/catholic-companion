# Batch 1: Foundations and Life's Greatest Questions (2026-11-26)

AI-assisted research. No qualified human theological review has occurred. Multimedia details are in `multimedia.md`.

## Scope

The eight homepage answers (`app/page.tsx`) and 17 topics: who-is-god, does-god-exist, what-is-the-trinity, who-is-the-holy-spirit, who-is-jesus, did-jesus-exist, incarnation, why-did-jesus-die, resurrection, why-did-god-create-us, how-are-we-saved, what-is-grace, problem-of-evil, what-happens-when-we-die, heaven, hell, what-is-truth.

## Gate 1: inventory findings

- All 17 topics already cited the Catechism and Scripture at topic level; quotations were verified in earlier phases (see `docs/content-log.md`).
- Gaps: several claims pointed only to a broad Catechism range; one Catechism phrase ("eternal exchange of love", CCC 221) was unattributed; `why-did-god-create-us` had no resources; no teacher in the research network was used in answer text.

## Gate 2: sources reviewed (actual scope)

| Source | Access | Scope |
|---|---|---|
| Barron, "Why the Sciences Will Never Disprove the Existence of God" (Word on Fire, 2012-10-01) | Chrome (scripts get a Cloudflare challenge) | Full text read |
| Barron, "Should Suffering Shake Our Faith?" (2021-04-13) | Chrome | Full text read |
| Barron, "The Startlingly Good News of the Resurrection" (2015-04-05) | Chrome | Full text read |
| Barron, "Revisiting the Argument from Desire" (2014-11-14) | Chrome | Read through the argument; the closing paragraphs on C. S. Lewis skimmed |
| Sheen, *The Seven Last Words* (Century Co., 1933; archive.org scan, Claremont School of Theology, marked public domain by that library) | archive.org full text | Introduction and the Fourth Word read |
| Catechism 206, 214, 221, 234, 237, 253–254, 312, 430, 436, 441–446, 460, 464, 597–598, 603, 613–616, 639, 644, 646, 683, 685 | Local verified Catechism text (`tools/ccc.py`) | Each paragraph read |
| Fr. Mike Schmitz | No official transcripts found; third-party automated transcripts (Happy Scribe) not used | Videos added at Level 1 only; no explanation attributed to him |
| Other Sheen works | archive.org: *The Moral Universe* (1936) and *A Declaration of Dependence* (1941) are openly available; not read this batch | For Batches 4 and 7 |

## Gate 3: evidence map for new or revised claims

| Topic | Claim (summary) | Source and location | Support | Authority | Status |
|---|---|---|---|---|---|
| does-god-exist | Barron regards the argument from contingency as the most fundamental; dependent things need an explanation that ends in a reality whose nature is to exist; God is not one cause among others; science cannot rule him out | Barron 2012, paragraphs 2–3 and final paragraph | Explicit | Theologian's argument, attributed | Verified; independent check passed after rewording |
| does-god-exist | Not all philosophers accept the impossibility of an endless chain of dependent causes | General philosophical literature; page debate section | Context note | — | Kept as a qualifier |
| does-god-exist | Argument from desire; natural vs. invented desires; reply to wishful-thinking objection | Barron 2014, paragraphs 1–4 | Explicit | Theologian's argument, attributed | Verified |
| problem-of-evil | Biblical figures loved by God suffer; Scripture offers partial explanations (discipline for sin, purification, goods reachable only this way) yet admits ignorance; laments addressed to God | Barron 2021, paragraphs 2–5 | Explicit | Theologian's reading of Scripture, attributed | Verified; "punishment for sin" restored after independent check |
| problem-of-evil | Jesus, united to the Father and not rejected as if he had sinned, prayed Psalm 22 in our name | CCC 603 | Explicit | Catechism | Verified |
| problem-of-evil | Sheen: God asked a "why" of God; quotation from his prayer | Sheen 1933, Fourth Word (OCR lines 797–1003) | Explicit; quotation checked word for word | Devotional reflection, attributed | Verified |
| problem-of-evil | **Corrected:** God brought redemption out of the murder of his Son; evil never becomes good | CCC 312 | Explicit | Catechism | Corrected (previous wording made the evil itself the means) |
| resurrection | Ancients knew of visions and ghosts; Luke's account (ghost, hands and feet, touch, eating fish); bodily resurrection claimed | Barron 2015, paragraph 2; Luke 24:36–43 | Explicit | Theologian, attributed; Scripture | Verified |
| why-did-jesus-die | **Corrected:** surpasses "all other sacrifices" | CCC 614 (CCC 613 removed) | Explicit | Catechism | Corrected |
| why-did-jesus-die | **Corrected:** Christians bear "the gravest responsibility" (comparative "of all" removed) | CCC 598 | Explicit | Catechism | Corrected |
| who-is-god, trinity, holy-spirit, who-is-jesus, incarnation, resurrection | Precise inline citations added (CCC 206, 214–215, 221, 234, 237, 253, 254–255, 430, 436, 442–445, 446, 460, 464–469, 639, 644, 646, 683, 685) | Catechism paragraphs as listed | Explicit | Catechism | Verified; "really distinct" added to the Trinity sentence (CCC 254) |

## Gate 4: changes

- Expert explanations integrated (each with a linked inline citation): Barron ×4 (does-god-exist ×2, problem-of-evil, resurrection), Sheen ×1 (problem-of-evil).
- Corrections: 3 (CCC 312 wording; CCC 614 and 598 precision).
- Inline citations added or tightened: 22 references across 7 topics.
- New resources: 4 Barron articles, 1 Sheen book, 19 Level 1 videos (see `multimedia.md`).
- Site-wide: references already written in answer text are now links (about 1,220 links on 172 pages); homepage answers included.

## Gate 5: independent verification

A separate agent, given only the source excerpts, the Sheen text, and the Catechism, checked every new attribution and citation. Findings and resolutions:

| Finding | Resolution |
|---|---|
| Two close paraphrases of Barron's wording ("the reason there is a universe at all"; "a symbol that Jesus' cause goes on") | Reworded |
| Sheen passages joined with an inference he did not draw; near-copy of his prayer | Rewritten: his "why" observation, then a direct, checked quotation |
| Barron's "punishment for sin" omitted, making his view one-sided | Restored, with the Job qualifier |
| CCC 603 paraphrase too loose | Rewritten from the paragraph's wording |
| CCC 312 sentence (pre-existing) misstated | Corrected |
| CCC 613 cited for a claim only 614 supports; "of all" added to CCC 598; 441 cited for "unique, eternal Son" | Corrected to 614, removed, and 442–445 |
| Argument from desire lacked its conclusion; "five such ways" implied all five are cosmological | Both fixed |

## Audit classification

| Topic | Status |
|---|---|
| does-god-exist, problem-of-evil, resurrection | Source-checked and strong (strengthened; problem-of-evil corrected) |
| why-did-jesus-die | Source-checked and strong (corrected) |
| who-is-god, what-is-the-trinity, who-is-the-holy-spirit, incarnation | Source-checked; citations made precise |
| who-is-jesus | Source-checked with improvement opportunities: short (three paragraphs); no expert explanation added yet |
| why-did-god-create-us | Source-checked with improvement opportunities: resources added; Sheen material on purpose not yet read |
| did-jesus-exist, how-are-we-saved, what-is-grace, what-happens-when-we-die, heaven, hell, what-is-truth | Source-checked (earlier phases); preserved; videos added except heaven |
| Homepage answers (8) | Citations verified in earlier phases and now linked; wording unchanged this batch; no expert material added, to keep the homepage short |

No topic was blocked. Human review needed: all five expert passages and the CCC 312 correction (added to `docs/review-checklist.md`).
