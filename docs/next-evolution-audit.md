# Catholic Companion: Next Evolution, Phase 1 audit and recommendations (2026-12-11)

**Status:** research, inspection and planning only. No application code, content, routes or resources have changed.
Awaiting the owner's approval before any implementation.

**Method.** I read the source of every landing page (`app/**/page.tsx`), the navigation (`components/nav.tsx`,
`app/layout.tsx`) and the content registries (`content/*.ts`). I computed metrics from the content with plain Node
scripts kept in the session scratchpad, not the repository. I crawled the current static export (`out/`, built
2026-12-01 17:13 after the last code commit, 17:10) to count clicks from the home page, and I ran sample queries
against the search index built from `content/search-entries.ts`.

**Limitations.** These are automated measurements and my own judgement. They are not usability testing with real
people, and not qualified theological, pastoral or accessibility review. Word counts measure length, not quality. Click
counts include links hidden inside closed disclosures, so they understate the real effort (each disclosure is one more tap).
The click count also takes the shortest route, which is not always the route a person would choose. Section D's teaching
assessments are editorial observations for qualified reviewers, not doctrinal judgements.

---

## Summary of findings

1. **Content is not buried in clicks; it is buried in labels.** Every topic is within 3 clicks of Home (30 in 1, 145
   in 2, 73 in 3). The real problems are that the five tabs do not match the way people think about the faith,
   several things have two or three homes, and the tab that is highlighted often contradicts the page.
2. **Prayer has no destination, and Spiritual Warfare has one.** The Prayer Companion (48 prayers in 14 collections,
   plus 8 novenas, 12 devotions, 7 seasonal journeys and the Examination of Conscience) has no tab. On `/prayer`, no tab is highlighted.
   Spiritual Warfare (10 topics) has its own tab with a special accent colour.
3. **"Faith & Life" (tab "Life") and "Live the Faith" (`/live`, no tab) are different pages with nearly the same
   name.** Live the Faith is filed under the **Today** tab, so Mass, sacrament, prayer and morality topics highlight
   "Today".
4. **Apologetics and OCIA are strong but are filed under "Discover".** Neither has a destination of its own. The
   apologetics hub hides its 41 objections in six closed groups, plus a further closed "More questions" group.
5. **Teaching depth is honest and careful, but often short, and the "why" is uneven.** The median "Learn more" section is
   about 300 words. 97 of 211 teaching topics have under 300 words. Scripture and the Catechism appear as bare link chips
   with no context. Some of the best models (`papal-infallibility`, `did-jesus-exist`) already show what "why" looks like.
6. **Related topics are often one-way.** 474 of 1,000 related-topic links have no link back. Example: "What is the
   Trinity?" does not link to "Is the Trinity in the Bible?" or to the Council of Nicaea.
7. **Multimedia is broad but mostly unreviewed, and it is not tiered.** 478 recordings: 454 are labelled
   "supplementary" (content not reviewed) and 23 are "transcript reviewed". 25 teaching topics have no recording, and about
   15 of those are deliberately held for sensitive review. Aquinas 101 is underused on teaching topics (20 of its 76
   recordings appear on them; the rest are in Advanced Studies).
8. **The proposed six destinations fit the existing routes with no new routes.** Home `/`, Today `/today`, Learn
   `/learn`, Defend `/apologetics`, Pray `/prayer` and Live `/live` all exist today.

---

## A. Content inventory (counted from the code, 2026-12-11)

### Primary navigation today
| Tab (mobile label) | Route | What it is |
|---|---|---|
| Home | `/` | Hero and search; Your Journey (Journey to Catholicism & OCIA, Foundations, Apologetics, Advanced Studies, Bible Study); Daily Catholic Companion card; Understand & Defend (6 debate topics + "All 41"); Faith Through Every Season (card into `/life`); Life's Greatest Questions (8 answers, **collapsed** in one disclosure); Find a Parish |
| Today | `/today` | Daily Catholic Companion: celebration, readings, pray morning/day/evening, Rosary, saint, season, Sunday study, "Live the Faith" links |
| Discover | `/explore` | Start Your Journey (3), Understand the Faith (4 categories), Questions/Doubts/Objections (3), Go Deeper (3) |
| Life (Faith & Life) | `/life` | "What's on your heart?": 8 groups, 40 prompts leading to topics |
| Warfare (Spiritual Warfare) | `/category/spiritual-warfare` | 10 topics in 4 groups |
| Search and Saved (header icons) | `/search`, `/saved` | Local search over 577 entries; localStorage bookmarks |

