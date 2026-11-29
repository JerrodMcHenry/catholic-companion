# Batch 2: Scripture, Tradition, and Church Authority, with the Batch 1 Follow-up (2026-11-26)

AI-assisted research. No qualified human theological review has occurred. Multimedia details are in `multimedia.md`.

## Part A: Batch 1 follow-up

| Item | What was done |
|---|---|
| 1. The two remaining open Sheen books | *The Moral Universe* (Bruce, 1936; imprimatur; Claremont scan marked public domain) and *A Declaration of Dependence* (Bruce, 1941; imprimatur; Princeton scan noted "public domain according to HathiTrust") read in the relevant chapters (Moral Universe I, III, XIII; Declaration II, X). Passages used in `who-is-jesus`, `why-did-god-create-us`, and `hell`. Declaration XI ("The Papacy and International Order") is wartime political commentary and was not used for Batch 2 doctrine. |
| 2. `who-is-jesus` | Rebuilt from 3 to 8 paragraphs, keeping the original three: true God and true man (CCC 464, 470); the Son and the Father (John 1:1, 14; 10:30; 14:9; CCC 240, 242); Barron on Jesus speaking and acting in the person of God; Sheen on the stable; why he came (CCC 457–460), his death and Resurrection (CCC 654); what it means for each person (CCC 521, 1701). Summary now says "truly God and truly man." |
| 3. `why-did-god-create-us` | New paragraph on freedom (CCC 1730; Sheen, Moral Universe III); Sheen's 1941 line on human value added to the dignity paragraph; Schmitz on God's plan for each person added to the fulfillment paragraph. |
| 4. Fr. Mike Schmitz in writing | Found his "Ask Fr. Mike" column (Aleteia, 2015, reprinted with permission from bulldogcatholic.org): 18 pieces listed on his author page. Two read in full and used (`problem-of-evil`, `why-did-god-create-us`). Others are listed for later batches: purgatory and confession (Batch 4), prayer, anxiety, vocation, Sabbath, NFP (Batch 7). He also has a Catholic Answers profile and FOCUS Equip pieces, not yet read. |
| 5. Sheen permissions | Added to `docs/review-checklist.md` §5: library public-domain marks are not treated as proof; the Vision Video recording's rights are unconfirmed. |
| 6. Honest verification counts | See the verification ledger in `docs/source-verification-plan.md`: what was re-checked this phase is recorded per topic, separately from what relies on earlier phases. |
| 7. Citation linker | Audited. It could, in principle, silently pick one of two disagreeing pages for a Catechism number or one of two addresses for a book name. It now refuses to link in either case (tests added). A new end-to-end check (`scratchpad/tools/check-inline-cites.mjs`) compares every produced link with independent data: the vatican.va paragraph-to-page map, a hand-written book-to-USCCB table, and the resource registry. Result: 1,228 links, 0 problems. Ambiguous text ("John Paul II", "1 Clement 42", cross-chapter ranges such as "John 1:1–2:11", references inside prose such as "quoted in CCC 293") stays plain. |

## Part B: Batch 2

### Scope

Inventoried (Gate 1): what-is-the-bible, catholic-bible-books, inspiration-of-scripture, how-to-read-the-bible, what-is-sacred-tradition, sola-scriptura, what-is-the-church, did-jesus-found-a-church, what-is-the-magisterium, apostolic-succession, peter-the-rock, what-is-the-pope, papal-infallibility, early-church, who-are-the-church-fathers, what-is-dogma, catholic-and-protestant-differences, catholic-and-orthodox-differences, great-schism. Related objections in the 41-objection list: Tradition, Scripture alone, added books, the papacy, infallibility, departure from original Christianity, Constantine, doctrinal change.

### Gate 1: findings

- These topics were already substantial: Fathers entries, Protestant and Orthodox positions quoted from their own confessions and official sites, and authority labels on every Catholic response.
- No teacher in the research network was used in any answer.
- `what-is-sacred-tradition` (4 short paragraphs, no inline citations, no Fathers) and `what-is-the-pope` (no inline citations) were thin.
- `catholic-bible-books` said only that "some early writers" doubted the deuterocanonical books, without naming Athanasius or Jerome.
- `peter-the-rock` said Peter "leads the decision" at the council in Jerusalem (Acts 15), which overstates the text, since James proposes the decision; it also repeated the "named first" point in two paragraphs.

