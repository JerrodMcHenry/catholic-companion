# F1: Final Curriculum Reconciliation (2026-11-29)

**Status:** audit complete; substantially approved by the owner. The F1 closeout is recorded in §21, awaiting approval. Nothing was deployed, purchased or sent. No account was created and no reviewer or rights holder was contacted. **All public release blockers remain open.**

**What kind of review this is:** an AI-assisted editorial and structural audit, combining measurements taken by script from the repository and the built application, link checks, and targeted reading of specific passages. It is **not** qualified theological, pastoral, clinical, legal or academic review, and it is not ecclesiastical approval. Not every paragraph was read and no recording was watched (see §20).

**How to read it:** each finding is marked either *Evidence* (measured or read) or *Recommendation* (a judgment that needs the owner or a qualified reviewer). Detailed evidence stays in the existing documents, which this report references rather than repeats:
- `docs/evidence/studies.md` (Advanced Studies resources, batches E2–E6);
- `docs/evidence/multimedia.md` and `docs/multimedia-coverage-audit.md` (recordings);
- `docs/permissions-inventory.md`;
- `docs/review-packages.md`;
- `docs/release-readiness.md`;
- `docs/educational-paths-plan.md`.

---

## 1. Executive summary

Catholic Companion is coherent, well-sourced and, by design, largely free. Its three learning layers (beginner topics with the Journey, Foundations, and Advanced Catholic Studies) have distinct purposes, and the automated protections all pass:
- free paths;
- held recordings;
- crisis search;
- authority labels on debate statements.

The audit found **no new release-blocking safety or doctrinal error**. The P0 blockers that remain are the ones already recorded: qualified review, permissions, privacy, accessibility testing, hosting, multimedia review and safeguarding sign-off.

**Most important findings:**

| # | Finding | Kind | Priority |
|---|---|---|---|
| 1 | Capital punishment is not covered anywhere, despite the 2018 revision of Catechism 2267 and *Dignitas Infinita* (2024) | Coverage gap (evidence) | P1 |
| 2 | One topic's patristic citation had been auto-linked to a non-existent Bible chapter (a 404) | Error (evidence); **fixed** | — |
| 3 | Foundations was described as "eleven units" in five places; it has ten | Stale copy (evidence); **fixed** | — |
| 4 | One duplicate resource (Summa I q.2 registered twice) | Duplicate (evidence); **merged** | — |
| 5 | "Reading Bonaventure" has no primary text in its free path. A CCEL edition marked public domain by CCEL exists, but its rights need confirming | Free-path gap | P1, owner decision |
| 6 | The Pentecostal tradition appears only as a name; official statements exist (Assemblies of God; Church of God) | Fair-representation gap | P1, owner decision |
| 7 | The Joint Declaration on Justification is quoted in four beginner topics but its PDF cannot be machine-read; the quotations need human verification | Verification gap | P1 |
| 8 | The "Miracles" lesson's free path has no Catholic or Church source | Educational gap | P1 |
| 9 | Practical Sunday and Communion topics are reachable from the Journey but are not part of any Foundations unit | Pathway gap | P1, F3 |
| 10 | Beginners face three entry points (Discover, Journey, Educational Paths) and two paths with similar names | Usability | P1, F3 |

**Link health is good.** All 1,690 distinct resource URLs and all 386 further citation links in the built pages were confirmed working:
- by request where sites allow it;
- in a real browser for the 112 pages that block automated requests (USCCB, Word on Fire, Britannica, the USCCB Bible).

**Overall verdict:** strong, accurate and humane at the level reviewed. It is not yet releasable: qualified human review and permissions remain the critical path.

## 2. Verified application inventory

### 2.1 Totals recalculated from the repository (2026-11-29, after F1 corrections)

| Measure | Reported baseline | Recalculated | Note |
|---|---|---|---|
| Original educational topics | 225 | **225** | Unchanged |
| Advanced subjects / modules / lessons | 17 / 77 / 216 | **17 / 77 / 216** | Unchanged |
| Unique resources used by lessons | 1,066 | **1,065** | −1: duplicate merged (C1) |
| Resources created for Advanced Studies | 882 | **882** | |
| Existing resources reused by lessons | 184 | **183** | −1 (C1) |
| Resources used in two or more subjects | — | **223** | |
| Lesson–resource references | 1,559 | **1,559** | |
| References with the relevant section reviewed | 699 | **699** | |
| Optional paid courses | 5 | **5** | Notre Dame STEP |
| Held recordings | 72 | **72** | `docs/evidence/held-recordings.json` |
| Application pages (build) | 499 | **499** | |
| Static export | 14,161 files / 154.9 MB | **unchanged** | Not re-run: F1 changed no route or file layout (E6 measurement, 2026-11-29) |
| Whole resource registry | 1,773 | **1,772** | −1 (C1) |
| Search entries | 2,304 | **2,303** | −1 (C1) |

### 2.2 Areas of the application

| Area | Route(s) | Audience | Purpose | Content (measured) | Strengths | Meaningful gaps | Duplication | Outstanding review |
|---|---|---|---|---|---|---|---|---|
| Homepage, Life's Greatest Questions | `/` | Anyone, especially newcomers | First contact; eight short answers | 8 questions with CCC and Scripture links and curated recordings | Warm, concise, sourced; hard questions (suffering, death) handled carefully | None found | — | Pkg 2.9; Q4 and Q6 recordings held (P0-9) |
| Discover | `/explore` | Curious and learning readers | Map of the whole app | Links to the Journey, Educational Paths, beliefs, Mary and the saints, 41 objections, Scripture, history, faith and reason, traditions, resources | Complete map | Many choices at once (§4) | Intended overlap with `/learn` | Usability (P1-5) |
| Journey to Catholicism | `/start` | Inquirers, OCIA participants | Practical steps and an OCIA companion | 3 "where are you" paths, 5 "need today" links, 11 OCIA groups, 8 OCIA questions, 5 after-reception items, 72 linked topics | Practical; points to the parish; states that it supplements formation | — | Shares topics with Foundations, by design | Pkg 3 (OCIA director) |
| Foundations | `/learn/foundations` | Anyone wanting an ordered introduction | Beginner sequence | 10 units, 44 essential and 59 further topics (103 distinct), with questions and "read alongside" links | Logical order; no advanced prerequisites | Sunday and Communion practice not in any unit (§5) | — | Pkg 2 |
| Advanced Catholic Studies | `/learn/studies/...` | Self-directed advanced learners | College-to-graduate guided study | 17 subjects, 77 modules, 216 lessons; 1,065 resources | Primary sources; authority levels; fair to other views | §6 | Reinforcement with topics, intended | Pkg 11 (42 items) |
| Catholic beliefs | `/category/beliefs` and others | All | Short answers to doctrine | 30 belief topics, plus Church (12) and history (7) | Sourced to CCC and Scripture | Capital punishment (morality, §9) | — | Pkg 2 |
| Scripture | `/category/bible` | All | Reading the Bible | 8 topics | Clear entry ("where to start") | — | — | Pkg 2; 10.4 paraphrase spot-check |
| Apologetics | `/apologetics` | Questioners, Protestants, skeptics | Objections and answers | 37 debate topics, 41 objection items, 155 labelled statements | Every non-Catholic perspective cites its own sources (52/52) | — | Reinforced at depth by Subject 15 | Pkg 2.6, 6.7 |
| Comparative traditions | `/apologetics/[tradition]` | Members of other traditions; inquirers | Fair description and comparison | 21 tradition entries (9 with full pages); 4 comparison topics | Measured language (no inflammatory terms found, §10) | Pentecostal entry is a name only | — | 6.7, P1-9 |
| Mass and sacraments | `/category/mass`, `/category/sacraments` | Newcomers and Catholics | Follow and understand the Mass | 51 Mass topics (41 Mass parts in order), 16 sacrament topics, 4 printable guides | Step-by-step; postures and responses | — | — | Pkg 4 (liturgist); 10.1 ICEL |
| Prayer and spiritual life | `/category/prayer`, `/category/church-year` | All | How to pray; the liturgical year | 7 prayer and 7 Church-year topics | Practical | — | — | Pkg 2, 4 |
| Mary, Saints and Martyrs | `/category/mary-and-the-saints` | All, including young readers | Examples of holiness | 34 topics: 24 profiles of 29 people, including 12 young-saint and 10 martyr profiles; Marian doctrine | History separated from tradition; feasts sourced | — | — | Pkg 1.8–1.9, 2.4, 2.7–2.10, 6.2–6.6, 8.3–8.5 |
| Faith and Life | `/life` | People in difficulty | Compassionate guidance | 12 topics in 8 groups; crisis support on 9 topics app-wide | Plain language (summaries average 79 words); no jargon found | 5 of 12 topics have no recording (deliberate: held for review) | — | Pkg 7, 8 |
| Spiritual Warfare | `/category/spiritual-warfare` | Catholics with questions about evil | Sober teaching, not fear | 10 topics | Christ's victory first; medical evaluation stated | — | — | Pkg 9 |
| Resource directory | `/resources` | All | Trusted sources | The whole registry, by type and subject | Access and rights labels | — | — | Pkg 10 |
| Find a Parish | `/find-a-parish` | Anyone | Locate a parish | 11,135 parish data files (OpenStreetMap derived) | Private, offline-capable | Upstream data errors (P1-6) | — | 10.9 (ODbL); P0-7 |
| Search and Saved | `/search`, `/saved` | All | Find and keep content | 2,303 entries; Saved for topics, lessons, traditions and resources | Crisis notice first; held items excluded; every lesson savable | 3G time-to-results 8.6 s | — | Pkg 7.1, 8.1 (P0-8) |

