# Educational Paths & Catholic Studies: plan

**Status:** plan **approved by the owner** with the decisions below (2026-11-28). **E1–E6 approved and committed. F1 (final curriculum reconciliation) substantially approved; F1 closeout complete (2026-11-29), awaiting approval:** see `docs/final-curriculum-reconciliation.md` (§21 for the closeout). **Next milestones:** F2 (technical optimization, including a Bible-citation regression check); F3 (user experience, including the approved Foundations and wayfinding changes); **DL0, Daily Catholic Companion research and planning: approved with owner decisions (DL0 closeout, 2026-11-29); awaiting approval to begin DL1.** The roadmap is DL1–DL9, then F2 (technical optimisation; parts in parallel with DL4–DL6), F3 (UX and accessibility), F4 (qualified review and permissions; reviews may begin earlier), F5 (hosting and deployment readiness), F6 (private beta) and F7 (public launch). BS0 (Liturgical Bible Study) is folded into the DL plan as DL6; see `docs/daily-catholic-companion-plan.md`. The DL1–DL9 milestones come before F2 onward; F2 (D1, D8) should be scheduled no later than DL9. All 17 subjects are now written; none has had qualified academic review, and the curriculum is not approved for release. Final curriculum reconciliation and technical optimization have not begun.
- No account was created, nothing was purchased, and no institution or reviewer was contacted.
- Resource checks are automated access checks (§10). They are not academic or theological review, and nothing here has had qualified review.

## Approved decisions (owner, 2026-11-28)

| # | Decision | Approved |
|---|---|---|
| 1 | Foundations and Journey | The learning sequence moves to **Foundations of the Catholic Faith** (`/learn/foundations`); `/start` keeps the practical journey (becoming Catholic, OCIA, after reception). **One shared source** (`content/learning.ts`). Every `/start#stage-n` link preserved and verified |
| 2 | Lesson pages | One page per advanced lesson |
| 3 | Search | Academic resources indexed by **title only**; subjects, modules and lessons discoverable by titles, descriptions, keywords and subject names |
| 4 | Paid courses | A small, curated selection with verified access conditions and dated prices |
| 5 | Book links | Publisher and WorldCat links where available, plus legitimate free editions |
| 6 | Topic pages | **No** "Study further" section in V1 |
| 7 | Scope before public deployment | **All of E1–E6.** No unfinished Advanced curriculum at public launch; work proceeds in batches; a controlled private beta may come earlier if its release conditions are met |
| 8 | Address | `/learn` |
| 9 | Common questions | Woven through Foundations; no separate objections unit |
| 10 | Academic review | **Required before public publication** of advanced material. Focused review packages to be prepared; reviewers not contacted |

**Further requirements from the approval:**
- **No school mechanics:** no tests, quizzes, assignments, capstones, dissertations, grades, certificates, deadlines, mandatory schedules, accounts or progress tracking. Learners may follow the sequence or explore any subject.
- **Counts are estimates, not quotas** (about 70 modules, 200 lessons, 600–750 resources). Quality first: no filler, and no important subject dropped to save effort.
- **Free first:** every module has a complete free pathway; books and courses are optional.
- **Progression within lessons, where appropriate:** (1) an accessible introduction; (2) academic articles, lectures or courses; (3) primary sources; (4) advanced scholarship and competing interpretations. Not every lesson needs all four, but the curriculum as a whole must progress from introductory college level to graduate and scholarly study.
- **Formats are alternatives, not cumulative:** written, video and audio, presented as choices.
- **Precise recommendations:** chapters, sections, questions, articles or lecture titles, not links to whole libraries.
- **Labels:** official teaching, theological opinion, historical scholarship, philosophical argument, disputed interpretation, non-Catholic scholarship, secular academic perspective.
- **Per-resource record:** title; author or instructor; publisher or institution; direct URL; format; difficulty; access; verification date; recommended section; reason; perspective; review status. Prices only when reliably verified. No affiliate links or rankings.
- **Unchanged:** all multimedia verification levels, sensitive-content review, held-recording protections (64), Phase 8 findings and release blockers.

## Batch E1: implemented (2026-11-28), awaiting approval

**What was built:**
- **Discover:** an Educational Paths card directly below Journey to Catholicism, linking to both paths.
- **`/learn`:** a hub for the two paths, stating there are no tests or accounts and that completing a path is not a degree.
- **`/learn/foundations`:** unit 0 (how to use this path) and units 1–10, as in §3. Each unit has essential topics, common questions, "go deeper" topics, next steps where relevant, and a Catechism and Scripture reading.
  - All links point to **existing topics**; no articles were duplicated.
  - Each Catechism link was opened and confirmed to contain its starting paragraph.
- **`/start`:** refocused on the practical journey.
  - The eight stages are replaced by a Foundations card plus a short, always-visible list, "Where the eight Journey stages are now".
  - That list carries the `#stage-1`…`#stage-8` anchors, each linking to the matching Foundations unit (or to Common Questions or Becoming Catholic); the anchored row is highlighted.
  - `#curious`, `#considering`, `#ocia`, `#becoming` and `#new-catholic` are kept.
- **`/learn/studies`:** the framework only.
  - It lists 17 subjects in "Start here" plus Parts I–V, with each subject's position in the suggested order, all marked **in preparation**.
  - No subject or lesson pages are linked until published.
- **Search:** 14 new entries (the hub, Foundations, its 10 units, and Advanced Catholic Studies with all subject names as keywords). The Journey entry is re-described for the practical journey.
- **Saved:** every Foundations topic is already savable on its page. A `lesson:` kind will be added with the first lesson pages (E2); no empty plumbing was added now.
- **Navigation:** `/learn` pages mark the Discover tab, as `/start` does.

Subject 4, Reading the Masters, is listed in Part I, and subject 0 forms a separate "Start here" group. The owner approved this placement at the E1 closeout.

---

## Batch E2: Introduction and Philosophy (subjects 0–3), implemented 2026-11-28, awaiting approval

**Published:** 4 subjects, 17 modules, 50 lessons. Subjects 4–16 remain *in preparation*, with no pages and no links.

| Subject | Modules | Lessons |
|---|---|---|
| 0 Introduction to Catholic Studies | Faith Seeking Understanding · The Catechism and the Weight of Church Teaching · Reading Primary Sources · Tools for Study | 7 |
| 1 Logic, Knowledge and the History of Philosophy | Logic · Knowledge and Certainty · Ancient Philosophy · Medieval and Modern Philosophy · Contemporary Philosophy | 17 |
| 2 Being, Nature and God | Philosophy of Nature · Metaphysics · Natural Theology · Philosophy of Religion | 14 |
| 3 The Human Person, Ethics and Natural Law | The Human Person · Happiness and Virtue · Natural Law · The Common Good and Political Life | 12 |

**Lessons by level:** 8 foundational, 27 intermediate, 15 advanced. Scholarly-level material appears inside lessons, for example Wippel, Stump, Finnis, the scholarly SEP entries and Aquinas's *De ente*. No whole lesson is labelled scholarly yet.

**Departures from §4 (for approval):**
- Subject 2's Module 4 (philosophy of religion) has two lessons, the problem of evil and miracles. Faith and reason sits in Subject 0, as it underlies the whole curriculum.
- Subject 0 omits the planned biblical-languages lesson, because no free Latin or Greek grammar could be verified. Its tools lesson lists the Latin *Corpus Thomisticum* for those who already read Latin.
- Subject 1 adds "Plotinus and Neoplatonism", the bridge to Augustine.

**Lesson structure (one shape for every subject; E3–E6 add data only):**
- Title, level, introduction, why it matters, outcomes, key terms (35 lessons), and "Church teaching and open questions" (26 lessons).
- A suggested order, following the approved progression:
  1. Start here (one free, accessible resource).
  2. Understand it more deeply (academic explanations).
  3. Read the primary sources.
  4. Going further (optional free supplementary resources and advanced scholarship).
  5. Optional books and courses.
- Other formats are marked "Or instead", as alternatives.
- Related Catholic Companion topics, and previous and next links across the whole curriculum.
- Every page states when links were checked, and that the lesson was prepared with AI-assisted research and has not been reviewed by qualified scholars.