### Other hubs and destinations (no tab)
| Destination | Route | Contents |
|---|---|---|
| Journey to Catholicism | `/start` | Three "where are you" cards, "Need something today?", the earlier eight-stage map, considering, **OCIA companion** (7 areas, 43 subjects), practical OCIA help, after you're received |
| Learn the Faith | `/learn` | Two cards only: Foundations and Advanced Studies |
| Foundations of the Catholic Faith | `/learn/foundations` | 10 units, each with common questions |
| Advanced Catholic Studies | `/learn/studies/**` | 17 subjects, 77 modules, 216 lessons, in 6 parts |
| Common Questions & Objections | `/apologetics` | 13 common questions; 41 objections in 6 closed groups; Catholics and other Christians; a closed "More questions" group; other traditions and religions |
| Religious tradition pages | `/apologetics/[tradition]` | 21 tradition pages (per the freeze inventory; 9 top-level on the hub) |
| Live the Catholic Faith | `/live` | Essential Guides (Becoming Catholic, the Mass, Confession, How to Pray), Find a Parish, I'm in OCIA, I'm a new Catholic, Grow (Prayer Companion, Sacraments, Prayer & Devotion, Moral Life, Holiness, Calendar, Life as a Catholic) |
| Prayer Companion | `/prayer`, `/prayer/[slug]` | 14 collections: Learning to Pray, Morning, Through the Day, Evening, Essential Prayers, Rosary, Divine Mercy, Marian, Scripture, Eucharist, Stations, Liturgy of the Hours, Seasons of Life, Spiritual Protection |
| Novenas and Devotions | `/novenas-and-devotions` | 8 novenas, 12 devotions |
| Seasonal Spiritual Journeys | `/spiritual-journeys` | Advent, Christmas, Ordinary Time, Lent, Holy Week & Triduum, Easter, Pentecost |
| Examination of Conscience | `/examination-of-conscience` | Daily Examen, preparing for Confession, trusted examinations |
| Liturgical Bible Study | `/bible-study` | 194 studies (Years A, B, C) |
| Liturgical Calendar | `/liturgical-calendar` | 2025–2031 |
| Find a Parish | `/find-a-parish` | Map finder (OpenStreetMap, 276,879 churches) |
| Trusted Resources | `/resources` | Resource directory |
| Privacy | `/privacy` | Privacy notice |

### Topic categories (`/category/[slug]`)
211 teaching topics plus 37 saint and martyr profiles (248 in total). By category: beliefs 31, Bible 8, Church 12, Mary
& the saints 10 (+37 profiles), sacraments 16, Mass 53, becoming Catholic 12, Catholic life 4, prayer 7, Church year 11,
morality 9, Faith & Life 12, spiritual warfare 10, faith & reason 4, history 7, objections 5. `spiritual-life` is
empty and unlinked. 37 topics carry a debate (Catholic position with its authority level, other perspectives, the Fathers).

### Learning pathways that already exist
Foundations (10 units) · OCIA companion (7 areas, 43 subjects) · Advanced Catholic Studies (216 lessons) · the Mass
step by step (53 parts in order, with previous and next) · Liturgical Bible Study (weekly) · Seasonal Journeys ·
Faith & Life prompts · Life's Greatest Questions (8, each with "go deeper" topics and ordered recordings).

---

## B. Navigation audit

### B1. The structure does not match how people think
- **Three overlapping "doing the faith" areas.** These are Today (`/today`), Live the Faith (`/live`) and Faith & Life (`/life`).
  "Life" and "Live" differ by one letter. `/live` is not a tab. `components/nav.tsx` files it under **Today**
  ("Today hosts Live the Faith"), and `/start#new-catholic` sends new Catholics to both.