## 3. Mission-alignment assessment

Against "Discover God's love. Understand the truth. Live the faith." and the product principles.

| Principle | Assessment | Basis |
|---|---|---|
| Faithful to Catholic teaching | **Strong, pending qualified review.** Teaching is sourced to the Catechism, councils and papal documents, and authority levels are labelled in the debate sections and Advanced lessons | §9 sampling; existing checks |
| Welcoming to every background | **Strong.** Other traditions are described in their own words (52/52 perspectives cite their own sources); no inflammatory language was found | §10 |
| Accessible to newcomers | **Good, with wayfinding friction** (§4) | Rendered pages; Foundations structure |
| Rigorous for advanced learners | **Strong.** Primary sources, section references and authority levels | §6, §7 |
| Compassionate in hardship | **Strong.** Crisis-support blocks on 9 topics, 12 pastoral notes and 6 content notes in lessons, crisis search protections, held sensitive recordings | §11, §13 |
| Free-first | **Strong.** Every start, core and primary resource is free (build-enforced). Paid items: 5 optional courses, 80 optional books and 1 paid general resource | §7, §8 |
| Self-directed | **Preserved.** No quizzes, grades, deadlines, certificates or progress tracking exist | Code inspection |
| Easy to navigate | **Adequate; the main improvement area for F3** | §4 |
| Simple to maintain | **Good.** Static typed data and build-time validation, though the curriculum's size raises the maintenance load (link rot, current-law checks) | §18 |

**Risk of size undermining the mission:** the Advanced curriculum (216 lessons) is larger than all the beginner material combined. It is kept separate and is clearly labelled as optional deeper study. Its search entries are indexed by title only, so beginner searches still put beginner topics first, which the check suite enforces. *Recommendation:* keep Advanced Studies one level deeper in navigation in F3, and do not surface lessons on the homepage.

## 4. Beginner journey assessment

The method: realistic paths traced through the rendered pages (`/`, `/explore`, `/start`, `/learn`, `/learn/foundations` and category pages). No user testing was done; P1-5 remains open.

| Person | Likely path | Where to begin | What next | Essential vs optional | Practical help | When to seek a parish, priest or professional | Friction |
|---|---|---|---|---|---|---|---|
| 1. Never encountered Christianity | Home → Life's Greatest Questions → Foundations 1–2 | Clear (home) | Clear (Foundations order) | Clear ("essential" vs "further") | — | Unit 10 and Journey | Discover offers 9 cards at once |
| 2. Believes in God, knows little of Jesus | Home Q3 → Foundations unit 2 | Clear | Clear | Clear | — | — | — |
| 3. Protestant exploring | Discover → Common Questions, or a tradition page | Clear | Moderately clear: objections, then Foundations 4 | Partly: 41 objections with no "start with these" | Journey "Coming from another Church" | Journey, Unit 10 | Subject 14 and 15 lessons are discoverable only through Advanced Studies or search (intended) |
| 4. Considering becoming Catholic | Discover or Journey → "I'm considering" | Clear | Clear | Clear | Steps; marriage; family | Explicit ("talk with a parish") | — |
| 5. In OCIA | Journey → OCIA companion | Clear | Group-organized | Not ranked | Sponsors; Confession; Communion | States that it supplements the parish | 11 groups is long on phones (P2 in release readiness) |
| 6. First time at Mass | Journey "Need today" → first time at Mass; Mass guide | Clear | Mass parts in order | Clear | Printable guides; postures | Non-Catholics and Communion explained | — |
| 7. Newly received | Journey "After you're received"; Foundations 9 | Clear | Partly clear | Partly | Sunday obligation is in Mass topics but not in Foundations | — | §5 gap |
| 8. Practicing Catholic going deeper | Educational Paths → Advanced | Clear | Clear (suggested order) | Labelled optional | — | — | Advanced prerequisites assume some philosophy |
| 9. In grief or uncertainty | Home Q4 or Q6 → Faith and Life; search | Clear | Groups by need | Not applicable | Crisis blocks; prayers | Explicit in crisis blocks and pastoral notes | Some recordings held (deliberately) |
| 10. Seeking academic theology | Educational Paths → Advanced | Clear | Clear | Free path vs optional books and courses labelled | — | — | No credential (stated) |

**Are the three layers distinct?** *Evidence:* yes.
- **Journey:** practical and sacramental steps toward and after reception.
- **Foundations:** ordered beginner catechesis built from existing topics.
- **Advanced:** academic study.

The pages say so explicitly ("To learn the faith itself step by step…"; "Completing a path is not a degree").

**Confusing terminology and transitions (Recommendations for F3):**
1. "Discover" (navigation label), "Discover the Faith" (`/explore`) and "Discover the Catholic Faith" (home) name three different pages.
2. "Educational Paths" vs "Journey to Catholicism": newcomers may not know which to choose. The Journey's "I'm curious" card already routes to Foundations; make that the single most prominent "Start here".
3. `/start` still explains where the eight old Journey stages went. This was useful for returning users but is noise for new ones; consider collapsing it.
4. The 41 objections have no suggested starting set for Protestant readers.
5. `/explore` presents nine areas at once; consider grouping by intent (learn, live, find help).

