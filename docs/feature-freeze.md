# Feature freeze: Catholic Companion baseline (2026-12-01)

**Status:** proposed baseline after the F3D final closeout, awaiting the owner's approval and commit. This document describes what exists; it is not an approval of the content. No qualified theological, pastoral, clinical, liturgical, canonical, legal or human accessibility review has taken place.

**Update (2026-12-12, NE3 Batches 1–3).** The owner committed this baseline (`60706a7`, 2026-12-01) and has since approved
the educational roadmap NE1–NE6 (`docs/educational-vision.md` §6) and NE3 (`docs/ne3-standard.md`) as explicit
exceptions to §1. **The freeze is not lifted.** Approval covers that defined roadmap and each checkpoint the owner
individually authorises, not unrestricted development; everything else in §1 still needs a new, explicit approval.
Owner approval is development approval only: it is not qualified review and not approval for public release, and it
closes or downgrades nothing in §3. The §2 counts are the 2026-12-01 baseline; changes since then, counted from the
code on 2026-12-12:

| Area | 2026-12-01 | 2026-12-12 | Changed by |
|---|---|---|---|
| Unit tests | 106 | 111 | NE1–NE2 (`3df5b89`) and NE3 Batch 0 (`ffc0ab9`) |
| Content check suites | 13 | 16 (adds `check:navigation`, `check:depth`, `check:salvation-history`) | NE1–NE2, NE3 Batch 0, NE4A Batch A1 |
| Review register | 176 items, 19 release blockers | 303 items, 19 release blockers, none closed | NE1–NE2, NE3 Batches 0–9 (with the Batch 3 extension), NE4A Batch A1 (8 items), NE4A Batch A2 (8 items), NE4A Batch A3 (8 items), NE4A Batch A4 (8 items), NE4A Batch A5 (8 items), NE4A Batch A6 (8 items), NE4A A7 Step 1 (1 item), NE4A A7 integration (1 item), NE4B–NE4C (7 items), NE4D–NE4E (7 items), NE5–NE6 (2 items) |
| Resources | 1,829 | 2,209 | NE3 Batch 1 (8 public-domain primary sources; first recorded as 9 and 1,838, a miscount), Batch 2 (24 sources, 14 of them in the extension) and Batch 3 (27 sources, and 26 in the extension, 2 of them added at the final checkpoint); Batch 4 (28 sources: Fathers, Catholic Encyclopedia articles, dialogue and confessional texts, four videos; and 11 at its final checkpoint); Batch 5 (25 sources: Church documents on Scripture, Fathers, Protestant confessions, canon history, two NABRE introductions, one video); Batch 6 (18 sources: Augustine, Chrysostom, Cyprian, Aquinas, three Catholic Encyclopedia articles, Unam Sanctam, Quanto Conficiamur Moerore, three Formula of Concord articles, three OCA articles; no new video); Batch 7 (13 sources: Marialis Cultus, Supremi Apostolatus Officio, Consueverunt Romani Pontifices, Augustine, Tertullian (two), four Catholic Encyclopedia articles, the Smalcald Articles Part I, the OCA on the Dormition, a Catholic Answers article on the Rosary's history; six Advanced Studies documents reused rather than duplicated; no new video); Batch 8 (17 sources: the Catholic Encyclopedia on Penance, Hermas, Tertullian (two), Cyprian, Ambrose, Augustine, Misericordia Dei, the 2015 Notitiae on the Rite of Penance, the penal canons on the seal, the OCA on Penance, Luther's Small Catechism, the 1662 Book of Common Prayer, Calvin, the Second London Confession, the Mishnah and Maimonides on repentance; Trent Session 14 and Lateran IV reused from Advanced Studies; no new video); Batch 9 (8 sources on evil and suffering); NE4A Batch A1 (10 sources for Salvation History eras 1–2: two Yale lectures, two Bible Odyssey articles, Irenaeus and Gregory of Nazianzus, four Sefaria texts); NE4A Batch A2 (20 sources for eras 3–4: three Yale lectures, ten Bible Odyssey articles, Origen and Augustine, five Sefaria texts; no new video); NE4A Batch A3 (30 sources for eras 5–6: three Yale lectures, 19 Bible Odyssey articles, Augustine, seven Sefaria texts; no new video); NE4A Batch A4 (31 sources for eras 7–8: four Yale lectures, 19 Bible Odyssey articles, two NABRE introductions, six Sefaria texts; no new video); NE4A Batch A5 (37 sources for eras 9–10: two Yale lectures, 29 Bible Odyssey articles, four NABRE introductions, two Sefaria texts, a homily of Benedict XVI; no new video); NE4A Batch A6 (47 sources for eras 11–12: one Yale lecture, 34 Bible Odyssey articles, seven catecheses of Benedict XVI, Chrysostom, Irenaeus and Augustine, two Sefaria texts; no new video) |
| Topics | 248 | 254 | NE3 Batch 2 extension: "Understanding the Four Gospels", the one new page the owner authorized; otherwise NE3 deepens existing topics; NE3 Batch 4: "Why is the Church called one, holy, catholic and apostolic?" (`marks-of-the-church`), the new topic the Batch 4 brief named, and "How should Catholics respond to the Church's abuse scandals?" (`abuse-crisis`), the owner-authorized page for the abuse material formerly in "What is the Church?"; NE3 Batch 5: "Can the Bible contain errors?" (`inerrancy`), the topic the Batch 5 brief authorized; NE3 Batch 7: "Was Mary always a virgin?" (`perpetual-virginity`) and "What is the Assumption?" (`assumption`), the two topics the Batch 7 brief authorized (the Rosary amendment's history went into the existing `the-rosary`, so its optional new page was not created) |
| Built pages | — | 564 HTML pages in the export (`export:verify`) | NE3 Batch 2 extension (the new topic page); NE3 Batch 3 extension (the tradition page `/apologetics/oriental-orthodoxy`, the one new page the owner authorized; 11 tradition pages); NE3 Batch 4 (the topic pages `/topic/marks-of-the-church` and `/topic/abuse-crisis`); NE3 Batch 5 (`/topic/inerrancy`); NE3 Batch 7 (`/topic/perpetual-virginity`, `/topic/assumption`); NE4A Batch A1 (`/learn/salvation-history` and two era pages, the routes the owner authorized); NE4A Batch A2 (two era pages, `/learn/salvation-history/passover-and-the-exodus` and `/learn/salvation-history/sinai`); NE4A Batch A3 (two era pages, `/learn/salvation-history/the-promised-land-and-the-judges` and `/learn/salvation-history/david-and-the-kingdom`); NE4A Batch A4 (two era pages, `/learn/salvation-history/the-divided-kingdom-and-the-prophets` and `/learn/salvation-history/exile-and-restoration`); NE4A Batch A5 (two era pages, `/learn/salvation-history/the-second-temple-world` and `/learn/salvation-history/jesus-christ-and-the-new-covenant`); NE4A Batch A6 (two era pages, `/learn/salvation-history/pentecost-and-the-apostolic-church` and `/learn/salvation-history/the-fulfillment-of-gods-plan`) |
| Common objections (`commonArguments`) | 41 | 47 (homepage: "All 47 objections") | NE3 Batch 2 ("The Gospels contradict each other…"), Batch 3 ("The first Christians did not believe the Eucharist was Christ's body and blood.") and Batch 5 ("The Bible is full of errors and contradictions."; "The books of the Bible were chosen at the Council of Nicaea.") and Batch 7 ("The Assumption of Mary is not in the Bible."; "Mary had other children." now answered by `perpetual-virginity`) and Batch 8 ("Confession to a priest was invented in the Middle Ages."). NE4A Batch A1: Learn now derives the count from the data (it still read "All 41 objections") |
| Tradition pages | 10 of 21 tradition entries (§2 counts the 21 entries as "religious-tradition pages"; 10 had an overview and a page) | 11 of 21 | NE3 Batch 3 extension (Oriental Orthodoxy) |

## 1. What is frozen

Substantive feature development stops at this baseline.

**Permitted from now on:**
- defect corrections;
- safety improvements;
- corrections from qualified theological, pastoral, clinical and liturgical review;
- permissions and copyright compliance;
- accessibility improvements;
- hosting and deployment preparation;
- security and dependency maintenance;
- necessary data updates and liturgical calendar updates;
- improvements supported by actual user feedback **and separately approved**.

**Not permitted without a new, explicit approval:**
- new features, pages types, routes or navigation tabs;
- new educational subjects or curriculum expansion;
- accounts, progress tracking, AI functionality, new dependencies;
- broad redesigns.

## 2. Verified product inventory (counted from the code on 2026-12-01)

### Teaching and formation

| Area | Count |
|---|---|
| Topics | 248: 211 teaching topics, 37 saint and martyr profiles covering 43 people |
| Topics by category | beliefs 31, Bible 8, Church 12, Mary and the saints 47 (with the profiles), sacraments 16, Mass 53, becoming Catholic 12, Catholic life 4, prayer 7, Church year 11, morality 9, Faith & Life 12, spiritual warfare 10, faith and reason 4, history 7, objections 5 |
| Apologetics | 37 debate pages (Catholic position with its level of authority, other perspectives, Fathers); 41 common objections in 6 groups; 13 common questions; 21 religious-tradition pages |
| OCIA Companion (`/start#ocia`) | 7 learning areas, 43 subjects. Internal coverage: 20 strong, 19 adequate, 4 partial (the Rites of Acceptance, Sending and Election and the Scrutinies, pending the ritual book), 0 missing |
| Catholic Foundations | 10 units, each with common questions |
| Advanced Catholic Studies | 17 subjects, 77 modules, 216 lessons |
| Liturgical Bible Study | 194 studies |
| Faith & Life | 8 categories, 40 questions |

### Prayer and daily life

| Area | Count |
|---|---|
| Prayer Companion | 48 prayers in 14 collections. The Rosary has today's mysteries, the steps, 4 sets, and video and audio guided recordings (source-verified, not content-reviewed) |
| Novenas, devotions, journeys | 8 novenas, 12 devotions, 7 spiritual journeys |
| Daily Catholic Companion (`/today`) | The day's celebration, readings, prayer, Rosary, saint, season and Sunday study |
| Liturgical calendar | 2025–2031. 2025–2027 are matched against the USCCB calendars; 2028 has 337 matched and 29 provisional days; 2029–2031 are provisional |

### Resources, data and build

| Area | Count |
|---|---|
| Resources | 1,829: 436 video, 42 audio, 402 articles, 395 Church documents, 358 primary sources, 160 books, 19 directories, 9 courses, 8 guides |
| Media labels | 454 "supplementary" (content not reviewed), 23 "transcript reviewed" |
| Held recordings | 72, never linked, searchable or savable |
| Parish locator | OpenStreetMap extract of 2026-11-27 (ODbL, attributed): 276,879 churches |
| Routes and export | 547 routes (the privacy page added in F5C); static export (`output: "export"`, F5B) of 14,464 files including `_headers`, 168.2 MB (largest file 2.57 MB; measured F5C Checkpoint 5). Within Cloudflare Pages limits |
| Automated quality | 106 unit tests; 13 content check suites; the review register regenerates from `docs/review-packages.md` |
| Review register | 176 items, 19 release blockers, none closed |

**These are different things:**
- **Content available:** everything above.
- **Internal coverage:** the OCIA ratings.
- **Source-verified:** citations, calendar facts and recordings checked against their sources.
- **Qualified approval:** none yet.

## 3. Outstanding before release (unchanged; none closed or downgraded)

**Release blockers:** `docs/release-readiness.md` P0-1 to P0-10 and P1-1 to P1-9.
- qualified review of the register (`docs/review/`): the clinical and safeguarding P0 items 7.12–7.14, *Why become Catholic?* 2.19, the OCIA rites 3.8, and the others;
- permissions: ICEL, LEV, post-1929 translations, contemporary authors, Sheen, the "public domain" labels, ODbL compliance;
- human accessibility testing (P0-5);
- the multimedia review (P0-9);
- hosting with real access control (P0-6);
- the privacy notice (P0-4);
- the parish data pipeline (P0-7).

**Private-beta blockers:** `docs/review/gating-matrix.md`. These include:
- every unresolved crisis-support concern;
- the clinical, safeguarding and priest items, or restriction of their content;
- real access control;
- the privacy notice;
- the beta welcome message stating that the content is unreviewed.

**Known limitations:**
- crisis detection is keyword-based (false negatives and positives possible);
- the four OCIA rite subjects await the ritual book;
- "seasonal changes in the liturgy" is our unconfirmed reading of the parish curriculum;
- the recordings are source-verified but not watched in full.

## 4. Evidence

- `docs/evidence/f3d-checkpoint1.md`: F3D Checkpoints 1–5 and this closeout.
- `docs/evidence/f3c-ux-audit.md`: F3C.
- `docs/review/`: the register, packages, tracker and gating matrix.
- `docs/release-readiness.md`: the release blockers and milestone status.