- **Discover is a container for everything educational and apologetic.** Discover holds Journey to Catholicism, Foundations, the
  belief categories, apologetics, Faith & Reason, other religions, Advanced Studies, Bible Study and Resources.
  Someone looking for "answers to Protestant objections" or "my OCIA class" has no reason to guess "Discover".
- **"Learn the Faith" means two things.** The Discover card titled "Learn the Faith" opens `/learn/foundations`. The
  page actually titled "Learn the Faith" (`/learn`) is a two-card page reached only from a small text link ("How the
  two learning paths fit together").

### B2. The highlighted tab often contradicts the page
`currentSection()` in `components/nav.tsx`, together with `sectionOfPillar` in `app/layout.tsx`, gives these results:
| Page | Highlighted tab | Expected by a reader |
|---|---|---|
| `/prayer`, `/prayer/*`, `/novenas-and-devotions`, `/spiritual-journeys`, `/examination-of-conscience`, `/bible-study` | **none** | Prayer |
| `/topic/what-is-ocia`, any becoming-Catholic topic | **Today** | the OCIA/Journey area |
| `/start` (where the OCIA companion lives) | **Discover** | the same area as the OCIA topics |
| `/topic/how-to-pray`, `/topic/the-rosary` (category prayer) | **Today** | Prayer |
| All 53 Mass topics, all sacrament and morality topics | **Today** | Learn or Live |
| `/topic/sola-scriptura` | Discover | Defend |

### B3. Duplicate pathways (same need, several doors)
- **Prayer:** `/prayer` (Prayer Companion) · `/category/prayer` ("Prayer & Devotion", 7 topics) · `/topic/how-to-pray`
  · `/prayer/learning-to-pray`. `/live` shows **three** prayer cards: How to Pray, Prayer Companion and Prayer & Devotion.
  Several things exist both as a topic and as a prayer page: `/topic/the-rosary` and `/prayer/rosary`, `/topic/basic-catholic-prayers` and `/prayer/essential-prayers`. A search
  for "rosary" returns both.
- **Becoming Catholic:** `/start` · `/category/becoming-catholic` · `/live` "Becoming Catholic" and "I'm in OCIA" · Home
  featured card · Foundations unit 10.
- **The Church year:** `/category/church-year` · `/liturgical-calendar` · `/spiritual-journeys` · `/today#season`.
- **Spiritual protection:** the Warfare tab · `/prayer/spiritual-protection` · Faith & Life ("Evil and spiritual things
  frighten me").
- **Apologetics topics are spread across categories.** The 37 debate topics live in beliefs (10), Church (5), Mary (5),
  sacraments (5), objections (5) and others. The back link from a debate topic goes to `/apologetics` only when the
  category's pillar is apologetics; otherwise it goes to the topic's category.
- **Home "Your Journey" and Discover "Start Your Journey" / "Go Deeper"** offer the same five destinations.

### B4. Buried content
- **Life's Greatest Questions**, the app's clearest "encounter Christ" content, is the fifth section on Home and is
  closed by default (collapsed in F3C to shorten the page).
- **The OCIA companion** sits in the middle of `/start`, below three other sections. A search for "OCIA companion" returns
  `/start` but not the companion's anchor.
- **Objections:** all 41 sit inside 6 closed groups. Further debate topics sit in a closed "More questions" group.
  Tradition pages are the last section of the page.
- **Novenas and Devotions** and **Examination of Conscience** are single cards at the bottom of `/prayer`.
- **Aquinas 101 and the philosophical foundations** live only inside Advanced Studies. A beginner's topic page never
  points to them.

### B5. Search
Search is a strength. 577 entries cover every topic, prayer collection, Foundations unit and all 216 lessons, and
individual prayer names (e.g. "Memorare" → Essential Prayers, "St Michael prayer" → Spiritual Protection). Gaps:
individual novenas, devotions, journeys and Bible studies are not separate entries, so "St Joseph novena" lands on the hub
rather than its anchor. "OCIA companion" does not surface `/start#ocia`.

### B6. Personas (taps from Home, following visible links)
| Person | Likely route today | Assessment |
|---|---|---|
| Unfamiliar with Christianity | Home → first card is "Journey to Catholicism & OCIA"; the questions they actually have ("Does God exist?", "Who is Jesus?") are in the collapsed fifth section | **Weak first impression.** The best content is closed and the first offer is to convert |
| Prospective Catholic | Home → Journey to Catholicism (1) | Good |
| OCIA participant | Home → "OCIA companion" chip (1) | Good from Home. Weak from the tabs: no tab says OCIA; the topics highlight Today |
| Practising Catholic | Today tab (1) → readings, prayer, Rosary | Good |
| Protestant objections | Home → "All 41 common questions and objections" (1) → open a group (2) → answer (3) | Good from Home; from the tabs, "Discover" is not a natural guess |
| Wanting to pray | No tab or Home section says "Pray"; Today → scroll to "Pray today" → "The Prayer Companion" (2+) | **Weakest journey for the app's most practical need** |
| Difficult period | Home → "What's on your heart?" or the Life tab (1) | Good, though "Life" vs "Live" confuses |
| Advanced study | Home → Advanced Catholic Studies (1) | Good |

---

## C. Proposed information architecture

### C1. Alternatives compared
| | A. Five tabs: Home · Learn · Defend · Pray · Live (**recommended**) | B. Five tabs: Home · Today · Learn · Pray · Live | C. Keep the current tabs, relabel only |
|---|---|---|---|
| Prayer prominent | Yes | Yes | No |
| Apologetics central | Own tab | A main section of Learn | Inside Discover |
| Daily use | Today is the first section of Pray and stays on Home (one tap from either) | Own tab | Own tab |
| Spiritual Warfare | Intact landing under Live, linked from Pray | Same as A | Keeps its tab |
| Cost | Nav, active-state map, four landing pages | Same | Smallest |
| Risk | Daily users lose a dedicated tab | Defend becomes 2 taps; "Learn" grows large | Leaves the core problems in place |

**Why A.** Most of `/today` is prayer: the readings, morning and evening prayer, the Rosary, the Examen. Daily users already land on Home, where the
Daily Catholic Companion card shows today's celebration and four actions. Making "Pray" the daily destination puts
both needs behind one tab. Defend then gets the standing that the mission and the brief ask for. If the owner considers a
dedicated Today tab essential, B is the fallback, and Defend becomes the first section of Learn.

### C2. Desktop navigation (A)
Wordmark (Home) · **Learn** · **Defend** · **Pray** · **Live** · Search · Saved. "Today" becomes a sixth text link if
it fits at 1024px without wrapping. Otherwise it is reached through Pray, Home and its own route. The fit has to be
measured at implementation, including with enlarged text.

### C3. Mobile navigation (A)
Bottom bar: **Home · Learn · Defend · Pray · Live**. Search and Saved stay in the header. The special yellow Warfare
accent retires with the tab, and the landing page keeps it.

### C4. Homepage hierarchy (encounter Christ, then find your path)
1. Hero, invitation and search (unchanged).
2. **Life's Greatest Questions, open.** The eight questions are always visible, and each answer opens on tap. This shows
   eight short lines instead of one closed box and stays far shorter than before F3C. Move them up: this is "Encounter Christ".
3. **Daily Catholic Companion card** (unchanged component).
4. **"Where are you on your journey?"**: six one-line paths, each to an existing page. *Exploring the faith* →
   `/topic/what-do-catholics-believe`; *Becoming Catholic / in OCIA* → `/start` (and the `#ocia` chip); *Questions and
   objections* → `/apologetics`; *I want to pray* → `/prayer`; *Going through something hard* → `/life`; *Study in depth* →
   `/learn/studies`. This replaces "Your Journey" and "Faith Through Every Season", which become paths 2 and 5.
5. Understand & Defend: the 6 cards (unchanged).
6. Find a Parish.

### C5. Section landing pages (existing routes, re-organised; no new routes)
- **Learn (`/learn`).** It is a two-card page today; it becomes the landing for education, absorbing what Discover offers.
  - **Start here:** "New here?" (`what-do-catholics-believe`), Foundations.
  - **Becoming Catholic & OCIA:** `/start`, with chips to `#ocia` and `#considering`.
  - **What Catholics believe:** the belief, Church, Bible & Tradition, Mary & saints and history categories.
  - **The Mass & sacraments:** what they are and why.
  - **Go deeper:** Advanced Studies, Bible Study, Trusted Resources.
- **Defend (`/apologetics`).** Same route, regrouped by the reader's question. Open the most-asked groups by default
  and keep the rest closed.
  - **God and Jesus:** does God exist, did Jesus exist, the Resurrection, the divinity of Christ.
  - **Questions Protestants ask:** Scripture & Tradition, salvation, Mary, saints, the Eucharist, Confession, the papacy, purgatory.
  - **The Orthodox churches.**
  - **Other religions and worldviews.**
  - **Hard questions:** evil and suffering, the abuse crisis (the page keeps its pastoral handling).
  - **Faith & reason.**

  The 41 objections stay, each linked to its answer.
- **Pray (`/prayer`).** Same route.
  1. **Pray today** (top): today's celebration, readings, today's mysteries and "the full Daily Companion →" (`/today`).
     It uses the existing components; the only new code is their placement.
  2. **Begin here:** Learning to Pray, and the prayer topics (what is prayer, how to pray, the Our Father, the Hail Mary).
  3. **Through the day.**
  4. **The Rosary & prayers of the Church.**
  5. **Novenas & devotions:** listed, not one card.
  6. **Confession & examination of conscience.**
  7. **Through the Church's year:** journeys, calendar, Bible study.
  8. **Prayer in every season of life.**
  9. **Spiritual protection.**
- **Live (`/live`).** Same route.
  1. **What's on your heart?:** the 8 Faith & Life groups, linking into `/life`, which stays as the full experience.
  2. **Take part:** the Mass step by step, Confession, the sacraments in practice, Find a Parish.
  3. **Grow in holiness:** virtues, the moral life, daily spiritual life.
  4. **Spiritual warfare:** the intact landing.
  5. **Family, work and vocation.**
  6. **New Catholics and returning Catholics.**
- **Today (`/today`).** Unchanged content; filed under Pray.

### C6. Placement decisions
- **Spiritual Warfare:** keep `/category/spiritual-warfare` whole, with its pastoral framing ("Christ has already won").
  Feature it under Live → Grow in holiness and in Pray → Spiritual Protection. Do not split its topics: the four groups
  were designed to be read together.
- **OCIA:** first card on Learn, a path on Home, and `/start#ocia` searchable. Becoming-Catholic topics highlight Learn.
- **Advanced studies:** Learn → Go deeper, plus a "Study in depth" path on Home.
- **Apologetics:** its own destination; debate topics highlight Defend wherever their category is.

### C7. Mapping existing content (active tab after the change)
| Existing | New home | Route change |
|---|---|---|
| `/explore` (Discover) | Learn | **Keep the URL working.** Either a static Cloudflare Pages `_redirects` line `/explore /learn 301`, or keep `/explore` rendering the Learn landing. Recommendation: the redirect. It uses the same static mechanism as the existing `_headers`, and its behaviour must be confirmed against Cloudflare's current documentation before it is relied on |
| `/learn`, `/learn/foundations`, `/learn/studies/**`, `/start`, `/bible-study`, `/resources` | Learn | none |
| Categories beliefs, Church, Bible, history, Mary & saints, sacraments (teaching), becoming Catholic | Learn | none |
| `/apologetics`, `/apologetics/*`, categories objections and faith & reason, all 37 debate topics | Defend | none |
| `/prayer/**`, `/today`, `/novenas-and-devotions`, `/spiritual-journeys`, `/examination-of-conscience`, `/liturgical-calendar`, categories prayer and Church year | Pray | none |
| `/live`, `/life`, `/find-a-parish`, categories Mass, morality, Catholic life, Faith & Life, spiritual warfare | Live | none |

The Mass topics are both doctrine and practice. Recommendation: Live, because the 53-part sequence is practical
("what to do and say"). The doctrinal Mass topics (`mass-as-sacrifice`, `real-presence`) are debate topics and
highlight Defend. All anchors stay (`/start#ocia`, `#stage-1…8`, `/life#life-*`, `/prayer/through-the-day#angelus`).

---

## D. Educational depth audit

### D1. What the topic page can show today
Each topic page shows:
- a summary;
- an optional `explanation[]`, **collapsed under "Learn more"**;
- Scripture and Catechism references as **link chips with no context**;
- optional Church documents;
- for 37 topics, a debate (authority level, perspectives, arguments and responses, the Fathers);
- resources and related topics.

Only debate topics state an authority level.

### D2. Measurements (211 teaching topics, excluding saint profiles)
- "Learn more" length: under 200 words: 49; 200–299: 48; 300–499: 59; 500–799: 47; 800+: 8.
- Medians by category: Mass 190 (appropriate for short step-by-step parts), Church year 204, prayer 248, beliefs 300,
  Church 326, history 327, becoming Catholic 366, morality 407, Bible 481, sacraments 517, faith & reason 517,
  spiritual warfare 556, Faith & Life 675.
- Scripture refs missing on 8 topics (5 are Mass parts, plus `seven-sacraments`). Catechism refs missing on 5.

### D3. Patterns
1. **Scripture listed without context.** For example, `what-is-the-trinity` cites Matthew 28:19 and 2 Corinthians 13:13 as
   chips. It does not explain the triadic pattern across the New Testament or how the Church read it. That case is made in
   `trinity-in-scripture`, which the Trinity page does not link.
2. **The Catechism cited without its reasoning.** Chips read "Paragraphs 232–237"; the reader must leave the app to find
   the argument. Several explanations do quote the Catechism briefly (licensed under the USCCB notice).
3. **Historical evidence thin where an argument relies on it.** In `papal-infallibility`, the response to "invented in
   1870" appeals to "the early Church's reliance on Rome" but lists **no Fathers**. Other debate topics with no
   Fathers: `who-is-the-holy-spirit`, `did-jesus-found-a-church`, `faith-and-works`, `immaculate-conception`,
   `great-schism`.
4. **Philosophical foundations rarely reach beginner pages.** Aquinas 101's Five Ways, natural law, and virtue and
   happiness appear on a few topics. The Trinity (persons and relations), the soul and the Incarnation have no
   philosophical "go deeper" link to the Advanced Studies lessons that cover them.
5. **Concepts not connected.** 474 of 1,000 related links are one-way. `council-of-nicaea` has 1 inbound link and
   `trinity-in-scripture` has 3. `salvation-history` and `do-all-religions-lead-to-god` have none.

### D4. Strengths to keep as the house model
- `papal-infallibility` uses labelled paragraphs: "The definition", "What it is not", "Part of a larger gift",
  "Examples", "Scripture", "Other Christians". That gives "what" and "why" with **no new template**.
- `did-jesus-exist` marks its historical paragraph: "(This paragraph summarizes historical evidence, not Church
  teaching.)" This is exactly the distinction the brief asks for.
- The debate authority labels (dogma / doctrine / theological opinion / pastoral reflection / apologetic argument).

### D5. Highest-priority topics (central to the faith × currently short or unconnected)
1. `what-is-the-trinity` (146 words; not linked to the Scripture case or Nicaea)
2. `who-is-the-holy-spirit` (119; dogma; 2 arguments; no Fathers)
3. `who-is-god` (121) and `divine-revelation` (155)
4. `incarnation` (174) and `who-is-jesus`
5. `what-is-the-eucharist` (215) and `seven-sacraments` (196; no Scripture)
6. `what-is-grace` (214) and `what-is-sin` (213)
7. `resurrection` (235; central apologetic; 1 Father)
8. `did-jesus-found-a-church` (235; no Fathers) and `what-is-the-pope` (194)
9. `papal-infallibility` (add the historical witnesses its own response appeals to)
10. `are-catholics-christians` (163)
11. Major feasts: `christmas` 184, `epiphany` 149, `ascension` 176, `pentecost` 152, which have no recordings either

**Recommended approach (no new architecture).** Make the `papal-infallibility` convention the standard for substantial
topics: open labelled paragraphs such as "What the Church teaches", "Why", "In Scripture", "In history", "Common
objections", "For your life". Use only the labels a topic needs, and mark non-doctrinal paragraphs as `did-jesus-exist` does.
One optional data addition is worth considering: a one-line `note` on a Scripture reference ("Jesus commands baptism in
the one name of three persons"), shown beside the chip. It is small, but it is a schema change, so the owner should
decide. Every rewritten topic still goes through the existing review register. Nothing is described as reviewed.

---

## E. Multimedia audit (inventory only; no sourcing done)

### E1. Coverage
- 478 recordings in the registry; 360 used on topics. The rest are in Advanced Studies and other areas.
- Review status: 454 "supplementary · content not yet reviewed", 23 "transcript reviewed", 0 "content reviewed".
  `wof-sunday-sermons` has no review label.
- 72 held recordings (`docs/evidence/held-recordings.json`), never linked: Barron 11 (+2 with O'Connor), Schmitz 12,
  Horn 7+, Kagan 8, and others.
- Recordings per teaching topic: none 25, one 49, two 91, three 32, four or more 16.

### E2. The three preferred sources
| Source | Recordings | On topics | Notes |
|---|---|---|---|
| Fr. Mike Schmitz (Ascension) | 78 | 78 | All supplementary. Ascension's other presenters add 33 more |
| Aquinas 101 / Thomistic Institute | 76 | 20 | **Underused on topics.** Strong "go deeper" candidates already in the registry |
| Bishop Barron / Word on Fire | 51 | 40 | 11 more held (suffering, death, comparative) |

Other strong teachers already present: Akin 35, Pitre 16, Horn 10, Hahn 3, Heschmeyer 4. Catholic Central (27) and VEYM
(14) supply short introductory and Mass-part clips.

### E3. Topics without recordings (25)
- **Held on purpose, sensitive:** `what-happens-when-we-die`, `heaven`, `hell`, `catholic-funerals-and-grief`,
  `coping-with-grief`, `trusting-god-when-anxious`, `coping-with-loneliness`, `forgiving-someone-who-hurt-you`,
  `unanswered-prayer`, `problem-of-evil`, `satan-and-demons`, `occult-practices`, `exorcism-and-deliverance`,
  `returning-after-mortal-sin`, `abortion`, `sexuality`, `human-life-dignity`, `married-before-ocia`, `martyrdom`,
  `muhammad-and-the-quran`. Each needs substantive review (watched in full; pastoral, clinical, canonical or
  interreligious as appropriate) before anything is linked.
- **Plain gaps:** `christmas`, `epiphany`, `ascension`, `pentecost`. (`finding-a-parish` does not need one.)

### E4. Weak, redundant or untiered
- **No tiers.** Watch & Learn is one flat list. `real-presence` (7 recordings) already divides naturally. **Start
  here:** Catholic Central (7 min), Breaking In The Habit (8 min). **Go deeper:** Pitre on John 6 (10 min), Barron (14
  min), Akin's objection answer (6 min). **Advanced:** Barron's congress talk (73 min), the Thomistic Institute
  podcast (31 min). Tiering can start with recordings already verified, with no new sourcing.
- **Skewed.** `who-is-mary`, an introductory topic: 4 of its 6 recordings are about perpetual virginity and Jesus'
  "brothers" (two Akin clips on the brothers). It lacks a "who Mary is" introduction.
- **No preferred source, possibly fine.** `sola-scriptura`, `papal-infallibility`, `apostolic-succession`,
  `peter-the-rock` and `divinity-of-jesus` use Akin, Pitre, Hahn and Catholic Answers, often transcript-reviewed. Do not
  replace them just to favour the preferred three. The 53 Mass parts use short diocesan and VEYM clips, appropriate
  for "what to do".

### E5. Opportunities (for the sourcing phase, under the existing verification standard)
- Aquinas 101 recordings already in the registry, linked from beginner topics as "Go deeper" (persons and relations,
  the soul, natural law, grace).
- Introductory recordings for the major feasts and for `who-is-mary`.
- The held sensitive recordings need **substantive review**, not more candidates. Hard topics where more depth would help: suffering and evil, death and judgement, Islam,
  sexuality and life.

---

## F. Implementation roadmap (each phase stops for approval)

> **Superseded, 2026-12-12.** The owner approved a new roadmap:
>
> | Phase | Scope |
> |---|---|
> | NE1 | Navigation and discoverability (done; seven destinations, see `docs/navigation-architecture.md`) |
> | NE2 | Prayer experience |
> | NE3 | Understanding the Why: deeper biblical, theological, philosophical and historical explanations |
> | NE4A | Salvation History |
> | NE4B | The Story of Sacred Scripture (all 73 books) |
> | NE4C | How We Got the Bible |
> | NE4D | The History of Christ's Church |
> | NE4E | Catholic Beliefs Through History |
> | NE5 | Multimedia excellence |
> | NE6 | Connected learning and user evaluation |
>
> The approved educational direction is recorded in `docs/educational-vision.md`: Salvation History, the 73 book
> introductions, How We Got the Bible, and the historical standards. Each phase needs its own audit, plan, verification
> and approval.
>
> In the original table below:
> - NE1 was implemented with a correction: Today and Spiritual Warfare kept as destinations, so decisions 1 and 2 below
>   were reversed by the owner.
> - Its "NE2: Landing pages" work was done within NE1.
> - Its NE3–NE5 items carry forward into the new NE3, NE5 and NE6.

| Phase | Scope | Main files | Risk |
|---|---|---|---|
| **NE1: Navigation and active state** | New tabs (A or B). Fix the active-state map (B2). Pray gets a tab. The Warfare tab retires. The `/explore` redirect or alias | `components/nav.tsx`, `app/layout.tsx`, possibly `public/_redirects` | Low code, high visibility. Measure the header fit at 1024px and enlarged text |
| **NE2: Landing pages** | Restructure `/learn`, `/apologetics`, `/prayer`, `/live` and Home as in C4–C5, using existing cards and components. Faith & Life stays at `/life` | the five `page.tsx` files | Medium. Re-run the reachability crawl, the page-length measurements and `npm run check` |
| **NE3: Connected learning** | Make related links two-way where they should be. Add the missing links (Trinity → Scripture case and Nicaea; Nicaea; salvation history). Add search entries for `/start#ocia` and individual novenas and journeys | `content/topics/*.ts`, `content/search-entries.ts` | Low. Add a check for one-way links, reported rather than enforced |
| **NE4: Depth, in batches** | The D5 priority list, using the labelled-paragraph convention. Add the Fathers to the debate topics that lack them. Decide whether to add the Scripture `note` | `content/topics/*.ts` | **Theological.** Every change enters the review register. Nothing is called reviewed |
| **NE5: Multimedia** | Tier the existing Watch & Learn lists (Start here / Go deeper / Advanced) from already-verified recordings. Then source new recordings for the gaps under the current verification standard | `content/resources.ts`, topic resources, the topic page | Tiering needs only an ordering convention, or one optional field (owner decision). Sensitive topics stay held until review |

**Recommended order:** NE1 and NE2 together (the user-visible problems), then NE3, then NE4 and NE5 in small batches.

### Decisions for the owner
1. Navigation option A (Pray absorbs Today on the tab bar) or B (a Today tab, with Defend inside Learn)?
2. Retire the Spiritual Warfare tab and keep its landing page under Live and Pray?
3. `/explore`: a Cloudflare `_redirects` 301 to `/learn`, or keep it as an alias page?
4. Open Life's Greatest Questions on Home again, in compact form?
5. Adopt the labelled-paragraph convention for depth, and add the optional Scripture `note`?
6. Tier Watch & Learn by ordering alone, or with an optional `tier` field?

### Preserved by every recommendation
- Every existing route, anchor and bookmark stays.
- No new dependencies, backend or services, and no new route types.
- The visual identity and typography are unchanged.
- The review register, held recordings, crisis handling, permissions notices and "not reviewed" labels are unchanged.