Navigation was **not** redesigned in F1.

## 5. Foundations assessment

**Evidence:**
- 10 units; 44 essential topics (each essential in exactly one unit); 59 further topics; 103 distinct.
- Unit order: God → Jesus → Scripture → Church → Creed → Mary and saints → Mass and sacraments → prayer → moral life → next steps.
- No unit requires Advanced Studies; the links run the other way, with Unit 10 pointing to Advanced Studies as optional.

| Required area | Coverage | Unit(s) |
|---|---|---|
| God and his love | ✓ | 1 |
| Jesus Christ | ✓ | 2 |
| Sacred Scripture | ✓ | 3 |
| The Church | ✓ | 4 |
| Essential beliefs | ✓ | 5 |
| Salvation | ✓ (essential in 5; further in 2) | 2, 5 |
| Mary and the saints | ✓ | 6 |
| Mass and sacraments | ✓ | 7 |
| Prayer | ✓ | 8 |
| Christian moral life | ✓ | 9 |
| Practical Catholic living | **Partial**: `daily-spiritual-life`, fasting and the Church year in part, but not the Sunday obligation, receiving Communion or holy days | 8, 9 |
| Common questions and objections | ✓ (the "questions" field in units 1, 3–7) | — |
| Becoming Catholic | ✓ (Unit 10, linking to the Journey) | 10 |

**Findings:**
- **F-1 (P1):** add the existing topics `why-go-to-mass-on-sunday`, `how-to-receive-communion` and `who-can-receive-communion` (and optionally `holy-days-of-obligation` and `fasting-and-abstinence`) as further topics in Unit 7 or 8. They exist and are linked from the Journey, but a Foundations reader never meets them. *Owner approval* (a change to curriculum structure).
- **F-2 (P2):** units 2, 8 and 9 have no "questions" (objections) attached. Candidates already exist: `divinity-of-jesus` objections; `praying-directly-to-god`; `faith-and-works`.
- **Prerequisites and terminology:** no unexplained advanced terms were found in unit descriptions. Topics are written for beginners and carry `alsoKnownAs` for technical names. The ordering places "grace" (Unit 5) before the sacraments (Unit 7), which is sensible.
- **Repetition:** `how-are-we-saved` appears in units 2 (further) and 5 (essential). This is reinforcement, not duplication.

## 6. Advanced Catholic Studies assessment

**Structure (evidence):**
- 17 subjects in the approved study order (0, 1, 2, 3, 5, 6, 7, 9, 10, 11, 8, 12, 13, 4, 14, 15, 16);
- 77 modules; 216 lessons (10 foundational, 126 intermediate, 80 advanced);
- every subject has an overview and prerequisites;
- previous and next navigation follows the study order, enforced by check;
- the module counts match the approved plan, verified by `check:studies`.

**Lesson-level measurements (evidence):**

| Measure | Count | Assessment |
|---|---|---|
| Lessons without a "Church teaching and open questions" note | 33 | Mostly method and history-of-philosophy lessons where none is needed. *Recommend* (P2) adding one where doctrine meets philosophy: `law-and-eternal-law`, `the-common-good`, `justice-and-rights`, `typology`, `augustine-on-interpretation`, `the-ontological-argument` |
| Lessons without a resource in the "primary" role | 9 | Method lessons (how the Catechism works, tools for study, levels of teaching, and others) are acceptable. **`reading-bonaventure` lacks a primary text** (P1; see §8) |
| Lessons with fewer than three free-path resources | 2 | `how-to-read-the-summa` (a method lesson, acceptable); **`miracles`** (SEP and Hume only, with no Catholic source; P1) |
| Core or primary references without a section label | 133 of 772 | Mostly short documents, SEP entries and lectures. Broad cases to tighten (P2): *Magnifica Humanitas* as core in `antiqua-et-nova`; `st-ccc-creation` in `cosmology-and-creation`; Ravenna as core in two lessons |
| Lessons without related beginner topics | 34 | Philosophy and history lessons with no matching topic; acceptable |

**Sequencing and progression (assessment):**
- Philosophy precedes theology, as the plan intends.
- Subject 4 (Reading the Masters) is studied 14th, after the systematic subjects, so its lessons can assume Subjects 9–10, which they do and say.
- Subject 8 (Church history) is placed after 11, as in the approved order. *No sequencing problem found.*

**Duplication vs reinforcement:** the E6 lessons cross-reference rather than repeat earlier lessons, for example on the filioque, the Summa, the historical Jesus and natural law. Beginner topics and Advanced lessons on the same doctrine (Real Presence, purgatory, infallibility) were compared; the lessons add authority levels and primary sources (§9). *No unnecessary duplication found.*

**Disputed interpretations:** the sampled lessons label theological schools and debates; examples are listed in `docs/evidence/studies.md`.

**Self-directed and noncredentialed:** confirmed (§3).

## 7. Resource reconciliation

**Counts:** §2.1. **Access across the 1,065 lesson resources (evidence):**

| Access | Count |
|---|---|
| Free to read (copyrighted) | 523 |
| Public domain | 233 |
| Openly licensed | 28 |
| Free (general registry; legal basis recorded in `docs/evidence/studies.md`) | 194 |
| Free with registration | 2 |
| Commercial books (optional) | 80 |
| Paid courses (optional) | 5 |

**Verification classifications (preserved):**
- The **four academic levels** are preserved: availability (all study resources dated); section reviewed (699 references); read in full (0); qualified review (0).
- The **multimedia levels** are preserved, as Level 1 supplementary, Level 2 content-reviewed (transcript or recording) and Level 3 evidence source.
- 365 recordings are visible outside Advanced Studies: 342 Level 1 and 23 transcript-reviewed (Level 2).
- Advanced lessons use 121 recordings: 120 supplementary and 1 transcript-reviewed.
- On 17 Yale lectures, a lesson-level "section reviewed" mark shows the card label "Relevant transcript section reviewed". This matches the E3 method (the published transcript passage was located) and does not contradict the supplementary recording label.
- **No classification was upgraded in F1.**

**Audit results (evidence):**

| Check | Result |
|---|---|
| Duplicate identifiers | 0 (enforced) |
| Same URL, more than one entry | 6 groups. **1 true duplicate, merged (C1).** 5 are legitimately distinct sections on one page: *Dei Filius* and *Pastor Aeternus* on one page; two Catechism ranges on one page; verse ranges of Luke 1 and Acts 2; three Ripperger texts on one index |
| Same title and source | 0 |
| Unavailable resources | **0 of 1,690 distinct URLs.** 1,544 confirmed by request (including 15 rate-limited pages on a slower recheck); 34 YouTube videos confirmed playable on their watch pages (33 have embedding disabled, which does not matter because the app only links); 112 confirmed in a browser: 46 other sites (USCCB 27, Word on Fire 8, Britannica 3, and Caritas, HuffPost, OAPEN, Sunnah, al-Islam, CNEWA and Chabad) and 66 USCCB Bible chapters (all 68 registry chapters were opened). Two USCCB pages redirect to the correct page |
| Misclassified free or paid | 0. Free path enforced at build; the only paid items are 5 courses and 1 general book (`book-lambs-supper`, labelled Paid) |
| Free classic texts typed "book" | 79 entries. **Not an error:** the registry's convention for book-length works; they carry no purchase label |
| Two editions of one document | The Joint Declaration: 1999 original (topics) and 2019 multilateral edition (lessons). Legitimately different editions. *Recommend* (P2) using one in both places |
| Unsupported review labels | None found. `st-jddj` is never marked reviewed (enforced) |
| Missing exact section references | See §6 (133 core or primary without labels; most acceptable) |
| Catechism page labels | E6 74/74 correct. 89 earlier "from paragraph N" multi-page labels are deliberate |

