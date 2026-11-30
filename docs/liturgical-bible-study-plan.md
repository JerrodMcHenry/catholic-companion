# Liturgical Bible Study: DL6A research and plan (2026-11-30)

> **Status (2026-11-30):** DL6B content and DL6C integration are complete in development (`/bible-study`). See `docs/evidence/dl6b-bible-study.md` and `docs/evidence/dl6c-verification.md`.

**Status at DL6A:** research only; awaiting owner approval. Nothing is implemented, and no study has been published.

**Principle:** curate, do not recreate. The calendar already knows every Sunday's readings. This plan adds:
- a thin layer of verified free Catholic resources;
- a short shared study structure;
- brief original framing for each Sunday.

**Labels:**
- **Measured:** computed or read in this session.
- **Proposed:** a recommendation.
- **Estimate:** an approximate figure.

## 1. Existing content reused (measured)

| Asset | What it already provides |
|---|---|
| Liturgical calendar (DL1), `public/liturgy/2025–2031.json` | Every date's celebration, season, Sunday cycle (A, B, C), status (verified or provisional) and Mass readings. Each Mass carries Lectionary numbers and references, including alternatives ("or, for Year A…") and multiple Masses (Vigil, Night, Dawn, Day) |
| `lib/liturgical-day.ts` | `readingsUrl()` and `massReadingsUrl()`: the USCCB readings page for any date (verified separate pages for Christmas and Pentecost) |
| Today with Christ (DL2) | "This Week's Bible Study" (`TodayStudy`): the coming Sunday's readings and USCCB links, with topic and resource links |
| Scripture topics (9) | Salvation history, Tradition, what the Bible is, the Catholic canon, inspiration, how to read the Bible, translations, where to start |
| Season topics | Advent, Lent, Holy Week, the Easter Vigil, the Resurrection, the liturgical year |
| Advanced Catholic Studies, Scripture subject | 6 modules, 15 lessons: inspiration and canon, the senses of Scripture, Pentateuch, Prophets and Psalms, the Gospels, Paul, typology |
| Resource registry | The USCCB Lectio Divina guide (PDF); Ascension's Lectio Divina video; Fr. Felix Just's Lectionary overview; USCCB daily readings; *Dei Verbum*, *Verbum Domini*, the *Homiletic Directory*; about 20 Bishop Barron sermons on themes; Word on Fire's daily Gospel reflection (DL2) |
| Prayer Companion | The Scripture collection (Lectio Divina, praying the Psalms) |
| Search and Saved | One Today entry and one calendar entry (no per-date entries); Saved kinds for topics, resources and pages |

**Sunday coverage measured in the calendar data (2025–2031):**
- 365 Sundays.
- 158 distinct Sunday reading sets (by Lectionary numbers): 59 in Year C, 50 in Year A, 49 in Year B.
- 149 of them fall on at least one date verified against the USCCB calendars.
- 69 Sundays are replaced by a solemnity or feast (Epiphany, Baptism of the Lord, Presentation, Trinity, Corpus Christi, Peter and Paul, Exaltation of the Cross, All Souls, the Lateran, Christ the King, Holy Family…).
- 11 Sundays have several Masses with different readings (Pentecost Vigil, Extended Vigil and Day; Peter and Paul; the Assumption; the Nativity of John the Baptist; Christmas).

**Liturgical years:** 2026 is Year A. 2027 is Year B, which began on 29 November 2026. 2028 is Year C.

## 2. Catholic Bible study publishers investigated (2026-11-30)