**Resources:**
- 253 used: 229 new and 24 reused from the registry, including *Fides et Ratio*, *Veritatis Splendor*, *Dei Filius*, the Compendium and existing Aquinas 101 videos.
- Every module has a complete free path. 251 resources are free with no sign-up; 2 (Institute of Catholic Culture courses) are free with sign-up. None is paid.
- Records and permissions notes: `docs/evidence/studies.md`.

**Architecture (new files, each justified):**
- `content/curriculum/{introduction,logic-knowledge,being-nature-god,human-person}.ts`: lesson data, one file per subject, keeping `content/studies.ts` readable.
- `content/resources-studies.ts`: the academic resources, merged into the one registry (`content/resources.ts`) so Saved, search and the Resources directory reuse them.
- `components/lesson-resources.tsx`: one small component that renders a lesson's resources with sections, levels, perspectives and library links, reusing `CardLink` and `SaveButton`.
- Two routes: `app/learn/studies/[subject]/page.tsx` and `app/learn/studies/[subject]/[lesson]/page.tsx`, approved decision 2. Both static, with `dynamicParams = false`.
- `scripts/checks/studies.mjs` (`npm run check:studies`): curriculum regression checks.

**Type extensions:**
- `Resource`: `level`, `perspective`, `verified`, `edition`, `worldcat`, `freeEdition`, `price` and `priceVerified`.
- `access`: adds `audit`, `partial` and `subscription`, with labels.
- Bookmark kind `lesson`, and search kind `lesson`.

**Search:**
- Subjects and lessons are indexed by title, key terms, module and subject names, and introduction.
- Study resources are indexed by title only (decision 3).
- All study pages carry `avoid-in-crisis`, so they are never listed under crisis guidance.
- The search data grew by 8.0%: 1,367,170 to 1,476,558 bytes, within the §12.3 estimate.

**Pages:** 320 static pages (+54: 4 subject pages and 50 lesson pages). Lesson pages are 13–14 KB gzipped.

**Gaps and limitations:**
- No paid course could be verified as adding value, so none is recommended.
- Biblical and classical languages are not covered.
- The Institute of Catholic Culture's courses require a free account.
- Eight podcast pages rate-limit rapid checking; each was verified with a slower check.
- No resource was read or watched in full.

### E2 closeout (2026-11-28)

**Owner decisions:**
- **Approved:** the Plotinus lesson; faith and reason in Subject 0; the lesson architecture; the search and Saved implementation.
- **D10:** Open Yale PHIL 176 stays held. The course page and seven candidate lectures are now on the held list (72 entries), with publication conditions.
- **D11:** keep researching exceptional optional paid courses through E3–E6, and revisit philosophy at final reconciliation. There is no quota.
- **Latin and Greek:** the gap stays open, for the Scripture and primary-source subjects.

**Access, reconciled:** 253 resources = 229 free with no sign-up (public domain 58, open access 171) + 2 free with registration + 22 commercial books (buy or borrow; never counted as free). The earlier "251 free" wrongly included the books. Books now display "Buy or borrow from a library". Every module keeps a complete free path, enforced at build time.

**Verification levels:**
1. Availability verified: all 253.
2. Relevant section reviewed: 18 references in 7 lessons.
3. Substantive review: 0.
4. Qualified academic review: 0.

Mapped to the multimedia levels in `docs/evidence/studies.md`.

**Representative review:** Act and Potency, The Five Ways, Faith and Reason, Debates in Natural Law Theory, and Critics of Natural Theology. Corrections:
- two wrong encyclopedia sections;
- a misquoted line of Aquinas;
- an ambiguous Vatican I reference;
- a jurisprudence article used as an ethics start;
- an overstated description of new natural law;
- Hume's Part 9 mislabelled;
- a missing free resource for Kant's objection.

Six further corrections were found while checking sections (`docs/evidence/studies.md`).

**Resource projection:** E2 used 4.6 new resources per lesson. With growing reuse, the whole curriculum should need about 680–780 new resources. The working range is revised from 600–750 to **650–850**; this is not a cap.

**Search performance:** unchanged from Phase 8. Slow 4G: usable in 3.87 s (3.8 s before). 3G: 7.77 s (7.6 s). Transfer: 630 KB (610 KB). Queries: 10–71 ms.

## Batch E3: Scripture, revelation, the Fathers and Church history (subjects 5–8), implemented 2026-11-28, awaiting approval

**Published:** 4 subjects, 20 modules, 42 lessons. **Cumulative:** 8 subjects, 37 modules, 92 lessons.

| Subject | Modules | Lessons |
|---|---|---|
| 5 Sacred Scripture | Inspiration, Canon and Interpretation · The Pentateuch and Salvation History · Prophets, Wisdom and Psalms · The Gospels and the Historical Jesus · Paul and the Apostolic Writings · Biblical Theology and Typology | 15 |
| 6 Revelation, Tradition and the Magisterium | Revelation and Faith · Tradition and the Development of Doctrine · The Magisterium · Theological Method | 7 |
| 7 Early Christianity and the Church Fathers | The Apostolic Fathers and the Apologists · Martyrs and Persecution · The Great Fathers of East and West · Monasticism · How the Fathers Read Scripture | 11 |
| 8 Church History and the Ecumenical Councils | The Early Councils · East and West · The Medieval Church and the Universities · The Reformation and Trent · The Vatican Councils and the Modern Church | 9 |

**Departures from §4 (for approval):**
- Subject 5 adds an optional lesson, "Hebrew, Greek and Latin", which addresses the language gap (P1-10).
- Subject 8's East–West module has one lesson. A filioque lesson was not added, because the Vatican's study of the Greek and Latin traditions on the procession of the Spirit could not be located on christianunity.va.

**Architecture:** no change. Lessons are data only: four new `content/curriculum/` files, resources appended to `content/resources-studies.ts`, and E3 subjects published in `content/studies.ts`. There is one small display rule in `components/lesson-resources.tsx`: a recording whose transcript section was reviewed for a lesson says "Relevant transcript section reviewed", instead of "content not yet reviewed". Checks were extended.

**Resources:**
- E3 uses 215 resources (154 new, 61 reused). The cumulative total is 459 (383 new study resources, 76 reused from the registry).
- Access (cumulative): 281 open access (copyrighted, free to read), 114 public domain, 25 openly licensed, 2 free with registration, 37 commercial books (buy or borrow). There are 0 paid courses, 0 audit and 0 subscription.
- **Verification:** availability for all 459. Relevant section reviewed for 113 references in 48 lessons (95 of them in E3). No substantive or qualified academic review. Video transcripts could not be retrieved from YouTube, so no YouTube video is above availability level (enforced by a check).

**Resource projection:**
- E2 and E3 used 383 new resources over 92 lessons (4.2 per lesson).
- The remaining roughly 108 lessons (subjects 4 and 9–16) at 3–3.5 each would add about 330–380, giving **about 710–760 new resources in total**. That is within the 650–850 working range; it is a projection, not a quota.

**Search and size:**
- Search data: 1.57 MB raw (+6% since E2).
- Search page: 413 KB gzipped.
- Slow 4G: usable in 3.96 s (3.87 s at E2). 3G: 7.99 s (7.77 s). Queries: 10–64 ms.
- Pages: 366 (+46).
- Projected static export: about 12,960 files now, about 13,200 at completion, against the 20,000 limit.

### E3 closeout (2026-11-28)

**Owner decisions:**
- **Approved:** the optional ancient-language lesson; the "Relevant transcript section reviewed" label.
- **Academic review plan:** includes Scripture, Church history and patristics specialists (package 11; not contacted).
- **Continuing:** paid-course research, with no quota (D11).
- **Still open:** the modern classical Latin grammar gap.

**Filioque:**
- **Added to E3** as "The Filioque Controversy" (Subject 8, East and West module). The sources are verified, and Catholic and Orthodox positions are each stated from their own sources: the Catechism (243–248), the Creed of 381 (public-domain translation), Florence, the Vatican's 1995 clarification (EWTN copy; not on vatican.va), the 2003 North American Orthodox–Catholic agreed statement (availability only), and the Orthodox Church in America.
- **Reserved for later subjects:** the theology of the procession of the Spirit (Subject 9) and the dialogue (Subject 14).
- Totals are now 43 lessons in E3 and **93 cumulative**.

**Permissions:** papalencyclicals.net uses Tanner's copyrighted translation. The early-council lessons now use the public-domain NPNF translation on New Advent (enforced by a check). Lateran IV, Florence, Trent and Unam Sanctam stay on third-party pages, as recorded in package 10.

