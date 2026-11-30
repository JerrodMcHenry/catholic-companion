# Daily Catholic Companion: research and implementation plan (DL0, 2026-11-29)

**Status:** DL0 **approved by the owner, subject to the decisions recorded in §26 (DL0 closeout, 2026-11-29).** Where §26 differs from earlier sections, §26 prevails. Planning only; awaiting explicit approval before DL1. Nothing here is implemented or published. No application code, route, navigation or content was changed. No dependency was installed, no account was created and no one was contacted. **All release blockers remain open, except P0-10,** which the owner has closed for link availability only.

**Evidence labels used throughout:**

| Label | Meaning |
|---|---|
| *Primary* | Read on the publisher's own page or in the official document during DL0 |
| *Third-party* | A credible report about a product or source |
| *Marketing* | The provider's own claims, not tested |
| *Recommendation* | A planning judgment, not a fact |
| *To verify* | A candidate that must be checked before use |

No app was installed and no subscription feature was used. The detailed research log is `docs/evidence/dl0-research-log.md`.

---

## 1. Executive summary

Catholic Companion can become a daily companion without becoming a different kind of application. **The decisive findings:**

1. **The calendar can be computed locally and verified, at no cost** (*Primary*). Its facts are public: dates, ranks, colours and reading references. USCCB publishes an authoritative annual calendar (the 2025, 2026 and 2027 PDFs are online), against which a small, dependency-free calculator can be checked every year. The best-known open-source library, romcal, has had no stable release since January 2020; its stable release brings four dependencies and predates later additions to the calendar. **Recommendation:** our own small calculator plus a curated US calendar table, generated into one static JSON file per year at build time, and validated against USCCB's calendar.
2. **The full text of the Mass readings cannot lawfully be reproduced without a licence** (*Primary*):
   - USCCB allows "unframed" links;
   - it allows the readings to be displayed through its RSS feed only on a free website. But the feed is behind a bot challenge with no CORS header, so it is unusable from a static site;
   - "digital applications … for free distribution require a license and a royalty payment."
   - **Recommendation:** show the day's references (citations are facts) and link to the day's page on bible.usccb.org. Optionally, the owner can seek a CCD licence later.
3. **Many daily needs are already met by existing content** (*Primary*, repository audit):
   - prayer topics (basic prayers, the Our Father, the Hail Mary, the Rosary, how to pray, daily spiritual life);
   - the liturgical-year topics (Advent, Lent, Holy Week, the Easter Vigil, holy days, fasting);
   - Confession, mortal and venial sin, and the scrupulosity guidance in "temptation";
   - the lectio divina guide;
   - 24 saint profiles;
   - Faith & Life.
   - The daily experience should **assemble** these, not duplicate them.
4. **The Sunday Bible study needs about 180 distinct studies across the three cycles, of which about 60 are used in any one year** (estimate from Lectionary numbering; §8). This is the largest content and review workload in DL. **Recommendation:** begin with the current cycle (Year B, 29 November 2026 to 21 November 2027) and build three years of coverage progressively.
5. **Saints:** in the 2027 US calendar, roughly a third of weekdays have no saint observance (*Primary*, approximate). Of the 24 existing profiles, only 13 appear on the 2027 calendar. **Recommendation:** an accurate observance-of-the-day (never invented), monthly saint calendars with short entries and links to official biographies, and a modest set of new concise profiles, not hundreds of long biographies.
6. **Prayer, novena and examination texts must be chosen by rights, not convenience:**
   - The Liturgy of the Hours (ICEL) and the Divine Mercy *Diary* texts (Marian Fathers) are restricted.
   - The 1910 English *Raccolta* and other pre-1931 sources offer public-domain traditional texts, but their indulgence grants are obsolete.
   - The Bonaventure and Gilson findings in F1 show that host labels are not proof.
7. **Hosting headroom is the binding technical constraint.** The static export is 14,161 files against Cloudflare Pages' 20,000. The recommended design adds roughly 1,000–1,400 files. That fits, but F2's export-size work (D1) should not wait.
8. **The examination of conscience is the most sensitive component.** It needs safeguards against scrupulosity, no data collection, and mandatory clinical, safeguarding and priestly review before any beta.

**Recommended daily experience (*Recommendation*):**
- **The homepage:** a compact "Today" section beneath the existing welcome.
- **A dedicated `/today` page,** organised around Morning with God, Walking with God, Evening with God, and This Week's Bible Study.
- **No new navigation tab until the owner decides** (§17).

**Recommended order (*Recommendation*):** DL1 Calendar → DL2 Today and Readings → **DL3 Prayer Companion** (moved up, because Today depends on it) → DL4 Saint of the Day → **DL5 Examination of Conscience** (moved up, ideally ready before Lent, 10 February 2027) → DL6 Liturgical Bible Study (continuous, beginning with Year B) → DL7 Novenas and Devotions → DL8 Seasonal Journeys → DL9 Integration (§21).

## 2. Product vision

"Catholic Companion should not merely teach people about the Catholic faith. It should help them live it every day."

The daily experience answers four simple questions, in this order:
1. **What day is it with the Church?** The season and today's celebration.
2. **How can I pray today?** A morning prayer, the day's readings, a short focus.
3. **How can I live today?** One practice, a saint, the current season.
4. **How can I end the day with God?** Thanksgiving, a gentle examen, rest.