### Gate 2: sources reviewed

| Source | Access | Scope |
|---|---|---|
| Heschmeyer, "7 Bible Verses That Don't Prove Sola Scriptura" (Shameless Popery, Catholic Answers, 2024) | Page transcript (machine-generated) | Read in full |
| Akin, "A Continuing Papacy" and "Jerome and the Deuterocanonicals" (Daily Defense, Catholic Answers, 2023) | Full text on page | Read in full |
| Catholic Answers Q&A, Revelation 3:7 and Isaiah 22 | Page | Read in full |
| Akin, "The Petrine Fact, Part 8" (jimmyakin.com, 2009) | Page | Fetched; not used (superseded by the shorter, later Daily Defense text) |
| Steve Ray, "Why the Bereans Rejected Sola Scriptura" (1997) | Page | Read; **not used** (factual slips; see `multimedia.md`) |
| Steve Kellmeyer, "Counting the Canon" (1998) | Page | Read; **not used** (unverifiable claims) |
| Horn, Michuta, and Albrecht, "Old Testament Canon Debate De-brief" (Counsel of Trent) | Page transcript | Opening read; not used in text |
| Barron, Gospel reflection, July 19, 2023 (Word on Fire) | Chrome | Full text |
| Schmitz, two Aleteia columns (2015) | Chrome | Full text |
| Sheen, *The Moral Universe* (1936), *A Declaration of Dependence* (1941) | archive.org full text | Chapters listed in Part A |
| Athanasius, Festal Letter 39 (367) | New Advent | §§4–7 |
| Jerome: prefaces to Kings and to the books of Solomon (NPNF 2.6, CCEL); Against Rufinus 2.33 (New Advent); preface to Judith (PL 29:37–39; tertullian.org translation, via search excerpt) | As listed | Relevant sections |
| Irenaeus, Against Heresies 3.3.2, 3.4.1–2; Basil, On the Holy Spirit 27.66; Ignatius, Romans (greeting) | New Advent | Sections listed |
| Catechism 75–77, 80–83, 240, 242, 457–460, 464, 470, 521, 552–553, 654, 880–882, 891, 1701, 1730 | Local verified text | Each paragraph read |
| Scott Hahn, Brant Pitre, Tim Staples, Steve Ray (video) | YouTube metadata only | Level 1 only; no explanation attributed |
| Gary Michuta | Books and his channel; no readable article found | Not used; queued |
| Sam Shamoun | No official channel or written Catholic material identified | Not used; queued |

### Gate 3: evidence map for new or revised claims