**Safeguarding:** a new optional `contentNote` on lessons, used on the two martyrdom lessons. Factual notes added to two Yale lectures.

**Search defect found and fixed:**
- The failed slow-4G run traced to a real defect: text typed into the static fallback search box before the interactive search mounted was discarded. All 32 test loads failed before the fix; 32 of 32 succeed after it.
- The fix is one change in `components/search.tsx`.
- Results ready: median 3.87 s on slow 4G (worst 3.88 s), 7.83 s on 3G (worst 7.85 s). Subsequent queries: 6–8 ms.

## Batch E4: Systematic theology (subjects 9–11), implemented 2026-11-28, awaiting approval

**Published:** 3 subjects, 12 modules, 38 lessons (1 foundational, 23 intermediate, 14 advanced). **Cumulative:** 11 subjects, 49 modules, 131 lessons.

| Subject | Modules | Lessons |
|---|---|---|
| 9 God, Trinity and Christ | The Triune God · Trinitarian Theology: The Fathers and Today · Christology · The Holy Spirit | 12 |
| 10 Creation, Grace, Salvation and the Last Things | Creation and the Human Person · Sin and Grace · Redemption and Salvation · The Last Things | 13 |
| 11 Church, Mary and the Saints | The Mystery of the Church · Peter, the Pope and the Bishops · Mary: Dogmas, Devotion and Private Revelation · The Communion of Saints | 13 |

**Scope:**
- The modules follow §4 exactly.
- Lessons that touch E3 material develop the theology rather than repeat the history: Christology, the procession of the Spirit (building on the E3 filioque lesson) and the primacy.
- Subject 11's Mariology module has four lessons, because private revelation is treated separately, as §4 names it.

**Architecture:** no change. Lessons are data only:
- three new `content/curriculum/` files;
- resources appended to `content/resources-studies.ts`;
- subjects 9–11 published in `content/studies.ts`;
- check updates in `scripts/checks/learning.mjs` and `scripts/checks/studies.mjs`.

No new dependencies and no new client JavaScript.

**Resources:**
- E4 uses 252 resources (192 new, 60 reused: 22 from E2–E3, 38 from the shared registry).
- The cumulative total is 683 (585 new study resources, 98 reused).
- **Access (cumulative):**
  - open access (copyrighted, free to read): 408;
  - public domain: 192;
  - openly licensed: 25;
  - free with registration: 2;
  - commercial books (buy or borrow): 55;
  - paid course: 1 (optional; Notre Dame STEP Christology, $99, verified 2026-11-28).
- **Verification:**
  - Availability is checked for all.
  - The relevant section was reviewed for 319 references (198 of them in E4).
  - No substantive or qualified academic review has been done.
  - Limitations: the Joint Declaration PDF; OAPEN could not be re-checked; YouTube captions.

**Resource projection:**
- E2–E4 used 585 new resources over 131 lessons (4.5 per lesson).
- About 70 remaining lessons (subjects 4 and 12–16) at 3–3.5 each would add about 210–245, giving **about 800–830 new resources in total**.
- That is within the 650–850 planning range but near its top. It is a projection, not a quota.

**Search and size:**
- Search data: 1.69 MB raw (+7.5% since E3).
- Search page: 432 KB gzipped.
- Pages: 408 (+41).
- Slow 4G: 16/16 runs succeed, results ready in a median 3.98 s (E3: 3.87 s).
- 3G: 16/16 runs succeed, median 8.04 s (E3: 7.83 s).
- Queries: 6–8 ms.
- Static export: about 13,150 files, estimated; about 13,500 projected at completion, against the 20,000 limit.

### E4 closeout (2026-11-28)

**Added lessons:** three lessons, bringing E4 to 41 lessons and the cumulative total to **134 lessons** in 49 modules:
- "The Mysteries of Christ's Life" (Subject 9);
- "The Resurrection of Jesus Christ" (Subject 9);
- "Predestination, Grace and Human Freedom" (Subject 10).

**Resources:** 58 references (43 section-reviewed) and 52 new study resources, including two optional courses. E4 now uses 305 resources, with 241 section-reviewed references. The cumulative total is 735 resources, with 362 section-reviewed references.

**Pastoral notes:** a new optional `pastoralNote` field, separate from `contentNote` because it gives pastoral context rather than a warning. The approved wording is used on "Purgatory, Hell and Christian Hope" and "Predestination, Grace and Human Freedom" (text in `docs/evidence/studies.md`). It remains subject to pastoral and safeguarding review.

**Paid courses:**
- **Added:** Notre Dame STEP *Ecclesiology* (John Sehorn) and *In God's Image: The Mystery of Creation* (John Cavadini), $99 each. Both are optional.
- **Not added:** *Mary in the Catholic Tradition* and *The Doctrine of Salvation in Jesus Christ*, because their pages name no instructor.

**OAPEN:** confirmed in a browser (Oxford University Press; CC BY-NC-ND 4.0).

**Remaining coverage commitments** (to be completed before final curriculum approval; details in `docs/evidence/studies.md`):

| Topic | Placement | Batch |
|---|---|---|
| Essence–energies distinction; Gregory Palamas | Subject 14, The Christian East and Orthodoxy (cross-references from Subjects 9 and 12) | E6 |
| Laity and religious life | Subject 12, spiritual theology (states of life) | E5 |
| Eastern Catholic Churches | Subject 14, The Christian East (liturgical traditions in Subject 12) | E6 |
| Liberation theology | Subject 13, Catholic social teaching | E5 |
| Feminist theology | Subject 15, contemporary challenges (cross-references from Subjects 3 and 11) | E6 |

## Batch E5: Sacraments, liturgy and spirituality; moral theology, social teaching and bioethics (subjects 12–13), implemented 2026-11-28, approved and committed

**Published:** 2 subjects, 10 modules, 36 lessons (23 intermediate, 13 advanced). **Cumulative:** 13 subjects, 59 modules, 170 lessons.

| Subject | Modules | Lessons |
|---|---|---|
| 12 Sacraments, Liturgy and Spiritual Theology | Sacramental Theology · The Eucharist · Liturgical Theology and History · Spiritual Theology: The Carmelite, Ignatian and Other Traditions · Mysticism and Discernment | 18 |
| 13 Moral Theology, Social Teaching and Bioethics | Foundations: Veritatis Splendor and Conscience · Virtues and Law in Aquinas · Catholic Social Teaching · Bioethics: The Beginning and End of Life · Sexual Ethics | 18 |

**Departure for approval:** the spiritual-theology module adds Benedictine, Franciscan and Dominican spirituality, and states of life, to the approved Carmelite and Ignatian focus. Its title is extended accordingly.

**E4 commitments completed:**
- laity and religious life ("States of Life");
- Eastern Catholic liturgical traditions;
- liberation theology.

Still reserved for E6: Palamas and the essence–energies distinction; the Eastern Catholic Churches (ecclesial and ecumenical aspects); feminist theology.

**Architecture:** no change. The lessons are data only, using the existing `pastoralNote` and `contentNote` fields. Two new curriculum files; resources appended; checks updated.

**Resources:**
- E5 uses 214 resources (152 new, 62 reused).
- The cumulative total is 932 (787 new study resources, 145 reused).
- **Access (cumulative):**
  - open access (copyrighted, free to read): 577;
  - public domain: 254;
  - openly licensed: 26;
  - free with registration: 2;
  - commercial books: 68;
  - optional paid courses: 5.
- The relevant section was reviewed for 560 references (198 of them in E5).

**Resource projection:** 787 new study resources over 170 lessons. The remaining lessons (subjects 4 and 14–16, about 30–45) at 3–4 each would add about 110–170, giving **about 900–960 in total**. That is above the 650–850 planning range, which was an estimate, not a quota. The growth comes mostly from the Catechism and Summa section entries, which are small links.

**Pastoral care:** seven pastoral notes and three content notices. The bioethics and sexual-ethics lessons need pastoral review before release.

**Search and size:**
- Search data: 1.81 MB raw (+6.3%).
- Search page: 453 KB gzipped.
- Pages: 449.
- Slow 4G: 16/16 runs succeed, median 4.10 s.
- 3G: 16/16 runs succeed, median 8.27 s.
- Queries: 6–8 ms.
- Static export: about 13,330 files, estimated.