| Publisher | Resource | Organized by Sunday? | Free? | Form | Finding |
|---|---|---|---|---|---|
| **USCCB** | Daily readings page for each date: the NABRE text, the Lectionary number, **audio, podcast and a reflection video** by a bishop or priest | Yes, every date | Yes | Text (link only), audio, video | Verified for 29 Nov 2026 (Lectionary 2), 8 Mar 2026 (28) and 25 Oct 2026 (148), each with its own reflection video. The core official layer |
| USCCB | NABRE chapter pages (`bible.usccb.org/bible/{book}/{chapter}`) with the NABRE's own study footnotes | By chapter | Yes | Written notes (link only) | Verified for Mark 13 (footnotes present). Copyright USCCB/CCD: link only |
| **St. Paul Center** (Dr. Scott Hahn) | *Sunday Bible Reflections*: a full written reflection that lists each Sunday's readings | Yes, weekly, about six days ahead | Yes | Written | 29 listing pages of 6 (about 174 reflections, more than a full three-year cycle). Verified for Advent 1 B, Lent 3 A and OT 30 A, each listing matching readings. URLs are irregular, so each per-Sunday link must be verified |
| **Word on Fire** (Bishop Barron) | Sunday sermons (video, with a written summary) | Weekly, with the day's readings attached | Yes | Video, short written summary | 88 listing pages (about 1,000 sermons). Verified that "Thirsting for God" (Lent 3 A) and "With All Your Heart, Soul, and Mind" (OT 30 A) match their Gospels. **Caution:** "The King on the Cross" (22 Nov 2026, Year A) appears to be a sermon from another cycle, shown beside Year A readings. Each sermon must be checked against its readings before being linked as commentary |
| **Vatican News** | "Lord's Day Reflection" on the Sunday Gospel | Weekly | Yes | Written | Verified for OT 30 (25 Oct 2026, Fr. Edmund Power, OSB). URLs are irregular, and two guessed URLs returned 404; a stable listing page has not yet been verified |
| **St. Thomas Aquinas, *Catena Aurea*** | The Fathers' commentary on every verse of the four Gospels (Newman's Oxford translation, 1841–45) | By Gospel chapter | Yes (public domain) | Written | Verified: isidore.co hosts one page per Gospel with an anchor for every chapter (Matthew 28, Mark 16, Luke 24, John 21). CCEL's chapter URLs are inconsistent across volumes. **Note:** the isidore.co pages are large (Matthew 3.4 MB) |
| Church Fathers (New Advent) | Chrysostom's homilies, Augustine's *Tractates on John* and others | By book or homily | Yes | Written | Useful for deeper study; the *Catena* already gathers the Fathers verse by verse |
| **Catholic Productions** (Dr. Brant Pitre) | *The Mass Readings Explained*: more than 350 videos matched to the Sunday readings | Yes | **Paid** subscription (free previews) | Video | An optional paid supplement only |
| Dr. John Bergsma / St. Paul Center | *The Word of the Lord* (Hahn and Bergsma video subscription; Bergsma's books by cycle) | Yes | **Paid** | Video, books | Optional supplement. *The Sacred Page* blog (Bergsma, Pitre, Barber) has had no posts since December 2024; its Sunday posts are partial and archival |
| Ascension (Fr. Mike Schmitz) | Homilies and *Bible in a Year* | Not by the Lectionary | Yes | Audio, video | Not suited to a Sunday study; existing Ascension videos stay as topic resources |
| Catholic Answers | Apologetics articles and podcasts | Not by the Lectionary | Yes | Written, audio | Useful through existing topics, not per Sunday |
| Saint Louis University, *Sunday Website* | Exegetical and pastoral notes for each Sunday (A, B, C) | Yes | Yes | Written | **In transition:** the founder stepped back, and the site moved to "SLU Liturgy Resources". The old pages returned 403 to scripted requests. Not recommended until stable |
| Archdiocese of St. Louis, *Divina Calendar* | Lectio Divina PDFs numbered by Lectionary | Yes | Yes | PDF | **Gone:** the PDF addresses now redirect to the homepage |
| Catholic Culture (liturgical year) | The day's propers and links to the USCCB readings | By date | Yes | Written | Adds little beyond the USCCB; optional |

**Credibility:**
- **Official sources:** the USCCB, Vatican News and the Holy See.
- **Established Catholic publishers or scholars:** the St. Paul Center, Word on Fire and Catholic Productions.
- **Public domain:** Aquinas's *Catena Aurea* (Newman translation).

Every resource still needs the review levels described in §13.

## 3. Verified coverage across the three cycles

| Layer | Years A, B, C | How the link is made | Verification needed |
|---|---|---|---|
| USCCB readings, audio, video | **All Sundays, all years** | Built from the date (existing) | None per Sunday. The video appears when the USCCB posts it, usually in the days before |
| NABRE study notes | All | Built from the Gospel reference (`bible()` helper) | None per Sunday |
| *Catena Aurea* | **All Sunday Gospels** | Built from the Gospel book and chapter (isidore.co anchors) | Verified once per Gospel page |
| Hahn reflections | All three cycles exist in the archive (about 174) | **This Sunday:** the listing page, whose newest item has matched the coming Sunday. **Browsing:** a verified map, keyed by Lectionary number, would be needed (about 160 URLs) | Per-Sunday mapping: an estimated 2 sessions, then a yearly link check |
| Barron sermons | All three cycles, often several per Sunday | **This Sunday:** the listing page, labelled "Bishop Barron's sermon for this Sunday" | Per-Sunday commentary claims would need checking each one, because of reruns |
| Vatican News Sunday reflection | Weekly | Not yet stable (no verified listing) | Find a stable listing before use |

**Conclusion:** a complete, free, verified study for every Sunday of Years A, B and C needs **no per-Sunday external mapping** for its core:
- the USCCB readings, audio and video;
- the NABRE notes;
- the *Catena*;
- the Hahn and Barron listings for the coming Sunday.

A per-Sunday Hahn map is an optional enhancement for browsing past and future Sundays.

## 4. Free written, video and audio resources (core)

**Written:**
- Hahn's *Sunday Bible Reflections*;
- the *Catena Aurea* (the Fathers);
- the NABRE study notes;
- Vatican News "Lord's Day Reflection", once a stable listing is verified.

**Video:**
- the USCCB daily reflection video;
- Bishop Barron's Sunday sermon.

**Audio:** the USCCB readings audio and podcast.

**Prayer:**
- the existing USCCB Lectio Divina guide (PDF);
- the Prayer Companion's Scripture collection.

**Paid, optional:**
- Pitre's *The Mass Readings Explained*;
- Hahn and Bergsma's *The Word of the Lord*;
- Bergsma's books.

These are marked as paid, are never required, and need price verification before listing.

## 5. Proposed experience

**A single study for the coming Sunday,** usable by:
- one person preparing for Mass;
- a family at the table;
- a parish group or OCIA session.

These are the same page; the only difference is a short "Using this with others" note. A study is never more than one screen of original text plus curated links.

## 6. Study structure (one per Sunday Lectionary set)

| # | Part | Source | Original writing |
|---|---|---|---|
| 1 | Celebration and season | Calendar (verified or provisional notice kept) | None |
| 2 | The readings: references and USCCB links; every option shown ("or, for Year A…", each Mass) | Calendar data | None |
| 3 | The central theme | **Original:** 1–2 sentences per Sunday | About 40 words |
| 4 | Catholic commentary | Hahn (written), *Catena Aurea* (the Fathers), NABRE notes | None |
| 5 | Video and audio | USCCB reflection video and audio; Barron's Sunday sermon | None |
| 6 | Catechism | **Original selection:** 1–3 paragraph links per Sunday | Citations only |
| 7 | Catholic Companion topics | Existing topics (1–3) | Links only |
| 8 | Questions | **Shared seasonal questions** (about 5 per season), plus at most 1 Sunday-specific question | About 20 words per Sunday |
| 9 | Prayer | Lectio Divina (existing guide), the Prayer Companion | None |
| 10 | Living the Gospel | **Shared seasonal invitations,** optionally a one-line Sunday-specific one | About 15 words per Sunday |

## 7. Three sample studies (documentation only; every link verified 2026-11-30)

### A. First Sunday of Advent, Year B: 29 November 2026 (verified date; Lectionary 2)

1. **Celebration:** First Sunday of Advent; Advent; Year B.
2. **Readings:** Is 63:16b–17, 19b; 64:2–7 · Ps 80 · 1 Cor 1:3–9 · Mk 13:33–37. [USCCB readings, audio and video](https://bible.usccb.org/bible/readings/112926.cfm) (the page shows "Lectionary: 2" and a reflection video).
3. **Theme** (draft, for review): Israel's cry "Oh, that you would rend the heavens and come down!" becomes our own. Advent begins with honest longing, and Jesus asks us to stay awake for his coming.
4. **Commentary:**
   - Scott Hahn, ["Watch for Him"](https://stpaulcenter.com/posts/watch-for-him-scott-hahn-reflects-on-the-first-sunday-of-advent) (lists these exact readings);
   - [*Catena Aurea*, Mark 13](https://isidore.co/aquinas/english/CAMark.htm#13);
   - [NABRE notes on Mark 13](https://bible.usccb.org/bible/mark/13).
5. **Video:** the USCCB reflection video (on the readings page); Bishop Barron, ["O Come, O Come, Emmanuel!"](https://www.wordonfire.org/videos/sermons/o-come-o-come-emmanuel/) (29 Nov 2026; it names the First Sunday of Advent and shows these readings).
6. **Catechism:** [CCC 524](https://www.vatican.va/archive/ENG0015/__P1L.HTM) (Advent makes present the ancient expectancy of the Messiah); [671–672](https://www.vatican.va/archive/ENG0015/__P1V.HTM) (Christ's reign yet to be fulfilled; a time of waiting and watching).
7. **Topics:** *Advent*; *Salvation history*.
8. **Questions:** the shared Advent questions, plus: "Where in my life do I most long for God to 'come down'?"
9. **Prayer:** Lectio Divina with Mark 13:33–37 (the USCCB guide).
10. **Living it:** one concrete act of watchfulness this week, such as a few minutes of daily prayer or Confession before Christmas (links the Examination of Conscience).

### B. Thirtieth Sunday in Ordinary Time, Year A: 25 October 2026 (verified date; Lectionary 148)

1. **Celebration:** Thirtieth Sunday in Ordinary Time; Year A.
2. **Readings:** Ex 22:20–26 · Ps 18 · 1 Thes 1:5c–10 · Mt 22:34–40. [USCCB readings, audio and video](https://bible.usccb.org/bible/readings/102526.cfm) ("Lectionary: 148"; [reflection video](https://bible.usccb.org/podcasts/video/2026-10-25-thirtieth-sunday-ordinary-time-lectionary-148)).
3. **Theme** (draft): the whole Law hangs on two commandments. Love of God and love of neighbor, including the stranger, the widow and the poor of Exodus 22, cannot be separated.
4. **Commentary:**
   - Scott Hahn, ["Love Commands"](https://stpaulcenter.com/posts/love-commands-scott-hahn-reflects-on-the-thirtieth-sunday-in-ordinary-time) (lists these readings);
   - Vatican News, ["Lord's Day Reflection: The love commandment"](https://www.vaticannews.va/en/church/news/2026-10/gospel-reflection-thirtieth-sunday-ordinary-time.html);
   - [*Catena Aurea*, Matthew 22](https://isidore.co/aquinas/english/CAMatthew.htm#22);
   - [NABRE notes on Matthew 22](https://bible.usccb.org/bible/matthew/22).
5. **Video:** the USCCB reflection video; Bishop Barron, ["With All Your Heart, Soul, and Mind"](https://www.wordonfire.org/videos/sermons/with-all-your-heart-soul-and-mind/) (Gospel: Matthew 22:34–40).
6. **Catechism:** [CCC 2055](https://www.vatican.va/archive/ENG0015/__P78.HTM) (the two great commandments); [1822](https://www.vatican.va/archive/ENG0015/__P66.HTM) (charity).
7. **Topics:** *The Ten Commandments*; *Catholic Social Teaching*; *Virtues*.
8. **Questions:** the shared Ordinary Time questions, plus: "Who is the 'stranger' or 'widow' in my life this week?"
9. **Prayer:** Lectio Divina with Matthew 22:34–40.
10. **Living it:** one hidden act of love for someone in need.

### C. Third Sunday of Lent, Year A: 8 March 2026 (verified date; Lectionary 28)

1. **Celebration:** Third Sunday of Lent; Year A.
   - These Year A readings are also used in Years B and C with the scrutinies of the elect. The calendar data already offers them as the alternative, for example on 28 February 2027 ("Lectionary 29, 28").
2. **Readings:** Ex 17:3–7 · Ps 95 · Rom 5:1–2, 5–8 · Jn 4:5–42 (or the shorter form). [USCCB readings, audio and video](https://bible.usccb.org/bible/readings/030826.cfm) ("Lectionary: 28"; [reflection video](https://bible.usccb.org/podcasts/video/2026-03-08-reflection-28)).
3. **Theme** (draft): at the well, Jesus thirsts for the woman's faith and offers her living water. The Church reads this Gospel with those preparing for Baptism.
4. **Commentary:**
   - Scott Hahn, ["Striking the Rock"](https://stpaulcenter.com/posts/striking-the-rock-scott-hahn-reflects-on-the-third-sunday-of-lent) (lists these readings);
   - [*Catena Aurea*, John 4](https://isidore.co/aquinas/english/CAJohn.htm#4);
   - [NABRE notes on John 4](https://bible.usccb.org/bible/john/4).
5. **Video:** the USCCB reflection video; Bishop Barron, ["Thirsting for God"](https://www.wordonfire.org/videos/sermons/thirsting-for-god/) (Gospel: John 4:5–42).
6. **Catechism:** [CCC 2560](https://www.vatican.va/archive/ENG0015/__P8Z.HTM) ("If you knew the gift of God!"); [694](https://www.vatican.va/archive/ENG0015/__P21.HTM) (water as a symbol of the Holy Spirit).
7. **Topics:** *Lent*; *OCIA* (the scrutinies); *Baptism*.
8. **Questions:** the shared Lent questions, plus: "What 'water' do I keep returning to that never satisfies?"
9. **Prayer:** Lectio Divina with John 4:5–15.
10. **Living it:** a Lenten act that turns toward God or another person, such as Confession, almsgiving, or reconciliation with someone.

**What the samples show:** each study is complete with about 80 words of original framing, a few Catechism links and shared seasonal material. Everything else is verified free Catholic material reached through existing links.

## 8. Recommended architecture and routes

**Smallest practical design (proposed):**
- **One hub, `/bible-study`.** A browser section shows **"This Sunday"**, built from the calendar day already loaded for Today, so there is no new data source. It shows parts 1–10 for the coming Sunday (or a solemnity that replaces it), with every reading option and the provisional notice where it applies.
- **One small data file, `content/bible-study.ts`.** Keyed by **Lectionary number:** the theme, Catechism paragraphs, topics and optional question. Also the shared seasonal questions and invitations.
  - Lectionary keys work across years: the same numbers return every three years, so the data never needs updating for the year.
  - Every study whose Lectionary key appears on a date the calendar supports is checked.
  - The hub loads this data only on its own page (about 25–35 KB of data; estimate).
- **Browsing by season and year:** server-rendered sections on the same hub page (Advent, Christmas, Lent, Easter, Ordinary Time; Years A, B, C) listing each Sunday's title and theme. Opening one shows its study on the same page, with an anchor such as `#lect-148`. There is no page per date or per Sunday.
- **Today:** "This Week's Bible Study" gains a link to the hub's "This Sunday". Today's payload is unchanged.
- **Scripture topics and Advanced Studies:** linked from the hub's "Go deeper" section, not duplicated.

**Not proposed:**
- a global navigation tab;
- per-date or per-Sunday routes;
- runtime external APIs;
- quizzes, progress tracking, groups or accounts;
- weekday studies (the USCCB daily page and the Word on Fire daily reflection already serve weekdays).

**Calendar accuracy rules for DL6:**
- **Alternatives and multiple Masses:** where several reading options or Masses exist, show them all, each with its own study key if one exists; never pick one silently.
- **Lent's Year A readings:** for Lent 3–5 in Years B and C, offer the Year A scrutiny study as a labelled alternative.
- **Ascension:** where provinces differ, show both regional options, as Today already does.
- **Provisional dates:** keep the provisional notice.
- **Missing studies:** a Sunday without a reviewed study shows the readings and links only.

## 9. Revised authoring estimates

| Item | Original plan | Revised |
|---|---|---|
| Distinct Sunday studies | about 180, each with extensive commentary | about 165 Lectionary sets (158 measured in 2025–2031, plus those not occurring in that span), with **no original commentary** |
| Original writing per Sunday | hundreds of words | about 80 words (theme, one question, one invitation) plus citations |
| Shared material | — | 5 seasons × (about 5 questions + 3 invitations + a short introduction) ≈ 2,000 words; a hub introduction and "using this with others" ≈ 400 words |
| Total original writing | very large | **about 15,000 words** (165 × 80 + 2,400) |
| Verification | — | Catechism paragraphs and topics per Sunday (automated where possible); optional Hahn map about 160 URLs |

## 10. Development and annual maintenance (estimates)

**Development:**
- **DL6B (content):** 3–4 sessions in seasonal batches (Advent and Christmas; Lent and Easter; Ordinary Time in two halves), each verified and checked.
- **DL6C (integration):** 1 session for the hub, the "This Sunday" section, browsing, the Today link, checks and the browser audit.

**Annual maintenance:**
- **Nothing per year for the readings:** they come from the calendar update (DL1 yearly).
- **A check of the listing pages and URL patterns:** the USCCB, isidore.co anchors, and the Hahn and Word on Fire listings.
- **If the per-Sunday Hahn map is adopted:** a link check of about 160 URLs.

## 11. Search and hosting impact (estimates)

**Search:** one hub entry with aliases ("Sunday readings Bible study", "Catholic Bible study", "Lectio Divina this Sunday"…), about +0.5 KB gzip. No per-Sunday entries: this avoids the roughly 160 entries that would add about 25 KB to a search payload already over target.

**Hosting:** +1 page and +1 data file; about +10 files and about +0.3 MB in the export. No runtime APIs.

## 12. Copyright and permissions

- **Scripture text:** the NABRE and the Lectionary for Mass text are **never reproduced**; only references and links to the USCCB. This is unchanged from DL1.
- **External commentaries** (Hahn, Barron, Vatican News, Pitre, Bergsma): links only. No excerpts beyond short attributed titles.
- ***Catena Aurea*** (Oxford translation, 1841–45): public domain. Linked; quoting a sentence would be allowed, but is not needed.
- **Catechism:** paragraph links to vatican.va (as already done throughout).
- **Videos:** linked with their review level (existing multimedia rules). Nothing is embedded.
- **Original writing:** themes, questions and invitations, labelled as Catholic Companion's and subject to review.

## 13. Review requirements (new)

| Area | What |
|---|---|
| Scripture scholar or theologian | Every theme and question: faithful to the text and the Church's reading (*Dei Verbum* 12; *Verbum Domini*), without overreading |
| Liturgist | Handling of alternatives, multiple Masses, the scrutiny readings, the Ascension, solemnities replacing Sundays, provisional dates |
| Catechetical and pastoral (including an OCIA director) | Use with families, parish groups and OCIA; questions suitable for mixed groups |
| Children and families | Family use: questions suitable for children (safeguarding review if anything is aimed at children) |
| Copyright | Links only; *Catena* public domain; no NABRE or Lectionary text |
| Multimedia | Review levels for Barron sermons and USCCB videos (per Sunday if linked as commentary), and the rerun caution |
| Accessibility | Hub, "This Sunday" and browsing |

All existing release blockers remain open.

## 14. Remaining resource gaps

- **No stable per-Sunday URL scheme** for Hahn, Barron or Vatican News; only their weekly listings are stable. A per-Sunday map needs verification and maintenance.
- **Word on Fire reruns:** a sermon may not match the readings shown with it.
- **Vatican News:** a stable listing of its Sunday reflections has not been found.
- **Pitre and Bergsma:** their best Sunday resources are paid.
- **SLU *Sunday Website*:** in transition.
- **Archdiocese of St. Louis Lectio PDFs:** gone.
- ***The Sacred Page*:** inactive.
- **No free Lectionary-organized Catholic resource for children** was verified; family use relies on the shared questions.
- **Spanish:** the USCCB has Spanish readings, but no Spanish layer is proposed (it would be a separate decision).
- ***Catena* page size:** the isidore.co pages are heavy on phones. CCEL's per-chapter pages would need a verified map, since their URLs are inconsistent.

## 15. Decisions for the owner

1. Approve the architecture: one `/bible-study` hub with "This Sunday" and in-page browsing by season and year; no per-Sunday or per-date routes.
2. Approve the study structure (§6) and about 80 words of original framing per Sunday plus shared seasonal material (about 15,000 words in all).
3. Hahn reflections: the coming-Sunday listing only (recommended for V1), or also a verified per-Sunday map (about 160 links; an extra 2 sessions plus yearly checks).
4. Bishop Barron: link "this Sunday's sermon" from the listing with a "may be from an earlier year" note (recommended), or verify each sermon against its readings.
5. *Catena Aurea* host: isidore.co anchors (recommended; heavy pages) or a verified CCEL chapter map.
6. Paid supplements (Pitre, *The Word of the Lord*): list as optional, or omit.
7. Today integration: a link from "This Week's Bible Study" to "This Sunday" only (recommended).
8. Spanish: out of scope for DL6 (recommended).

**Sources consulted (2026-11-30):** USCCB readings pages for 29 Nov 2026, 25 Oct 2026 and 8 Mar 2026; the St. Paul Center reflections listing and three reflections; Word on Fire's sermon listing and three sermons; Vatican News "Lord's Day Reflection" (25 Oct 2026); isidore.co *Catena Aurea* (Matthew, Mark, Luke, John); CCEL *Catena*; Catholic Productions product pages; *The Sacred Page*; SLU Liturgy pages; the Archdiocese of St. Louis PDF addresses; Catholic Culture's liturgical year page; vatican.va Catechism pages for paragraphs 524, 671–672, 694, 1822, 2055, 2560 and 2612.

## DL6B batch 1: Advent and Christmas (2026-11-30)

**Approved decisions (owner):**
- the hub and browsing;
- all three years before launch;
- about 15,000 words as an estimate only;
- no weekday studies;
- direct Hahn links where verified;
- Barron only where verified;
- the isidore.co *Catena*;
- paid supplements labelled;
- a direct link from Today;
- no Spanish;
- no new tab.

**Built (data only, no interface):**
- `content/bible-study.ts`: 24 studies, shared seasonal material, exclusions, and general and paid resources;
- 4 registry resources;
- `scripts/checks/bible-study.mjs` (567 checks);
- `docs/evidence/dl6b-bible-study.md`.

**Reading-set identity (measured):**
- A Lectionary number identifies a reading set **except** for the Holy Family (17) and the Baptism of the Lord (21). Their Gospels and alternative readings differ by year, so they have one study per year (`L17-A/B/C`, `L21-A/B/C`).
- Christmas has four Masses with distinct numbers (13–16), each its own study, carrying the calendar's Mass label.
- Lectionary 19 (Second Sunday after Christmas) never occurs in the United States, so it is excluded.
- When the Fourth Sunday of Advent falls on 24 December (2028), the calendar labels its Mass "Morning" (Lectionary 10). It maps to the same study.
- Holy days in Advent that do not replace a Sunday (the Immaculate Conception) are outside the Sunday studies.

**Coverage:**
- Every Advent Sunday and every Christmas Time celebration in 2025–2031: 39 verified and 45 provisional Mass occurrences, each mapping to exactly one study.

**Commentary:**
- 16 direct Hahn reflections, verified from the site's sitemap.
- 9 direct Barron sermons, verified by Gospel and summary.
- Every study also has the USCCB readings, audio and video; the *Catena* chapter; the NABRE notes; 1–3 Catechism links; and 2 topics.

**Original writing:** about 1,500 words (about 60 per study, plus the shared Advent and Christmas material).

**Revised estimate for all three years:**
- About 165 reading sets in all, so about 141 more studies, in about four further batches: Lent and the Triduum; Easter; Ordinary Time weeks 1–17; Ordinary Time weeks 18–34 with the solemnities.
- About 8,500 more original words (about 10,000 in total, below the 15,000 estimate).
- Hahn mapping is quick for later seasons: the sitemap is already collected.
- Barron coverage will stay partial (only recent sermons show a Gospel).

## DL6B complete: all three years (2026-11-30)

**Inventory:** 194 studies.

| Season | Studies |
|---|---|
| Advent | 12 |
| Christmas Time | 12 |
| Lent and Holy Week | 18 |
| Paschal Triduum | 5 |
| Easter Time | 28 |
| Ordinary Time and solemnities | 119 |

- **Ordinary Time:** Sundays 2–34 in Years A, B and C (99, including Christ the King).
- **Solemnities of the Lord:** the Trinity and Corpus Christi (6).
- **Celebrations that can replace an Ordinary Time Sunday:** 14 (Presentation; John the Baptist, Vigil and Day; Peter and Paul, Vigil and Day; Transfiguration in Years A, B and C; Assumption, Vigil and Day; Exaltation of the Cross; All Saints; All Souls; Lateran).

The check builds the intended list from the Lectionary numbering, independently of the 2025–2031 dates.

**Identity:**
- A Lectionary number plus, where needed, the year.
- Split by year exactly where the verified readings differ by year: 17, 21, 38, 41, 42, 58, 63, 614. The check enforces this both ways.
- Mass-specific studies:
  - Christmas (4);
  - Holy Thursday's Evening Mass;
  - the Easter Vigil;
  - the Pentecost Vigil, which also serves the Extended Vigil;
  - the Vigil and Day Masses of John the Baptist, Peter and Paul, and the Assumption.

**Alternative readings:**
- **Scrutinies:** Lent 3–5 in Years B and C name the Year A scrutiny readings, which have their own studies (L28, L31, L34).
- **Easter Sunday:** names the Vigil Gospel and the Emmaus Gospel for an evening Mass.
- **Other alternatives** (Pentecost Day B and C, the Ascension B and C, the Holy Family and the Baptism): named in each study's note.
- **Commentary:** linked commentary covers the readings it lists; the alternatives are never presented as covered.

**Verification of readings:**
- 181 sets from USCCB-verified calendar dates;
- 8 from dated USCCB readings pages (2012–2023);
- 5 rarely occurring Ordinary Time sets from the published Lectionary tables (secondary; for liturgical review).

**Commentary:**
- Direct Hahn reflections for 137 studies, matched from the sitemap by Gospel and first reading, and read by eye.
- Direct Barron sermons for 57, verified by Gospel and celebration; 6 were rejected as mismatched or likely reruns.

**Original writing:** about 11,300 words in total, including notes and seasonal material (about 58 words per study).

**Data:**
- `content/bible-study/` (index plus four season files): 216.8 KB source, 46.5 KB gzip.
- Not imported by any page, so no bundle or search growth.

## Recommended DL6C integration (for approval)

1. **Build step:** at build time, write one small JSON file per season (`public/bible-study/<season>.json`, about 6–12 KB gzip each; estimate). This follows the existing `public/liturgy/<year>.json` pattern. No study data goes into a JavaScript bundle.
2. **`/bible-study` hub:**
   - **"This Sunday":** a browser section using the existing `useToday` and `useDay`. It takes the coming Sunday's (or the replacing solemnity's) Lectionary numbers from the calendar, loads only that season's file, and shows the study. All Masses and alternative sets are offered as tabs, with the provisional notice where it applies.
   - **Browse:** a server-rendered list by season and year (titles and themes only, about 8 KB gzip). Selecting one loads its season file and opens the study at an in-page anchor (`#L148`). No per-study routes.
3. **Today:** one link from "This Week's Bible Study" to `/bible-study#this-sunday`.
4. **Search:** one hub entry with aliases, plus the 4 existing general resources. No per-study entries.
5. **Saved:** the hub only, as a `page` bookmark.
6. **Verification:** the DL6C audit (axe, keyboard, 200% text, light and dark) and `check:bible-study` extended to the built page.