**Principles (from the owner's brief and the existing design):**
- Christ at the centre.
- Peaceful and manageable, not a checklist.
- No streaks, quizzes or guilt.
- Free and without accounts.
- Nothing personal collected.
- Every text lawful and verified.
- The welcome for newcomers stays first.

## 3. Existing application audit (repository, 2026-11-29)

**Baseline reconciled** (*Primary*): commit `d44062c` (F1, pushed; in sync with `origin/main`).
- 225 topics.
- Advanced Studies: 17 subjects, 77 modules, 216 lessons; 1,070 unique lesson resources.
- 500 pages.
- 72 held recordings.
- 117 review items.
- 5 paid courses.
- Static export 14,161 files and 154.9 MB (E6 measurement; the F1 closeout added one page).

**Architecture** (*Primary*): Next.js App Router, statically prerendered.
- **Content:** typed data in `content/`; no database, accounts or backend.
- **Device storage:** Saved and other preferences in `localStorage` (`lib/bookmarks.ts`).
- **Search:** client-side search over `content/search-entries.ts`, with crisis detection (`lib/crisis.ts`).
- **Parish dataset:** produced by `scripts/parishes/build.mjs` (11,135 files).
- **No service worker.**
- **Navigation:** five main tabs (Home, Discover, Faith & Life, Live the Faith, Spiritual Warfare) plus Search and Saved; the phone bar shows Home, Discover, Life, Practice and Warfare.
- **Design system:** Cormorant Garamond and Inter, a neutral palette, Marian blue accent, yellow "feature" surfaces, AA/AAA contrast.

**Content directly relevant to the daily experience** (*Primary*):

| Area | Existing content |
|---|---|
| Prayer | `what-is-prayer`, `how-to-pray`, `basic-catholic-prayers` (core prayers, Act of Contrition, a prayer to the Holy Spirit), `our-father`, `hail-mary`, `sign-of-the-cross`, `the-rosary` (mysteries, which day), `eucharistic-adoration`, `daily-spiritual-life` (morning, day and evening suggestions; required vs recommended); USCCB lectio divina guide |
| Liturgical year | `liturgical-year`, `advent`, `lent`, `ash-wednesday`, `holy-week`, `easter-vigil`, `holy-days-of-obligation` (US rules, vigil Masses), `fasting-and-abstinence` (US rules, health first) |
| Mass | `what-happens-at-mass`, 41 Mass parts in order, postures, responses, the Spanish Ordinary, first time at Mass |
| Confession and conscience | `confession`, `how-to-go-to-confession`, `mortal-and-venial-sin` ("Not a scorecard"), `temptation` (intrusive thoughts, scrupulosity), `returning-after-mortal-sin`, `conscience`, `discernment` |
| Saints | 24 profiles of 29 people (12 young, 10 martyr profiles), with feast data and safeguarding notes; Mary topics |
| Faith & Life | 12 topics in 8 groups; crisis support on 9 topics |
| Spiritual Warfare | 10 topics, including `sacramentals` ("Avoiding superstition") |
| Advanced Studies | Scripture, liturgy, spiritual theology and moral theology lessons for deeper study |
| Registry | 1,777 resources, including USCCB examinations of conscience, Mass pages and prayers |

## 4. Catholic application and resource research

None of these were installed or tested. The sources are the publishers' pages, app-store listings and credible reports.

| Service | Purpose and audience | Daily experience | Scripture and study | Prayer and devotion | Free vs paid; account | Feedback and concerns | Learn from | Gap we can address |
|---|---|---|---|---|---|---|---|---|
| **Hallow** | Guided audio prayer for Catholics | Daily audio (Gospel, Rosary, Lectio), seasonal "challenges" (*Third-party*) | Audio reflections | Extensive audio | Free tier with "a selection" of prayers; subscription US$9.99 a month or $69.99 a year (*Primary*, Hallow help centre and App Store); account | Criticism of the price (*Third-party*); Mozilla (2022) found data used for marketing though "best of the five" apps reviewed (*Third-party*) | Seasonal rhythm; calm design | Free, no account, no tracking, text-first, linked to teaching |
| **Laudate** | Free all-in-one app | Readings, saint of the day, Hours, Rosary (*Marketing*) | Readings and commentary | Many prayers | Free (*Primary*, App Store) | App Store reviews allege uncredited copying of Hours text and unreliable commentary (*Third-party*, unverified) | Breadth in one place | Clear sourcing and rights; less clutter |
| **Amen** (Augustine Institute) | Free meditation and Scripture | Daily Gospel (RSV-2CE), Sunday "Opening the Word" (*Third-party*) | Sunday reflections | Rosary, prayers | Free, no paywall reported (*Third-party*) | — | A Sunday-readings focus | Integration with teaching; Bible study for groups |
| **Ascension** | Bible and Catechism | Bible in a Year, Catechism in a Year, readings (*Primary*, listing) | Full Bible and Catechism text (licensed) | Rosary | Core free; subscription $8.99 a month or $59.99 a year (*Primary*, listing) | — | Free core plus optional depth | Liturgical-year study, not only a reading plan |
| **Universalis** | Liturgy of the Hours and Mass readings | Hours and readings (*Primary*, listing) | Readings | Full Hours | Web free; app paid (US $2.99 for the Hours, $1.99 for readings, per listing) | — | Accuracy of the calendar | A gentle introduction for beginners |
| **iBreviary** | Breviary and missal | Hours and readings | Lectionary | Hours | Free (*Primary*, listing) | — | Free Hours | Beginner guidance |
| **Divine Office** | Hours with audio | Hours (text and audio, approved texts per listing) | — | Hours | Free app (*Primary*, listing) | — | Audio Hours | We should **link**, not reproduce |
| **Word on Fire** | Evangelisation | Daily Gospel reflection email (Bishop Barron), free (*Primary*, WoF help pages) | Sunday sermons | — | Free; email sign-up | — | A short daily reflection | Without email or sign-up; linked from Today |
| **USCCB** | Official US resources | Daily readings (NABRE Lectionary), audio, video reflections; annual calendar (*Primary*) | Official readings | 327 prayers online; 7 examinations of conscience (*Primary*) | Free | Bot protection blocks automated access (*Primary*) | Authority | Navigation from "today" to the right USCCB page |
| **Vatican News** | Official Holy See news | "Saint of the day" for every date; prayers page (*Primary*, 200 OK) | — | Prayers | Free | — | Every date covered | Links for days without an observance |
| **St. Paul Center** (Scott Hahn) | Catholic biblical theology | "Sunday Bible Reflections" archive with audio, apparently free (*Third-party*) | Sunday readings | — | Free; email optional | — | Short Sunday studies | Group questions, Catechism and Fathers |
| **FORMED** | Video formation | Parish-subscribed library (*Third-party*) | Studies | — | Parish code or individual subscription (*Third-party*) | — | Parish group use | A free alternative for groups |
| **Pray More Novenas** | Novena emails | Nine-day emails, donations (*Third-party*) | — | Many novenas | Free; email | — | Gentle nine-day accompaniment | No email; texts with clear sources; no outcome promises |
| **EWTN** | Media and library | Library documents, Mass | Lectionary introduction and documents (EWTN library) | Prayers | Free | — | Document library | — |
| **Catholic Answers** | Apologetics | — | — | — | Free articles | — | Already used in topics | — |
| **Diocesan resources** | Local | Some dioceses caution users to review prayer apps (*Third-party*: Trenton Monitor 2022; Catholic Virginian) | — | — | — | Concerns about apps' data and sources | — | Transparency: sources, privacy |

**Patterns (*Recommendation*):**
- The best apps give a calm daily rhythm and season-aware content.
- The most common weaknesses are paywalls, accounts and data use, unclear sourcing, and clutter.
- Catholic Companion's opportunity: **free, private, sourced, beginner-friendly, and connected to teaching**, linking to official texts rather than copying them.

## 5. Liturgical calendar research

### 5.1 Structure (Roman Rite, United States)

- **Seasons:**
  - Advent: from the Sunday nearest 30 November, through 24 December.
  - Christmas: to the Baptism of the Lord.
  - Ordinary Time: two parts.
  - Lent: Ash Wednesday to the evening of Holy Thursday.
  - The Sacred Paschal Triduum.
  - Easter: fifty days, to Pentecost.
- **Sunday cycle:**
  - The year A, B or C is determined by the calendar year in which the liturgical year ends: remainder 1 when divided by 3 → A; 2 → B; 0 → C.
  - Confirmed by the USCCB 2027 calendar: Year B from 29 November 2026 to 21 November 2027; Year C from 28 November 2027 (*Primary*).
- **Weekday cycle:** Cycle I in odd years, II in even years. The 2027 calendar states Cycle I for the Ordinary Time weekdays of 2027 (*Primary*).
- **Ranks:** solemnity, feast, obligatory memorial, optional memorial, and seasonal weekday; each day has a liturgical colour. Precedence follows the Table of Liturgical Days in the General Norms (*To verify*: confirm the table text in DL1).
- **Movable dates:** Easter (Gregorian computus) determines Lent, the Triduum, the Ascension, Pentecost, Trinity, Corpus Christi and the Sacred Heart. Advent determines the start of the year.
- **US particulars** (*Primary* from the 2027 calendar, or existing topics):
  - Epiphany on the Sunday between 2 and 8 January (3 January 2027);
  - the Ascension on Sunday except in five provinces (Boston, Hartford, New York, Omaha, Philadelphia);
  - Corpus Christi on Sunday;
  - holy days of obligation and the US rule abrogating some obligations on Saturday or Monday (existing topic `holy-days-of-obligation`);
  - fasting and abstinence (existing topic);
  - the Immaculate Conception as patronal feast.
- **Transfers** (*Primary*): the Annunciation is transferred to 5 April 2027, because 25 March 2027 is Holy Thursday.
- **Vigils:** an evening Mass on the previous day can fulfil the obligation (existing topic). **The civil date and the liturgical day differ at evening Masses.** The app must not imply that every Mass on a civil date has that day's readings.
- **Ember and Rogation Days:** not part of the US calendar. The General Norms leave them to conferences of bishops (*To verify*, the paragraph number). Show them only as optional tradition, if at all.
- **Diocesan and local celebrations** (patronal feasts, dedication anniversaries): not centrally available. The app should say so rather than guess.
- **Calendar changes happen:** the 2027 calendar carries a February 2026 emendation adding St John Henry Newman on 9 October (*Primary*). Annual verification is therefore required.

### 5.2 Authoritative sources

| Source | Use | Rights |
|---|---|---|
| General Norms for the Liturgical Year and the Calendar (vatican.va; registry `universal-norms-liturgical-year`) | Rules and precedence | Read and link |
| General Roman Calendar and the US Proper Calendar (Roman Missal) | Fixed celebrations | Facts compiled in our own words |
| **USCCB annual Liturgical Calendar** (`usccb.org/resources/2025cal.pdf`, `2026cal.pdf`, `2027cal.pdf`) | Validation of every date, rank, colour and reading reference | © USCCB, "All rights reserved": **validate against it; do not reproduce it** |
| Lectionary for Mass (CCD) | Reading references | References are facts; the text is licensed |
| Code of Canon Law and US complementary norms | Obligations | Already used in topics |

### 5.3 Open-source implementations (*Primary*)

| Option | Licence | Assessment |
|---|---|---|
| romcal (npm) | MIT | Stable 1.3.0 from January 2020; dependencies moment, moment-range, moment-recur and lodash (4.6 MB); v3 still alpha or dev. A US calendar via `country: 'unitedStates'`. Data predates later additions. **Not recommended.** |
| Liturgical Calendar API | Apache-2.0 | Active PHP service. Requires hosting it, or depending on an external endpoint. **Not recommended** as a runtime dependency; useful as a cross-check |
| calendarium-romanum (Ruby), litcal-roman (Python) | Not verified | Wrong runtime for this project |

### 5.4 Approaches compared

| Approach | Accuracy | Cost | Offline | Maintenance | Verdict |
|---|---|---|---|---|---|
| A. Hand-maintained static data for each year | High if checked | Free | Yes | High: every date entered annually | Error-prone |
| B. Local deterministic calculation | High for the Proper of Time; needs a sanctoral table and precedence rules | Free | Yes | Medium: rules plus an annual check | Good |
| C. External API | Depends on the provider | Free to unknown; outages | No | Low effort, high risk | **No** |
| **D. Hybrid: B generates A** | High, and verifiable | Free | Yes | Annual verification only | **Recommended** |

**Recommended (*Recommendation*):**
1. A small TypeScript calculator for the Proper of Time and the precedence rules.
2. A curated table of fixed celebrations for the US calendar (about 250 rows: date, rank, colour, title, kind of saint).
3. A table of reading references for the Sunday, solemnity and feast Lectionary (§8).
4. At build time, generate `public/liturgy/{year}.json` for the past year through five years ahead, about 6–8 files. Each file is about 60–100 KB raw and roughly 15 KB compressed.
5. A check compares the output with a **validation fixture** of facts transcribed from the USCCB calendars.

### 5.5 Date and time

- **"Today" is the visitor's local civil date,** computed in the browser.
- **The page cannot be prerendered for a date.** It ships a neutral fallback: the welcome, links to USCCB's readings and the calendar page.
- **Midnight:** recompute when the tab regains focus or the date changes.
- **Travel:** the device's time zone is used.
- **Offline:** the page and JSON are cached by the browser as normal. With no service worker, offline use is limited to the browser cache, which is acceptable.
- **Beyond the generated range:** say "The calendar for this date is not yet available", with links. **Never guess.**
- **Regional choice:** "Ascension on Thursday (Boston, Hartford, New York, Omaha, Philadelphia)" vs "on Sunday (all other US dioceses)". The default is Sunday; the choice is stored only on the device.
- **Unknown diocesan observances:** a note that local feasts may differ.

### 5.6 Validation strategy

**The fixture:** every day of the current year, plus difficult cases, transcribed as facts from USCCB calendars:
- the Annunciation in Holy Week (2027 → 5 April);
- St Joseph in Holy Week (for example 2035, *to verify*);
- the Immaculate Conception on an Advent Sunday (2024: transferred to Monday 9 December, *to verify* against the 2025 calendar);
- Christmas and 1 January on Saturday or Monday (the obligation rule);
- the Epiphany on 7 or 8 January and the Baptism of the Lord on Monday;
- All Souls on a Sunday (2025);
- the Sacred Heart coinciding with the Nativity of John the Baptist (2022);
- memorials displaced by Lenten Sundays (for example Perpetua and Felicity, 7 March 2027);
- the Ascension provinces;
- the Newman emendation (9 October 2027).

The check fails the build if any fixture day differs.

## 6. Today with Christ: product design

### 6.1 Content of a day (*Recommendation*)

| Block | Content | Source |
|---|---|---|
| Header | Date; season and colour; today's celebration with its rank, or "Weekday" | Calendar |
| **Morning with God** | A morning offering; today's readings (references plus a link to USCCB); a short "Gospel focus" (§7) | Prayer Companion; calendar; links |
| **Walking with God** | Today's actual liturgical celebration, and separately a saint featured for reflection (§26.7); one gentle practice for the season (for example Friday abstinence in Lent, from the existing topic); the current seasonal journey; a novena whose traditional dates include today (a simple day-by-day reference; no personal tracking, §26.9) | Saints; journeys; novenas |
| **Evening with God** | Thanksgiving; a brief daily examen (non-sacramental, with safeguards); the Act of Contrition; a prayer before sleep | Prayer Companion; Examination |
| **This Week's Bible Study** | The coming Sunday's study, for personal or group use | Bible Study |
| Always | Search; "New to the faith?"; Find a Parish | Existing |

**Tone:** "Here is something for your day", never "You have not completed …". There are no counters, streaks or completion marks. Missing a day does not change anything.

### 6.2 Layouts (concept)

**Phone, `/today`:**
```
┌─────────────────────────────┐
│ Sunday 29 November 2026      │
│ First Sunday of Advent  ●violet│
├─────────────────────────────┤
│ MORNING WITH GOD             │
│  Morning offering        ›   │
│  Today's readings        ›   │  Is 63–64 · 1 Cor 1 · Mk 13
│  Gospel focus            ›   │
├─────────────────────────────┤
│ WALKING WITH GOD             │
│  Advent: waiting with hope › │
│  Saint/observance        ›   │
├─────────────────────────────┤
│ EVENING WITH GOD             │
│  A few quiet minutes     ›   │
├─────────────────────────────┤
│ THIS WEEK'S BIBLE STUDY      │
│  Second Sunday of Advent ›   │
└─────────────────────────────┘
```

**Desktop:** two columns. On the left, the morning and evening blocks; on the right, the readings references, the saint, the season and the study.

**Homepage (compact):** under the existing welcome and above Life's Greatest Questions. One card: the date, season and celebration, the readings link, and "Open today ›". "New to the faith? Start here" stays immediately visible.

### 6.3 Options compared

| Option | Benefit | Risk | Verdict |
|---|---|---|---|
| Compact homepage section only | Simple | Too little room | Partial |
| Dedicated page only | Room | Hidden | Partial |
| **Combined** | Discoverable and complete | Two places to maintain (one data source) | **Recommended** |

## 7. Daily Mass Readings plan

**Facts (*Primary*):**
- The official US Mass readings are the *Lectionary for Mass* (NABRE-based), © Confraternity of Christian Doctrine.
- USCCB: an "unframed link" needs no permission. Display through its RSS feed is permitted only on a free website, and the feed is not technically usable from a static site.
- "Digital applications … for free distribution require a license and a royalty payment or permissions fee."
- Regular reproduction requires a written agreement.

**Recommended approach:**
1. Show the **references** for the day from our own calendar data, including options: alternative readings, short forms, Vigil, Night, Dawn and Day Masses, the Year A readings for the scrutinies, and evening-Mass alternatives.
2. **Link** to the exact USCCB page for the date (`bible.usccb.org/bible/readings/MMDDYY.cfm`; the format is seen in USCCB URLs and is *to verify* as stable). Also provide audio and video links where USCCB offers them.
3. **Never** present another translation as the liturgical text. For personal study, the existing policy stands: paraphrase in our own words; quote only short passages within the NABRE allowances; public-domain Douay-Rheims only where labelled.
4. **Weekday reading references:** store only what the calendar needs. Weekday readings follow the USCCB link, so 600+ weekday entries need not be transcribed.
5. **Optional, owner decision:** ask CCD about a licence to display the readings. Cost and terms are unknown, and nothing is sent in DL0.

**The Gospel focus (*Recommendation*):** no automatic AI reflections. Options, in order:
- **(a)** For Sundays and major feasts, the reviewed Bible study (§8) supplies a short focus.
- **(b)** For weekdays, link to established free reflections: USCCB's daily reflection videos, Word on Fire's Daily Gospel Reflection, Notre Dame's Daily Gospel Reflection.
- **(c)** Later, patristic comment from Aquinas's *Catena Aurea* (Newman's 1841 translation, public domain; *to verify* the edition and rights) and New Advent Fathers, matched to the Gospel passage. This is curated and reviewed, never generated.

## 8. Liturgical Bible Study curriculum

### 8.1 Scope (estimate, *Primary* basis)

The Sunday and solemnity Lectionary numbers in the USCCB calendar run from 1 (First Sunday of Advent, Year A) to about 172. Examples seen: Year B First Sunday of Advent = 2; Christmas Day = 16; Holy Family = 17; Baptism = 21; Third Sunday of Lent, Year B = 29; Good Friday = 40; Easter Vigil = 41; Easter Sunday = 42; Pentecost = 62 and 63; Third Sunday in Ordinary Time, Year B = 68.

| Group | Per cycle | Across A, B and C | Note |
|---|---|---|---|
| Advent Sundays | 4 | 12 | Cycle-specific |
| Christmas season (Nativity, Holy Family, Mary Mother of God, Epiphany, Baptism) | — | about 7 | Mostly the same each year; Holy Family and Baptism have Year B and C options |
| Lent Sundays plus Palm Sunday | 6 | 18 | Year A readings permitted with the scrutinies |
| Triduum (Holy Thursday, Good Friday, Easter Vigil) | — | 3 (+3 Vigil Gospels) | The Vigil Gospel is cycle-specific |
| Easter Sunday and Easter Sundays 2–7, Ascension | 7 | about 22 | — |
| Pentecost, Trinity, Corpus Christi (and the Sacred Heart) | — | about 10 | Some options are cycle-specific |
| Ordinary Time Sundays 2–33 and Christ the King | 33 | 99 | Not all occur every year |
| Feasts that can replace a Sunday (Presentation, Nativity of John the Baptist, Peter and Paul, Transfiguration, Assumption, Exaltation of the Cross, All Saints, All Souls, Lateran, Immaculate Conception) | — | about 10 | Mostly fixed readings |
| **Total distinct** | — | **about 180** | Used per year: about 58–62 |