## Batch E6: Reading the Masters; ecumenism and religions; apologetics; faith, science and AI (subjects 4 and 14–16), implemented 2026-11-29, approved and committed

**Published:** 4 subjects, 18 modules, 46 lessons (21 intermediate, 25 advanced). **Cumulative:** all 17 subjects, 77 modules, 216 lessons.

| Subject | Modules | Lessons |
|---|---|---|
| 4 Reading the Masters | Augustine · Aquinas: The Summa and Its Sources · Anselm and Bonaventure · Newman: Development and Assent · Twentieth-Century Masters | 12 |
| 14 Ecumenism, Eastern Orthodoxy and World Religions | Ecumenism · The Christian East · Protestant Traditions · Judaism and Islam · Other Religions and Interreligious Dialogue | 12 |
| 15 Apologetics and the Evangelization of Culture | The History of Apologetics · Classical Arguments and the Challenge of Atheism · Responding to Contemporary Challenges · Evangelization and Culture | 12 |
| 16 Faith, Science, Technology and AI | Faith and Reason: Fides et Ratio · Science and Theology · Philosophy of Mind and the Soul · Artificial Intelligence and Human Nature | 10 |

**Departure for approval:** Subject 15 adds "The Case for the Church: Authority and Its Limits", because the checklist names Catholic authority. The Aquinas module has two lessons and does not repeat Subject 1's lesson on the Summa.

**Deferred commitments, all completed:**
- Palamas and the essence–energies distinction ("Theosis and Gregory Palamas");
- the Eastern Catholic Churches in their ecclesial and ecumenical aspects;
- feminist theology ("Feminist Theology and Catholic Teaching": history, approaches, diversity, contributions, criticisms, relationship to Catholic teaching, and scholarship distinguished from advocacy).

**Architecture:** no change and no new dependency. Four curriculum files; resources appended; checks updated. Copy that still said only the philosophy subjects were available was corrected on /learn and /learn/studies.

**Resources (E6):**
- 271 used, cited 329 times;
- 95 new registry entries;
- 176 existing entries reused: 137 already used in earlier lessons and 39 used in a lesson for the first time;
- 139 references section-reviewed;
- no new paid course;
- 12 new optional books.

**Pastoral care:**
- three pastoral notes: doubt; suffering; AI companionship, with 988 and findahelpline.com;
- one content notice: the Shoah.

**Search and size (final E6 baseline):**
- Search data: 1.96 MB raw (2,302 entries when measured; 2,304 after the final two additions).
- Search page: 478 KB gzipped.
- Pages: 499.
- Slow 4G: 16/16 runs succeed, median 4.25 s.
- 3G: 16/16 runs succeed, median 8.59 s.
- Queries: 6–10 ms.
- Fresh static export (scratch copy): 14,161 files (11,135 parish data and 3,026 application files), 154.9 MB.

### Preliminary reconciliation of all 17 subjects (2026-11-29)

| # | Subject | Batch | Modules | Lessons | References |
|---|---|---|---|---|---|
| 0 | Introduction to Catholic Studies | E2 | 4 | 7 | 44 |
| 1 | Logic, Knowledge and the History of Philosophy | E2 | 5 | 17 | 103 |
| 2 | Being, Nature and God | E2 | 4 | 14 | 88 |
| 3 | The Human Person, Ethics and Natural Law | E2 | 4 | 12 | 83 |
| 4 | Reading the Masters | E6 | 5 | 12 | 103 |
| 5 | Sacred Scripture | E3 | 6 | 15 | 96 |
| 6 | Revelation, Tradition and the Magisterium | E3 | 4 | 7 | 42 |
| 7 | Early Christianity and the Church Fathers | E3 | 5 | 11 | 70 |
| 8 | Church History and the Ecumenical Councils | E3 | 5 | 10 | 66 |
| 9 | God, Trinity and Christ | E4 | 4 | 14 | 137 |
| 10 | Creation, Grace, Salvation and the Last Things | E4 | 4 | 14 | 138 |
| 11 | Church, Mary and the Saints | E4 | 4 | 13 | 91 |
| 12 | Sacraments, Liturgy and Spiritual Theology | E5 | 5 | 18 | 155 |
| 13 | Moral Theology, Social Teaching and Bioethics | E5 | 5 | 18 | 117 |
| 14 | Ecumenism, Eastern Orthodoxy and World Religions | E6 | 5 | 12 | 88 |
| 15 | Apologetics and the Evangelization of Culture | E6 | 4 | 12 | 79 |
| 16 | Faith, Science, Technology and AI | E6 | 4 | 10 | 59 |
| | **Total** | | **77** | **216** | **1,559** |

**Checks:**
- **Every approved module is implemented.** Every module has a complete free path, enforced at build time and by `npm run check`.
- **Navigation, search and Saved work:** checked for every lesson by `check:studies`, plus a live browser test of search and Saved.
- **Foundations and Advanced remain distinct.** All 225 topics are intact.

**Resource counts (methodology):**

| Measure | E5 | E6 (final) |
|---|---|---|
| Unique resources used by lessons | 932 | **1,066** |
| Study registry entries (new resources created for Advanced Studies) | 787 | **882** (+95) |
| Existing general-registry resources reused | 145 | **184** |
| Resources used in two or more subjects | 103 | **223** |
| Lesson–resource references | 1,230 | **1,559** |
| References with the relevant section reviewed | 560 | **699** |
| Optional paid courses | 5 | 5 |

The earlier projection of 900–960 resources was exceeded (1,066), as expected from the Catechism and Summa section entries. The planning range was an estimate, not a quota.

**Open items for final curriculum reconciliation (not begun):**
- remaining free-text gaps (*On Free Choice of the Will*, the *Itinerarium*, Gilson, Congar, Palamas, a Pentecostal statement);
- *In Unitate Fidei* (2025) as a candidate resource;
- 89 multi-page Catechism labels in E2–E3, which are deliberate but could be split;
- the search payload (D8).

## 1. Mission and educational philosophy

**What it is:** a structured, self-paced Catholic education for anyone, at no cost. It runs from "where do I begin?" to graduate-level primary sources and scholarship.

**What it is not:** a school. There are:
- no tests, assignments, grades, certificates, credits or deadlines;
- no progress tracking and no accounts.

Completing it confers **no degree and no equivalence** to an academic qualification, and every page says so.

**Principles:**
1. **Guide, don't rewrite.** Lessons are short, resource-focused pages that point to the best existing material. Catholic Companion's own topics already cover the introductory explanations.
2. **Free first.** Every module has a complete free pathway. Books and paid courses are optional enrichment, clearly marked.
3. **Primary sources at the center.** Scripture, the Fathers, councils, Aquinas, magisterial documents and classic texts, read closely. Popular videos introduce; they are never the whole curriculum.
4. **Honest labels.** Each recommendation says what it is:
   - dogma, Church teaching, theological opinion or philosophical argument;
   - historical scholarship or a disputed interpretation;
   - private revelation;
   - a non-Catholic or secular academic perspective.

   Where an author departs from Catholic teaching, the note says so.
5. **Fewer, better.** One clear starting resource per lesson, then a few alternatives for readers, listeners, viewers and primary-source students.

---

## 2. Existing content audit

### 2.1 What exists (all preserved)

**Topics: 225 in 16 categories.**
- What Catholics Believe 30; The Church 12; The Sacraments 16; The Mass 51.
- Bible 8; Church History 7; Mary, Saints & Martyrs 34 (24 profiles); Faith and Reason 4.
- Common Questions 5, plus 37 debate sections on other pages; Becoming Catholic 10.
- Prayer 7; Church Year 7; Catholic Life 3; Moral Life 9; Faith & Life 12; Spiritual Warfare 10.

**Resources: 891.**
- 131 Church documents (vatican.va) and 92 primary sources of other traditions.
- 216 articles and 76 books, 70 of them free online (New Advent, CCEL, public-domain scans).
- 365 visible recordings (342 Level 1, 23 Level 2) and 64 held recordings, outside the registry and protected by `npm run check:held`.

**Academic-grade material already in the registry:**
- 62 New Advent texts (Fathers and the *Summa*) and 10 CCEL classics.
- 131 magisterial documents.
- 20 Thomistic Institute and Aquinas 101 resources, and 5 Stanford Encyclopedia articles.
- 0 open university courses; 0 paid courses (1 paid resource in all).

### 2.2 Journey to Catholicism and the OCIA companion (`/start`)