| Topic | Claim (summary) | Source and location | Support | Authority | Status |
|---|---|---|---|---|---|
| what-is-sacred-tradition | Two modes of handing on; bishops as successors | CCC 75–77 | Explicit | Catechism | Verified |
| what-is-sacred-tradition | 1 Cor 11:2; 2 Thess 2:15; 2 Tim 2:2; John 20:30; 21:25 | Scripture (paraphrased) | Explicit (texts); inference that this is "Tradition" is the Church's reading | Scripture | Verified |
| what-is-sacred-tradition | One well-spring; certainty not from Scripture alone; Tradition hands on the same word | CCC 80–82 | Explicit | Catechism | Verified |
| what-is-sacred-tradition | Irenaeus: if the apostles had left no writings, follow their tradition | Against Heresies 3.4.1 | Explicit | Church Father | Verified |
| what-is-sacred-tradition | Basil: written and unwritten tradition "have the same force"; sign of the cross, facing east | On the Holy Spirit 27.66 | Explicit | Church Father | Verified |
| what-is-sacred-tradition | Protestant and Orthodox positions | Westminster Confession 1.1 (writing down), general | Summary | Other tradition | Verified as fair by the verifier |
| sola-scriptura | The Bible's authority is from God, not the Church | Dei Verbum 11 | Explicit | Council | Verified |
| sola-scriptura | Heschmeyer on 2 Tim 3:14–17 | Heschmeyer 2024, first section | Explicit | Apologist, attributed | Verified |
| sola-scriptura | Heschmeyer on Acts 17:11; "unbiblical" vs "anti-biblical" | Heschmeyer 2024, fourth section | Explicit | Apologist, attributed | Verified |
| peter-the-rock | Keys = authority to govern; Peter alone entrusted with them | CCC 553 | Explicit | Catechism | Verified |
| peter-the-rock | Isaiah 22:15–25 as a succession passage; Bruce "chief steward" | Akin 2023 (quoting Bruce in Hard Sayings of the Bible) | Explicit (Akin). **Secondary citation:** Bruce quoted via Akin; Bruce's *Hard Sayings of the Bible* not checked | Apologist, attributed | Verified against Akin |
| peter-the-rock | What is explicit, typological, and inferred; Revelation 3:7 objection and reply | Matthew 16; Isaiah 22; Revelation 3:7; Catholic Answers Q&A | Classification | Apologetic argument | Verified |
| peter-the-rock | **Corrected:** Peter speaks at the Jerusalem council; James proposes the decision | Acts 15:7–11, 13–21 | Explicit | Scripture | Corrected |
| peter-the-rock | Irenaeus 3.3.2 "preeminent authority" (Latin disputed); Ignatius, Romans "presides over love" (debated) | Primary texts | Explicit; interpretation flagged as debated | Church Fathers | Verified |
| catholic-bible-books | Athanasius's list and the books "appointed by the Fathers to be read" | Festal Letter 39.4, 7 | Explicit | Church Father | Verified |
| catholic-bible-books | Jerome: Wisdom, Sirach, Judith, Tobit "not in the canon" | Preface to Kings (Prologus galeatus) | Explicit | Church Father | Verified |
| catholic-bible-books | Jerome translated Judith because of Nicaea; Against Rufinus 2.33 | Preface to Judith; Against Rufinus 2.33 | Explicit | Church Father | Verified (Nicaea's acts are lost, so the claim about Nicaea is Jerome's) |
| catholic-bible-books | Akin: no single Father settles the canon; Jerome in the minority | Akin 2023 | Explicit | Apologist, attributed | Verified |
| what-is-the-pope | Inline citations CCC 880, 882, 891 | Catechism | Explicit | Catechism | Verified |

Part A claims (who-is-jesus, why-did-god-create-us, hell, problem-of-evil) are mapped in the same way in the verifier's packet (`scratchpad/b2/verify-brief.md`); each quotation was checked against the source files listed there.

### Gate 4: changes

- Expert explanations integrated (each with a linked inline citation): Heschmeyer ×2, Akin ×2 (Batch 2); Barron ×1, Sheen ×4, Schmitz ×2 (follow-up).
- Corrections: 1 (Acts 15 wording in `peter-the-rock`), plus one duplicated paragraph merged.
- New primary-source citations in answer text: Irenaeus 3.4.1, Basil 27.66, Athanasius 39, Jerome (three works); Fathers entries for Irenaeus 3.3.2 (revised) and Ignatius, Romans (new).
- New resources: 3 Level 2 podcasts, 13 Level 1 videos, 5 written sources (2 Sheen books, 1 Barron reflection, 2 Schmitz columns), 1 Catholic Answers Q&A, 5 patristic texts.
- Search: "The pope in the Bible" added as an alternative name for `peter-the-rock` (keeps the topic first for that query).

### Gate 6: independent verification

A separate agent, given only the rendered text, the source files, and the Catechism paragraphs, checked every new passage in Parts A and B. It found no outright errors. Findings and resolutions:

| Severity | Finding | Resolution |
|---|---|---|
| Should fix | Sheen (`why-did-god-create-us`): "persons who can freely give him their love" shifts his emphasis; his argument is about character emerging through freely given allegiance | Reworded to his argument |
| Should fix | Jerome on Judith (`catholic-bible-books`): only the favorable half of the preface was given | Added that the same preface says the Jews did not use Judith to settle disputed questions, and that no surviving record of Nicaea confirms Jerome's claim |
| Should fix | Heschmeyer (`sola-scriptura`): "agrees that teaching should be tested in this way" implied he accepts testing all teaching by Scripture alone | Reworded to what he says: it is good to check whether a teaching has biblical support |
| Should fix | 1 Corinthians 11:2 paraphrase close to NABRE wording | Reworded |
| Minor | 2 Timothy 2:2 paraphrase close to NABRE (also in two older passages in `sola-scriptura` and `apostolic-succession`) | All three reworded |
| Minor | Barron paraphrase "as only God can" added interpretation | Replaced with his words, quoted |
| Minor | CCC 654 paraphrased without quotation marks; "rose bodily" uncited | Quoted; CCC 639–646 cited |
| Minor | "felt hunger" lacked a reference | Matthew 4:2 added |
| Minor | CCC 891 wording ("supreme pastor and teacher") | Corrected in `what-is-the-pope` |
| Minor | Bruce paraphrase ("was building" vs "was about to build") | Quoted exactly, as Akin gives it |
| Minor | Revelation 3:7 reply came from the Catholic Answers Q&A, not Akin, and was uncited | Cited to the Q&A |
| Minor | "sent to baptize the first Gentile household"; "speaks for the Twelve" uncited | Peter is sent to Cornelius and orders them baptized (Acts 10); Matthew 16:16 and John 6:68 added |
| Minor | Athanasius also excluded Esther, which Protestants accept | Stated |
| Minor | "Examining the Scriptures daily" close to NABRE Acts 17:11 | Reworded |
| Note | Ignatius's letters are dated "about 110" here and "c. 107" in one older entry | Left as is; both are within the usual range (c. 107–110). Recorded for the historical review. |

Fully supported as written, per the verifier: the `who-is-jesus` summary and its paragraphs on the Son and the Father, Sheen, and CCC 521/1701; Sheen in `hell` and on dignity; both Schmitz passages; the Tradition paragraphs on CCC 75–83, Irenaeus, Basil, and the Protestant/Orthodox summary; the Dei Verbum 11 sentence and Heschmeyer on 2 Timothy 3; the Irenaeus 3.3 note; the Acts 15 correction; and the Athanasius, Kings preface, and Against Rufinus quotations.

### Audit classification

"Re-checked this phase" means the new or revised passages, and any older claim they rest on, were read against their sources during Batch 2. Paragraphs not listed rely on earlier verification (`docs/content-log.md`).

| Topic | Status |
|---|---|
| who-is-jesus | Source-checked and strong: rebuilt this phase; 5 new paragraphs and 1 revised, verified this phase; the 2 unchanged paragraphs were verified in earlier phases |
| why-did-god-create-us | Source-checked and strong: 3 additions verified this phase; the rest earlier |
| what-is-sacred-tradition | Source-checked and strong: 5 of 7 paragraphs new or revised and verified this phase |
| sola-scriptura, peter-the-rock, catholic-bible-books | Strengthened: new passages verified this phase (and in `peter-the-rock`, one correction); the debate sections (Protestant and Orthodox positions, responses) rely on earlier verification, except the two Fathers entries revised here |
| what-is-the-pope | Citations added and checked against the Catechism; text otherwise from earlier phases |
| hell, problem-of-evil | One addition each, verified this phase |
| papal-infallibility, apostolic-succession, early-church, what-is-the-church, did-jesus-found-a-church | Videos added only; text relies on earlier verification (wording fix in `apostolic-succession`) |
| what-is-the-bible, inspiration-of-scripture, how-to-read-the-bible, what-is-the-magisterium, who-are-the-church-fathers, what-is-dogma, catholic-and-protestant-differences, catholic-and-orthodox-differences, great-schism | Inventoried; no changes; rely on earlier verification |

No topic was blocked. Not done this batch: a direct check of every Protestant and Orthodox quotation in the debate sections (done in earlier phases), Scott Hahn's and Brant Pitre's arguments (video only, not reviewable), Gary Michuta (no readable source found), and Sam Shamoun (no official source identified).

### Technical checks (final build, 2026-11-26)

Lint clean; typecheck passes; 21/21 unit tests (2 new citation tests); build 220 pages; 3,767 internal links on 217 pages, 0 problems; 1,233 inline citation links checked against independent data, 0 problems; 519 Catechism references, 0 problems; search regression 303/303; curriculum and inventory checks pass; no raw `[cite:]` markers in built pages; axe: 0 violations on who-is-jesus, sola-scriptura, peter-the-rock, and catholic-bible-books (light and dark, 390 and 1280 px), no horizontal overflow. Counts: 185 topics, 465 resources (54 video or audio, 3 at Level 2), 41 objections.