## 8. Free learning pathway assessment

**Evidence:**
- Every one of the 77 modules and 216 lessons has a free start resource and at least one free core or primary resource, enforced by `content/index.ts` and `check:studies`.
- In samples (the E2–E6 editorial reviews and this audit), the free resources support the stated outcomes, with the exceptions below.

**Outstanding free-text gaps (investigated 2026-11-29):**

| Gap | Finding | Legitimate free option? | Recommendation |
|---|---|---|---|
| Augustine, *On Free Choice of the Will* | Tourscher's 1937 translation: HathiTrust rights "ic, Limited (search-only)". Russell (1968), Benjamin and Hackstaff (1964), Williams (1993) and King (2010) are all in copyright. An archive.org scan of the 1968 CUA translation is very likely unauthorized | **No** English translation; the Latin original is public domain | Keep the SEP summary as the free alternative, plainly labelled as not equivalent to the work; add Williams (Hackett) as an optional book (P2) |
| Bonaventure, *Itinerarium* | CCEL hosts *The Mind's Road to God* (translator "G. B.", from the 1938 Quaracchi text), marked "Rights: Public Domain" by CCEL. **Closeout:** it is George Boas's translation (published 11 December 1953), **renewed for copyright** (RE094493, 15 June 1981) | **No** (in copyright) | Not linked. The lesson now says why and points to the summaries; see §21 |
| Étienne Gilson | archive.org copy of *Reason and Revelation in the Middle Ages* (Scribner, 1938), carrying an uploader's Public Domain Mark. **Closeout:** **renewed** (R375693, 10 December 1965) | **No** (in copyright) | Not linked; keep `bk-gilson-spirit` optional |
| Yves Congar | Joseph Komonchak's translation of a Congar essay, published on Commonweal (2012; opened in a browser) | **Free to read; permission from Congar's estate unknown** | P2: a possible further-reading link with a permissions flag; otherwise keep the Kerr book and the Church Life Journal article |
| Gregory Palamas | No public-domain English translation found. Full texts online (for example on azbyka.ru) are of unconfirmed authorization | **No** | Keep the St Andrews "Divine Energies" article (CC BY-NC) and the optional books |
| Pentecostal statement of faith | Assemblies of God "Statement of Fundamental Truths" (official page, opened in a browser); Church of God (Cleveland) "Declaration of Faith" (official; HTTP 200) | **Yes** (official denominational pages) | **P1, owner decision:** add it to the `pentecostal` tradition entry (currently a name only) and to the lesson "Evangelical and Pentecostal Christianity" |

No unauthorized copy was used or linked. The five optional paid courses are unchanged; no problem was found with them.

## 9. Theological consistency findings

**Method:** priority doctrines were compared across beginner topics, debate sections and Advanced lessons by targeted search and reading of the relevant summaries and teaching notes. This was a sample, not a reading of every paragraph.

| Doctrine | Beginner topic | Advanced lesson | Consistent? |
|---|---|---|---|
| Real Presence | "truly become the Body and Blood… body, blood, soul, and divinity" | Defined dogma (Trent 13); Aquinas's account as theology; *Mysterium Fidei* 24 | ✓ |
| Purgatory | Final purification; "not… a place of punishment like hell" | Defined (Florence; Trent 25); fire and duration not defined | ✓ (matches CCC 1031) |
| Hell and predestination | Exists, eternal; "God predestines no one to go to hell" (CCC 1037) | Same, with Orange and Trent | ✓ |
| Papal infallibility | Does not mean sinless; solemn definitions are rare | Pastor Aeternus ch. 4; LG 25; what infallibility is not | ✓ |
| Justification | Grace, not earned; JDDJ cited | Trent defined; JDDJ an official agreement, not a definition | ✓ (but see the JDDJ verification gap) |
| Evolution | Allowed with conditions (soul, original sin) | *Humani Generis* 36–37; JP2 1996; ITC 2004 | ✓ |
| Salvation outside the Church | Positive reformulation (CCC 846–848) | Same, with *Dominus Iesus* and the Dupuis notification | ✓ |
| Orthodox sacraments | True sacraments (CCC 1399) | UR 14–15 | ✓ (4 places) |
| Eucharistic fast | One hour, except water and medicine | — | ✓ (3 topics) |
| Mary: "Co-redemptrix" | — | *Mater Populi Fidelis* (2025) | ✓ |
| Exorcism and mental illness | Bishop's permission; medical evaluation | Spiritual theology lessons on discernment | ✓ |

**Findings:**
- **T-1 (P1): capital punishment is absent.** No topic or lesson mentions the death penalty, Catechism 2267 as revised in 2018 ("inadmissible"), *Fratelli Tutti* 263–270 or *Dignitas Infinita* 34, although the human-dignity topic and Subject 13's "Political Authority, War and Peace" are natural places. This is an omission, not an error. Resolution: one short, carefully sourced section in each, distinguishing the 2018 revision's authority and its continuity with earlier teaching. *Theologian review; owner approval* (new content).
- **T-2 (P1): the Joint Declaration quotations** (JDDJ 15 and 40, in `faith-and-works` and elsewhere) cannot be machine-verified. Neither automated extraction nor the browser's PDF reader returned text. *A human should check the quotations against the PDF* (theologian or ecumenist).
- **T-3 (P2): authority-level vocabulary differs by layer.** Debate sections use four labels (dogma, doctrine, apologetic argument, opinion). Lessons use a finer scale (defined dogma, definitive teaching, other authoritative teaching, theological opinion, canon law, liturgical law, prudential judgment). Beginner topics are mostly unlabelled. They are not inconsistent, but readers meet different words. *F3:* a small shared legend linking to `what-is-dogma` and the lesson "Dogma, Doctrine and Theological Opinion".
- **No inconsistency requiring correction was found** in the doctrines sampled. Every doctrinal statement still requires qualified review (P0-1).

## 10. Apologetics and comparative religion findings

**Evidence:**
- 37 debate topics with 41 objection items. Discoverable from `/apologetics#arguments`, Explore ("All 41 objections") and search.
- Every non-Catholic perspective in the debate sections cites that tradition's own sources (52 of 52).
- Language scan:
  - "heresy" appears mainly in titles of patristic works (*Against Heresies*);
  - "cult" appears only inside a quotation from a mythicist author;
  - "idolatry" appears in answering the objection that Catholics worship images;
  - no "false religion" or "false prophet" was found.
  - *No inflammatory or unnecessarily confrontational wording found.*
- The Latter-day Saints are named as they name themselves.
- The 155 debate statements are labelled dogma, doctrine, apologetic argument or opinion, which distinguishes established teaching from argument (package 2.6).
- Subject 15 adds the arguments at full strength (Hume, Mackie, Hick in their own words) and states the limits of historical argument.