The page does **two jobs**:
- **A learning sequence:** 8 stages, 40 essential and about 80 "go deeper" topics, from Discovering God to Living as a Catholic.
- **The practical journey:** "need today" links, "If you're considering becoming Catholic", the OCIA companion (11 groups and 8 questions for a catechist), and "After you're received".

**Finding:** the proposed Foundations path overlaps the first job almost completely. Adding Foundations as a separate path would create two parallel beginner sequences, which the brief forbids.

**Recommendation (decision 1):**
- **Separate the two jobs, with one data source for the sequence.**
  - The learning sequence becomes **Foundations of the Catholic Faith**: refined to 11 units, open to anyone, and not oriented toward conversion.
  - `/start` keeps the practical journey, and links to Foundations for "learn the faith step by step".
- **Old links keep working:**
  - `/start` keeps a compact list of the units, with the existing `#stage-1`…`#stage-8` anchors, each linking to Foundations.
  - The Journey's data (`content/journey.ts`) moves its stage list into the shared Foundations data.

### 2.3 Mapping to the beginner path

Every Foundations unit is covered by existing topics (§3). **No new articles are needed for the beginner path.**

**Gaps for complete beginners:**
- **A "How to use this path" introduction.** About one screen of text on the new page; not a topic.
- **A short orientation to the Bible's structure.** Existing topics cover it partly (*What is the Bible?*, *Where to start reading the Bible?*). One reading list in the unit fills it; no new article is needed.

### 2.4 Mapping to the advanced path

Existing topics give **introductions** to most advanced subjects. Each advanced lesson links back to them as the starting point.

| Existing content | Serves advanced subjects |
|---|---|
| beliefs (30), church (12) | 6, 9, 10, 11 |
| bible (8) | 5 |
| history (7), Church Fathers topics, saint profiles | 7, 8 |
| faith-and-reason (4), does-god-exist, what-is-truth | 2, 3, 16 |
| sacraments (16), mass (51), prayer and church-year (14), spiritual-warfare (10) | 12 |
| morality (9), Faith & Life (12) | 4, 13 |
| 41 objections and 37 debate sections, 9 tradition pages | 14, 15 |

**Gaps needing external academic resources:**
- philosophy beyond natural theology (logic, epistemology, metaphysics, philosophy of nature, philosophical anthropology);
- the history of philosophy;
- critical biblical scholarship and the biblical languages (pointers only);
- the medieval and modern councils in depth;
- Trinitarian and Christological development after Nicaea;
- grace (the de auxiliis controversy, Augustine and Pelagius);
- liturgical history;
- the theology of the Eastern Churches;
- bioethics;
- science and AI.

### 2.5 Recordings

The 365 visible recordings are mainly introductory (Ascension, Word on Fire, Thomistic Institute, Catholic Answers).
- **Reusable as "start here" alternatives:** the Aquinas 101 series (20 in the registry) and Bishop Barron's *Pivotal Players*.
- **Advanced lessons need new academic recordings:** university lectures, Institute of Catholic Culture courses, Thomistic Institute lectures.
- **The 64 held recordings stay held.** Sensitive subjects (grief, mental illness, spiritual warfare) are not in the advanced path's scope, except through scholarly reading lists.

---

## 3. Beginner curriculum: Foundations of the Catholic Faith

**Research basis:**
- The Church's *Directory for Catechesis* (2020) puts the **kerygma**, the first proclamation of Christ, first.
- It organizes the faith on the **four pillars** of the Catechism: the Creed, the sacraments, the moral life and prayer.
- It describes catechesis as gradual and suited to adults' questions.

**The refined sequence:**
- **Christ comes early, in unit 2.**
- **Scripture comes before the Church**, so newcomers meet the sources before claims about authority.
- **The four pillars follow in the Catechism's order.**
- **Common questions are woven through every unit** instead of being one unit. Objections arise for each subject, and placing them beside it avoids a "doubts chapter". The full Common Questions page stays linked.
- **Becoming Catholic is the last step**, handed off to the practical Journey.

| # | Unit | Essential topics (existing) | Go deeper (existing) | Questions people ask (existing) |
|---|---|---|---|---|
| 0 | **How to use this path** | — (on-page text: self-paced; for anyone; not a conversion program) | Journey to Catholicism; Advanced Catholic Studies | — |
| 1 | **Discovering God** | does-god-exist, who-is-god, why-did-god-create-us, divine-revelation | what-is-truth, what-is-faith, faith-and-science, creation, problem-of-evil | do-all-religions-lead-to-god |
| 2 | **Discovering Jesus Christ** | who-is-jesus, what-did-jesus-teach, why-did-jesus-die, resurrection, divinity-of-jesus | incarnation, did-jesus-exist, was-jesus-crucified, how-are-we-saved | — |
| 3 | **Sacred Scripture** | what-is-the-bible, salvation-history, how-to-read-the-bible, where-to-start-reading-the-bible | inspiration-of-scripture, catholic-bible-books, which-bible-translation | sola-scriptura |
| 4 | **The Catholic Church** | what-is-the-church, did-jesus-found-a-church, apostolic-succession, what-is-sacred-tradition | peter-the-rock, what-is-the-pope, what-is-the-magisterium, early-church, who-are-the-church-fathers | are-catholics-christians, papal-infallibility |
| 5 | **Essential beliefs (the Creed)** | what-is-the-creed, what-is-the-trinity, what-is-grace, how-are-we-saved, what-happens-when-we-die | who-is-the-holy-spirit, original-sin, heaven, hell, purgatory, what-is-dogma | faith-and-works, salvation-of-non-christians |
| 6 | **Mary, Saints & Martyrs** | who-is-mary, what-is-a-saint, praying-to-saints | mother-of-god, immaculate-conception, canonization, martyrdom; the Young Saints & Martyrs collection | why-honor-mary, statues-and-images, praying-directly-to-god |
| 7 | **The Mass & Sacraments** | what-is-a-sacrament, seven-sacraments, what-happens-at-mass, what-is-the-eucharist, baptism, confession | real-presence, mass-as-sacrifice, confirmation, marriage-sacrament, anointing-of-the-sick, first-time-at-mass | why-confess-to-a-priest, infant-baptism |
| 8 | **Prayer & spiritual growth** | what-is-prayer, how-to-pray, basic-catholic-prayers, daily-spiritual-life | our-father, the-rosary, liturgical-year, discernment, eucharistic-adoration | — |
| 9 | **Living the faith** | how-catholics-decide-right-and-wrong, ten-commandments, virtues, conscience, what-is-catholic-social-teaching | human-life-dignity, forgiving-someone-who-hurt-you, discovering-your-vocation, money-success-and-generosity; Faith & Life | — |
| 10 | **Next steps** | Becoming Catholic (→ `/start`, the practical journey and OCIA); returning to the faith (returning-to-the-church); going deeper (→ Advanced Catholic Studies) | finding-a-parish, Find a Parish | — |

All slugs exist today; the build validates them.
- Each unit adds a **short reading suggestion**: Catechism paragraphs (for example CCC 27–49 for unit 1) and one Gospel or Scripture book to read alongside.
- Units 9 and 10 point to Faith & Life and the existing safety-reviewed pages. **No sensitive pastoral content is added.**

---

## 4. Advanced curriculum: Advanced Catholic Studies

**Basis:** the recovered 12-part outline, expanded and consolidated using the Church's norms for ecclesiastical studies (§5). The 39 disciplines in the brief are folded into **16 subjects**:
- **Part I, philosophy** (prerequisite): subjects 1–4.
- **Part II, the sources:** Scripture, revelation and history (subjects 5–8).
- **Part III, systematic theology** (subjects 9–11).
- **Part IV, worship, spirituality and moral life** (subjects 12–13).
- **Part V, engaging the world** (subjects 14–16).

**Augustine and Aquinas** are not isolated in one subject. They are read where they matter:
- Augustine in 1, 7, 10 and 12;
- Aquinas in 2, 3, 9 and 13.

Subject 4 gathers "the masters" for close reading.

**Recommended order:** 0 → 1 → 2 → 3 → 5 → 6 → 7 → 9 → 10 → 11 → 8 → 12 → 13 → 4 → 14–16. Learners may start anywhere. Each subject lists its suggested prerequisites.