**The exact list will be compiled in DL6** from the Lectionary index and checked against the USCCB calendars.

### 8.2 Study structure

1. Liturgical context: season, place in the year, celebration.
2. Central theme, stated cautiously. For Ordinary Time Sundays, the General Introduction to the Lectionary says the first reading "is harmonized with the Gospel", while the apostolic and Gospel readings are "semicontinuous", and no "organic harmony of themes" is intended (§§67–68, *Primary*). The study must not force the second reading into the theme.
3. Opening prayer, public domain or original.
4. The readings: references and the USCCB link. No full NABRE text.
5. Historical and literary context.
6. A short explanation of each reading.
7. Connections between the readings, only where supported.
8. Catholic interpretation, with doctrine, scholarship, traditional spiritual reading and opinion labelled.
9. Catechism references (verified).
10. The Fathers and Doctors (New Advent; *Catena Aurea*).
11. Verified Catholic scholarship: Pontifical Biblical Commission documents; *Dei Verbum*; *Verbum Domini* 39–41 and 57–59; named scholars **only where a specific source is read**. Hahn, Pitre, Bergsma, Ratzinger and Barron are cited by work, not by reputation.
12. Reflection questions for one person.
13. Group discussion questions.
14. Practical application.
15. Closing prayer.
16. Related topics and lessons.
17. Optional further reading and video (never held items).

**Depth (*Recommendation*):** personal use 15–25 minutes; group use 60–75 minutes, with a facilitator note. **Print** through a print stylesheet (CSS `@media print`), with no PDF generation infrastructure.

### 8.3 Research prototypes (Year B readings, *Primary* from the USCCB 2027 calendar)

*Not approved content. Catechism and patristic references are candidates to verify.*

| Celebration (date) | Readings (Lectionary no.) | Possible focus | Candidate references (*to verify*) |
|---|---|---|---|
| First Sunday of Advent (29 November 2026) | Is 63:16b–17, 19b; 64:2–7 / 1 Cor 1:3–9 / Mk 13:33–37 (2) | "Watch": longing for God to come; readiness | CCC 524 (Advent), 671–672; Catena Aurea on Mk 13 |
| Nativity, Mass during the Day (25 December 2026) | Is 52:7–10 / Heb 1:1–6 / Jn 1:1–18 (16) | The Word made flesh | CCC 456–460; Augustine's tractates on John 1–2 (New Advent) |
| Third Sunday in Ordinary Time (24 January 2027) | Jon 3:1–5, 10 / 1 Cor 7:29–31 / Mk 1:14–20 (68) | Repentance and the call; first reading paired with the Gospel; second reading semicontinuous | CCC 541–543, 1427–1429 |
| Third Sunday of Lent (28 February 2027) | Ex 20:1–17 / 1 Cor 1:22–25 / Jn 2:13–25 (29), or the Year A readings (28) where the scrutinies are celebrated | The Law, the Cross, the true Temple | CCC 2056–2063, 586 |
| Good Friday (26 March 2027) | Is 52:13–53:12 / Heb 4:14–16; 5:7–9 / Jn 18:1–19:42 (40) | The Servant and the Passion | CCC 601, 612–618 |
| Easter Vigil (27 March 2027) | Seven Old Testament readings / Rom 6:3–11 / Mk 16:1–7 (41) | Salvation history to Baptism | CCC 1217–1225, 638–640 |
| Easter Sunday (28 March 2027) | Acts 10:34a, 37–43 / Col 3:1–4 or 1 Cor 5:6b–8 / Jn 20:1–9 (42) | The empty tomb; new life | CCC 639–643 |
| Pentecost, Day (16 May 2027) | Acts 2:1–11 / 1 Cor 12:3b–7, 12–13 or Gal 5:16–25 / Jn 20:19–23 or 15:26–27; 16:12–15 (63) | The Spirit and the Church | CCC 731–741, 1287 |

### 8.4 Building it (*Recommendation*)

- **Year B first:** studies published ahead of each Sunday in Year B, and the solemnities. That is about 60 studies in the first year.
- **Superseded (§26.6):** all three cycles must be developed and verified before public launch, in DL6A (Year B), DL6B (Year C) and DL6C (Year A, and reconciliation of the full cycle).
- **Review:** every study passes a Scripture scholar and a theologian or priest before publication.

## 9. Saint of the Day plan

**Facts (*Primary*):**
- **2027 US calendar (approximate parse):** about 62 obligatory memorials and about 96 optional-memorial entries, plus saints' feasts. **About 116 weekdays with no saint observance.**
- **The existing 24 profiles:** 13 appear on the 2027 calendar. 2 more are on the calendar but displaced in 2027 (Perpetua and Felicity on a Lenten Sunday; Teresa of Calcutta on a Sunday). 9 are not on the US General Calendar: Carlo Acutis, Frassati, Bernadette, Stanislaus Kostka, Dominic Savio, Francisco and Jacinta Marto, Pedro Calungsod, Chiara Badano, José Sánchez del Río.
- **Vatican News** offers a "Saint of the day" page for every date (for example `vaticannews.va/en/saints/11/29.html`, 200).

**Strategy (*Recommendation*):**
1. **Observance of the day** from the calendar, labelled exactly: "Memorial", "Optional memorial (one or more)", "Feast", or "No saint's observance today: a weekday of Advent".
2. **"Also remembered"** on days without an observance: a link to Vatican News's saint of the day, marked as a devotional calendar, not the US liturgy. Our own profiles may appear here on their dates, labelled the same way.
3. **Twelve monthly calendar pages:** every US observance with a one-line entry and links to official biographies (Dicastery, Vatican, religious orders).
4. **New concise profiles** (about 400–600 words) for about 60 saints in the first phase. Chosen for diversity:
   - Doctors;
   - martyrs, including young martyrs, with the existing safeguards;
   - converts;
   - married saints and parents;
   - laypeople, religious, priests and missionaries;
   - Africa, Asia, the Americas and Oceania;
   - Eastern saints where appropriate.
5. **The 24 existing long profiles stay** as they are.

**Profile structure:** the existing `Profile` type already covers name and status, period, feast, history, lessons and authenticated words. Additions:
- relationship with Christ;
- virtues;
- relevant writings;
- an appropriate prayer;
- further resources.

**Standards:**
- Status is exact (Saint, Blessed, Venerable, Servant of God).
- History is separated from legend.
- No romanticising of violence, abuse, dangerous asceticism or seeking martyrdom.
- The young-martyr safeguards (package 8) apply.

**Images:** none in DL0. Future options: Wikimedia Commons public-domain paintings, each file's rights verified individually.

## 10. Prayer Companion inventory

**Rights findings:**