**Findings:**
- **A-1 (P1):** the Pentecostal tradition is listed by name only (§8).
- **A-2 (P2):** the 41 objections have no suggested starting set for, say, a Protestant reader (§4).
- **Held-resource restrictions are preserved**: 72/72, by check.

## 11. Faith and Life, saints and spiritual warfare

**Faith and Life:**
- 12 topics in 8 groups. Crisis-support blocks appear on 9 topics app-wide, 6 of them in Faith and Life.
- Summaries average 79 words; no academic terms were found.
- The suffering answers explicitly avoid simplistic explanations (for example, "suffering is not a sign of weak faith").
- 5 of the 12 topics have no visible recording, because their candidates are held for clinical review. That is deliberate, and recordings should not be added just to raise coverage.

**Saints and Martyrs:**
- 24 profiles covering 29 people, 12 young-saint and 10 martyr profiles.
- Documented history, tradition and uncertainty are separated in each profile.
- The young-martyr note and the held Pedro Calungsod sentence remain under safeguarding review (8.3–8.4).
- St Maria Goretti remains deliberately unpublished (8.5).
- No glorification of violence was found in the measures applied, but **this needs the safeguarding reviewer's judgment** (P0-beta).

**Spiritual Warfare:**
- 10 topics: Christ's victory first, ordinary Christian life emphasized.
- Exorcism is presented as reserved, with medical evaluation, and the frightened reader is directed to a priest.
- No academic terms; summaries average 68 words.
- The Ripperger passages remain flagged (9.4, 10.6).

**Accessibility to ordinary readers:** confirmed by measurement (no jargon found in these three areas). Sentence-level readability was not assessed by a human.

## 12. Multimedia assessment

| Measure | Count | Source |
|---|---|---|
| Topics with at least one recording | 192 of 225 (85.3%) | Measured |
| Topics without recordings | 33 (mostly sensitive topics with held candidates, plus `muhammad-and-the-quran` and `finding-a-parish`) | Measured; reasons in `docs/multimedia-coverage-audit.md` §0h |
| Visible recordings outside Advanced Studies | 365 | Measured |
| Availability-checked (Level 1) | 342 | Measured |
| Relevant content reviewed (Level 2, transcript) | 23 | Measured |
| Fully reviewed (watched in full) | 0 | — |
| Qualified review | 0 | — |
| Held recordings | 72 | `held-recordings.json` |
| Recordings in Advanced lessons | 121 (120 Level 1, 1 transcript) | Measured |
| Recordings needing additional review | The 25 homepage recordings, then queue tier B (P0-9); sensitive topics (grief, anxiety, death, suffering, the devil, exorcism, abortion, sexuality) | Existing queue |

**Labels:** "Supplementary · content not yet reviewed" and "Transcript reviewed" accurately describe the evidence. A lesson card with a located transcript passage says "Relevant transcript section reviewed".

**Naming (P2, documentation only):** the multimedia scale calls transcript review "Level 2". The academic scale's level 2 is "section reviewed", and `docs/evidence/studies.md` maps transcript review to academic level 3. The scales are separate and the labels shown to readers are correct, but the shared word "Level" invites confusion in reviewers' documents.

**Printable guides:** 4, linked to the publishers' own files: the Mass responses, *Ordinario de la Misa*, the USCCB postures guide and the USCCB lectio divina guide. All are reachable from the Mass topics and the Journey "need today" links. No relevance problem was found.

No recording was added or released in F1.

## 13. Permissions and safeguarding findings

**Permissions (consolidated; nothing resolved by F1):**