| # | Subject | Modules (levels) | Disciplines covered |
|---|---|---|---|
| 0 | **Introduction to Catholic Studies** | How to study theology (faith seeking understanding; theology's sources and method) · The Catechism as a map · Reading primary sources · Tools: libraries, encyclopedias, languages (pointers) | Introduction; method |
| 1 | **Logic, Knowledge and the History of Philosophy** | Logic (F) · Epistemology: truth and certainty (I) · Ancient philosophy: Plato and Aristotle (F/I) · Medieval and modern philosophy (I) · Contemporary philosophy (A) | Logic, epistemology, history of philosophy |
| 2 | **Being, Nature and God** | Philosophy of nature (I) · Metaphysics: being, act and potency, essence and existence (I/A) · Natural theology: the existence and attributes of God (I) · Philosophy of religion: faith, reason, evil (I/A) | Metaphysics, natural theology, philosophy of religion, Thomism |
| 3 | **The Human Person, Ethics and Natural Law** | Philosophical anthropology: soul, intellect, will (I) · Virtue ethics (I) · Natural law (I/A) · Political philosophy and the common good (A) | Anthropology, virtue ethics, natural law, social philosophy |
| 4 | **Reading the Masters** | Augustine (*Confessions*, *City of God*) · Aquinas (*Summa*: method and key questions) · Anselm and Bonaventure · Newman (*Development*, *Grammar of Assent*) · Twentieth-century masters (Gilson, Maritain, de Lubac, Congar, Ratzinger) | Augustinian and Thomistic thought; ressourcement |
| 5 | **Sacred Scripture** | Inspiration, canon and interpretation (*Dei Verbum*; the PBC's 1993 document) (F/I) · Pentateuch and salvation history (I) · Prophets and Wisdom (I) · Gospels and the historical Jesus (I/A) · Paul and the apostolic writings (I/A) · Biblical theology and typology (A) | OT, NT, hermeneutics, salvation history |
| 6 | **Revelation, Tradition and the Magisterium** | Revelation and faith (*Dei Filius*, *Dei Verbum*) (I) · Tradition and the development of doctrine (I/A) · The Magisterium and degrees of teaching (I) · Theological method (A) | Fundamental theology |
| 7 | **Early Christianity and the Church Fathers** | The apostolic Fathers and apologists (F/I) · Martyrs and persecution (I) · The great Fathers, East and West (I) · Monasticism (I) · Patristic exegesis (A) | Patristics |
| 8 | **Church History and the Ecumenical Councils** | The early councils, Nicaea to Chalcedon (I) · East and West and the schism (I) · The medieval Church and universities (I) · Reformation and Trent (I/A) · Vatican I and II, and the modern Church (I/A) | Church history; councils |
| 9 | **God, Trinity and Christ** | The Triune God (I) · Trinitarian development (A) · Christology from the New Testament to Chalcedon (I/A) · The Holy Spirit (pneumatology) (I) | Trinitarian theology, Christology, pneumatology |
| 10 | **Creation, Grace, Salvation and the Last Things** | Creation and the human person (I) · Sin and grace: Augustine, Pelagius, Trent (I/A) · Redemption and soteriology (I/A) · Eschatology (I) | Theological anthropology, grace, soteriology, eschatology |
| 11 | **Church, Mary and the Saints** | Ecclesiology: *Lumen Gentium* (I) · The papacy and collegiality (I/A) · Mariology: dogmas and private revelation (I) · The communion of saints (F) | Ecclesiology, Mariology |
| 12 | **Sacraments, Liturgy and Spiritual Theology** | Sacramental theology (I) · The Eucharist (I/A) · Liturgical theology and history (I/A) · Spiritual theology: the Carmelite and Ignatian traditions (I) · Mysticism and discernment (A) | Sacramental, liturgical and spiritual theology |
| 13 | **Moral Theology, Social Teaching and Bioethics** | Foundations: *Veritatis Splendor*, conscience (I) · Virtues and law in Aquinas (I/A) · Catholic social teaching (I) · Bioethics: beginning and end of life (A) · Sexual ethics (A; pastoral review) | Moral theology, CST, bioethics |
| 14 | **Ecumenism, Eastern Orthodoxy and World Religions** | Ecumenism (*Unitatis Redintegratio*, *Ut Unum Sint*) (I) · The Christian East and Orthodoxy (I/A) · Protestant traditions (I) · Judaism and Islam (I) · Other religions and dialogue (*Nostra Aetate*) (I) | Ecumenism; comparative religion |
| 15 | **Apologetics and the Evangelization of Culture** | The history of apologetics (I) · Classical arguments (I) · Responding to contemporary challenges (I/A) · Evangelization and culture (*Evangelii Nuntiandi*, *Evangelii Gaudium*) (I) | Apologetics; evangelization |
| 16 | **Faith, Science, Technology and AI** | Faith and reason (*Fides et Ratio*) (I) · Science and theology: cosmology, evolution, the Galileo case (I/A) · Philosophy of mind and the soul (A) · AI and human nature (*Antiqua et Nova*, 2025) (I/A) | Science and religion; technology; AI |

F = foundational, I = intermediate, A = advanced. Every module ends with a short "further scholarly reading" list.

---

## 5. Academic curriculum research

**Sources consulted** (2026-11-29; structures and subject lists only; nothing copied; no affiliation implied):

| Source | What it shows | Used for |
|---|---|---|
| *Veritatis Gaudium* (2017), Norms of Application, art. 55 (vatican.va, read) | First cycle: about two years of philosophy, covering systematic philosophy (metaphysics with natural theology, philosophy of nature, philosophy of the human person, moral and political philosophy, logic and philosophy of knowledge) and the history of philosophy (ancient, medieval, modern, contemporary). Then the theological disciplines: Scripture (introduction and exegesis); fundamental theology (with ecumenism, non-Christian religions, atheism); dogmatic; moral and spiritual; pastoral; liturgy; Church history, patrology, archaeology; canon law | The discipline map; **philosophy as the prerequisite** (Part I) |
| USCCB *Program of Priestly Formation*, 6th edition (2022), as summarized in the USCCB bulletins | At least two years of philosophy, including the history of philosophy and logic | Confirms the philosophy-first sequence |
| Catholic University of America, undergraduate theology major (catalogs 2023–26) | Core in Scripture, Christian traditions through history, moral theology, liturgy and sacraments, plus electives | Undergraduate-level coverage |
| University of Notre Dame, Master of Theological Studies | Areas: biblical studies, history of Christianity, liturgical studies, moral theology, systematic theology, world religions and world Church; biblical languages for Scripture concentrators | Graduate-level areas; languages as optional pointers |
| Pontifical faculties' baccalaureate (STB) descriptions | Three to five years; organic exposition of the whole of Catholic doctrine; Latin and Greek competency | The "organic, complete" principle; languages as optional pointers |

**Findings:**
1. **Philosophy first.** Every Catholic program puts philosophy before systematic theology, so Part I comes first in the recommended order. The beginner path needs no prerequisites.
2. **Fundamental theology is the hinge** (revelation, Tradition, Magisterium) and comes right after Scripture.
3. **History runs alongside systematics:** patrology before Trinity and Christology; the councils alongside the dogmatic subjects.
4. **Moral and spiritual theology rest on anthropology** (subject 3) and on grace (subject 10).
5. **Pastoral theology and canon law are left out as subjects.** They are vocational and professional rather than personal study. Canon law is referenced where needed, and the existing canon-law review stays in place.
6. **Biblical languages, Latin and Greek** appear only as optional pointers (free grammars where legitimately available). They are not a module, since programs teach them as tools.

---

## 6. Subject and module organization

| Level | Count (estimate) | Each contains |
|---|---|---|
| Subjects | **17** (0–16) | Overview; why it matters; suggested prerequisites; modules in order |
| Modules | **about 70** (average 4 per subject) | Short overview; level; 2–4 lessons; further scholarly reading |
| Lessons | **about 200** (average 3 per module) | The lesson template below |

**Lesson template** (concise; mostly links):
1. Title and level (foundational, intermediate or advanced).
2. In brief: 2–4 sentences on the subject.
3. Why it matters: 1–2 sentences.
4. You will understand: 3 bullets.
5. **Start here:** one resource.
6. **Free core resources:** an ordered list, 2–4 items, each with its format (read, watch, listen or primary text) and the part to use (chapters, questions, lectures).
7. **Free supplementary resources:** 0–4 alternatives.
8. **Optional books:** 0–3.
9. **Optional paid courses:** 0–1, only where genuinely worthwhile.
10. **Related Catholic Companion topics:** 1–5 existing topics.
11. Teaching status labels where relevant: dogma, teaching, opinion, disputed, non-Catholic perspective.

---

## 7. Representative lessons

Status marks on links:
- **✓** opened successfully on 2026-11-29 by automated request (page title confirmed);
- **○** a candidate still to verify.

Levels: F = foundational, I = intermediate, A = advanced. No content has been academically reviewed.

### 7.1 Subject 2, Module 2: Metaphysics. Lesson: *Act and potency*

- **In brief:** how Aristotle and Aquinas explain change and being through actuality and potentiality, the key to Thomistic metaphysics and to the "first way" to God.
- **Why it matters:** without it, the Five Ways, the Eucharist (substance) and the doctrine of God are hard to read correctly.
- **Start here:** Aquinas 101 (Thomistic Institute), the video lessons on change and act and potency.
  - **Access:** free registration ✓; the videos are also free on YouTube.
- **Free core:**
  1. Aquinas, *On Being and Essence* (*De ente et essentia*), Fordham Medieval Sourcebook. ✓ (translation and public-domain status to confirm)
  2. *Summa Theologiae* I, q. 2, a. 3, the first way (New Advent). ✓ Already in the registry.
- **Free supplementary:**
  - Stanford Encyclopedia of Philosophy, "Thomas Aquinas" (metaphysics sections). ✓ Secular academic.
  - Internet Encyclopedia of Philosophy, "Thomas Aquinas". ✓
- **Books:**
  - Edward Feser, *Aquinas: A Beginner's Guide* (Oneworld), ch. 2. I level; library or publisher. ○
  - W. Norris Clarke, SJ, *The One and the Many: A Contemporary Thomistic Metaphysics* (University of Notre Dame Press). A level. ○
- **Paid course:** none recommended. The free options are sufficient.
- **Related topics:** does-god-exist, real-presence.

### 7.2 Subject 5, Module 4: Gospels and the historical Jesus. Lesson: *How the Gospels came to be*

- **Start here:** *Dei Verbum* 18–19 (vatican.va) ✓, on the Gospels' apostolic origin and historical character.
- **Free core:**
  1. *Dei Verbum* ch. 5 ✓.
  2. Open Yale Courses, RLST 152 *Introduction to the New Testament History and Literature* (Dale B. Martin), lectures 1–8. ✓ Free.
     - **Labelled:** "secular historical-critical perspective; some conclusions differ from Catholic teaching on the Gospels' historicity."
- **Free supplementary:** Pontifical Biblical Commission, *The Interpretation of the Bible in the Church* (1993). ○ vatican.va hosts only the Italian ✓; an English source must be verified.
- **Books:**
  - Brant Pitre and John Bergsma, *A Catholic Introduction to the Bible*, vol. 2 (Ignatius Press), relevant chapters. I level. ○
  - Raymond E. Brown, SS, *An Introduction to the New Testament* (Yale University Press). A level; a Catholic scholar using critical method. ○
- **Related topics:** what-is-the-bible, inspiration-of-scripture, did-jesus-exist.

### 7.3 Subject 9, Module 3: Christology. Lesson: *Nicaea and "one in being with the Father"*

- **Start here:** the existing topic *council-of-nicaea*.
- **Free core:**
  1. Athanasius, *On the Incarnation* (New Advent) ✓.
  2. The Creed of Nicaea and the canons, in the Catholic Encyclopedia or Tanner's translation (both ○ to verify).
- **Free supplementary:** an Institute of Catholic Culture lecture on the early councils. ○ Free; the exact lecture to identify.
- **Books:**
  - J. N. D. Kelly, *Early Christian Doctrines*. I/A level; a classic by an Anglican scholar, labelled as such. ○
  - Lewis Ayres, *Nicaea and Its Legacy* (Oxford University Press). A level. ○
- **Related topics:** council-of-nicaea, divinity-of-jesus, what-is-the-trinity.

### 7.4 Subject 3, Module 3: Natural law. Lesson: *What is natural law?*

- **Start here:** Aquinas, *Summa* I-II, q. 94 (New Advent) ✓.
- **Free core:**
  1. *Veritatis Splendor* 35–53 (vatican.va) ✓.
  2. Stanford Encyclopedia of Philosophy, "The Natural Law Tradition in Ethics" ✓.
- **Free supplementary:** Internet Encyclopedia of Philosophy, "Natural Law" ✓.
- **Book:** J. Budziszewski, *What We Can't Not Know*. I level. ○
- **Related topics:** how-catholics-decide-right-and-wrong, conscience, ten-commandments.

### 7.5 Subject 16, Module 4: AI and human nature. Lesson: *Human and artificial intelligence*

- **Start here:** Dicastery for the Doctrine of the Faith and Dicastery for Culture and Education, *Antiqua et Nova* (2025), on vatican.va ✓.
- **Free core:** *Antiqua et Nova* parts II–III ✓.
- **Free supplementary:** Stanford Encyclopedia of Philosophy, "The Chinese Room Argument" ✓. Secular philosophy of mind.
- **Book:** a candidate to be selected after academic review. ○
- **Related topics:** human-life-dignity, faith-and-science.

### 7.6 Foundations unit 2, *Discovering Jesus Christ* (beginner)

- The existing topics in order (§3).
- Read alongside: the Gospel of Mark.
- **Watch, if you prefer:** the existing Level 1 recordings on those topics. They are already labelled "Supplementary · content not yet reviewed".
- **No new resources needed.**

---

## 8. Free resource strategy

- **Core free sources, verified reachable on 2026-11-29:**
  - vatican.va: the Catechism, councils and encyclicals;
  - New Advent (Fathers, *Summa*) and CCEL;
  - the Stanford and Internet encyclopedias of philosophy;
  - Open Yale Courses (Old Testament, New Testament, Early Middle Ages);
  - Aquinas 101 (free registration);
  - the Fordham Medieval Sourcebook and Newman Reader;
  - Internet Archive for public-domain scans;
  - Notre Dame on edX (free audit; current enrollment varies);
  - Institute of Catholic Culture (free lectures);
  - Project Gutenberg (down for maintenance at check time).
- **Every module must list a complete free path.** A module without one is not published. The gap is recorded instead.
- **Formats:** each lesson aims for one reading path and, where good ones exist, one listening or viewing alternative. Primary-source study is the default core for intermediate and advanced lessons.
- **Expected free gaps:**
  - recent graduate monographs: libraries only;
  - critical editions of the Fathers: older public-domain translations exist;
  - the biblical languages: limited free material of quality;
  - bioethics: the magisterial documents are free, but scholarship is often paywalled.

---

## 9. Optional paid resource strategy

**Books:**
- recommended only where they add real value;
- given with the exact title, author, edition or translation, difficulty, chapters, and whether a legitimate free edition exists;
- linked to the publisher's page and to **WorldCat** for library borrowing ✓, with a note on interlibrary loan;
- no unauthorized PDFs, no affiliate links, and no Internet Archive lending of in-copyright books (§10).

**Paid courses:**
- only where they offer depth the free path lacks;
- each lists the institution, instructor, level, access and a price with the date it was verified;
- examples to evaluate:
  - Word on Fire Institute: **$27 a month**, no annual plan, per its help center (2026-11-29);
  - Notre Dame McGrath Institute STEP courses (paid);
  - The Great Courses and Wondrium courses by Catholic or academic scholars;
  - the Franciscan University Catechetical Institute (subscription; the free courses may now be available only through dioceses).

**Expected volume:** a few paid courses across the curriculum, not one per lesson. **Never a requirement.**

---

## 10. Resource verification standards

Every external resource gets a registry entry (reusing `content/resources.ts`) recording:

| Field | Rule |
|---|---|
| Availability | The link opens, checked by automated request; refusals (403s) are checked in a browser. Re-checked before each release |
| Authorship and publisher | Taken from the resource itself; the publisher's own site or channel only; no reuploads |
| Access | Free · Free, registration required · Partly free · Free to audit · Paid · Subscription |
| Level | Foundational · Intermediate · Advanced · Scholarly |
| Perspective | Magisterial · Catholic scholarship · Non-Catholic Christian · Secular academic, with a note where a position differs from Catholic teaching |
| Price (paid courses) | Amount and date verified; re-checked every 6 months; removed if not verifiable |
| Legitimacy | Public domain, publisher-provided, open access or library; **no pirated copies; no controlled-lending scans of in-copyright books** |
| Review | The existing three levels for recordings. Academic reading lists also need academic review (§15) |

- Only verified resources are published. Candidates (○) stay in the plan until checked.
- The held-recording protections apply to anything added (`npm run check:held`).

---

## 11. Navigation proposal

- **On Discover (`/explore`):** a full-width **Educational Paths** card directly below Journey to Catholicism, using the existing `GuideCard` (the same pattern as the Mary, Saints & Martyrs card).
  - Description: "Learn the faith step by step, from the basics to university-level study. Free, self-paced, no tests."
  - Links: **Foundations of the Catholic Faith** · **Advanced Catholic Studies**.
- **No new primary navigation tab.**
- **Cross-links:**
  - `/start` links to Foundations;
  - each Foundations unit links to the related Advanced subject ("go further");
  - topic pages get **no** new section in V1, to keep them uncluttered (decision 6).

---

## 12. Architecture proposal

### 12.1 Routes (justified)

| Route | Why | Pages |
|---|---|---|
| `/learn` | A small hub explaining the two paths | 1 |
| `/learn/foundations` | The 11-unit sequence; unit anchors (`#unit-1`…) | 1 |
| `/learn/studies` | All subjects, in the recommended order, with levels | 1 |
| `/learn/studies/[subject]` | The subject overview, with its modules and lessons listed | 17 |
| `/learn/studies/[subject]/[lesson]` | One page per lesson, so lessons can be linked, searched and saved individually (decision 2: the alternative is lessons as anchored sections on module pages) | about 200 |

About **220 new static pages**, for about 483 in total, well within host limits: the export grows by about 220 files to about 12,965, against Cloudflare's 20,000.

### 12.2 Data (no new infrastructure)

- **`content/learning.ts` (new):** the Foundations units. The Journey stages move here, and `/start` imports them, so there is one source and no duplication.
- **`content/studies.ts` (new), or one file per subject under `content/studies/`:** the subjects, modules and lessons. Lessons reference resource ids and topic slugs. Build validation checks every reference, as it does today for topics.
- **`content/resources.ts` (extended):**
  - optional fields `level`, `perspective`, `edition`, `freeEdition`, `price` and `priceVerified`;
  - `access` extended to `"partial" | "audit" | "subscription"`.
  - The new academic resources go in a separate file, `content/resources-studies.ts`, merged into the same registry so the main file stays readable.
- **Components:** reuse `CardLink`, `GuideCard`, `ResourceList`, `MediaList`, `SectionTitle` and `TopicList`. One small `LessonResources` component may group the four resource categories, under 100 lines.

### 12.3 Search

- Index subjects, modules and lessons as entries; lessons are matched by title, "in brief" and keywords.
- **Academic resources** (about 600 new): index by **title only**, not notes (decision 3). This keeps the search payload growth to about +8–10%, versus about +25% if fully indexed. Search speed on slow networks is already open item P1-7.
- The safety behavior is unchanged. Lessons on sensitive subjects (bioethics, sexual ethics) are tagged so they are hidden under crisis guidance, like Spiritual Warfare pages.

### 12.4 Saved

- Add a `lesson:` kind to `savableItems()`, a few lines in `content/index.ts`.
- Resources are already savable, so books and courses can be saved too.
- Subjects are reachable from saved lessons.

### 12.5 Size and performance

- Lesson pages will be about 30–50 KB each, smaller than topics, since they are mostly links.
- No new client code beyond the existing Save button.
- The search index grows by about 8–10% (§12.3).
- No change to cold-load behavior for any other page.

---

## 13. Estimated implementation scope

| Item | Estimate |
|---|---|
| Foundations | 11 units; **0 new articles**; about 1 short introduction; a refactor of `/start` data |
| Advanced subjects / modules / lessons | **17 / about 70 / about 200** |
| Unique external resources | **About 600–750 new**: about 3 per lesson after reuse; about 40% primary texts, 30% academic articles and lectures, 20% books, 5–10% recordings, under 2% paid courses. Plus reuse of about 250 existing registry items |
| New pages | About 220 |
| Verification effort | About 15–25 minutes per lesson: choose the resources, open each link, record access and level. **About 60–80 hours in all**, plus academic review |
| Maintenance | Link checks before each release (automated); price re-checks every 6 months; an annual review of each subject's reading list; about 5–10% link rot a year expected for university and course pages, far less for vatican.va, New Advent and CCEL |

The intellectual depth is not limited. The cost lies in verification and review, not in code.

---

## 14. Publication batches

Each batch is verified and then stops for approval, as in earlier phases.

| Batch | Contents | Why first |
|---|---|---|
| **E1** | Foundations (11 units, using existing topics), `/learn`, the Discover card, the `/start` refactor, Saved and search plumbing | Highest value, lowest effort; no new external resources |
| **E2** | Advanced subjects 0–3 (introduction and philosophy): about 14 modules and 40 lessons | The prerequisite for everything else; the free sources are strongest here |
| **E3** | Subjects 5–8 (Scripture, revelation, the Fathers, history) | The sources of theology |
| **E4** | Subjects 9–11 (systematic theology) | Builds on E2 and E3 |
| **E5** | Subjects 12–13 (sacraments, liturgy, spirituality, moral) | Sensitive lessons (bioethics, sexual ethics) go through pastoral review |
| **E6** | Subjects 4 and 14–16 (the masters, ecumenism and religions, apologetics, science and AI) | Comparative-material review |

**Superseded by decision 7:** all of E1–E6 before public deployment. (Original recommendation: E1 plus E2 before deployment.)

---

## 15. Review requirements (in addition to all existing ones)

| Reviewer | Scope |
|---|---|
| **Theologian** (package 2) | Subject and lesson descriptions; teaching labels; that recommended authors' departures from Catholic teaching are flagged (for example historical-critical, Protestant, Orthodox or secular works) |
| **Academic reviewer** (new): a professor of theology or philosophy | Sequencing, prerequisites, reading-list quality and level, gaps. One per Part, ideally |
| **Church historian** (package 6) | Subjects 7–8 and the historical lessons |
| **Philosopher** (new, or the academic reviewer) | Subjects 1–4 and 16 |
| **Permissions** (package 10) | That every free resource is legitimately free; no controlled-lending scans; that book descriptions are not reproduced from publishers; price statements |
| **Pastoral** (package 1) | The Foundations tone for newcomers; that the path is not pressure to convert; bioethics and sexual-ethics lessons |
| **Safeguarding** (package 8) | Bioethics and sexual-ethics lessons, and their search tagging |
| **OCIA director** (package 3) | The Foundations and Journey split, so it supports parish formation |

AI-assisted research and link checks replace none of these.

---

## 16. Maintenance requirements

- **Automated:**
  - extend the existing availability check (`docs/evidence/multimedia.md`, Phase 8 method) to the studies resources, before each release;
  - build validation for all references;
  - `npm run check` for held recordings and safety.
- **Prices:** shown with "verified [date]"; re-checked every 6 months, or removed.
- **Annual review:** each subject's reading list, for new editions and new open-access scholarship.
- **Owner time:** about 1–2 hours a month for link fixes, after the initial build.

---

## 17. Open decisions requiring approval

1. **Foundations and Journey:** move the learning sequence to `/learn/foundations` and keep `/start` for the practical journey, with the old anchors linking through (recommended), or keep both on `/start`.
2. **Lesson pages:** one page per lesson (recommended, for linking, search and Saved), or lessons as anchored sections on subject pages (about 200 fewer pages).
3. **Search:** index the new academic resources by title only (recommended), or fully, or not at all.
4. **Paid courses:** include a small, curated set with dated prices (recommended), or books only.
5. **Book links:** publisher page plus WorldCat for libraries (recommended).
6. **Topic pages:** no "Study further" section in V1 (recommended), or add one.
7. **Scope before deployment:** E1 and E2 (recommended), or E1 only, or the whole curriculum.
8. **Route name:** `/learn` (recommended), or `/study` or `/paths`.
9. **Common questions in Foundations:** woven into each unit (recommended), or kept as a separate unit as in the brief's draft.
10. **Reviewers:** whether to recruit an academic reviewer (theology or philosophy professor) for the advanced curriculum before E2 is published.