| Text | Rights | Use |
|---|---|---|
| Traditional prayers in long-standing English forms (Our Father, Hail Mary, Glory Be, Apostles' Creed, Memorare, Salve Regina, Angelus, Regina Caeli, St Michael, grace before and after meals, Acts of Faith, Hope and Charity) | Traditional English forms are widely public domain. The **Compendium versions are LEV** (already flagged, Draft A) | Use public-domain sources: the 1910 *Raccolta* (translator died 1875; archive.org `theraccoltaorcol00unknuoft`) and the 1885 Baltimore Catechism (*to verify* the specific text) |
| Nicene Creed (current Missal text) | ICEL | Short liturgical text: link, or quote under ICEL's policy (Draft D) |
| Liturgy of the Hours | ICEL and other holders; reproduction needs permission (*Third-party*) | **Link** to USCCB, Universalis, iBreviary and Divine Office; give beginners an introduction; offer an informal morning and evening prayer clearly labelled as not the Hours |
| Divine Mercy Chaplet | The *Diary* translation is © Marian Fathers (*Third-party*); USCCB and Vatican News host the chaplet | Link; explain in our own words |
| Modern prayers (USCCB's 327) | © USCCB | Link |
| Original prayers | Ours | Possible, but every original prayer needs priestly review |

**Organisation (*Recommendation*):**
- **Morning:** offering, thanksgiving, guidance, the Holy Spirit, work.
- **The day:** Angelus and Regina Caeli (seasonal), short aspirations, meals, before work, in difficulty, for others.
- **Evening:** thanksgiving, review, examen, contrition, before sleep.
- **Traditional:** each prayer once, with its origin and meaning.
- **Devotional and contemplative:** link existing topics (Rosary, Adoration, Lectio); add the Divine Mercy Chaplet (linked), the Stations of the Cross, Christian meditation, contemplative prayer, and prayers before and after Communion.
- **Circumstances:** grief, fear, anxiety, money, work, family, marriage, children, illness, forgiveness, discernment, gratitude, temptation, returning to the faith. Reuse the Faith & Life topics and their crisis support.
- **Beginners:** "How and why Catholics pray" from `what-is-prayer` and `how-to-pray`.
- **No counters or performance measures.**

**Pages (*Recommendation*):** one hub plus about 8 grouped pages, with prayers as anchored sections rather than one page per prayer. This keeps file counts low.

## 11. Novenas and Devotions inventory

**Principles (*Primary*, Directory on Popular Piety and the Liturgy, 2001):**
- Devotional texts must be "inspired by Sacred Scripture, the Liturgy, the Fathers of the Church and the Magisterium" (§16).
- Popular piety may never involve "magic, superstition" (§12).
- Private revelations "do not belong … to the deposit of faith" (§90, quoting CCC 67).
- It addresses the Christmas novena (§103), Divine Mercy (§154), the Pentecost novena (§155), the Sacred Heart and the First Fridays (§§166–173, which warns against "overestimation of temporal factors") and Marian novenas (§189).

**Initial collection (*Recommendation*; each needs sources and rights checked in DL7):**

| Novena or devotion | Timing | Notes |
|---|---|---|
| Holy Spirit (Pentecost novena) | Ascension to Pentecost | The model novena (Acts 1:14; Directory 155) |
| Christmas novena | 16–24 December | Directory 103 |
| Divine Mercy | Good Friday to Divine Mercy Sunday | *Diary*-based texts are restricted: link them; explain approved private revelation |
| Sacred Heart | Before the solemnity | First Fridays explained per Directory 171 |
| Immaculate Conception | 29 November–7 December | Patronal feast of the USA |
| Our Lady of Guadalupe | 3–11 December | — |
| St Joseph | 10–18 March | — |
| Our Lady of Lourdes, Fatima, Mount Carmel | Before each feast | Approved private revelation, labelled |
| Mary, Undoer of Knots | Any time | Popular; sources vary; check rights |
| St Jude, St Thérèse, St Anthony, St Michael | Any time or before feasts | Avoid "never-failing" claims |
| All Souls, prayer for the dead | November | Link to `purgatory` |
| Monthly traditions (January Holy Name; March St Joseph; May Mary; June Sacred Heart; October Rosary; November the Holy Souls) | — | One page explaining them |

**Distinctions shown on every page:**
- liturgy;
- sacraments;
- sacramentals;
- popular piety;
- optional private devotion;
- approved private revelation;
- unapproved or disputed claims, which are excluded.

**Never promise outcomes.**

**Delivery (revised by the owner, §26.9):** a simple day-by-day reference (Day 1 … Day 9) that anyone can follow from any day. There is no progress tracking and no stored start date unless the owner separately approves it. Novenas with traditional dates may be shown on Today during those dates.

## 12. Seasonal Spiritual Journeys

**Shape by season (*Recommendation*):**
- **Advent and Lent:** daily short steps.
- **Christmas and Easter:** weekly.
- **Holy Week and the Triduum:** a step for each day.
- **Pentecost:** the novena (shared with §11).
- **Ordinary Time:** themed months, not daily.

**Optional journeys:** Marian; Sacred Heart; returning to the faith (with `returning-to-the-church`); building a prayer life; virtues; works of mercy; family; the Eucharist.

**Each step links to existing material, not duplicates:** readings, the Bible study, prayers, saints, topics, and practical acts of charity.

**Join any day:** "Start here" always shows today's step and a short orientation. There are no missed-day markers, streaks or completion requirements.

## 13. Examination of Conscience

**Sources (*Primary*):**
- USCCB offers 7 examinations: the Ten Commandments, the public square, Catholic social teaching, children, young adults, single people, married persons.
- Catechism 1450–1460 (the acts of the penitent) and 1854–1864 (mortal and venial sin).
- The existing topics: `mortal-and-venial-sin` ("Not a scorecard"); `temptation` (unwanted and intrusive thoughts, scrupulosity); `how-to-go-to-confession`; `returning-after-mortal-sin`.

**Plan (*Recommendation*):**
1. **A brief daily examen** (non-sacramental): gratitude, God's presence, a gentle review, sorrow and trust, resolution. About five minutes, framed by God's mercy.
2. **Preparation for Confession:** a short introduction (mercy, contrition, the three conditions for mortal sin, circumstances that lessen culpability, the priest's role and the seal), then **links to the USCCB examinations** for adults, young adults, single people and married people.
3. **Children and teenagers:** only age-appropriate published examinations (USCCB for children), linked, with a note for parents. **No original questions about sexuality for minors.**
4. **Returning after many years:** a reassuring guide built from `returning-after-mortal-sin`, with "the priest will help you".

**Safeguards (mandatory):**
- **No storage:** answers and reflections are never stored, typed or transmitted. Pages are read-only; there are no text boxes.
- **Scrupulosity:** a standing note ("If you find yourself examining repeatedly … talk to your confessor; scrupulosity is treatable"). Involuntary thoughts and feelings are not sins (`temptation`). Wording never implies certainty of mortal sin.
- **Victim-blaming:** never treat being harmed as a sin. Abuse guidance and crisis lines link to the existing safeguarding pages.
- **Mental health:** illness is not spiritual failure, with links to the Faith & Life crisis support.
- **No confession simulator** and no automated moral judgment.

**Review before any beta (mandatory):** a priest, a clinical mental-health professional, a safeguarding specialist and a moral theologian.

## 14. Existing content reuse

| Category | Content |
|---|---|
| **Ready to reuse** (subject to existing review) | Liturgical-year topics; prayer topics; Confession topics; Faith & Life; 24 saint profiles; Mass guide; lectio divina guide; registry links (USCCB examinations, prayers); Advanced Studies Scripture and liturgy lessons for "go deeper" |
| **Needs adaptation** | `daily-spiritual-life` (becomes the backbone of Morning, Walking and Evening); `the-rosary` (link from the day of the week); `holy-days-of-obligation` and `fasting-and-abstinence` (as calendar flags); saint profiles (add calendar status and "also remembered" labels) |
| **Genuinely missing** | The calendar engine and data; Sunday studies; concise saint entries; prayer texts in public-domain forms; novenas; journeys; the daily examen |
| **Remains held** | All 72 recordings, including grief, death, suffering and spiritual-warfare candidates. **Never surfaced by Today, journeys or novenas**; enforced by extending `check:held` to the new data |
| **Better as external links** | Mass readings (USCCB); Liturgy of the Hours (USCCB, Universalis, iBreviary, Divine Office); Divine Mercy texts; USCCB examinations and prayers; Vatican News saint of the day; free reflections (Word on Fire, USCCB videos, Notre Dame) |

## 15. Architecture alternatives

| Question | Options | Comparison |
|---|---|---|
| Calendar | Library (romcal) / API / **own calculator plus data** | §5.4 |
| Today page | One static page per date (365 a year) / **one page resolved in the browser** | Per-date pages add about 2,200 files a year (about 6 files per page) and need rebuilds. One page plus yearly JSON adds about 6 files and works offline from the cache |
| Bible study pages | One page per study (about 180) / **one page per celebration with A, B and C sections (about 70)** | About 1,080 vs about 420 files; one page per celebration also handles shared readings and the Year A scrutiny options |
| Saints | One page per observance (about 190) / **12 monthly pages plus new profiles** | About 1,140 vs about 430 files |
| Prayers | One page per prayer (about 60) / **grouped pages with anchors (about 9)** | About 360 vs about 54 files |
| Device storage | Account / server / **`localStorage` only** | Matches Saved; nothing sensitive is stored |

## 16. Recommended architecture

**New files (*Recommendation*; purpose of each):**

| File | Purpose |
|---|---|
| `content/liturgy/proper-of-time.ts` | The computus, season boundaries, Sunday and weekday cycles, US movable rules |
| `content/liturgy/sanctoral-us.ts` | Fixed celebrations: date, rank, colour, title, and a link to a saint entry |
| `content/liturgy/precedence.ts` | The table of liturgical days, and transfer rules |
| `content/liturgy/readings.ts` | Sunday, solemnity and feast references by key and cycle, with options |
| `content/liturgy/validation-fixture.ts` | Facts transcribed from USCCB calendars for the check |
| `scripts/liturgy/build-years.mjs` | Writes `public/liturgy/{year}.json` (like `scripts/parishes/build.mjs`) |
| `lib/liturgical-day.ts` | In the browser: date → day entry, region choice, fallbacks |
| `app/today/page.tsx` | The daily page, with a static fallback |
| `content/daily/prayers.ts`, `novenas.ts`, `journeys.ts`, `examen.ts`, `studies/*.ts` | Content data, each with sources and review status |
| `scripts/checks/liturgy.mjs` | The fixture comparison; references parse; no held ids; sources present |

**No new runtime dependency. No database.** Search adds new pages by title and keywords only. Saved adds new item kinds (study, prayer, novena, journey, saint) through the existing `savableItems`.

**Estimated impact (*Recommendation*; at about 6 files per page):**

| Measure | Now | Added | After |
|---|---|---|---|
| Pages | 500 | `/today` 1; calendar 1; studies about 70 (grown over 3 years); monthly saints 12 plus about 60 profiles; prayers about 9; novenas about 15; journeys about 12; examination about 6. **About 186** | **About 690** |
| Static export files | 14,161 | **About 1,150** (+6 JSON) | **About 15,300 (77% of 20,000)** |
| Search entries | 2,308 | About 200 | About 2,510 (+9%; about +0.2 MB raw; 3G worse unless F2/D8) |
| JavaScript | — | Small: date logic only on `/today` | — |
| Build time | — | Small: generating 8 JSON years | — |
| Data per visit to `/today` | — | About 15 KB compressed JSON | — |

**The concern:** file headroom drops from 29% to about 23%, and search grows. **Recommendation: schedule F2's D1 (segment files) and D8 (search payload) no later than DL9.**

## 17. Navigation and mobile experience

**Coexistence (*Recommendation*):**
- **Homepage order:** the welcome (God's love) → **Today card** → Life's Greatest Questions → "New here? Start here" → the rest.
- **`/today`** is linked from the homepage card and the Live the Faith page.
- **Navigation:** do not add a sixth tab. **Owner decision**, two options:
  - **(A)** keep the tabs and rename none (the lowest risk);
  - **(B)** rename the phone tab "Practice" (Live the Faith) to **"Today"**, pointing to `/today`, which links onward to the existing Live the Faith content (*to test with users*).
- **Daily items connect onward:** each links to its existing topic or lesson for depth. Search stays in the header.
- **Audiences:**
  - Newcomers see the welcome first.
  - OCIA participants see Journey links.
  - Families get group and family study questions.
  - Older adults get large type (the existing scale) and no gestures-only interaction.
  - People in hardship get crisis support (unchanged) and no guilt messaging.

## 18. Permissions findings

| Material | Status | Evidence | Plan |
|---|---|---|---|
| NABRE and Lectionary text | **Restricted** | USCCB pages (*Primary*) | References plus links; optional CCD licence |
| Daily readings RSS | Permitted on a free website but **technically unusable** | *Primary* | Do not use |
| USCCB annual calendar | © USCCB, all rights reserved | *Primary* | Facts only; validation |
| Calendar facts (dates, ranks, references) | Not copyrightable facts (*Recommendation*; legal confirmation by the permissions reviewer) | — | Our own compilation |
| Roman Missal texts (Nicene Creed, collects) | ICEL | Existing Draft D | Link or short quotes under policy |
| Liturgy of the Hours | ICEL and others; permission needed | *Third-party* | Link |
| Traditional prayers | Public domain in older English forms; Compendium = LEV | *Third-party* (1910 *Raccolta*) | Verify each source edition |
| Novena texts | Mixed: many modern booklets are copyrighted; old sources public domain | *To verify* per novena | Public-domain or original texts; links |
| Divine Mercy | © Marian Fathers (*Diary* translation) | *Third-party* | Link |
| Saint biographies | Our own words; links to official sources | Existing practice | Unchanged |
| Church Fathers (New Advent and CCEL translations, 19th century) | Public domain | Existing registry | Use |
| *Catena Aurea* (1841) | Probably public domain | *To verify* the edition | Verify before use |
| Artwork | Not researched in detail | — | Verify per file later |
| Third-party reflections | Copyrighted | — | Link only |
| Video and audio | Link only; held list respected | Existing | Unchanged |
| romcal (MIT) / LitCal (Apache-2.0) | Open source | *Primary* | Not used; LitCal possibly a cross-check |

**Lesson from F1:** provider labels are not proof. CCEL's "Public Domain" Bonaventure and archive.org's Gilson were both renewed. Every public-domain claim for prayers and novenas will be checked against the edition and renewal records.

## 19. Safety and qualified review

**New review needs (to be added as package items when each milestone is approved):**

| Area | Reviewers | Before |
|---|---|---|
| Calendar logic and data | Liturgical specialist | DL1 publication |
| Today wording; prayer texts | Priest or catechist; liturgist (Hours introduction) | DL2 and DL3 publication |
| Bible studies | Scripture scholar plus theologian or priest, each study | Each publication |
| Saints | Church historian; safeguarding (young martyrs) | DL4 |
| **Examination of conscience** | **Priest, clinical mental-health professional, safeguarding specialist, moral theologian** | **Any beta** |
| Novenas and private revelation | Theologian (Directory on Popular Piety); priest | DL7 |
| Journeys (fasting, returning to the faith) | Priest; clinician (fasting and health) | DL8 |
| Permissions for all new texts | Copyright reviewer | Each publication |
| Accessibility of `/today` | Accessibility reviewer (package 12) | DL2 |

**Kinds of verification:** automated checks; AI-assisted editorial review; human review; qualified review; ecclesiastical approval (not sought; none implied).

**Crisis search and the held list are unchanged** and extended to the new data.

## 20. Cost and maintenance

**Recurring costs:** none required. Static hosting is within free limits (§16). There is no API and no paid dependency. A CCD licence would be optional and owner-decided.

**Effort estimates** (*Recommendation*; AI-assisted development plus owner review, excluding external reviewers' time):

| Milestone | Low | Expected | High |
|---|---|---|---|
| DL1 Calendar | 4 days | 7 days | 12 days |
| DL2 Today and Readings | 3 | 5 | 8 |
| DL3 Prayer Companion | 4 | 7 | 10 |
| DL4 Saints (12 months plus 60 profiles) | 6 | 10 | 15 |
| DL5 Examination | 3 | 5 | 8 (plus review rounds) |
| DL6 Bible Study (Year B, about 60 studies) | 15 | 25 | 40 (spread over the year) |
| DL7 Novenas (about 15) | 5 | 8 | 12 |
| DL8 Journeys (about 12) | 5 | 8 | 12 |
| DL9 Integration | 3 | 5 | 8 |

**Recurring annual work:**
- calendar verification against the new USCCB PDF: 1–2 days;
- link checks: quarterly, about 1 day;
- Bible studies for the next cycle: about 25 days a year until three cycles exist;
- saint additions and emendations: 1–3 days;
- journey refresh: 2 days.

**Hidden risks:**
- reviewer time, the largest real cost;
- a possible licence fee if the owner wants full readings;
- the Cloudflare file limit.

## 21. Implementation roadmap

**Recommended sequence and why:**
- **The calendar first:** everything depends on it.
- **Today early:** it gives immediate value using existing content and links.
- **Prayer Companion moved up:** Today's morning and evening blocks need it.
- **The examination moved up:** it is needed for Lent 2027, and its review takes the longest.
- **Bible study runs continuously by season.**
- **Novenas and journeys after their building blocks exist.**

| | DL1 Calendar | DL2 Today and Readings | DL3 Prayer Companion | DL4 Saint of the Day | DL5 Examination | DL6 Bible Study | DL7 Novenas | DL8 Journeys | DL9 Integration |
|---|---|---|---|---|---|---|---|---|---|
| **Purpose** | An accurate US calendar | The daily page and homepage card | Prayers for the day | Honest observance plus saints | A safe examen and Confession preparation | Sunday studies | Devotions | Seasonal formation | Reconcile and verify |
| **Deliverables** | Calculator, data, JSON years, fixture, check | `/today`, card, readings links, fallbacks | Hub plus about 8 pages | Monthly pages, about 60 profiles, labels | Daily examen; preparation guide; links | About 60 Year B studies; template; print stylesheet | About 15 novenas; monthly page | About 12 journeys | Search, Saved, checks, performance, export |
| **Research** | General Norms table; USCCB calendars | USCCB URL stability | Public-domain sources for each prayer | Official biographies | USCCB examinations; clinical guidance | Lectionary index; sources | Each novena's origin and rights | Seasonal norms | — |
| **Reuse** | Topics on holy days and fasting | Liturgical-year topics | Prayer topics; Faith & Life | 24 profiles | Confession and temptation topics | Advanced Scripture lessons | Sacramentals; Mary | Everything above | — |
| **Dependencies** | None | DL1 | DL2 shell | DL1 | DL3 | DL1 | DL1, DL3 | DL1, DL3, DL6, DL7 | All |
| **Verification** | Fixture 100% | Layout, accessibility, offline | Rights per text | Status and dates | Wording audit | Citations read | Rights; Directory | Links | Full suite; 32-run performance; export |
| **Permissions** | Facts only | Links | Each text | Own words | Links | No NABRE text | Each text | — | — |
| **Qualified review** | Liturgist | Priest; accessibility | Priest | Historian; safeguarding | Priest, clinician, safeguarding, moral theologian | Scripture scholar and theologian | Theologian | Priest; clinician | All open items |
| **Expected effort** | 7 days | 5 | 7 | 10 | 5 | 25 | 8 | 8 | 5 |
| **Maintenance** | Annual check | Low | Low | Annual | Low | Annual (next cycle) | Low | Annual | — |
| **Risks** | Precedence edge cases | Users expect full text | Rights | Over-claiming observances | Pastoral harm | Workload | Superstition | Duplication | File limit |
| **Acceptance** | Matches every fixture day | Works offline and without JavaScript | Every text has a source and rights basis | No invented observance | Reviewer sign-off | Each study reviewed | No outcome promises | Join any day | All checks pass |
| **Stop** | Owner approval | Owner | Owner | Owner | Owner and reviewers | Owner (per batch) | Owner | Owner | Owner |

**After DL:** the release-readiness roadmap continues. **Note:** only F2 (technical optimisation) and F3 (user experience) are recorded in the repository (`docs/final-curriculum-reconciliation.md`). F4–F7 are not defined in any project document and should be recorded by the owner.

## 22. Risks and release blockers

**New risks:**
- users may expect the full text of the readings (mitigated by clear links);
- calendar errors (mitigated by the fixture);
- pastoral harm in the examination (mitigated by review before beta);
- devotional superstition (mitigated by the Directory principles);
- reviewer capacity;
- file and search growth.

**Release blockers:**
- **P0-1 to P0-9** stay open.
- **P0-10 is closed** for link availability only (owner, 2026-11-29).
- New DL content adds review items before publication; it does not reopen P0-10.

## 23. Owner decisions required

1. **Approve DL0** and the revised sequence (§21).
2. **Today placement:** combined homepage card plus `/today` (recommended); navigation option A or B (§17).
3. **Readings:** references plus links (recommended). Whether to seek a CCD licence later.
4. **Gospel focus:** links on weekdays, and reviewed study focus on Sundays (recommended). Whether to pursue *Catena Aurea* excerpts.
5. **Ascension default:** Sunday, with a choice of the five provinces (recommended).
6. **Bible study:** begin with Year B; one page per celebration with A, B and C sections (recommended).
7. **Saints:** an honest observance, Vatican News links on days without one, monthly pages, about 60 new concise profiles.
8. **Initial novena and journey lists** (§11, §12).
9. **Examination scope:** whether to include children's material (linked only), and the review requirement before any beta.
10. **F2 timing:** bring D1 and D8 forward to protect file and search headroom.
11. **Record F4–F7** of the release roadmap.

## 24. Sources and evidence

**Primary** (read during DL0; details and dates in `docs/evidence/dl0-research-log.md`):
- **USCCB:**
  - Subscribe to RSS Feeds, "Web and other digital Media Usage" (usccb.org/subscribe/rss);
  - the readings feed, `bible.usccb.org/readings.rss` (challenge-protected);
  - Liturgical Calendar 2025, 2026 and 2027 (usccb.org/resources/…cal.pdf; 2027 text extracted);
  - Examinations of Conscience page (seven examinations);
  - Prayers page (327 prayers).
- **Vatican:**
  - Directory on Popular Piety and the Liturgy (2001), §§12, 13, 16, 90, 103, 154, 155, 166–173, 189;
  - Vatican News Saint of the day (vaticannews.va/en/saints/MM/DD.html) and Prayers pages;
  - Compendium of the Catechism (vatican.va).
- **General Introduction to the Lectionary** (1981), §§67–68 (EWTN library copy).
- **Open source:** romcal (npm registry and GitHub), Liturgical-Calendar/LiturgicalCalendarAPI (GitHub API).
- **archive.org:** *The Raccolta* (1910), `theraccoltaorcol00unknuoft`.

**Third-party and marketing** (labelled in §4):
- the Hallow help centre and App Store listing;
- App Store listings for Laudate, Universalis, iBreviary, Divine Office, Ascension and Amen;
- Word on Fire help pages; St. Paul Center Sunday Bible Reflections;
- FORMED parish pages; the Pray More Novenas site;
- Mozilla *Privacy Not Included* (Hallow, 2022); IBTimes and WORLD (Hallow criticism);
- Trenton Monitor (2022) and Catholic Virginian (app cautions);
- ICEL publication policy summaries; Marian Fathers credit lines on diocesan PDFs.

## 25. Research limitations

- **No app was installed, and no subscription or paid feature was used.** App descriptions come from listings and reports and may be out of date. User complaints are individual reports, not verified.
- **The saint and study counts are estimates.** Parsing the 2027 PDF text is approximate; exact lists are compiled in DL4 and DL6.
- **The precedence table, the Ember-day paragraph, the 2035 and 2024 test cases, the USCCB readings URL format and the *Catena Aurea* edition** are marked *to verify*.
- **The USCCB permissions policy page** was read only through a summary. The RSS-page terms were read directly.
- **Legal conclusions** (facts not copyrightable; public-domain status) need the permissions reviewer. No legal advice is given.
- **The effort estimates are planning ranges,** not commitments, and exclude external reviewers' time.
- **The layouts are concepts.** No usability testing was done.

---

## 26. DL0 closeout: owner decisions and planning adjustments (2026-11-29)

**Labels used in this section:**
- **Approved:** an owner decision; a requirement.
- **Provisional:** a planning estimate, not a quota.
- **Research:** to be completed in the named milestone before implementation.

### 26.1 Decisions recorded

| # | Decision | Status |
|---|---|---|
| 1 | The Daily Catholic Companion is the flagship and highest-priority initiative; **all nine components are required** | Approved |
| 2 | Order: DL1 Calendar → DL2 Today and Readings → DL3 Prayer → DL4 Saints → DL5 Examination → DL6 Bible Study (DL6A Year B; DL6B Year C; DL6C Year A and reconciliation of the full cycle) → DL7 Novenas → DL8 Journeys → DL9 Integration. Bible-study **research** may run alongside earlier milestones; implementation stays within milestone boundaries | Approved |
| 3 | Homepage Today card plus `/today`, as the primary functional element of the homepage. Keep the welcome about God's love, search, Life's Greatest Questions and access to the library | Approved |
| 4 | Plan to rename the "Practice" tab to "Today" and investigate placing it immediately after Home. **No additional tab.** Live the Faith content, routes and links preserved | Approved (to validate in DL2 and F3) |
| 5 | A static-first, locally resolved calendar, **in principle**. The verification listed in §26.4 must be completed first. Authoritative annual calendars are the baseline; **no unverified algorithm for obligations or readings** | Approved, with conditions |
| 6 | Ascension default: Sunday, with an explicitly labelled Thursday option. Verify the provinces and their dioceses. Never infer a diocese from device location | Approved |
| 7 | Readings: references plus direct USCCB links. No restricted Lectionary text. **No paid licence for the initial release; no contact with CCD** without separate approval | Approved |
| 8 | Gospel reflections: verified external weekday reflections plus reviewed original Sunday study commentary; investigate Church Fathers commentary with rights verified per edition; **no automatically published AI reflections** | Approved |
| 9 | Bible study: one page per celebration with A, B and C sections, subject to verification of the Lectionary structure. **All three cycles developed and verified before public launch** (spreading across calendar years is rejected) | Approved |
| 10 | Saints: separate (A) today's actual liturgical celebration from (B) a saint featured for reflection, so there is a meaningful saint resource every day without implying an official memorial. Comprehensive coverage of calendar saints; no fixed profile count | Approved |
| 11 | Prayer Companion inventory approved; substantial; reuse first; informal prayer distinguished from the Liturgy of the Hours; essential prayers free; no counters, streaks or schedules | Approved |
| 12 | Novenas: initial collection in principle; each devotion verified before publication; **no progress tracking or stored start dates** unless separately approved; a simple day-by-day reference | Approved |
| 13 | Journeys: seasonal (Advent, Christmas, Ordinary Time, Lent, Holy Week, the Triduum, Easter, Pentecost) and optional (Marian, Sacred Heart, Eucharistic, family, virtue, works of mercy, returning to the faith). Join any time; no completion requirements | Approved |
| 14 | Examination: daily examen, Confession preparation, returning after many years. Children and teenagers: **reviewed official external resources first**. Review before beta is mandatory; no data collected; no automated judgment | Approved |
| 15 | Static-first architecture, subject to DL1 verification. No new dependency, database, accounts, paid API or backend without approval | Approved |
| 16 | Release roadmap F2–F7 formalised (§26.13); qualified reviews may start earlier when authorised | Approved |

### 26.2 Navigation hierarchy (proposed; to validate in DL2 and F3)

**Phone bottom bar:**

| Now | Proposed |
|---|---|
| Home · Discover · Life · Practice · Warfare | **Home · Today · Discover · Life · Warfare** |

"Practice" is renamed "Today" and moved after Home. Five tabs, unchanged in number.

**Desktop:**

| Now | Proposed |
|---|---|
| Home · Discover · Faith & Life · Live the Faith · Spiritual Warfare | **Home · Today · Discover · Faith & Life · Spiritual Warfare** |

**Keeping Live the Faith findable:**
- `/live` and every route under it are preserved.
- `/today` carries a permanent "Live the faith: Mass, sacraments, prayer and practice" entry linking to `/live`.
- Discover keeps its links.
- Search finds everything as before.
- Saved links continue to work.

**Validate with users** (F3 tasks): Can a newcomer still find "What happens at Mass?", "How do I pray?" and "Confession" in two taps? Does "Today" read as welcoming rather than as an obligation?

### 26.3 Today with Christ (approved structure)

- **Order on the homepage:** the welcome → **Today card** (primary function) → search → Life's Greatest Questions → "New to the faith? Start here" and the library.
- **Order on `/today`:** as in §6.1, with Walking with God showing:
  - **(A) Today's celebration:** liturgical; exact rank, or "weekday".
  - **(B) A saint for reflection:** clearly labelled "featured for reflection", never called an official memorial.

### 26.4 Calendar: verification required before writing the calculator (DL1 phase 1)

Each item is verified against primary sources and recorded in a DL1 evidence file **before** calculator code is written:

1. **Precedence:** the Table of Liturgical Days (General Norms, no. 59) and the rules for occurrence and concurrence. Text read in full.
2. **Transfers:** solemnities impeded by Holy Week or the Easter Octave; Advent and Lenten Sundays; Sundays displacing feasts.
3. **Movable celebrations:** Easter (computus), Ash Wednesday, Ascension, Pentecost, Trinity, Corpus Christi, the Sacred Heart, the Immaculate Heart, Mary Mother of the Church (Monday after Pentecost), Christ the King, Holy Family (including the 30 December rule), Baptism of the Lord (including the Monday rule).
4. **Lectionary cycles:** Sunday A/B/C and weekday I/II, and the dates on which each switches.
5. **Regional Ascension:** the provinces named in the USCCB calendar (2027: "the ecclesiastical provinces of Boston, Hartford, New York, Omaha, and Philadelphia"). **Each province includes suffragan dioceses**, not just the five archdioceses. List every diocese in those provinces from USCCB or the dioceses' own sources, and confirm against the 2025 and 2026 calendars whether the list changes.
6. **Holy days of obligation:** the US list and the Saturday and Monday abrogation rule (complementary norm, canon 1246).
7. **Fasting and abstinence:** the US norms (the existing topic `fasting-and-abstinence`), with health exemptions; shown as information, never as a judgment.
8. **Vigils:** anticipated Sunday and holy-day Masses; Vigil Masses with their own readings (Christmas, Pentecost, the Assumption, John the Baptist, Peter and Paul). The display distinguishes the civil date from the Mass being attended.
9. **Optional memorials:** their display, and where several fall on one day.
10. **Ember and Rogation Days:** their current status in the US (the paragraph and any USCCB determination); if not part of the US calendar, labelled only as tradition, if shown at all.
11. **Recent changes:** every addition since the last Missal printing (for example Mary, Mother of the Church; Sts Martha, Mary and Lazarus; John Henry Newman, 2026 emendation), from Vatican decrees and USCCB notices.
12. **Reuse permissions:** confirm, with the permissions reviewer, that compiling calendar facts is permissible. The USCCB PDFs are © all rights reserved, so they are used only for verification.

**Verification baseline:** a fixture of every day in the 2025, 2026 and 2027 USCCB calendars (celebration, rank, colour, Lectionary number and references for Sundays and solemnities), transcribed as facts. DL1 passes only if the generated calendar matches **every** fixture day, or each difference is documented and accepted by the owner.

**Fallbacks (approved behaviour):**
- **Years outside the generated range:** "The calendar for this date is not yet available", with links to USCCB.
- **Missing data:** the same message; never a guess.
- **Local and diocesan celebrations:** "Your diocese may celebrate a local feast today", always available as a note.
- **Ascension region:** a labelled choice, stored only on the device; never inferred from location.

### 26.5 Daily Mass readings URL (verified 2026-11-29, browser)

- The format `https://bible.usccb.org/bible/readings/MMDDYY.cfm` resolves for:
  - a past date: 13 April 2017, "Holy Thursday";
  - today: 29 November 2026, "First Sunday of Advent, Lectionary: 2", matching the 2027 calendar;
  - a future date: 23 May 2027, "The Solemnity of the Most Holy Trinity", correct for that date.
- **Fallback:** if a dated page fails (detected only by the user, since the site blocks automated checks), each card also links `https://bible.usccb.org/readings/calendar`.
- DL2 re-verifies the format, and the annual calendar check samples dates.
- Official readings are labelled "Mass readings (USCCB, Lectionary for Mass)". Any other translation is labelled "for personal study", never as the liturgical text.

### 26.6 Liturgical Bible Study (revised)

- **DL6A, DL6B and DL6C** each produce one complete Sunday cycle plus the solemnities and feasts with readings tied to that cycle. **DL6C** reconciles the full set against the Lectionary index and the USCCB calendars for 2025–2027 (Years C, A and B).
- **Count:** the estimate of about 180 studies and about 70–80 pages is **provisional**. The real number comes from the Lectionary.
- **Pages:** one page per celebration (for example "Third Sunday of Lent", with Year A, B and C sections and the scrutiny note).
- **Print:** a print stylesheet only.
- **Reflection material:** reviewed original Sunday commentary; Church Fathers commentary only from editions whose rights are verified.
- **Review:** a Scripture scholar plus a theologian or priest for every study (unchanged).

### 26.7 Saints (revised)

**DL4 phase 1, an inventory:** every saint and blessed in the US General Roman Calendar (the 2027 calendar has about 62 obligatory memorials, about 96 optional-memorial entries and saints' feasts; exact counts in DL4). Record:
- existing profile coverage;
- missing profiles;
- shared celebrations (for example Sts Cornelius and Cyprian);
- optional memorials;
- celebrations displaced in each year (for example Perpetua and Felicity, 2027);
- additional devotional saints.

**Coverage model:**
- Every calendar observance gets at least a concise entry (on the monthly pages) with links to official biographies.
- Priority saints get concise profile pages; the number is not fixed.
- The 24 existing profiles are kept.
- Diversity and the young-martyr safeguards are preserved.

**"Saint for reflection" on days without an observance:** a curated rotation from our profiles and devotional saints (labelled), with Vatican News's saint of the day as an external link.

**No** unverified quotations, legends presented as history, or artwork without verified rights.

### 26.8 Prayer, novenas, journeys, examination

These are recorded in §26.1 (rows 11–14). §10–§13 stand, with these changes:
- novenas use a day-by-day reference only;
- children's and teenagers' examinations link to reviewed official resources;
- the full research scope from DL0 is kept for every devotion and journey.

### 26.9 Recalculated projections (provisional)

**Baselines measured before DL1** (2026-11-29, code identical to commit `d44062c`):

| Measure | Baseline |
|---|---|
| Pages | **500** |
| Static export | **14,167 files** (11,135 parish and 3,032 application files); 155.3 MB; about 6.06 files per page |
| Search | **2,308 entries**, 1.97 MB raw; search page 481 KB gzipped |
| Search performance (32 runs) | Slow 4G **16/16**, results median **4.26 s** (worst 4.27); 3G **16/16**, median **8.61 s** (worst 8.71); next query 6–10 ms; typed text kept 8/8 in each profile |
| Hosting | Cloudflare Pages free plan: 20,000 files (Phase 8 evidence) |

**Projection with expanded saints and all three cycles:**

| Content | Low | Expected | High |
|---|---|---|---|
| `/today` and the calendar | 2 | 2 | 2 |
| Bible study pages (one per celebration) | 70 | 80 | 95 |
| Saint monthly pages | 12 | 12 | 12 |
| Saint profile pages (new) | 60 | 120 | 200 |
| Prayer pages | 9 | 10 | 14 |
| Novena pages | 12 | 15 | 20 |
| Journey pages | 15 | 16 | 20 |
| Examination pages | 5 | 6 | 8 |
| **New pages** | **185** | **261** | **371** |
| New files (×6.06, plus 8 calendar JSON) | about 1,130 | about 1,590 | about 2,260 |
| **Export after DL** | about 15,300 (77%) | **about 15,760 (79%)** | about 16,430 (82%) |
| Search entries | +185 (2,493) | +261 (2,569) | +371 (2,679) |
| Search data (about 850 bytes per entry) | +0.16 MB | **+0.22 MB (about 2.19 MB)** | +0.32 MB |

**Implications:**
- Every scenario fits the 20,000-file limit.
- The high scenario leaves only 18% headroom.
- Search would grow 8–16%, which pushes the 3G median beyond today's 8.6 s unless F2 (D8) intervenes.
- **Recommendation:** run F2's search-payload work (D8) and export-file work (D1) **in parallel with DL4–DL6**, before saint profiles and studies multiply. Re-measure after DL1, DL2, DL4 and each DL6 phase, and at DL9.

### 26.10 Recalculated effort (provisional; development and owner-review days, excluding external reviewers)

| Milestone | Low | Expected | High | Note |
|---|---|---|---|---|
| DL1 Calendar (including phase-1 verification and the three-year fixture) | 6 | 10 | 15 | The fixture is the largest part |
| DL2 Today and Readings | 3 | 5 | 8 | |
| DL3 Prayer Companion | 4 | 7 | 10 | |
| DL4 Saints (inventory, about 190 entries, about 120 profiles) | 12 | 20 | 30 | Expanded coverage |
| DL5 Examination | 3 | 5 | 8 | Plus review rounds |
| DL6A Year B | 18 | 25 | 35 | About 60 studies |
| DL6B Year C | 18 | 25 | 35 | |
| DL6C Year A and reconciliation | 20 | 28 | 40 | Includes the full-set reconciliation |
| DL7 Novenas | 5 | 8 | 12 | |
| DL8 Journeys | 6 | 9 | 14 | |
| DL9 Integration | 3 | 5 | 8 | |
| **Total** | **98** | **147** | **215** | |

**Recurring annual work:**
- calendar verification against the new USCCB calendar: 2–3 days, including the fixture;
- quarterly link checks: about 4 days a year;
- emendations and new saints: 1–3 days;
- studies: no new cycle needed once all three exist; corrections about 2–4 days;
- journey and seasonal refresh: about 2 days.
- **Total about 11–16 days a year.**

**Reviewer workload (the largest external cost):**
- about 180 Bible studies (Scripture scholar plus theologian);
- about 190 saint entries and about 120 profiles (historian; safeguarding for young martyrs);
- prayers, novenas, journeys and the examination (priest, clinician, safeguarding, moral theologian, liturgist).
- **Recommendation:** authorise review in rolling batches during DL rather than all at F4.

### 26.11 Release roadmap after DL (formalised)

| Milestone | Scope |
|---|---|
| **F2** Technical optimisation | Search payload and performance (D8); static export file count (D1); automatic Bible-citation regression protection (F1-13); application reliability and performance verification. **Parts may run in parallel with DL4–DL6** (§26.9) |
| **F3** UX and accessibility | Clear beginner entry points; Discover terminology and navigation; Foundations additions (F1-06); integration of the daily experience (the Today tab, §26.2); human usability and accessibility testing (package 12) |
| **F4** Qualified review and permissions | Theological, Scripture, liturgical, pastoral, clinical and safeguarding review; copyright and permissions clearance; multimedia review (packages 1–12 and DL additions). **Reviews may begin earlier when authorised** |
| **F5** Hosting and deployment readiness | Hosting limits; privacy notice; security headers; HTTPS; access controls; data-refresh procedures (parishes, calendar); rollback; financial safeguards |
| **F6** Private beta | Approved invite-only testing with representative users; feedback and issue resolution; actual access controls; content restrictions as reviews require (for example, the examination only after its review) |
| **F7** Public launch | All applicable release blockers resolved; final production verification; owner approval; a sustainable maintenance plan |

### 26.12 Decisions still needed before DL1

1. **Explicit approval to begin DL1**, including phase 1 (verification only) before calculator code.
2. **DL1 file locations:** `content/liturgy/*`, `scripts/liturgy/build-years.mjs`, `public/liturgy/{year}.json`, `scripts/checks/liturgy.mjs` (§16), and the generated year range. The recommendation is the previous year through five years ahead; the owner may prefer a shorter range.
3. **Whether DL1 includes a minimal internal calendar page** (not linked in navigation) for verification and review, or only data and checks. The recommendation is a minimal, unlinked review page, removed or linked in DL2.
4. **Whether F2's D8 and D1 may start in parallel** with DL4 or later (§26.9).

No other decision blocks DL1.

### 26.13 DL1 acceptance checklist

**Phase 1: verification (no calculator code until complete):**
- [ ] All 12 items in §26.4 verified, each with a primary source, quotation or paragraph, and date, in `docs/evidence/dl1-calendar.md`.
- [ ] The Ascension provinces' dioceses listed, and checked against the 2025, 2026 and 2027 USCCB calendars.
- [ ] Ember and Rogation Days: status documented.
- [ ] Recent calendar changes listed with their decrees.
- [ ] Permission basis for compiling calendar facts recorded (pending confirmation by the permissions reviewer, which is tracked as a review item).

**Phase 2: implementation:**
- [ ] No new dependency; static-first; the calendar data is our own compilation.
- [ ] A fixture covering every day of the 2025, 2026 and 2027 USCCB calendars, plus the difficult cases (§5.6 and §26.4).
- [ ] The generated calendar matches 100% of fixture days, or every difference is documented and owner-accepted.
- [ ] Sunday and weekday cycles are correct at every switch date in 2025–2027.
- [ ] The Ascension Thursday and Sunday variants are both correct.
- [ ] Holy days and abrogations are correct for 2025–2027.
- [ ] Fasting and abstinence days are flagged correctly.
- [ ] Vigils and multiple Masses (Christmas, Pentecost, the Easter Vigil) are represented without conflating civil and liturgical days.
- [ ] Out-of-range years, missing data and local-variation notes behave as in §26.4.
- [ ] `public/liturgy/{year}.json` is generated at build time; sizes recorded.
- [ ] `scripts/checks/liturgy.mjs` is added to `npm run check`.
- [ ] Lint, typecheck, tests (with new unit tests for the computus and precedence), build and all existing checks pass.
- [ ] Held recordings and crisis search are unchanged.
- [ ] Performance and file-count measurements are compared with the §26.9 baselines.
- [ ] A liturgical-specialist review item is added (package 4).
- [ ] Documentation is updated (plan, content log, release readiness).
- [ ] **Stop for owner approval** before DL2.

---

## 27. DL1A: calendar research and verification (2026-11-29)

**Full record:** `docs/evidence/dl1-calendar-verification.md`. All twelve verification requirements are researched: ten confirmed from primary sources; regional diocese lists provisional; reuse permissions provisional pending the copyright reviewer.

**Corrections to DL0 assumptions:**

1. **Coverage needs four liturgical-year calendars,** not three. Civil 2025–2027 needs USCCB LY2025, LY2026, LY2027 and LY2028, all published. Civil 2028 is verifiable to 2 December. 2029–2031 stay provisional until each calendar appears (LY2029: 404 on 2026-11-29).
2. **The architecture becomes a hybrid.** Facts transcribed from the USCCB calendars are the **source of truth** for verified dates. The calculator generates only provisional years and cross-checks the transcription. This replaces DL0 §5.4's "the calculator generates, the fixture checks", and avoids relying on an unverified algorithm for obligations or readings.
3. **Regional Ascension needs no stored preference.** The rule is set per ecclesiastical province (1999 decree); the five Thursday provinces (unchanged 2024–2028) cover nine whole states. Both alternatives are shown inline on the two affected days. This replaces DL0 §5.5's device-stored choice.
4. **Fasting and abstinence are not in the USCCB calendars.** They come from canon law and the USCCB norms and are validated by a separate expected list.
5. **Ember and Rogation Days** carry no fasting obligation (1966 §17) and appear in no USCCB calendar for 2024–2028, so they are shown only as an optional tradition, if at all.
6. **USCCB calendars are emended after printing every year** (St Teresa of Calcutta from LY2026; St John Henry Newman from LY2027). Annual maintenance must check emendations.
7. **Reliable PDF extraction needs care** (lost optional memorials; character-map encoding in 2028; spelling variants). The fixture requires per-entry review.
8. **Readings URLs** use suffixes for multiple Masses (`-Vigil`, `-Night`, `-Dawn`, `-Day`, `-Extended`). The Ascension Thursday page lists both regional Lectionary numbers.

**Decisions still needed before DL1B:**
1. Approve the hybrid architecture and the file list (§10 of the record).
2. Approve the inline regional presentation (no stored preference).
3. Approve the provisional-year labelling (§7) and the standing note on obligations (§5).
4. The review page path `/liturgical-calendar` (DL1C, unlinked; public, not access-controlled).

---

## 28. DL1B: calendar implementation and data verification (2026-11-29)

**Guide (architecture, data model, files, maintenance):** `docs/liturgical-calendar.md`. **Evidence:** `docs/evidence/dl1b-reconciliation.md`. **Acceptance against DL1A §13:** `docs/evidence/dl1-calendar-verification.md` §14.

**As built:**

| Part | Where |
|---|---|
| Source of truth for verified dates | `content/liturgy/transcribed/ly2025.json` … `ly2028.json`, transcribed by `npm run liturgy:transcribe` from hand-downloaded USCCB PDFs (git-ignored) checked by SHA-256 |
| Independent calculation | `lib/liturgical-calendar.ts` with `content/liturgy/sanctoral-us.ts`: comparison, provisional dates, regression tests |
| Published calendar | `public/liturgy/<year>.json`, 2025–2031, built by `npm run liturgy:build`, which stops on any unexplained difference and keeps the last good files on failure |
| For pages (DL1C onward) | `lib/liturgical-day.ts`: local date (never UTC), one year's file at a time, USCCB readings links, standing notes |

**Coverage:**
- **Matched:** 2025-01-01 to 2028-12-02 (1,432 dates).
- **Provisional:** 2028-12-03 to 2031-12-31 (1,124 dates).
- **Unsupported:** dates outside 2025–2031.
- A match is an automated comparison, not a qualified review.

**Changes to earlier plans:**
- **Readings on provisional dates:** they carry calculated Lectionary numbers and the readings link, but no references (citations are never derived). Obligations and readings there must be presented as expected, not established (standing notes).
- **Regional Ascension:** shown by province name. The nine-state shorthand from DL1A is not used until it is confirmed.
- **Base entry on the two Ascension days:** the observance of the Sunday provinces, the DL0 default. Both alternatives are always present.
- **U.S. observances:** the Day of Prayer for the Legal Protection of Unborn Children, Independence Day and Thanksgiving Day are marked `observance`, not celebrations of saints.

**Ready for DL1C:** the review page `/liturgical-calendar` can be built directly on `lib/liturgical-day.ts`. Before any public use of calendar pages, review items 4.6 (liturgist) and 10.11 (copyright) must be closed.

---

## 29. DL1C and the full DL1 reconciliation (2026-11-29)

**The page:** `/liturgical-calendar` (`docs/liturgical-calendar.md` §8). **Verification:** `docs/evidence/dl1c-verification.md`. **Review workflow:** `docs/liturgical-calendar.md` §9.

**DL1 against the plan:**

| Requirement (DL0 §26, DL1A, DL1B, DL1C) | Status |
|---|---|
| Static-first; no dependency, database, backend, paid or runtime API | Met |
| Roman Rite, USA; civil 2025–2031 | Met: 2,556 dates |
| Verified and provisional dates kept apart, at the level of each date | Met: 1,432 matched (2025-01-01 to 2028-12-02); 1,124 provisional; 0 unresolved; unsupported outside 2025–2031 |
| Authoritative annual data as the source of truth, with independent calculation | Met; 7 explained differences, 0 unexplained |
| Regional Ascension without location or stored preference, by province names | Met in data and page; diocesan membership and the Military Archdiocese still open |
| Readings: references and official links only; fallback | Met; per-Mass pages only where verified (Christmas, Pentecost) |
| Obligation and penance kept separate from rank, general and not individual | Met; 9 December 2030 is shown as not established |
| Verification labels a public reader can understand, with no claim of review or approval | Met |
| Annual maintenance procedure with emendation handling and last-known-good files | Met (`docs/liturgical-calendar.md` §5) |
| A minimal page for review, not in navigation | Met |
| Mobile-first, accessible, light and dark | Met for automated checks; **human and screen-reader testing deferred** (12.4) |
| Qualified liturgical review; copyright confirmation | **Not done** (4.6, 10.11). Release blockers |
| Visual confirmation of the 17 transcription corrections | **Not done** (part of 4.6) |
| LY2029 calendar | Not yet published; annual procedure applies when it is (expected spring 2027) |

**Deferred, explicitly:**
- the nine-state shorthand (unconfirmed);
- Eastern Catholic calendars;
- diocesan and religious-order celebrations;
- per-Mass USCCB links beyond Christmas and Pentecost;
- Ember Days as anything but a tradition;
- a time-zone change while the page is open (assumed handled, not browser-tested).

**Ready for DL2:** Today with Christ can read a day with `lookupDay(localDateKey())` from `lib/liturgical-day.ts` and reuse the page's presentation rules (status notices, "Expected:" for provisional obligations, the standing notes). DL2 must not show calendar data publicly until 4.6, 10.11 and 12.4 are closed, or the owner decides otherwise.

---

## 30. DL2: Today with Christ and Daily Mass Readings (2026-11-29, development only)

**Built:** `/today` and the homepage card. Navigation: Home · Today · Discover · Faith & Life · Spiritual Warfare, with Today replacing Live the Faith. **Evidence:** `docs/evidence/dl2-verification.md`.

**Data flow, from local date to daily content:**
1. `useToday()` (`components/today-card.tsx`) reads the device's local date.
2. `useDay()` loads that civil year's file once (`lib/liturgical-day.ts`).
3. The homepage card and the Today islands (`components/today.tsx`) render the day with the shared presentation (`components/liturgical-day-parts.tsx`).
4. The prayer and learning links are existing topics and resources, listed in `content/today.ts` and prerendered.

**What each part offers (existing content only):**

| Part | Content |
|---|---|
| The day | Celebration, rank, colour, season, cycle, optional memorials, transfer, status, obligation and penance with standing notes, both Ascension cards, link to the calendar |
| Morning with God | Topics *How do I build a daily spiritual life?*, *What prayers do Catholics know by heart?* and *Why do Catholics make the Sign of the Cross?*; today's readings (roles where unambiguous, Lectionary numbers, USCCB links); a Gospel reflection |
| Walking with God | The season's existing topic (Advent, Lent, Holy Week, the Easter Vigil, the Resurrection, the liturgical year); a saint profile when today's celebration or optional memorial has one (15 calendar celebrations map to existing profiles); *How do I pray?*, the Rosary, the virtues (including the works of mercy); a short video on praying when busy |
| Evening with God | *How can I thank God for the blessings in my life?*; *A daily spiritual life* (evening section); basic prayers |
| This Week's Bible Study | The coming Sunday's readings (roles, numbers, USCCB link), labelled as readings for personal preparation and "not a Catholic Companion study guide"; how to read the Bible; where to start; the Lectionary overview |
| Live the Faith | `/live`, the Mass, Confession, prayer, Find a Parish (Mass and Confession are two actions from Today) |

**Gospel reflection:**
- **Used:** Word on Fire's free daily reflection by Bishop Robert Barron. Its page shows the current date's reflection; on 2026-11-29 it showed the First Sunday of Advent and Mark 13:33–37, matching the calendar. It is offered for today only, labelled as an outside site not reviewed here, and asks the reader to check the date.
- **Not used:** the USCCB readings pages carry no date-specific reflection (two dates checked; they link to general podcasts and videos). Notre Dame's reflections were not verified in DL2.
- **Fallback for every day:** the USCCB Lectio Divina guide, the Ascension Presents Lectio Divina video, and the topic *How should Catholics read the Bible?*.
- There are no AI-written reflections.

**Deferred, with the integration point for each:**
- DL3 Prayer Companion: morning and evening prayer texts and a prayer before sleep. There is no existing night-prayer content, so none is shown.
- DL4 Saint of the Day: a saint for every day, beyond the 15 existing profiles.
- DL5 Examination of Conscience: no examination is added; the existing *Daily spiritual life* topic keeps its scrupulosity safeguard.
- DL6 the Liturgical Bible Study, which will replace the Sunday-readings placeholder in "This Week's Bible Study".
- DL7 novenas and DL8 seasonal journeys: entries in `content/today.ts`.

No empty pages, disabled cards or "coming soon" notices were added.

**Release:**
- DL2 is development only, and `/today` is `noindex`.
- Nothing here is access control, and the app is not deployed.
- Review items 4.6, 10.11 and 12.4 (now covering Today and the homepage card) stay open.

**Ready for DL3:** the Prayer Companion can add its morning and evening entries to `content/today.ts`, and its pages to Morning and Evening with God.

---

## 31. DL3: Prayer Companion (2026-11-29, development only)

**Built:** `/prayer` and 14 collections, with 43 prayer entries. **Evidence:** `docs/evidence/dl3-verification.md`. **Permissions:** `docs/evidence/dl3-prayer-permissions.md`.

| Collection | Contents |
|---|---|
| Learning to Pray | How to begin; vocal prayer, meditation and contemplation (CCC 2700–2719); distraction, dryness and perseverance; prayer, liturgy and the sacraments |
| Morning with God | Sign of the Cross; an original morning offering (with the Pope's Daily Offering linked); the acts of faith, hope and love; Come, Holy Spirit; for family; Guardian Angel; Scripture; the official Morning Prayer distinguished |
| Prayer Through the Day | The Angelus and Regina Caeli, with the season read from the liturgical calendar; grace before and after meals; before work and decisions; short prayers |
| Evening with God | Thanksgiving; entrusting worries; a short, gentle "look back with God" (not the DL5 examination) with the Act of Contrition; before sleep; Evening and Night Prayer distinguished |
| Essential Catholic Prayers | Sign of the Cross, Our Father, Hail Mary, Glory Be, Apostles' Creed (traditional; current text linked), Nicene Creed (linked), the four Acts, Memorare, Hail Holy Queen, Come Holy Spirit, Guardian Angel, St Michael (antiphon; Leo XIII's prayer linked), graces |
| The Holy Rosary | How to pray it; its prayers; the 20 mysteries with Scripture; suggested days, with today's highlighted |
| The Divine Mercy Chaplet | The devotion, St Faustina, private revelation (CCC 67), how it is prayed in our own words; the Diary's words linked (Marian Fathers) |
| Praying with Mary | Hail Mary, Memorare, Hail Holy Queen, Sub Tuum, Magnificat, the Angelus and Regina Caeli; veneration distinguished from worship (CCC 971) |
| Praying with Scripture | Lectio divina step by step (Verbum Domini 87); the Psalms; Gospel meditation |
| The Eucharist and the Sacraments | Before Mass; Anima Christi; spiritual communion (distinguished from reception); adoration |
| The Stations of the Cross | History (DPP 131–132); the 14 stations, with Scripture or marked as tradition; Scriptural Stations (USCCB) linked |
| The Liturgy of the Hours | The hours; how laypeople join; texts linked (USCCB, DivineOffice.org) |
| Prayer in Every Season of Life | Grief, anxiety, hardship and work, illness, family and parenting, loneliness, forgiveness, gratitude, guidance, temptation, returning to God, praying for others; the crisis notice and "prayer never replaces" care |
| Spiritual Protection | Lay prayers only; guidance on reserved exorcism and deliverance, and on illness or anxiety not being evidence of demonic activity |

**Sources of the texts:**

| Kind | Count |
|---|---|
| Baltimore Catechism (1885/1921) | 11 |
| The Raccolta (1910), each read on its page image | 10 |
| Short formulas | 2 |
| Original prayers, labelled and unattributed | 20 |

Restricted texts are linked instead (the permissions record lists them).

**Where it appears:**
- **Today with Christ:** the morning offering and evening thanksgiving inline, plus links to the morning, through-the-day, Rosary, Divine Mercy, evening and seasons collections.
- **Homepage card:** "Morning prayer" opens `/prayer/morning`.
- **Live the Faith:** a Prayer Companion card.
- **Faith & Life:** a link to prayers for every season of life.
- No new navigation tab.

**Privacy:** no journals, intentions, counters, streaks, notifications or tracking. Saved holds collections only.

**Deferred:**
- Novenas, including the Divine Mercy novena (DL7).
- The detailed examination of conscience (DL5).
- Saint of the Day (DL4).
- Prayer-before-sleep texts beyond the original one (no public-domain night prayer was verified).
- Eternal rest (no public-domain English verified).

**DL3 closeout (2026-11-29):** the Morning Offering, Eternal Rest, two traditional night prayers and Leo XIII's prayer to St Michael are now reproduced from *Blessed Be God* (Kenedy, 1925), each read on its page. That brings the total to 48 prayers: 11 Baltimore Catechism, 10 Raccolta, 5 Blessed Be God, 2 short formulas and 20 original. The original morning prayer on Today is titled "written for Catholic Companion". Record: `docs/evidence/dl3-prayer-permissions.md`.

**Ready for DL4:** Saint of the Day can add saint pages and link saints' own prayers through `content/prayers.ts`.

---

## 32. DL4A: Saint of the Day research and architecture (2026-11-29)

**Plan:** `docs/saint-of-the-day-plan.md`. **F2 proposal (separate workstream):** `docs/f2-performance-proposal.md`.

**Coverage:**
- 227 sanctoral celebrations appear on the 1,432 verified dates; 208 of them are person celebrations, which comes to about 204 saint entries.
- 15 are covered by existing profiles, so **about 189 need new coverage**.
- In 2025–2031: 1,063 days have a saint celebration; 550 are Christ-centred days (no featured saint); 943 are free weekdays (a saint within six days on 894; a fallback for 49).

**Proposals:**
- the two-part daily design (the calendar celebration, plus a saint for reflection chosen by deterministic rules);
- concise verified entries in one data file;
- about 36 priority full profiles;
- a reflection list of saints not on the U.S. calendar;
- `/saint-of-the-day` with 12 month pages;
- text-first, with no images.

DL4B and DL4C wait for owner decisions (§15 of the plan).

**Scope reduction (owner, 2026-11-29):** §32's proposals are replaced by the revised `docs/saint-of-the-day-plan.md`:
- 13 new profiles;
- a compact Saint of the Day block on Today, built from the calendar and existing profiles;
- Vatican News date pages as external biographies (185 of 208 U.S. person celebrations matched), plus about 20 verified overrides;
- deterministic reflection saints on free weekdays.

The short biographies, extra reflection entries, month pages and the `/saint-of-the-day` route are removed. One content session (DL4B) and one integration session (DL4C) are planned; both await approval.

---

## 33. DL4: Saint of the Day (2026-11-29, reduced scope)

**New profiles:** 13, bringing the total to 37 profiles covering 43 people (the V1 ceiling). They are for married people, parents, workers, converts and lay people: Joseph, Monica, Seton, the Martins, Molla, Isidore, Juan Diego, Kateri, Martin de Porres, Bakhita, Edith Stein, Newman and Bl. Frédéric Ozanam.

**On Today:** a Saint of the day section in *Walking with God*, built from the calendar:
- the day's saints, with their official labels;
- nothing on the Lord's days;
- Marian and angels days pointing to their topics;
- a labelled saint for reflection on free weekdays.

**Links:** profiles link to themselves. Other saints link to verified Vatican News date pages (164) or overrides (17).

**Held from featuring:** profiles awaiting specialist review.

**Checks:** `check:today` now runs every supported date (9,035 checks); `check:saints` runs 1,099 checks.

**Impact:** export 14,357 files and 164.37 MB; search +15.9 KB gzip; homepage unchanged.

**Records:** `docs/evidence/dl4-verification.md`, `docs/evidence/saints.md` §8, `docs/evidence/dl4-saint-links.json`.

**Ready for DL5,** pending owner approval.

---

## 34. DL5: Examination of Conscience (2026-11-30, curated scope)

**DL4 closeout:** Sts. Martha, Mary and Lazarus now link to the Holy See's 2021 decree. External saint links: 163 to Vatican News date pages, 18 overrides, 26 to profiles.

**New page:** `/examination-of-conscience`, one page with no new navigation tab. It contains:
- what an examination is;
- a five-step daily Examen;
- preparing for Confession, covering the three conditions for mortal sin and what is not a sin;
- curated examinations by audience;
- first Confession and returning;
- scrupulosity.

**Curated examinations:** 8 new registry resources:
- 2 PDFs: the USCCB Ten Commandments examination; the Archdiocese of Washington and Diocese of Arlington "The Light Is On" guide.
- 6 web pages: the USCCB married, single, young-adults and children's examinations; the Catholic Review article on returning; the Jesuits' Examen.

**Reused:** the existing USCCB index, the Act of Contrition, the Confession, sin, OCIA and returning topics, and Fr. Gallagher's Examen talk.

**Excluded, with reasons:** the Little Rock teen guide (it treats self-harm and suicidal thoughts as grave matter for teenagers) and Arlington's fillable checklist.

**Links to the page:**
- Evening with God on Today: a short Examen and a link.
- The Prayer Companion: the evening prayers and the hub.
- Live the Faith.
- 11 Confession, sin, conscience and OCIA topic pages.
- Search, where crisis searches never show it.
- Saved, through a new "page" kind that bookmarks the page only.

**Not changed:** the homepage.

**Privacy:** no fields, checklists or storage, enforced by `check:examination` with 129 checks.

**Records:** `docs/evidence/dl5-examination-sources.md` and `docs/evidence/dl5-verification.md`.

**Ready for DL6A,** pending owner approval.

---

## 35. DL5 closeout and DL6A: Liturgical Bible Study research (2026-11-30)

**DL5 closeout:**
- **Forgotten sins:** the wording now distinguishes the sin itself, honest forgetting, a forgotten grave sin remembered later, and deliberate concealment (CCC 1456, 1493), with the scrupulosity safeguard.
- **Youth examinations:** the children's and teenagers' examinations are held from the registry, the page, search and Saved (`docs/evidence/dl5-held-examinations.json`), and `check:examination` enforces this.

**DL6A plan:** `docs/liturgical-bible-study-plan.md`.

**Measured:** 158 distinct Sunday reading sets in 2025–2031; 149 of them fall on dates verified against the USCCB calendars.

**Proposed:**
- one `/bible-study` hub with "This Sunday" and in-page browsing, keyed by Lectionary number;
- no per-Sunday routes;
- **core layer, all free and verified:** USCCB readings, audio and video; NABRE notes; the *Catena Aurea*; the Hahn and Barron listings for the coming Sunday;
- about 15,000 words of original framing (about 80 per Sunday plus shared seasonal material);
- three sample studies, documentation only.

Awaiting owner approval.

---

## 36. DL6B batch 1: Liturgical Bible Study, Advent and Christmas (2026-11-30)

**Content:** 24 studies covering Advent 1–4 (Years A, B, C), the four Christmas Masses, the Holy Family (A, B, C), Mary, Mother of God, the Epiphany and the Baptism of the Lord (A, B, C).

**Identifiers:** a Lectionary number, split by year only for Lectionary 17 and 21.

**Commentary:** 16 Hahn and 9 Barron links, each verified against its readings.

**Checks:** `check:bible-study` (567 checks) ties every study to the USCCB-verified calendar.

**Not yet built:** no interface; no route; no search entries other than 4 general registry resources.

**Original writing:** about 1,500 words.

**Records:** `docs/evidence/dl6b-bible-study.md`.

Awaiting review of the batch before the remaining seasons.

---

## 37. DL6B complete: Liturgical Bible Study content (2026-11-30)

**Studies:** 194, covering all three years: Advent 12, Christmas 12, Lent and Holy Week 18, Triduum 5, Easter 28, Ordinary Time and solemnities 119.

**Commentary:** direct Hahn reflections for 137 studies and Barron sermons for 57, each verified against its readings.

**Original writing:** about 11,300 words.

**Data only:** `content/bible-study/`; the static export is unchanged (14,363 files).

**Checks:** `check:bible-study` (4,349 checks) covers the intended inventory, identity, year splits, alternatives, coverage of 517 calendar Masses, resources and references.

**Records:** `docs/evidence/dl6b-bible-study.md`.

**Next:** DL6C integration (proposal in `docs/liturgical-bible-study-plan.md`), awaiting approval.

---

## 38. DL6C: Liturgical Bible Study integration (2026-11-30, development only)

**Route:** one hub, `/bible-study` (prerendered, `noindex` while in development), with four sections: This Sunday, Browse the studies, How to use a study, and Resources (free, then optional paid).

**This Sunday:**
- It shows today if it is Sunday, otherwise the coming Sunday, from the existing calendar (`useToday`, `useDay`).
- Choices appear only when the calendar offers them: Masses (Christmas, Pentecost), regional practice (Ascension), or the Year A scrutiny readings (Lent 3–5 in Years B and C).
- On the Triduum and other celebrations with a study, a "Today" choice is added.
- Provisional days show the calendar's status notice.

**Browse:** six season groups and a year filter (native selects). The year filter starts at the current liturgical year. The chosen study opens below the list, focus moves to it, and `#study-<id>` links to it.

**Study view:** the six approved parts (Read, Understand, Explore, Reflect, Pray, Live).
- The 5 Lectionary-table sets say confirmation is pending.
- Dated USCCB links appear in browsing only for past dates.
- Matched commentary says it was matched, not reviewed. General archives say they are general.

**Data:** `public/bible-study/` holds 10 generated files (`npm run bible-study:build`; the check fails if they are stale). They are loaded only on the hub.

**Integration:**
- Today ("This Week's Bible Study");
- Discover (the Bible card);
- 7 Scripture and Mass topics;
- Advanced Studies (Sacred Scripture);
- one search entry;
- Saved (the page only).

The homepage and navigation are unchanged.

**Checks:**
- `check:bible-study`: 9,055 checks;
- unit tests: 84;
- export: 14,380 files (+17).

**Records:** `docs/evidence/dl6c-verification.md`.

**Next:** DL7 Novenas and Devotions, awaiting approval.

---

## 39. DL7: Novenas and Devotions (2026-11-30, development only)

**Route:** one hub, `/novenas-and-devotions` (prerendered, `noindex` while in development).

**Sections:** Now; What they are, with eight sourced safeguards; For life's circumstances (8 cards, each mapped to a Faith & Life group); Through the year (liturgy and custom labelled apart); 8 Novenas; 12 Devotions.

**Novenas:**
- Each links to one publisher's complete, free text; none is copied.
- Not included, as a research limitation recorded in the evidence file (not on the page): Mary, Undoer of Knots, and Our Lady of Perpetual Help.

**Timing:** `lib/devotions.ts`. Movable novenas take their dates from the calendar; fixed ones use their publishers' dates. "Day N of 9" describes the calendar only.

**Integration:**
- Today: one chip during a novena, plus a link;
- the Prayer Companion, Faith & Life, Live the Faith, and 9 saint and devotion topics;
- one search entry, never offered under crisis guidance;
- Saved: the page only.

The homepage and navigation are unchanged.

**Privacy:** no start dates, progress, reminders, intentions or storage (enforced).

**Checks:**
- `check:devotions`: 484 checks;
- unit tests: 88;
- export: 14,387 files (+7).

**Records:** `docs/evidence/dl7-devotions-sources.md`.

**DL7 closeout (2026-11-30):**
- The notes on candidates not included are internal only, worded as research limitations.
- Moved or omitted celebrations are shown beside the traditional novena dates.

---

## 40. DL8: Seasonal Spiritual Journeys (2026-11-30, development only)

**Route:** one hub, `/spiritual-journeys` (prerendered, `noindex` while in development).

**Sections:**
- **Now:** today's journey from the calendar, with the day's obligations and guidance for today or the coming Sunday.
- **How to use a journey:** four principles.
- **Seven journeys:** each in a disclosure; the current one opens itself.

**Journeys:** Advent, Christmas, Ordinary Time, Lent, Holy Week and the Paschal Triduum, Easter, and Pentecost. Pentecost is labelled "not a separate season"; Holy Week and the Triduum are distinguished.

**Selection:** `lib/journeys.ts` uses the calendar's season and subdivision, plus the Holy Spirit novena dates for the Pentecost journey. It adds no date logic of its own.

**Integration:**
- Today: one chip;
- the calendar page, the Prayer Companion, and 10 seasonal topics;
- one search entry, never offered under crisis guidance;
- Saved: the page only.

The homepage and navigation are unchanged.

**Checks:**
- `check:journeys`: 3,116 checks;
- unit tests: 93;
- export: 14,394 files (+7).

**Records:** `docs/evidence/dl8-journeys.md`.

**Next:** DL9, awaiting approval.

---

## 41. DL9: final integration and verification (2026-11-30)

**Baseline:** reconciled against the source. The 238 topics are 201 teaching topics plus 37 saint profiles.

**Content:** four foundational topics: Christmas, the Epiphany, the Ascension and Pentecost. They are the only approved expansion.

**Corrections:**
- Bible Study takes the Sunday cycle from the calendar; its own arithmetic is removed.
- The regional Ascension is named consistently: "… or …, depending on your province".
- Cross-links between Live the Faith, the Prayer Companion, Bible Study, Novenas and the journeys.
- Two reflow defects at 200% text: the shared `GuideCard`, and the calendar's day details.

**Verification:**
- 0 broken internal links;
- 68/68 automated accessibility views clean;
- 21 dates and midnight checked across features;
- 12 scripted walkthroughs (each destination within 2 clicks).

**Performance baseline and F2 priorities:** `docs/evidence/dl9-integration.md` §8.

**Feature freeze:** recommended from DL9; the roadmap F2–F7 is in `docs/release-readiness.md` (Daily Catholic Companion section).

**Next:** the owner's decision on the feature freeze, then F2.