| Area | Status | Where recorded |
|---|---|---|
| Scripture: paraphrases of NABRE; links to bible.usccb.org | Human spot-check of 20 paraphrases outstanding | Inventory row 2; 10.4 |
| Catechism quotations | Footnote notice in place; reviewer to confirm | Row 3; 10.3 |
| Liturgical texts (ICEL people's responses) | ICEL confirmation (Draft D) | Row 1; 10.1 |
| Vatican, LEV and Compendium prayers | LEV inquiry (Draft A) not sent | Rows 4–5; 10.2 |
| Contemporary Catholic authors and Ripperger | Legal advice or permission (Draft B) | Rows 6, 8; 10.6 |
| Sheen books and scan links | Renewal status to confirm | Row 7; 10.5 |
| Other traditions' texts | Policies not reviewed | Row 11; 10.8 |
| Contemporary translations of classics (Peers on CCEL; Quo Primum translator; Catholic Culture copy of the 1996 instruction; Galileo letter on Fordham; Maritain Center books; St Andrews CC BY-NC; CCEL *Pensées* and *Orthodoxy*) | Flagged, not resolved | Package 10 additions (E2–E6) |
| New candidates from F1 (not added): Boas *Itinerarium* (CCEL "public domain"), Gilson 1938 (uploader PD mark), Komonchak's Congar translation | Must be confirmed before any link | This report §8 |
| Multimedia and PDFs (linked only) | Confirm the linking approach | Rows 12–13; 10.10 |
| OpenStreetMap parish data (ODbL), OpenFreeMap and OpenMapTiles | Compliance review | Row 14; 10.9 |

All existing permission flags are preserved.

**Safeguarding (evidence):**
- Crisis search: 70/70 safety searches behave as expected, and no study page appears in crisis search (enforced).
- Pastoral notes in lessons: 12. Content notes: 6. Crisis-support blocks: 9 topics.
- Notes that must stay in place are enforced by checks.
- Held recordings: 72/72 absent from every surface.
- The educational vs individual-advice distinction is stated throughout ("talk with a priest", "a qualified counselor or doctor", 988 and findahelpline.com). It was preserved.

**Review requirements for sensitive material:** packages 1, 7, 8 and 9, plus the E5 and E6 additions to packages 1 and 8, cover every pastoral note and content note. The young-martyr pages and the held sentence remain P0-beta.

## 14. Consolidated qualified review requirements

**Adopted in the F1 closeout.** The authoritative version, with item numbers covering all 117 items, is now in `docs/review-packages.md` ("Consolidated reviewer assignments" and package 12). The table below is the F1 proposal, kept for the record.

The 110 items in `docs/review-packages.md` (packages 1–11), plus the P0 and P1 items in release readiness that have no package, are consolidated here **by reviewer**. Individual items and their questions stay authoritative in `docs/review-packages.md`. This table only groups them so that one qualified person can take a coherent assignment.

| Reviewer | Consolidated assignment (items) | Approx. size | Priority |
|---|---|---|---|
| **Catholic theologian** (systematic) | Pkg 2 (10 items); Advanced 11.3, 11.6, 11.13, 11.18–11.23, 11.25–11.27; T-1 (capital punishment, if added); T-2 (JDDJ quotations); T-3 (authority vocabulary) | Largest | P0 |
| **Priest or experienced catechist** | Pkg 1 (9); homepage answers (2.9, shared with the theologian); pastoral notes in E2–E6 lessons (package 1 additions) | Medium | P0, P0-beta |
| **OCIA director** | Pkg 3 (5); Journey "need today" and after-reception; Foundations F-1 | Small | P0 |
| **Biblical scholar** | 11.11–11.12 (Subject 5); Yale lecture balance; the Scripture paraphrase spot-check jointly with permissions (10.4) | Small | P0 |
| **Church historian** | Pkg 6.1–6.6; 11.14–11.15, 11.17; the Galileo lesson (part of 11.41) | Medium | P0 |
| **Catholic philosopher** | 11.1–11.10 (Subjects 0–3); Subject 4 (11.35–11.36); philosophy of mind and AI (part of 11.41); the `miracles` lesson | Medium–large | P0 |
| **Sacramental and liturgical specialist** | Pkg 4 (5); 11.28–11.29; P1-4 (OCIA ritual and U.S. Missal) | Medium | P0 |
| **Eastern Catholic specialist** | The Eastern parts of 11.28–11.29; "The Eastern Catholic Churches" and Palamas lessons (part of 11.37) | Small | P0 |
| **Canon lawyer** | Pkg 5 (5) | Small | P0 |
| **Moral theologian** | 11.31; the moral parts of pkg 2; T-1 jointly with the theologian | Small–medium | P0 |
| **Catholic bioethicist** | 11.33; enhancement and transhumanism (part of 11.41) | Small | P0 |
| **CST specialist** | 11.32; AI ethics, work and war (part of 11.41) | Small | P0 |
| **Ecumenical and interreligious specialists, with readers from the traditions** | 6.7; P1-9; 11.37–11.38; A-1 (Pentecostal, if added) | Medium | P0 / P1 |
| **Clinical mental-health professional** | Pkg 7 (5); pastoral notes on doubt, suffering and AI companionship (E6); scrupulosity notes (E4–E5) | Small–medium | P0 |
| **Safeguarding specialist** | Pkg 8 (7), including P0-8 sign-off and D7 hotlines; the abuse-reporting notices in lessons; the Shoah content note (with a Catholic–Jewish relations reader) | Medium | P0, P0-beta |
| **Priest experienced in deliverance ministry** | Pkg 9 (5) | Small | P0 |
| **Copyright and permissions reviewer** | Pkg 10 (10) plus the E2–E6 additions; the F1 candidates (§8) | Medium | P0 |
| **Accessibility and usability reviewer** *(new grouping; no package existed)* | P0-5 (assistive-technology testing on iPhone, Android, Chrome and Safari); P1-5 (beta tasks T1–T9); §4 wayfinding findings | Medium | P0 / P1 |
| **Multimedia reviewer** (priest or catechist) | P0-9 (the 25 homepage recordings, then tier B); P1-8 (held recordings, with the clinical and deliverance reviewers) | Medium | P0 |

**Overlaps removed in this view:**
- Grief recordings appear in packages 1.6, 7.5 and P1-8. One review, by the priest and the clinician together, settles all three.
- Fairness to other traditions appears in 6.7, P1-9 and 11.38. One ecumenical reviewer group covers all three.
- Abuse-reporting wording appears in 5.4, 8.2 and the E5 lesson notice. The safeguarding specialist leads, with canon-law input.

**Kinds of review:**

| Kind | What it means here | Status |
|---|---|---|
| Automated checks | Build validation; `npm run check` (safety, held, saints, learning, studies); link checks | Done; all pass |
| AI-assisted editorial review | Passage-level checks of cited sections; structural and consistency audits such as this one | Done (partial by nature) |
| Human content review | A person (owner or tester) reading pages and recordings | Not done (beyond the owner's batch approvals) |
| Qualified professional review | The reviewers above, named and dated | **Not started** |
| Ecclesiastical approval | Not sought. No *imprimatur* or *nihil obstat* is claimed or implied | Not applicable unless the owner seeks it |

## 15. Prioritized issues and recommendations

The existing release blockers **P0-1 to P0-10** (`docs/release-readiness.md`) remain open and are not repeated. Below are the issues identified or reconfirmed by F1.

| ID | Priority | Affected content | Evidence | Why it matters | Recommended resolution | Expertise | Owner approval? | Milestone |
|---|---|---|---|---|---|---|---|---|
| F1-01 | P1 | `human-life-dignity`; Subject 13 "Political Authority, War and Peace" | No mention of the death penalty anywhere (search) | A common question; current teaching changed in 2018 | Add a short sourced section (CCC 2267; FT 263–270; DI 34) | Moral theologian | **Yes** (new content) | F1 follow-up |
| F1-02 | P1 | `reading-bonaventure` | No primary text; the CCEL edition is marked PD by CCEL | A reading lesson without the text | Add the CCEL *Mind's Road to God* as primary, with a permissions flag | Permissions | **Yes** | F1 follow-up |
| F1-03 | P1 | `pentecostal` tradition; "Evangelical and Pentecostal Christianity" | Name-only tradition; official statements opened | Fair representation of one of the largest Christian movements | Add an overview from the AG Statement and the Church of God Declaration | Ecumenist, Pentecostal reader | **Yes** | F1 follow-up |
| F1-04 | P1 | `faith-and-works` and 3 other topics | JDDJ PDF not machine-readable | Quotations unverified | Human check of JDDJ 15 and 40 against the PDF | Theologian or ecumenist | No | Review |
| F1-05 | P1 | `miracles` lesson | Free path is SEP and Hume only | A Catholic curriculum lesson with no Catholic source | Add *Dei Filius* ch. 3 (verified in E6) and/or Summa I q.105 a.7 | Philosopher | **Yes** (minor content) | F1 follow-up |
| F1-06 | P1 | Foundations units 7–8 | Sunday obligation and Communion topics not in any unit | Newly received and newcomer practice | Add the three existing topics as further topics | OCIA director | **Yes** (structure) | F3 |
| F1-07 | P1 | Home, Discover, Journey, Educational Paths | Three "Discover" names; two path names; 9 cards | Newcomers may not know where to start | One "Start here"; group Discover by intent | Usability reviewer | **Yes** | F3 |
| F1-08 | P1 | Review plan | No accessibility or usability package existed | P0-5 and P1-5 had no reviewer brief | Use the §14 grouping as package 12 | Accessibility reviewer | No | Review |
| F1-09 | P2 | 6 philosophy and history lessons | No teaching note | Readers benefit from doctrine/philosophy boundaries | Add brief notes | Theologian | No (minor) | F1 follow-up |
| F1-10 | P2 | `antiqua-et-nova`, `cosmology-and-creation`, two dialogue lessons | Long documents as core without sections | Overly broad assignment | Add paragraph pointers | — | No | F1 follow-up |
| F1-11 | P2 | Authority labels across layers | Different vocabularies | Consistency for readers | Shared legend | Theologian; designer | Yes | F3 |
| F1-12 | P2 | Joint Declaration entries | Two editions registered | Maintenance | Use one edition | — | Yes | F1 follow-up |
| F1-13 | P2 | Citation linker (`lib/citations.ts`) | Patristic "Ephesians 18" was auto-linked as Scripture (fixed, C3) | Could recur | A check that every built bible.usccb.org link has a valid chapter number | Developer | No | F2 |
| F1-14 | P2 | Docs | Multimedia "Level 2" vs academic levels | Reviewer confusion | Rename to "M1–M3" in docs only | — | No | Docs |
| F1-15 | P2 | Free-text gaps (Augustine, Gilson, Congar, Palamas) | §8 | Original-author reading | Keep the alternatives; add optional books; check rights of the candidates | Permissions | Partly | Ongoing |
| F1-16 | P1 | Search on slow networks | 3G median 8.59 s (E6) | Usability | D8 options | Developer | **Yes** (D8) | F2 |
| F1-17 | P2 | Static export size | 3,026 application files (E6) | Hosting headroom (29%) | Review segment-file output with D1 | Developer | Yes (D1) | F2 |

**Not counted as issues:**
- YouTube embedding disabled on 33 linked videos (irrelevant to linking).
- "Book" typing of free classics (a convention).
- Multi-page Catechism labels (deliberate).
- Topics without recordings that are held on purpose.

## 16. Minor corrections completed

| # | Correction | Files | Evidence |
|---|---|---|---|
| C1 | **Duplicate resource merged:** `aquinas-five-ways` and `aquinas-summa-i-q2` were the same Summa question (same URL). The E2 evidence had proposed merging them at reconciliation. The topic `does-god-exist` and the lesson `aquinas-reading-path` now use `aquinas-summa-i-q2`, and the duplicate entry was removed | `content/resources.ts`, `content/topics/faith-and-reason.ts`, `content/curriculum/reading-the-masters.ts` | URL audit (§7) |
| C2 | **Stale count:** Foundations was described as "eleven" units in five places; it has ten | `app/learn/page.tsx`, `app/learn/foundations/page.tsx` (2), `app/start/page.tsx`, `content/search-entries.ts` | `foundationsUnits.length === 10` |
| C3 | **Broken citation link:** in `mother-of-god`, Ignatius of Antioch's "(Ephesians 18)" was auto-linked to `bible.usccb.org/bible/ephesians/18` (a USCCB 404, confirmed in a browser). It now reads "(Letter to the Ephesians 18)", which is clearer and is not linked. The frozen-Marian-text guard (`docs/evidence/marian-snapshot.json`) was updated for that one paragraph | `content/topics/mary-and-saints.ts`, `docs/evidence/marian-snapshot.json` | Built-link audit (§7) |
| C4 | **Evidence regenerated:** `docs/evidence/studies.md` now reflects C1 (1,065 resources) and records the merge | `docs/evidence/studies.md` | — |

No theological wording, structure, navigation, resource classification or count of topics, subjects, modules or lessons was changed.

## 17. Decisions requiring owner approval

1. **F1-01:** add capital-punishment coverage, a short sourced section in one topic and one lesson.
2. **F1-02:** add the CCEL *Mind's Road to God* (Bonaventure) as a primary text, with a permissions flag.
3. **F1-03:** add a Pentecostal overview from the official AG and Church of God statements.
4. **F1-05:** add a Catholic primary source to the `miracles` lesson.
5. **F1-06:** add the Sunday and Communion topics to Foundations (structure).
6. **F1-07 and F1-11:** F3 wayfinding and a shared authority legend.
7. **F1-12:** consolidate the two Joint Declaration entries.
8. **D8 and D1** (existing): search optimization and static export, for F2.
9. Whether to treat the browser verification in §7 as closing **P0-10**. The links that refuse automated checks were all opened on 2026-11-29; the list in `docs/evidence/multimedia.md` (Phase 8) should be compared by the owner before closing.
10. Whether to adopt the §14 reviewer grouping (including a new package 12 for accessibility and usability) in `docs/review-packages.md`.

## 18. Recommended next milestones

- **F1 follow-up (small, content):** F1-01, -02, -03, -05, -09, -10 and -12 if approved, each verified and reviewed like an E-batch, with no new architecture.
- **F2, technical optimization:**
  - search payload and slow-network time (D8; 3G 8.6 s, 478 KB gzipped);
  - static-export file count (D1; segment files);
  - a citation-link regression check (F1-13);
  - the MapLibre development files in the build output (existing P2);
  - the lockfile update (D9).
- **F3, user experience:** one "Start here"; Discover grouped by intent; naming of "Discover" and the paths; suggested first objections for Protestant readers; Foundations F-1 and F-2; the authority-label legend; collapsing the legacy Journey-stage map; OCIA companion length on phones.
- **Review:** send the §14 assignments when the owner chooses. Qualified review is the critical path to release.

## 19. Verification results

All run on 2026-11-29 after the F1 corrections.

| Check | Result |
|---|---|
| `npm run lint` | Clean |
| `npm run typecheck` | Clean |
| `npm test` | 44/44 pass |
| `npm run build` | 499/499 pages |
| `npm run check:safety` | 70/70 |
| `npm run check:held` | 72 held recordings, 2,303 search entries, 3,671 generated files: 0 problems |
| `npm run check:saints` | 895/895 (after the C3 snapshot update) |
| `npm run check:learning` | 355/355 |
| `npm run check:studies` | 17,610/17,610 (free paths, navigation, search, Saved, notes) |
| Registry link check | 1,690/1,690 distinct URLs resolve (1,544 by request; 34 YouTube playable; 112 in a browser) |
| Built-page citation links | 386 further links: 169 by request (all 200); 217 Bible links validated by book and chapter range, with 10 uncommon book slugs opened in a browser; 1 invalid link found and fixed (C3) |
| Built output | The broken Ephesians link, the "eleven units" wording and the removed id are all absent from the build |
| Preserved | 225 topics; 17 subjects; 77 modules; 216 lessons; 72 held; crisis-search exclusion; navigation; search and Saved; complete free paths |

The static export was not re-run, because F1 changed no route or file structure; the E6 measurement stands. The 32-run performance test was not repeated, because no search code or index structure changed; the index lost one entry.

## 20. Honest limitations of the audit

- **Not every paragraph was read.** Theological consistency was checked by sampling priority doctrines and searching for known risk patterns, not by reading all 225 topics and 216 lessons in full.
- **No recording was watched or listened to.** Multimedia figures come from the registry and earlier evidence.
- **The beginner journeys were traced on rendered pages by an AI.** No real users were observed (P1-5 remains open).
- **Link checks confirm that a page opens with the expected title,** not that its content is unchanged since it was verified. Bible links beyond the 68 registry chapters and 10 sampled books were validated by structure (book name and chapter range), not opened individually.
- **Rights findings for the candidate texts** (Boas, Gilson, Komonchak) rest on the hosts' own statements. No renewal search succeeded, and no legal judgment is made.
- **The JDDJ PDF could not be read by any available tool,** so its quotations remain unverified.
- **AI-assisted review is not qualified review and not ecclesiastical approval.** Every P0 review item remains open.

---

## 21. F1 closeout (2026-11-29)

These are the owner-approved limited corrections. No subject, module or lesson was added or removed, no navigation changed, and no dependency was added.

### 21.1 Approved content corrections

**F1-01, capital punishment: done.**
- **`/topic/human-life-dignity`:** one new paragraph covering:
  - historical acceptance, with Aquinas's argument (Summa II-II q. 64 a. 2);
  - *Evangelium Vitae* 56 ("very rare, if not practically non-existent");
  - the 2018 revision of CCC 2267 ("inadmissible because it is an attack on the inviolability and dignity of the person"; the Church works for abolition worldwide);
  - the CDF's explanation ("an authentic development of doctrine that is not in contradiction with the prior teachings of the Magisterium");
  - *Dignitas Infinita* 34;
  - the distinction from legitimate defence (CCC 2265).
- **Subject 13, "Political Authority, War and Peace":** an intro sentence, an outcome and a teaching note. The note separates current authoritative teaching (CCC 2267, 2018, by rescript; *Fratelli Tutti* 263–270; *Dignitas Infinita* 34) from historical positions (Aquinas; the earlier Catechism text), and notes the theological discussion.
- **Sources, all read on 2026-11-29:**
  - CCC 2263–2267 (vatican.va, revised text);
  - the CDF rescript (approved in the audience of 11 May 2018; published 1 August 2018);
  - the CDF Letter to the Bishops, 2–8;
  - *Evangelium Vitae* 56;
  - *Fratelli Tutti* 263, 267, 269;
  - *Dignitas Infinita* 34;
  - Summa II-II q. 64 a. 2 (the body of the article).
- **Review:** items 2.11 and 11.43 (moral theologian and theologian).

**F1-02, Bonaventure: investigated; not linked.**
- CCEL's *The Mind's Road to God* is George Boas's translation (the preface is signed "G. B."; Latin text of the Quaracchi *Tria Opuscula*, 5th edition, 1938). It was published on 11 December 1953 by the Liberal Arts Press.
- **Stanford's Copyright Renewal Database records renewal RE094493 (15 June 1981), claimant George Boas.** The translation is therefore in US copyright, despite CCEL's "Public Domain" label. EWTN hosts the same text.
- No legitimate free English edition was established, so nothing is linked.
- The lesson's teaching note now explains this and states that the summaries are not equivalent to reading the work; the Latin is public domain.
- **Gilson:** while checking, I found that *Reason and Revelation in the Middle Ages* (1938) was renewed too (R375693, 1965), so the archive.org copy marked public domain is not linked either.
- A check now forbids linking either text. Both findings are recorded in package 10.

**F1-03, Pentecostal theology: done.**
- The existing `pentecostal` tradition entry (previously a name only) now has an overview, differences, sources and related topics, which gives it a page within the existing comparative-traditions section. No new curriculum section was created.
- **Sources, both read:**
  - the Assemblies of God Statement of Fundamental Truths, articles 1 and 5–10 (read on ag.org in a browser);
  - the Church of God (Cleveland) Declaration of Faith, the whole statement.
- **Coverage:** biblical authority, salvation, the baptism in the Holy Spirit (distinct from and subsequent to the new birth), spiritual gifts and tongues as initial evidence, sanctification, believers' baptism by immersion, the Lord's Supper and foot washing, worship, and divine healing.
- **Denominational variation:** the Church of God's Holiness view of sanctification vs the Assemblies of God's; Oneness Pentecostals noted as differing on the Trinity and not described.
- **Catholic comparison:** charisms (CCC 799–801, read) and the sacraments.
- The lesson "Evangelical and Pentecostal Christianity" now cites both statements as primary sources.
- **Review:** item 11.44 (ecumenist with a Pentecostal reader).

**F1-05, miracles: done.**
- The lesson now has two Catholic primary sources:
  - *Dei Filius* ch. 3 and canon 3.4 (read): miracles are possible, knowable, and signs of revelation;
  - Summa I q. 105 a. 7 (read): a miracle is an effect whose cause is hidden from all, that cause being God.
- CCC 156 (read) is further reading.
- The teaching note distinguishes defined teaching from Aquinas's theological definition.
- **Review:** item 11.45.

### 21.2 Joint Declaration on Justification

- **No HTML edition on vatican.va or christianunity.va.** Searched and tried the likely addresses (404).
- **Readable copies exist** on IARCCUM (iarccum.org/doc/1503) and Catholic Culture. They agree word for word on the passages checked.
- **Every quotation in the four beginner topics was read** against those copies and matches: JDDJ 15, 25–27, 26, 38, 40 and 43.
- Both copies are third-party, and the official LWF PDF still cannot be machine-read, so **the human verification requirement is retained** (package 2).
- **The two registry entries are kept:**
  - the 1999 original (`joint-declaration-justification`), used in topics;
  - the 2019 edition with the Methodist, Anglican and Reformed statements (`st-jddj`), used in lessons.
  - They are different editions with different contents, so they are not textually equivalent and merging them could break references.

### 21.3 P0-10 link verification

Item-by-item accounting: `docs/evidence/p0-10-link-reconciliation.md`.

- Phase 8 reported 62 of 553 non-YouTube general-registry links refusing automated requests, without listing them individually.
- The registry was unchanged until F1 (891 entries, 553 non-YouTube at commit `3c6f597`), so the accounting covers:
  - the 72 links on the named blocking hosts, one by one;
  - all 553.
- **All 553 open correctly:** 503 by request, 45 in a browser, 4 on a recheck, and 1 removed (its URL is still live).
- **Recommendation: close P0-10 (link availability) on the owner's approval.** This is availability only; it does not affect content review (P0-9), permissions (P0-3) or academic review.

### 21.4 Review plan

**Adopted** in `docs/review-packages.md`:
- consolidated reviewer assignments covering every item;
- a new package 12 (accessibility and usability: 12.1–12.3);
- new items 2.11 and 11.43–11.45 for the closeout content.

Items: 110 → **117**. No item was removed. Overlaps are reviewed together but signed off individually. A coverage check found that 11.30, 11.39 and 11.40 had no reviewer in the F1 proposal; they are now assigned.

### 21.5 Deferred improvements (approved, not implemented)

- **F3, approved:**
  - add the existing Sunday-obligation and Communion topics to suitable Foundations units (F1-06);
  - establish one clear beginner starting point;
  - reduce the duplicated "Discover" terminology;
  - sharpen the distinction between Journey, Foundations and Advanced Studies (F1-07).
- **F2, approved:** an automatic regression check that every generated bible.usccb.org link has a valid book and chapter (F1-13). This is in addition to the existing F2 scope (D8 search payload; D1 export file count).
- **BS0, proposed future milestone: Liturgical Bible Study Research and Planning.** Studying Scripture with the liturgical year and the Sunday readings, for individuals, families, OCIA participants and parish groups. Not researched, designed or implemented; it awaits a separate approved planning prompt.

### 21.6 Counts after the closeout

| Measure | F1 | Closeout |
|---|---|---|
| Topics / subjects / modules / lessons | 225 / 17 / 77 / 216 | Unchanged |
| Resources created for Advanced Studies | 882 | **887** (+5: CDF rescript, CDF letter, Summa I q. 105, AG statement, Church of God declaration) |
| Unique lesson resources | 1,065 | **1,070** |
| Lesson–resource references | 1,559 | **1,570** (+11) |
| References with the relevant section reviewed | 699 | **710** (+11; each passage read) |
| Tradition pages | 9 | **10** (Pentecostal) |
| Application pages | 499 | **500** |
| Whole registry / search entries | 1,772 / 2,303 | **1,777 / 2,308** |
| Held recordings / paid courses | 72 / 5 | Unchanged |
| Review items | 110 | **117** |

### 21.7 Still unresolved

- **The JDDJ quotations:** human check against the official PDF.
- **Free texts:** no free English translation of *On Free Choice of the Will*, the *Itinerarium*, Gilson, Congar or Palamas.
- **All P0 release blockers except P0-10,** which is recommended for closure: qualified review, permissions, privacy, accessibility, hosting, parish data pipeline, safety sign-off and multimedia review.
- **F1-09 to F1-17** (P2 and F2/F3 items), as listed in §15.

Verification results are given in the closeout report and `docs/release-readiness.md`.
