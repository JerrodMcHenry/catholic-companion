# NE4A Batch A7: Final Integration, Source Integrity and Reading Experience Assessment (2026-12-13)

**Status: assessment and proposal only.** Nothing in this document has been implemented. No application code,
educational content or production configuration was changed to produce it. It awaits the owner's decisions (§15).

**Baseline:** the committed `fb7a358` (Batch A6, approved). I confirmed it before starting: `main` level with
`origin/main`, a clean tree, nothing staged.

**What this document is not.** Every measurement here comes from automated tools: headless Chrome on the production
export, scripts over the content data, and the site's own search index. They describe layout, structure and ranking.
They do not establish that people find the pages usable, and they are not qualified, human or ecclesiastical review.
The judgments about what is "essential" in each era are proposals for the owner, not editorial decisions.

**Method.**
- **Layouts:** all twelve eras and the overview, measured at 390 × 844 (phone), at 390 with the root text size doubled
  (an approximation of 200% text; real browser zoom differs), and at 1280 × 900 (desktop). Screenshots of the first
  screen of Eras 1, 4, 11 and 12, Era 11 in dark mode and at 200%, a deep link into Era 11, and the overview.
- **Content:** word counts by kind (intro, narrative, notes, end matter), per section, from `content/salvation-history.ts`.
- **Search:** 83 representative queries against the real index (`lib/search.ts` over `content/search-entries.ts`).
- **Sources:** the A6 claims recorded as resting on general knowledge, plus the A1–A5 limitations that touch the
  narrative, checked against primary sources where they could be opened (§10).
- **The A6 browser pass** (147 views at 7 settings, axe-core 0 violations, 240 anchors in view, bookmarks for 13 pages)
  is reused, not repeated.

**A correction to the A6 evidence.** `docs/evidence/ne4a-batch-a6.md` §10 and §14 give "chips" counts of 8 to 22. The
measuring script counted every rounded button in the page, including the Save button, so each figure is one too high.
The real chip counts equal the section counts: 7 to 21 (Era 11: 18; Era 12: 16). This document uses the corrected
numbers. Correcting the A6 file needs the owner's approval, so the file is unchanged (§15, D9).

---

## 1. Executive recommendation

**Keep one continuous page per era, and change how it opens, how a reader moves through it, and how its end matter is
shown. Do not build chapter-by-chapter reading or a second reading mode.**

The measurements point to a specific problem. Page height on its own matters less.
- **The story starts late.** On a phone, the first story section begins 1,385–2,927 px down: 1.6 to 3.5 screens of
  heading, introduction, content note, "When" box and a wall of 7–21 chips. At 200% text it begins 5,600–11,900 px
  down, 7 to 14 screens.
- **Readers lose their place.** Once past the chips, a reader in a 40,000–65,000 px page has no contents within reach,
  no "next section" and no sign of where they are. A reader who arrives from search or from a topic link lands on a
  heading with no sign that it is section 12 of 18, or of what comes before.
- **A quarter to a third of every page is end matter.** People, readings, "How the story continues" and "Go deeper"
  take 25–34% of each page. The sources list alone is 2,000–10,800 px, and 17% of Era 11.
- **Narrative length is real, but it is not the main defect.** Read at 200 words a minute, the narrative alone takes
  9–34 minutes per era and the whole era 13–45 minutes, against the plan's 12–20. Removing or splitting content would
  lose material the brief protects, so the answer is to help readers find a way into it.

**Recommended, in four small steps (§13):**
1. **Reading experience** (one component, one existing client helper, no new route, no data change):
   - a compact opening;
   - a numbered contents list in a disclosure ("In this era · 18 sections");
   - a sticky contents column on wide screens;
   - at the end of each section, "Next" and "Contents" links;
   - "Sources and further reading (49)" in a disclosure that opens automatically for a direct link.

   Boxed notes stay open and in place, because many carry safeguarding (§12). An optional "The heart of this era" line
   lists 4–7 sections per era for newcomers; it needs one small optional field (§5, D3).
2. **The original A7 integration:**
   - a seventh covenant stop, Revelation 21:3 (§9);
   - two more threads on the overview: "God dwelling with his people" and "King and Messiah" (§8);
   - one link in the Home "Learn the Faith" card;
   - back-links from nine teaching topics, chosen for real narrative connections (§7).
3. **Source-integrity corrections:** five small, cited wording changes, plus three claims that still need verification
   (§10).
4. **Search:** one optional `searchTerms` field per era for books, places and periods that readers search for, ranked
   below topic titles so that doctrinal questions still open their topic (§11).

**Estimated effect of step 1** (estimates from the measurements, to be re-measured after implementation):
- On a phone the story begins about 1,065–1,966 px down instead of 1,385–2,927 px.
- Pages are 10–16% shorter, almost all of it from the sources disclosure.
- From any section, the contents and the next section are always one tap away.

The page heights stay large, which is acceptable: the reader no longer has to scroll through the page to find their way.

---

## 2. Current reading-experience assessment

### 2.1 What a phone reader meets (390 × 844)

| Era | Page height | First story section starts at | Contents (chips) height | Tab stops before the first section | At 200% text, first section at |
|---|---|---|---|---|---|
| 1 | 20,288 | 1,385 | 338 | 20 | 5,648 |
| 2 | 27,073 | 1,805 | 607 | 27 | 7,008 |
| 3 | 32,298 | 2,081 | 720 | 27 | 7,995 |
| 4 | 43,067 | 2,458 | 971 | 32 | 9,401 |
| 5 | 39,762 | 2,312 | 659 | 29 | 9,860 |
| 6 | 49,810 | 2,538 | 919 | 34 | 10,104 |
| 7 | 50,859 | 2,372 | 763 | 30 | 9,979 |
| 8 | 50,552 | 2,405 | 711 | 27 | 10,282 |
| 9 | 57,331 | 2,846 | 928 | 30 | 11,614 |
| 10 | 59,531 | 2,652 | 971 | 32 | 10,325 |
| 11 | 64,603 | 2,927 | 980 | 31 | 11,948 |
| 12 | 38,912 | 2,741 | 867 | 29 | 10,737 |

The order on arrival is:
1. the site header;
2. the back link and Save;
3. an uppercase eyebrow, "ERA 11 OF 12 · TOLD IN …";
4. the title;
5. two introduction paragraphs (106–214 words);
6. the content note (33–99 words);
7. the "When" box (28–67 words);
8. the chips.

For Eras 6–12 the "told in" list in the eyebrow is 14–29 words of capitals, five lines on a phone in Era 11. Uppercase
runs of that length are hard to read, and they are the first thing under the header.

### 2.2 Findings, by the brief's list (§4)

- **Initial mobile screen.** The first screen shows the eyebrow, the title and the start of the introduction (screenshot:
  Era 11). That is a good start. The problem is the next one to three screens.
- **Page length.** 20,288–64,603 px on a phone and 12,918–39,243 px on desktop. Of each page:
  - story sections (with their notes) are 50–68%;
  - boxed notes are 6–20%;
  - end matter is 25–34%;
  - the opening is 4–7%.
- **Section navigation.** The chips are the only contents, and they sit at the top. A reader in the middle of a page
  can only scroll back. Nothing marks the current section.
- **Chip density.** 7–21 chips wrap to 338–980 px on a phone and 1,028–2,714 px at 200% text. In an unordered cloud
  of rounded buttons, the order of the story, which is the point of the page, is lost.
- **Individual section length.** Most sections run 130–400 words. The longest, with their notes, are:
  - Era 10, "Israel's story fulfilled in Christ" (882 words, 4,310 px);
  - Era 5, "The land divided" (4,055 px, 3,013 of it a note);
  - Era 9, "Pharisees, Sadducees and Essenes" (3,941 px);
  - Era 11, "Paul's journeys" (3,808 px) and "The letters" (3,635 px).

  The closing "in the light of Christ" sections of Eras 4, 6 and 10 are the longest pure prose blocks (548–882 words).
- **Narrative continuity.** It is good inside eras: sections follow the biblical order, and the notes come after the
  paragraphs they comment on, so the story itself is not interrupted. Between eras, each ends with "How the story
  continues" and a "Next era" card, but the card comes after people, readings, topics, lessons and sources, 7,000–19,000
  px below the last story section.
- **Boxed-note density.** 78 notes, 15,706 words, about 20% of the body text. Era 9 has a note in 16 of its 17
  sections, Era 11 in 11 of 18. In Eras 7–9 notes alternate with story section by section, and on a phone the rhythm
  is "story, box, story, box". Many notes are short (Era 9: 47–248 words). This density is the clearest case for
  showing some notes more lightly, but §12 explains why they are not collapsed in step 1.
- **Supplementary historical and theological material.** It is already separated in the data:
  - "What history can say", "Dates" and composition notes;
  - "Reading … with care" notes;
  - the closing "in the light of Christ" sections;
  - "How the story continues", split into New Testament, Christian tradition and Jewish tradition.
- **Placement of source references.** In-text citations are brief (passage, CCC number, a scholar's surname with
  "below"). "Below" means the sources list, up to 10,800 px further down, which carries no anchors per resource. That
  is acceptable for citations, and it is a reason to make the sources list easy to open rather than to remove it.
- **Placement of biblical figures.** "People in this era" (7–27 entries, 911–3,547 px) follows the story. Each name
  links back to its section, which helps. A newcomer meets the names in the story before the list, and the list is at
  the end, where it serves as a reference more than an introduction.
- **Previous and next.** The cards are clear, labelled and 44 px or taller. They exist only at the very bottom, and on
  desktop as well, although the plan (§9) proposed them "at the top on wide screens".
- **Returning to the overview.** The top back link ("‹ Salvation History", to `#eras`) works. Era 12's bottom card
  leads to the overview (A6).
- **Direct access from search.** Search opens the top of the era, never a section, which is right. It means every
  search visit meets the slow opening.
- **Direct access from educational anchors.** Deep links (32 distinct section anchors are used elsewhere on the site,
  plus the covenant thread and the cross-era links) land correctly: the heading is 24 px below the top, and the header
  is not sticky. The reader then has no orientation: no position, no contents nearby. Note headings (`#…-note`) have no
  scroll margin and land at 0 px. Nothing on the site links to a note today.
- **Bookmarks.** Page-level (`page:salvation-history-<slug>`), and they work for all thirteen pages. No change is
  needed; nothing proposed here touches them.
- **Keyboard.** A skip link ("Skip to content" → `#main`) exists. After it come 20–34 tab stops before the first
  section, most of them chips. In a long page the keyboard user's only route back to the contents is Shift+Tab or Home.
- **Screen-reader semantics.**
  - Headings are well ordered: h1, h2 per section, h3 per note.
  - The chips are a `nav` with an `ol`. Visually they lose their order; a screen reader announces it.
  - **Each note is an `<aside>` with `aria-labelledby`.** That makes it a named complementary landmark, so Era 9
    exposes 16 complementary landmarks and Era 11 has 11 (23 and 18 landmarks in all). In a screen reader's landmarks
    list this is noise. The notes are already reachable by their h3 headings.
- **Text enlargement.** No horizontal overflow (A6). At 200% text the site header and bottom navigation fill the whole
  first screen; this affects every page of the site, is not specific to Salvation History, and is recorded for NE6,
  not proposed here.
- **Dark mode.** Checked on Era 11: the notes (`bg-feature`), the content note and the cards keep their contrast, and
  axe-core passed in dark mode in A6. No finding.

### 2.3 Automated compliance and human usability

The pages pass every automated check: axe-core 0 violations at 7 settings, no overflow, every anchor in view, valid
heading order. **That says nothing about whether a reader can find their way through 60,000 px, whether VoiceOver
users want 16 note landmarks, or whether a newcomer understands what "Era 11 of 12 · Told in …" is for.** Those
questions need people (§14.4).

### 2.4 The friction for someone unfamiliar with Scripture

- **Unfamiliar names arrive in clusters.** Era 11 has 27 people, Era 10 has 27 and Era 7 has 22. Many sections
  introduce two or three names, some easily confused (the A6 evidence lists six such pairs). The people list helps,
  but only at the end.
- **No sense of what matters most.** All 18 sections of Era 11 look equally important in the chips. A newcomer cannot
  tell that Pentecost, Paul's call and the Council of Jerusalem carry the story and "Paul's co-workers" enriches it.
- **The cost of the depth comes first.** Before the first story section: the list of sources the era is told from, a
  dating box that explains uncertainty, and the chips. The explanations are right, but they come before the story.
- **King James wording.** Quotations are in the King James Version, as the content rules require (no NABRE text). Its
  archaic forms ("ye shall receive", "Holy Ghost") are unfamiliar to many readers. Each quotation is surrounded by plain
  paraphrase, which helps. This is a constraint to record, not a proposal.
- **Book references without book knowledge.** "(Acts 15:1–2)" assumes the reader knows what Acts is. The opening
  "Told in" line is the only explanation. NE4B (book introductions) is the eventual answer; it is not proposed here.
- **Notes look like the main text.** Boxes with bold headings look equally essential. A newcomer may read every
  "What history can say" note in order and lose the story. Advanced readers want exactly those notes.

---

## 3. Findings across all twelve eras

| Era | Sections | Notes | People | Readings | Sources | Narrative words (intro + sections) | Note words | Reading time, narrative / all (min) | Phone height | Desktop height |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 In the Beginning | 7 | 2 | 7 | 6 | 10 | 1,762 | 432 | 9 / 13 | 20,288 | 12,918 |
| 2 Abraham and the Patriarchs | 14 | 1 | 16 | 7 | 8 | 2,839 | 297 | 14 / 19 | 27,073 | 17,353 |
| 3 Passover and the Exodus | 14 | 3 | 10 | 9 | 14 | 2,826 | 951 | 14 / 23 | 32,298 | 19,959 |
| 4 Sinai | 19 | 3 | 12 | 10 | 18 | 4,639 | 952 | 23 / 31 | 43,067 | 25,929 |
| 5 The Promised Land and the Judges | 16 | 4 | 16 | 10 | 20 | 3,716 | 1,570 | 19 / 30 | 39,762 | 24,521 |
| 6 David and the Kingdom | 21 | 7 | 18 | 16 | 22 | 5,143 | 1,623 | 26 / 38 | 49,810 | 30,466 |
| 7 The Divided Kingdom and the Prophets | 17 | 10 | 22 | 19 | 25 | 4,681 | 1,997 | 23 / 37 | 50,859 | 31,799 |
| 8 Exile and Restoration | 14 | 10 | 20 | 23 | 26 | 4,639 | 1,828 | 23 / 36 | 50,552 | 31,293 |
| 9 The Second Temple World | 17 | 16 | 21 | 18 | 32 | 5,686 | 1,777 | 28 / 41 | 57,331 | 34,957 |
| 10 Jesus Christ and the New Covenant | 19 | 8 | 27 | 23 | 28 | 6,762 | 1,435 | 34 / 45 | 59,531 | 36,461 |
| 11 Pentecost and the Apostolic Church | 18 | 11 | 27 | 22 | 49 | 5,998 | 2,225 | 30 / 45 | 64,603 | 39,243 |
| 12 The Fulfillment of God's Plan | 16 | 3 | 7 | 16 | 21 | 4,522 | 619 | 23 / 28 | 38,912 | 23,991 |
| **All** | **192** | **78** | **203** | **179** | **293** | **53,213** | **15,706** | **about 4½ h / 6½ h** | | |

"All" reading time includes people, readings and "How the story continues" (8,099 words), not sources or link lists.
Reading speed is an assumption (200 words a minute), not a measurement of real readers.

**Patterns.**
- Length grows through the course: Eras 1–3 are 20,000–32,000 px, and Eras 6–11 are 50,000–65,000 px. Era 12 returns
  to 39,000 px.
- Notes cluster where the history is richest (Eras 7–9 and 11). Era 12 has few notes because its subject is doctrine
  and hope, and the doctrine stays in topics (ne3-standard §4).
- Sources grow fastest: 8–10 in Eras 1–2, 49 in Era 11.
- The longest single blocks are the closing synthesis sections (Eras 4, 6 and 10, and "The whole story" in Era 12).
  They are among the most valuable sections, so they are not candidates to collapse.

---

## 4. Comparison of presentation alternatives

| | **A. Improve the continuous pages** | **B. One section at a time** | **C. "Story" and "In depth" modes** | **Recommended hybrid (A+)** |
|---|---|---|---|---|
| What the reader gets | Same page; contents in a disclosure, a sticky column on desktop, "next/contents" after each section, collapsible end matter | One section per screen, chapter directory, previous/next chapter, "view whole era" | A toggle: narrative only, or everything | A, with a short "heart of this era" line and sources in a disclosure; notes stay open |
| Data changes | None | None (sections exist) | Every note and list classified as story or depth | None required; one optional field `essentials` |
| Component changes | Era page only | Era page plus a client-side pager, or a new route per section | Era page plus a client mode switch | Era page; reuse `OpenOnHash` |
| Routes | None | 192 new section routes, or none with a JavaScript pager | None, or a `?mode=` variant | None |
| Existing anchors | Unchanged | Hash links need JavaScript to open the right chapter; without it they fail or show everything | A link to a note must switch modes; without JavaScript it lands on hidden content | Unchanged; links into the sources disclosure open it (`OpenOnHash`) |
| Search and bookmarks | Unchanged | Bookmarks are of eras; a chapter view is not savable unless routes are added | A saved page opens in whichever mode is stored, which needs persistent state | Unchanged |
| Static export | Yes | Yes (with routes) or JavaScript-dependent | Yes, but the mode is client state | Yes |
| JavaScript | Only to open a disclosure for a hash (progressive; content is still in the HTML) | Required | Required | As A |
| Browser history | Unchanged | Each chapter is a history entry; back now steps through chapters | The toggle should not create history | Unchanged |
| Find in page, printing | Work (the disclosures are searchable in Chrome; `OpenOnHash` covers links) | Broken across chapters | Broken in story mode | Work |
| Accessibility | Simple, native elements | Focus management on each chapter change; announcements | Hidden content must be truly hidden; mode state announced | Native `details`, `nav`, links |
| Maintenance | Low | High (two ways to show each section) | High (every new note must be classified; two experiences to test) | Low |
| Regression risk | Low | High (192 targets, deep links) | Medium–high (hidden safeguarding) | Low |
| Safeguarding | Notes stay visible | A note follows its section, so it is still seen | Story mode would hide "Reading … with care" notes unless each is carved out, which is the defect the brief warns about | Notes stay visible |

**Why not B.** It solves "where am I" by splitting the page, but it breaks find-in-page, printing, the 32 deep-link
targets without JavaScript, and the "one page per era" decision (plan D3). Readers would also need many more taps to
reach the same text.

**Why not C.** It sounds like the answer to "comprehensiveness versus effectiveness", but in practice it is two
experiences to test and maintain. Every note would have to be classified, and the safeguarding notes are exactly the
ones a "story" mode must never hide. It also needs either persistent state (reading-history-like storage that the
brief does not allow without approval) or a mode that resets on every visit. A reader who follows a link to a note in
story mode would land on hidden text unless JavaScript intervenes.

**Why the hybrid.** Almost all of the benefit of B and C comes from three things: the reader can always see where they
are, can always move on, and is shown where the heart of the story is. A delivers all three with native elements and
no new state, and a one-line "heart of this era" gives the newcomer the guidance C would have offered, without hiding
anything.

---

## 5. Recommended architecture

### 5.1 The essential narrative, era by era (§5 of the brief)

The existing structure already distinguishes the brief's categories, without new metadata:

| Category | Where it already lives |
|---|---|
| Central story, essential events | Section paragraphs, in biblical order |
| Essential figures | People in the story; `people[]` with a link to each figure's section |
| Covenant and theological themes | The closing "in the light of Christ" or synthesis section, and the covenant thread |
| Supplementary history | Notes titled "What history can say…", "Dates…", "When … written" |
| Scholarly debates | Notes ("One book, many voices", "Acts 15 and Galatians 2", "Who wrote the letters") |
| Later interpretation | "How the story continues": New Testament, Christian tradition and Jewish tradition, kept apart |
| Deeper reading | "Go deeper": topics, lessons, sources |
| Safeguarding | Content note; "Reading … with care" notes; specific notes on blame, violence and fear |

**What is missing is only a pointer for a newcomer to the core of each era.** The smallest useful addition is one
optional field:

```ts
// PublishedEra, optional: 4–7 section ids that carry the story, shown as "The heart of this era".
essentials?: string[];
```

It classifies no paragraph and hides nothing. It is shown as one line in the contents ("New to the story? Start with
these sections") with the selected sections marked in the numbered list. Checks would require that every id exists,
that the list keeps page order, and the **safeguarding rule** below.

**Safeguarding rule for the essentials:** if a chosen section narrates an event that a safeguarding note frames (a
"Reading … with care" note, or a note on blame, violence, abuse or fear), the section carrying that note is in the
list too. In the lists below this is why the Era 10 list includes the trial, Era 5's includes Jericho with its herem
note, and Era 11's ends with "Jews and the first Christians".

**Proposed essentials and analysis** (my proposals for the owner's decision, D3; nothing is rewritten):

| Era | Central story | Proposed "heart of this era" | Main themes | Supplementary history and debates | Later interpretation |
|---|---|---|---|---|---|
| 1 | God creates a good world; human beings turn from him; sin spreads; God keeps faith | creation, image-of-god, the-fall, noah, babel | Creation, the image of God, the Fall, the first covenant | Two notes: Genesis among its neighbors; how to read Genesis 1–11 | leads (NT, tradition, Jewish); no closing synthesis section |
| 2 | God calls Abraham and keeps his promise through a family | the-call, the-covenant, binding-of-isaac, jacob-meets-god, joseph | Call, promise, covenant, faith | "What history can say" | leads |
| 3 | God frees Israel from Egypt; the Passover | the-burning-bush, the-passover, the-firstborn, the-sea, manna-and-water | Liberation, the divine name, Passover | Notes on Pharaoh's heart, Passover then and now, history | leads |
| 4 | The covenant at Sinai, the Law and worship | the-ten-commandments, the-covenant-sealed, the-golden-calf, mercy-and-renewal, the-tabernacle, sinai-in-the-light-of-christ | Covenant, law as gift, God's dwelling, mercy | Hard laws (safeguarding), Law and grace, history | sinai-in-the-light-of-christ |
| 5 | Israel in the land, the cycle of the judges, Ruth | crossing-the-jordan, jericho, choose-this-day, the-cycle-of-the-judges, naomi-and-ruth, the-redeemer | Faithfulness and its failure, kinship and redemption | Herem (safeguarding), archaeology, end of Judges, Ruth | the-land-in-the-light-of-christ |
| 6 | Kingship from Saul to Solomon; the promise to David; the Temple | give-us-a-king, david-anointed, the-promise-to-david, david-and-bathsheba, nathan, the-temple, the-psalms | Kingship, the Davidic promise, repentance, worship | Seven notes incl. Bathsheba (safeguarding), Temple and history | the-kingdom-in-the-light-of-christ |
| 7 | Two kingdoms and the prophets who call them back | two-kingdoms, what-is-a-prophet, elijah, amos, isaiah, immanuel, the-fall-of-samaria | Prophecy, justice, faithful love, the Davidic hope | Ten notes on history, composition and readings | the-prophets-in-the-light-of-christ |
| 8 | Jerusalem falls, exile, hope and return | the-fall-of-jerusalem, jeremiah, a-new-covenant, ezekiel, comfort-my-people, cyrus-and-the-return | Judgment and hope, new covenant, God's glory with the exiles | Ten notes incl. non-replacement, Isaiah 53, Daniel's setting | exile-and-return-in-the-light-of-christ |
| 9 | Jewish faith under empires; the Maccabees; hope for a Messiah | under-persian-rule, the-scriptures-in-greek, antiochus-and-the-persecution, the-rededication-and-hanukkah, pharisees-sadducees-and-essenes, hopes-for-a-messiah | Fidelity under pressure, resurrection hope, messianic hopes | Sixteen notes, mostly dates and evidence | the-second-temple-world-in-the-light-of-christ |
| 10 | The life, death and Resurrection of Jesus | the-annunciation, the-kingdom-of-god, the-last-supper, the-agony-and-the-trial, the-crucifixion, the-resurrection, israels-story-fulfilled-in-christ | Kingdom, new covenant, Cross and Resurrection | Eight notes incl. the trial (P0 safeguarding), dates | israels-story-fulfilled-in-christ |
| 11 | The Spirit, the first Church, the mission to the nations | pentecost, peters-preaching, the-call-of-saul, peter-and-cornelius, the-meeting-in-jerusalem, the-road-to-rome, jews-and-the-first-christians | The Spirit, the Church, Jews and Gentiles together | Eleven notes incl. Shavuot, Stephen (safeguarding), authorship, Gallio | how-this-era-connects |
| 12 | The completion of God's plan: resurrection, judgment, new creation | christ-at-the-center, the-first-fruits, the-new-jerusalem, christ-will-come-again, death-and-judgment, hope-without-fear, the-whole-story | Hope, resurrection, judgment and mercy | Three notes on Revelation and on teaching, images and speculation | the-whole-story |

### 5.2 Components and data

- **Changed:** `app/learn/salvation-history/[era]/page.tsx` only (opening, contents, section footers, sources
  disclosure, desktop contents column).
- **Reused:**
  - `components/open-on-hash.tsx`, already used by the topic, Start and prayer pages: a link to anything inside a
    closed disclosure opens it, on arrival and on hash change;
  - the "Learn more" `<details>` styling from `app/topic/[slug]/page.tsx`;
  - `CardLink`, `ResourceList` and `SectionTitle`.
- **Data:** none for step 1. Optional `essentials?: string[]` (D3). Step 2 adds stop data (§7–9); step 4 an optional
  `searchTerms?: string` (§11).
- **No new route, client state, storage, dependency or reading history.** The Save button and the bookmarks keep their
  ids.

### 5.3 Compatibility

- **URLs:** every era URL, every section id, `#people`, `#read`, `#how-the-story-continues`, `#go-deeper` and every
  `#<section>-note` id stay. New ids are added only: `#in-this-era` (already the nav's label, made an id) and
  `#sources`.
- **Deep links into collapsed content:** the only collapsed block is the sources list. A link to `#sources` (or to any
  id inside it) opens it through `OpenOnHash`. Without JavaScript the list is still in the HTML, Chrome's find-in-page
  opens `<details>`, and the summary names the count.
- **Search:** entries and destinations unchanged. The proposed `searchTerms` only add weight (§11).
- **Bookmarks:** unchanged (page-level). No migration.
- **Static export:** server-rendered HTML; one small existing client component.
- **History:** links within the page are ordinary hash links, as today. Disclosures create no history entries.
- **Accessibility:** native `details/summary` (keyboard and screen-reader support built in); the contents stay a `nav`
  with an `ol`. The desktop contents column is a second `nav`, rendered only at wide widths (`hidden` below the
  breakpoint, so it is never announced twice at one width).

---

## 6. Proposed visual and structural design

All of this uses the existing conventions:
- Cormorant for titles (`type-h1`, `SectionTitle`) and Inter for body text;
- the `bg-tint` and `bg-feature` boxes, `border-line`, `text-accent` and `text-gold-ink` eyebrows;
- the topic page's "Learn more" disclosure style;
- dark-mode tokens throughout.

The plan's own §14 already proposed the contents as "a `<details>` on phones and an open list on wide screens".

### 6.1 Era page, phone (shown for Era 11, the longest)

```
┌──────────────────────────────────────┐
│ ‹ Salvation History           [Save] │
│ ERA 11 OF 12                          │  eyebrow shortened (gold, uppercase, one line)
│ Pentecost and the Apostolic Church    │  type-h1, unchanged
│ Before his Ascension the risen Jesus… │  intro, unchanged (2 paragraphs)
│ ┌──────────────────────────────────┐ │
│ │ Content note: …                  │ │  unchanged, still before the story (safeguarding)
│ └──────────────────────────────────┘ │
│ ┌──────────────────────────────────┐ │
│ │ In this era · 18 sections      ⌄ │ │  <details>, closed; min-h-14; "Learn more" style
│ └──────────────────────────────────┘ │
│ New to the story? Start with the     │  optional (D3): one line, links to the first essential
│ sections marked ●.                   │
│ ┌──────────────────────────────────┐ │
│ │ When: …  Told in: Acts, Paul's   │ │  "When" box, now also carrying "Told in" in sentence case
│ │ letters, Hebrews, …              │ │
│ └──────────────────────────────────┘ │
│                                      │
│ Section 1 of 18                      │  small text-ink-soft line above each section title
│ Waiting in Jerusalem                 │  SectionTitle, unchanged
│ …paragraphs…                         │
│ ─────────────────────────────────── │
│ Next: Pentecost and Shavuot ›        │  footer row: two links, min-h-11
│ ↑ Contents                           │
└──────────────────────────────────────┘
```

**Contents disclosure, open:**

```
│ In this era · 18 sections          ⌃ │
│  1 ● Waiting in Jerusalem             │  numbered <ol>, one per line, 44 px rows
│  2 ● Pentecost and Shavuot            │  ● = in "the heart of this era" (D3), with a text
│  3   Peter's preaching …              │    equivalent ("start here") for screen readers
│  …                                    │
│ 18   How this era connects the story  │
│  —   People in this era · Read it in the Bible · How the story continues · Go deeper   (end matter, plain links)
```

**End of the page, phone:**

```
│ People in this era            (open, unchanged)
│ Read it in the Bible          (open, unchanged)
│ How the story continues       (open, unchanged)
│ Go deeper
│   Questions in Catholic Companion   (open, 12 cards)
│   Lessons in Advanced Catholic Studies (open)
│   ┌────────────────────────────────────────┐
│   │ Sources and further reading (49)     ⌄ │  <details id="sources">, closed; OpenOnHash
│   └────────────────────────────────────────┘
│ Draft notice                  (unchanged)
│ ‹ Previous era   |   Next era ›   (unchanged)
```

### 6.2 Era page, desktop (≥ 80rem)

```
                 ┌─────────────── 44rem reading column ───────────────┐
 ┌ In this era ┐ │ ERA 11 OF 12                                        │
 │ 1 Waiting…  │ │ Pentecost and the Apostolic Church                  │
 │ 2 Pentecost │ │ …                                                    │
 │ …           │ │                                                      │
 │ 18 How this │ │ Section 5 of 18                                      │
 │ ─────────── │ │ Witness and opposition                               │
 │ People      │ │ …                                                    │
 │ Readings    │ │                                                      │
 │ Go deeper   │ │                                                      │
 │ ‹ Era 10    │ │                                                      │
 │ Era 12 ›    │ │                                                      │
 └─────────────┘ └──────────────────────────────────────────────────────┘
   sticky (top: 1.5rem), text-base, in the free left margin
```

- The 1280 px layout has about 300 px of free margin on each side of the 44rem column, so the reading column does not
  move or narrow.
- The disclosure in the column stays for keyboard and screen-reader users. It is rendered `hidden` at this width so the
  contents appear once.
- The sticky column also gives the previous and next era at the top, as plan §9 intended.
- **Highlighting the current section is not proposed.** It needs JavaScript scroll tracking; propose it only if testing
  asks for it.

### 6.3 Shorter era (Era 1, 7 sections, 20,288 px)

The same template. The contents disclosure reads "In this era · 7 sections"; with seven items, the owner may prefer it
open by default (a per-era rule: open when there are 8 sections or fewer, D4). The page is estimated at about 17,900 px.
Era 1 has the fewest notes (2) and the shortest end matter; it is the control case in human testing (§14.4).

### 6.4 Medium era (Era 4, 19 sections, 43,067 px)

- The section footers matter most here: 19 sections in 23 minutes of narrative.
- The heart of the era (6 sections) runs from the Ten Commandments to the Tabernacle and ends with "Sinai in the light
  of Christ".
- The hard-laws note stays open inside "The covenant sealed".
- Estimated at about 39,000 px.

### 6.5 Longest era (Era 11, 18 sections, 64,603 px)

- The biggest single saving is the sources disclosure: 49 resources, about 10,700 px, become one row.
- Estimated at about 54,000 px, with the story beginning about 1,000 px sooner.
- Its 11 notes stay open, including "Reading Stephen's death" and "Acts 15 and Galatians 2".

### 6.6 Concluding era (Era 12)

Same template. Two specific points:
- **"Hope without fear" in the essentials.** It is section 14 of 16. A frightened reader who opens the contents should
  see it marked and reach it in one tap.
- **The "Where to go from here" section and the final "Overview ›" card stay as they are.** The essentials end with
  "The whole story", so the newcomer path finishes on the synthesis of all twelve eras.

### 6.7 A direct link to supplementary material

- **To a note** (`/learn/salvation-history/sinai#the-covenant-sealed-note`): notes are not collapsed, so the note
  shows at once. Proposed fix: add `scroll-mt-6` to note headings so they no longer land at 0 px. After the heading
  comes the note; the section's footer row ("Next · Contents") follows it.
- **To the sources** (`…/pentecost-and-the-apostolic-church#sources`): the disclosure opens automatically (`OpenOnHash`)
  and scrolls into view. Without JavaScript, the reader sees the summary "Sources and further reading (49)" in view and
  opens it with one tap.
- **To a section:** unchanged, with "Section 12 of 18" above the heading for orientation.

### 6.8 The overview

The order and content are unchanged. Three additions:
1. a seventh covenant stop (§9);
2. two short thread lists after the covenant thread (§8), in the same card pattern, each with its explicit/later note;
3. an "On this page" line under the title (The twelve eras · How to read · Covenants · Two more threads), because the
   overview grows from about 8,500 px to about 10,000 px on a phone.

No new graphics or timeline (plan §14).

### 6.9 The newcomer and the advanced reader

- **Newcomer:** reads the introduction, opens the contents, starts at the first marked section, and follows "Next"
  through the story. Every note they pass is still there, and they may skip it. The people list and readings are at
  the end, labelled.
- **Advanced reader:** opens the contents, jumps to "Acts 15 and Galatians 2" or to the sources, and opens the sources
  list. Nothing is hidden behind a mode, and every resource and note is where it was.

---

## 7. Original A7 integration requirements

From `docs/ne4a-salvation-history-plan.md`: batch table (A7 row), §2, §6.1, §8.4, §10 and decisions D4 and D6.

| Requirement | Status after A1–A6 | Recommendation |
|---|---|---|
| Era 12 | Done in A6 (brief brought forward) | — |
| Other threads on the overview (D6) | Not built | Two threads (§8), not six |
| The Home Learn-card link (D4, §10) | Not built | Implement: add `{ href: "/learn/salvation-history", label: "The Story of Salvation" }` as the fourth link of the existing "Learn the Faith" card in `app/page.tsx`, as the plan specifies. No new card, section or layout change; the card's description is unchanged |
| Back-links from topics (§6.1) | Only `salvation-history` links to the journey | Implement for nine topics (below) |
| Cumulative verification | Done in A6 (all-era browser pass, snapshots) | Repeat after each step (§14) |
| Previous/next "at the top on wide screens" (§9) | Not built | Covered by the desktop contents column (§6.2) |
| "On this page" as a `<details>` on phones (§14) | Built as open chips instead | Step 1 (§6.1) |
| Duplicate PBC 2001 resource (D12) | Deferred A3–A6 | Still the owner's decision; not part of A7 |

**Back-links.** The mechanism exists (`salvationHistoryTopics` in `content/salvation-history.ts`, rendered as a card
on the topic page). The proposal generalizes it to a small map, topic → era section, so that the card says *where in
the story* the topic is told:

```ts
export const salvationHistoryTopics: Record<string, { era: number; section: string }> = {
  "salvation-history": …overview (unchanged),
  "ten-commandments": { era: 4, section: "the-ten-commandments" },
  "pentecost": { era: 11, section: "pentecost" },
  "peter-the-rock": { era: 11, section: "peter-among-the-apostles" },
  "stephen-first-martyr": { era: 11, section: "the-seven-and-stephen" },
  "ascension": { era: 10, section: "the-ascension" },
  "original-sin": { era: 1, section: "the-fall" },
  "mass-in-scripture": { era: 3, section: "the-passover" },
  "early-church": { era: 11, section: "the-first-community" },
  "what-is-the-bible": { era: 9, section: "the-scriptures-in-greek" },
};
```

- **Card wording:** "Read it in the story: Era 11, Pentecost and the Apostolic Church". One card, placed where the
  existing card is.
- **Selection rule:** a topic gets a back-link only if an era section *narrates* the topic's subject (an event, a law,
  a text), not merely mentions it.
- **Deliberately excluded:**
  - pastoral and protected pages: anxiety, grief, fear of dying, suicide and crisis pages, Confession and sin pages;
  - heaven, hell and purgatory: Era 12 treats them as hope, but a reader arriving from those topics should not be sent
    to the Book of Revelation;
  - who-is-jesus, resurrection and the Eucharist topics: they already link widely, and an era card there would compete
    with their own structure. Owner's choice (D6).
- All nine target topics exist and every section id exists (checked).

---

## 8. Thematic-thread recommendations

Assessed against two tests: does the thread show continuity a reader would otherwise miss, and does it reuse existing
sections without new explanation?

| Thread | Verdict | Reason |
|---|---|---|
| God's covenant faithfulness | Exists (the covenant thread) | Completed by §9 |
| **God's presence among his people** | **Recommend** | It runs through the whole canon with explicit textual links: tent, glory, Temple, exile, the Word, the Spirit, the new Jerusalem. Every stop exists, and it ends in the same verse as the covenant thread, so the two lists support each other |
| **Kingship and the promise of a Messiah** | **Recommend (as one thread)** | Explicit in the texts from 2 Samuel 7 to Revelation 5:5; Era 9 already presents the diversity of Jewish messianic hopes, which lets the thread keep Jewish hope intact |
| Worship and sacrifice | Not now | Overlaps heavily with presence (Tabernacle, Temple) and covenant (Passover, Last Supper) |
| Priesthood | Not now | Thin in Eras 5–9, and largely carried by Hebrews, which Era 11 only summarizes; better after NE4B |
| Redemption and liberation | Not now | Passover and the exile carry it; a separate list would repeat the covenant thread |
| Resurrection and eternal life | Not now | Covered as a synthesis in Era 12 ("Israel's hope of resurrection", "Christ the first fruits"), and the topic exists |

**Proposed "God dwelling with his people"** (text-only proposal; every passage checked in the KJV; every section exists
and discusses its passage):

1. The Tabernacle: Exodus 25:8; 40:34 → Era 4 `the-tabernacle`. "Let them make me a sanctuary; that I may dwell among
   them."
2. The Temple: 1 Kings 8:10–11, 27 → Era 6 `the-temple`. The glory fills the house; Solomon knows no house can contain
   God.
3. The glory with the exiles: Ezekiel 1; 10; 43:4 → Era 8 `ezekiel`. God's glory is not confined to Jerusalem.
4. The Word made flesh: John 1:14 → Era 10 `the-annunciation`. The Gospel's word for "dwelt" is the language of the
   tent.
5. The Spirit in the Church: Acts 2; 1 Corinthians 3:16 → Era 11 `pentecost`.
6. God with his people for ever: Revelation 21:3 → Era 12 `the-new-jerusalem`.

**Labels the thread needs:**
- Stops 1–3 and 6 use explicit dwelling language.
- Stop 4's link to the Tabernacle rests on the Greek verb (literally "pitched his tent") and is a common reading, not
  stated in John. Say so.
- Stop 5's link between Pentecost and 1 Corinthians is a Christian synthesis; 1 Corinthians 3:16 itself is explicit.
- The thread note says that God's presence with Israel is not withdrawn (Romans 11:29; CCC 121), and that Jews
  continue to speak of the Shekhinah, God's indwelling presence.

  **Source needed:** that Shekhinah statement rests on general knowledge. Before implementation it needs a Jewish
  source (for example a Sefaria or My Jewish Learning article) or it should be removed (§10).

**Proposed "King and Messiah":**

1. The promise to David: 2 Samuel 7:12–16 → Era 6 `the-promise-to-david`.
2. The child on David's throne: Isaiah 9:6–7; 11:1 → Era 7 `immanuel`.
3. Hopes for a Messiah: → Era 9 `hopes-for-a-messiah`. Many forms of hope, not one.
4. The throne of his father David: Luke 1:32–33 → Era 10 `the-annunciation`.
5. "The King of the Jews": the charge on the cross → Era 10 `the-crucifixion`.
6. "To sit on his throne": Acts 2:30–36 → Era 11 `peters-preaching`.
7. The Lion of Judah, the Root of David: Revelation 5:5 → Era 12 `the-lamb-and-the-throne`.

**Thread note:** Christians confess Jesus as the Messiah of David's line (explicit in stops 4–7). Jews continue to hope
for the Messiah, and "Jews and Christians both still look to the future, though in different ways" (CCC 840). That is
the A5 wording, already in Era 9. No stop says Jewish hope was mistaken.

**Rendering.** Generalize `covenantThread` to a `threads` array of `{ id, title, intro, note, stops[] }` with the
covenant thread first and unchanged. The overview gains about 1,500 px. The overview keeps its single column. Checks:
every stop's section exists; the covenant stops are byte-identical to today's; each thread has its note.

---

## 9. Revelation 21:3 covenant-thread proposal

**The passage, verified** (King James Version, checked by script against the Project Gutenberg text, with its context):
- **21:1–2:** a new heaven and a new earth; the holy city, new Jerusalem, coming down "as a bride adorned for her
  husband".
- **21:3:** "Behold, the tabernacle of God is with men, and he will dwell with them, and they shall be his people, and
  God himself shall be with them, and be their God."
- **21:4:** God wipes away all tears; no more death.
- **21:12–14:** the gates bear the names of the twelve tribes of Israel, the foundations the names of the twelve
  apostles.
- **21:22:** "I saw no temple therein", for God and the Lamb are its temple.

**What the passage says, and what it does not.**
- It does not use the word "covenant".
- It repeats the covenant formula of the Old Testament, "I will be your God, and ye shall be my people", nearly word
  for word (Leviticus 26:11–12; Ezekiel 37:27; both checked).
- The tent language connects it to the Tabernacle (Exodus 25:8).

Reading it as the *completion of the covenants* is a Christian theological synthesis (it is how Era 12 uses it, and
CCC 1044 says that in the heavenly Jerusalem God will have his dwelling among men). The stop must say so, exactly as the David stop says that 2 Samuel 7 does not use the word.

**Proposed stop (appended; the six existing stops unchanged in wording and destination):**

```ts
{
  title: "God dwelling with his people",
  passage: "Revelation 21:1–4",
  era: 12,
  section: "the-new-jerusalem",
  text: "In John's vision of the end, “the tabernacle of God is with men, and he will dwell with them, and they shall be his people” (Revelation 21:3, King James Version). The verse does not use the word “covenant”, but it echoes the covenant promise of Leviticus 26:12 and Ezekiel 37:27. Christians read it as the fulfillment of all the covenants. The city bears the names of the twelve tribes of Israel and of the twelve apostles (Revelation 21:12–14), and God's covenant with Israel has never been revoked (Romans 11:29; CCC 121).",
}
```

The quotation is the KJV, labelled. The last sentence keeps the non-replacement safeguard inside the stop itself,
because the overview list can be read on its own. Checks to add:
- the stop links a published section that contains "21:3";
- the six earlier stops are unchanged (compared with an A6 snapshot of `covenantThread`);
- the overview shows seven stops, the last in Era 12.

---

## 10. Source-integrity findings

**Verified in this assessment** (sources opened or downloaded on 2026-12-13):
- the King James Version (local Project Gutenberg text, by script);
- Josephus, *Antiquities* 19, Whiston translation (Project Gutenberg plain text, downloaded into the session scratch
  directory);
- Suetonius, *Claudius* 25.4, and Cassius Dio 60.6.6 (LacusCurtius);
- Chabad.org, "Maimonides' 13 Principles of Faith";
- My Jewish Learning, "The Amidah";
- the Holy See Press Office bulletin of 10 June 2016 ("Mary Magdalene, apostle of the apostles");
- the local copy of the Catechism, CCC 1049–1050.

The sacred-texts copy of Josephus refused access (HTTP 403). The Holy See PDF of Archbishop Roche's article returned no
readable text. Two pages did not cover the question asked (the Catholic Encyclopedia "Books of Machabees" article does
not mention a feast day).

### 10.1 The A6 claims recorded as resting on general knowledge

| # | Location | Existing wording (short) | Evidence required | Finding | Recommendation |
|---|---|---|---|---|---|
| 1 | Era 11, `co-workers`, paragraph 1 (`content/salvation-history.ts` line 3037) | Prisca and Aquila "are Jews who have had to leave Rome when the emperor Claudius ordered Jews out of the city" | A source for the expulsion | **Supported by Scripture:** Acts 18:2 says Claudius "had commanded all Jews to depart from Rome". Suetonius (*Claudius* 25.4) reports an expulsion of Jews from Rome, undated; Cassius Dio (60.6.6) says Claudius did *not* expel them but forbade meetings (possibly a different, earlier measure). The page narrates Acts, so the sentence is accurate as narration, but it carries no citation and could be read as settled history | **Qualify (citation only):** add "(Acts 18:2)". Optionally, in the note "What history can say about Paul's world", one sentence: Suetonius also reports an expulsion; Cassius Dio speaks only of a ban on meetings; how these relate is debated. Supported, but needs historical review (row 11.51) |
| 2 | Era 11, `antioch` note, paragraph 1 (line 2992); people entry (line 3135) | Herod Agrippa I "ruled Judea from AD 41 to 44" | Josephus on his reign and death | **Supported:** Josephus says Claudius gave Agrippa Judea and Samaria on his accession (*Antiquities* 19.5.1), and that he died at Caesarea after reigning "three years over all Judea" (19.8.2). Claudius's accession in AD 41 is standard; "44" is that reckoning, not Josephus's own words | **Qualify:** "who ruled all Judea from about AD 41 to 44 (Josephus, *Antiquities* 19.5.1; 19.8.2)". Confirm the AD conversion in review (11.51) |
| 3 | Era 12, `israels-hope-of-resurrection`, paragraph 3 (line 3265); Era 12 leads, Jewish (line 3432) | Resurrection "is one of Maimonides' thirteen principles of faith" | Maimonides' list | **Verified:** the thirteenth principle is belief in the resurrection of the dead, set out in Maimonides' introduction to Perek Chelek (his commentary on Mishnah Sanhedrin 10) (Chabad.org) | **Keep; add the source** to the era's resources if the owner wishes (a Chabad or Sefaria entry). No wording change |
| 4 | Same two places | "Jews still bless God who gives life to the dead in their daily prayer" / the daily blessing "who gives life to the dead" in the Amidah | The Amidah's second blessing; its daily use | **Verified in substance:** the second blessing (Gevurot) praises God who gives life to the dead (My Jewish Learning). The page read describes the Amidah as "the core of every Jewish worship service" with a weekday form; it does not use the word "daily". Chabad notes that many recite the principles daily after morning prayer | **Keep**, with the source added. The word "daily" rests on the weekday services; a Jewish reviewer should confirm it (row 6.31). Supported, needs review |
| 5 | Era 12, `creation-set-free` (line 3282) | Gaudium et Spes 39, "quoted in CCC 1049–1050" | The Catechism text | **Verified:** CCC 1049–1050 quote Gaudium et Spes 39 §1–3, including the fruits of human work found again "cleansed", "illuminated and transfigured" (local vatican.va copy) | **Keep.** Recorded as verified |

### 10.2 Earlier limitations that touch the completed narrative

| # | Location | Claim | Finding | Recommendation |
|---|---|---|---|---|
| 6 | Era 10, `the-resurrection` (line 2716), and `the-twelve-and-the-women-who-followed-him` (line 2630) | "she has been called the apostle to the apostles"; "the Church's calendar now honors her as a witness of the Resurrection" | **Verified:** the Holy See Press Office bulletin of 10 June 2016 reports the decree of 3 June 2016 raising her memorial to a feast in the General Calendar, under the title "apostle of the apostles", which Archbishop Roche credits to Rabanus Maurus and St Thomas Aquinas. The date of the feast (22 July) was not stated in the text read | **Keep; add the 2016 bulletin as a resource.** Optionally name the decree: "In 2016 the Church raised her day to a feast" |
| 7 | Era 9, `the-martyrs-and-the-hope-of-resurrection` note (line 2283); Era 9 leads (line 2478) | "the Roman calendar remembered the seven brothers and their mother for many centuries" | **Not verified.** The page read does not cover it. Candidate sources exist: the Roman Martyrology (1 August), the 1969 *Calendarium Romanum* commentary, and the Catholic Encyclopedia article on the Holy Machabees, which I did not locate | **Verify before release, or qualify:** if no source is read, change to "Christian writers set them beside the martyrs of the Church, and the Church has long honored them", which A5's sources support. Remains a general-knowledge claim until then |
| 8 | Era 9, `the-hasmonean-kings` note (line 2305) | Hasmonean rulers "issued their own coins, some with Hebrew inscriptions naming the high priest" | **Not verified in this assessment**; A5 recorded it as general knowledge. Credible sources exist (numismatic and Bible Odyssey articles on Hasmonean coinage) | **Verify** with one archaeological source and add it as a resource; otherwise remove "some with Hebrew inscriptions naming the high priest" |
| 9 | Era 8, `lamentations` (line 1881) and Era 8 leads (line 2109) | Lamentations sung "for centuries" at "the night Office of the last days of Holy Week" | **Not verified** (A4 point). The practice (Tenebrae) is well documented in liturgical sources | **Verify** (Catholic Encyclopedia "Tenebrae", or the pre-1970 Breviary) and add the source |
| 10 | Era 10 notes (lines 2557, 2706) | Birth 7–4 BC; Crucifixion AD 30 or 33 | **Supported but needing review:** these are the common scholarly ranges, already worded as "scholars most often propose… no date is certain" | **Keep.** Qualified historical review (row 11.50) |
| 11 | Era 8 note (line 2024) | Ezra 458 BC, Nehemiah 445 BC, or Ezra 398 BC | **Supported:** the note cites Hayes and Silverman and states the disagreement | Keep; review (11.49) |
| 12 | Era 6 note (line 1394) | "73 of the 150 psalms are headed 'of David' in Hebrew" | **Supported but needing review:** a standard count for the Hebrew (Masoretic) headings; the Greek differs, as the A3 evidence notes | Keep; review (11.48) |

**Summary:**
- 5 claims are now verified (3, 5, 6, and 1–2 as narration of the sources);
- 2 are verified in substance and need qualified review (4, and 1's history);
- 3 are still unsupported and need verification or qualification before public release (7, 8, 9);
- 3 are supported and simply need the review that is already registered (10–12).

**Proposed corrections, for separate approval (D8):**
- add "(Acts 18:2)" (item 1);
- requalify Agrippa I with Josephus (item 2);
- add 3–4 resources: a Maimonides source, the Amidah, the 2016 Magdalene bulletin, and Josephus already exists;
- for items 7–9, either verify and cite, or apply the qualified wording above.

No qualified-review row is closed. Rows 6.31, 11.48–11.51 and 2.42 are unchanged.

---

## 11. Search-discoverability findings

Positions are ranks in the full result list for the real index (`fb7a358`).

| Query | Best Salvation History result | Top result | Verdict |
|---|---|---|---|
| Moses | Era 3 at 6, Era 4 at 7 | `/topic/salvation-history` | Acceptable (already tested at top 15); a narrative query, so better if Era 3 were in the top 5 |
| Shema | Era 4 at 12 | `/apologetics/judaism` | Legitimate that the Judaism page leads (a living prayer); Era 4 ("Deuteronomy and the Shema") should be top 10 |
| Psalms | Era 6 at 16 | `/prayer/scripture` | Legitimate that prayer leads (tested); Era 6 should be top 10 for "Psalms" |
| Antioch | Era 11 at 18 | `/topic/what-does-catholic-mean` | **Discoverability problem:** a historical place told in an era section |
| heaven | Era 12 at 23 | `/topic/heaven` | Legitimate ranking (doctrine); Era 12 should be findable, top 10 |
| purgatory | none | `/topic/purgatory` | Legitimate that the topic leads; Era 12 does not appear at all, which is a small problem |
| new Jerusalem | Era 10 at 8, Era 12 absent from the top 10 | a translation topic | **Discoverability problem:** Era 12 has a section with that title |
| Book of Acts / Acts | none | a Bible Odyssey article | **Problem:** the book that Era 11 tells |
| Revelation | Era 12 at 53 | `/topic/divine-revelation` | The ambiguity is real ("revelation"), but Era 12 should be top 10 |
| Genesis | Eras 1–2 at 44–45 | `/topic/creation` | **Problem:** book queries miss the eras |
| Isaiah / Jeremiah / Daniel | 30 / 13 / 18 | topics | Problem for book queries |
| Paul / Saint Paul / conversion of Paul | 90 / none / none | saints named Paul | **Problem:** Era 11 tells Paul's life |
| Peter | Era 11 at 48 | `/topic/peter-the-rock` | Legitimate that the topic leads |
| Persian period, Hellenistic, Roman empire | none | resources | Problem: historical periods Eras 8–9 cover |
| parting of the ways, Gentiles, circumcision | none | various | Problem (Era 11 themes) |
| seven churches | Era 11 at 13, Era 12 at 17 | `/topic/seven-sacraments` | Problem: Revelation 2–3 |
| antichrist, millennium, 666 | none | resources | **A safeguarding opportunity:** Era 12 treats these carefully (no identifications, Irenaeus, Augustine); an anxious searcher now meets raw resources first |
| rapture | none | unrelated | **Leave it.** The page does not discuss the rapture, and the checks keep that word out of the text |
| covenant, Sinai covenant, Davidic covenant, covenant with Noah | overview 2, Era 4 at 1, Era 6 at 3, Era 1 at 3 | — | Good |
| Noah's ark, Tower of Babel, David and Goliath, Isaac, Elijah, exile, Temple, Judges | top 1–6 | — | Good (already tested) |
| Holy Spirit, kingdom of God, priesthood, sacrifice | topics first | — | Legitimate: doctrine stays with its topic |

**Cause.** An era's search entry indexes its title, people, section titles and description; there is no alias field.
Book names appear only in "Told in" (one long field), and period names appear nowhere in the indexed fields.

**Recommendation (targeted):**
- **The field:** add an optional `searchTerms?: string` per era, indexed at `WEIGHT.keyword` (6). That is the era
  title's own weight, below a topic's title (10) and aliases (8), so doctrinal questions keep their topics first.
- **Proposed terms** (the owner may trim them, D7):

| Era | Terms |
|---|---|
| 1 | Genesis; Garden of Eden; the Flood; Cain and Abel |
| 2 | Genesis; Abraham; Abrahamic covenant |
| 3 | Exodus; Moses; Pharaoh; ten plagues |
| 4 | Exodus; Leviticus; Numbers; Deuteronomy; Moses; Shema; Law of Moses; Torah; Aaron; priesthood |
| 5 | Joshua; Judges; Ruth; conquest of Canaan |
| 6 | 1 Samuel; 2 Samuel; Psalms; Psalter; monarchy; kingship; Proverbs; Ecclesiastes; Song of Songs |
| 7 | 1 Kings; 2 Kings; Isaiah; Northern Kingdom; Assyria |
| 8 | Jeremiah; Ezekiel; Daniel; Babylon; Babylonian captivity; Persian period |
| 9 | Hellenistic period; intertestamental period; between the Testaments; Septuagint; Roman rule; Judaism in the time of Jesus |
| 10 | life of Jesus; Gospels; Passion; Holy Week; Jesus' ministry |
| 11 | Acts; Book of Acts; Acts of the Apostles; Paul; Saint Paul; apostle Paul; conversion of Paul; missionary journeys; Antioch; Gentiles; circumcision; letters of Paul; epistles; parting of the ways; Jews and Christians |
| 12 | Revelation; Apocalypse; end of the world; last things; seven churches; new Jerusalem; new creation; resurrection of the dead; heaven; purgatory; antichrist; millennium; thousand years; 666 |

  The terms name subjects the era treats. I checked the less obvious ones in the text ("Song of Songs", "666",
  "antichrist", the thousand years); the rest should be checked term by term at implementation.
- **New tests (none weakened):**
  - top 10 for Antioch, Book of Acts, Saint Paul, conversion of Paul, Genesis, Shema, Psalms, Revelation, new
    Jerusalem, seven churches, antichrist, Persian period, Hellenistic;
  - top 5 for Moses (Era 3).
- **Kept exactly:**
  - every existing "still opens first" assertion: purgatory → topic, psalms → `/prayer/scripture`, and the rest;
  - the doctrine-above-era assertions (Pentecost, Stephen, hell, last judgment);
  - the crisis queries (including "I am afraid of hell and want to die").
- **Not touched:** crisis detection, crisis exclusions and `avoid-in-crisis`.
- **For NE6, not A7:** indexing section text or per-section results.

---

## 12. Accessibility and safeguarding implications

**Safeguarding is the reason the notes stay open.** Of the 78 notes, 19 are safeguarding or P0 framing by their titles
alone:
- the "Reading … with care" notes;
- the hard-laws note;
- "Devoted to destruction";
- the trial;
- Stephen;
- "New does not mean replacement";
- "Teaching, images and speculation";
- the Bathsheba note;
- Psalm 137;
- the martyr notes;
- and others.

Collapsing only the "history" notes would need every note classified by hand, because titles are not a safe guide to
content, and one misclassified note would hide framing a reader needs. For these reasons step 1 collapses no note.

The owner may decide after human testing (D5) whether purely evidential notes ("Dates of the Greek period", "When the
books were written") should become disclosures. If so, it would use an explicit per-note flag (`note.collapse: true`),
set only on notes that a check confirms contain no safeguarding vocabulary, with a reviewer sign-off.

**Other protections that stay in place:**
- Content notes remain before the story, unchanged.
- "Hope without fear" is marked in Era 12's essentials and reachable from the contents.
- No fear-based wording is added anywhere. New interface text is limited to: "In this era · N sections", "Section N of
  M", "Next:", "Contents", "Sources and further reading (N)", "New to the story? Start with the sections marked", and
  "Read it in the story".
- The search proposals leave every crisis assertion and `avoid-in-crisis` untouched. Era 12's terms (antichrist, 666)
  lead to text that explicitly refuses identifications and date-setting.
- Every P0 requirement (rows 6.27–6.31, 8.15–8.19) is unaffected. No pastoral, clinical, medical or legal guidance is
  added.

**Accessibility:**
- Native `details/summary` for the contents and sources, with the topic page's existing pattern: min-h-14 summary,
  focus ring, and an icon hidden from assistive technology.
- The contents remain `nav` + `ol`. The section footers are plain links in a `<p>` (not 18 extra landmarks).
- "Section N of M" is visible text before the heading, so it is read naturally.
- **Proposal for screen-reader testing (D5):** remove `aria-labelledby` from the note `<aside>`s, so they stop being
  named landmarks (an unnamed `aside` inside a `section` is not exposed as a landmark). They stay reachable by their
  h3 headings. Decide only after a VoiceOver or NVDA user compares both.
- The note headings gain `scroll-mt-6`.
- 200% text: the closed contents save 1,028–2,714 px before the story. The site header at 200% is a separate,
  site-wide NE6 finding.

---

## 13. Implementation sequence

Each step is separately approvable and leaves the site releasable.

**Step 1: the reading experience (first high-value improvement).**
- `[era]/page.tsx`:
  - the compact eyebrow, with "Told in" moved into the When box;
  - the contents `<details id="in-this-era">` with a numbered list;
  - the desktop sticky contents column;
  - "Section N of M" and the section footers;
  - `<details id="sources">` around the resource list, with `OpenOnHash`;
  - `scroll-mt-6` on note headings.
- Optionally (D3): `essentials` data for the twelve eras and the marker in the contents.
- No change to any text of the eras.

**Step 2: original A7 integration.**
- The Revelation 21:3 stop.
- `threads` with two new threads (after the Shekhinah sentence is sourced or dropped).
- The Home Learn-card link.
- The nine back-links.
- An A6 snapshot of `covenantThread` and of the twelve eras to protect approved content.

**Step 3: source-integrity corrections (D8).** The wording and resources in §10, each listed in the evidence document
with its source. Items 7–9 verified or qualified.

**Step 4: search (D7).** `searchTerms` and the new tests.

**Not in A7:**
- collapsing notes (D5, after testing);
- current-section highlighting;
- section-level search results;
- a timeline or graphics;
- the site-wide 200% header;
- the PBC alias.

---

## 14. Verification plan

### 14.1 Automated, every step

- `npx next typegen`, `npx tsc --noEmit`, `npm run lint`, `npm test` (111 today, unchanged), `npm run build`,
  `npm run export:verify` (564 pages, no route lost).
- `npm run check` and every suite within it, with these at least unchanged:
  - Scripture links (4,938), navigation (13,523), depth (8,973);
  - safety, the learning suite and the Bible Study suite.
- `check:salvation-history` (2,610 today), extended as below.
- Export compared with the A6 baseline (`compare.mjs`):
  - every route, element id, internal target and external link kept;
  - crisis-notice pages 13;
  - Save controls unchanged.

### 14.2 New assertions

- **Protection of approved content:**
  - a new A6 snapshot (`docs/evidence/salvation-history-a6-snapshot.json`, Eras 11–12), beside the A1–A5 snapshots;
  - every era's text compared byte for byte with its snapshot, so step 1 provably changes no text;
  - the six existing covenant stops identical to today's.
- **Page structure (in the built HTML):**
  - every era has `#in-this-era` as a `details` containing `nav` > `ol` with one link per section, in order;
  - every section is preceded by "Section N of M" and followed by a footer with "Next" (except the last) and a link to
    `#in-this-era`;
  - `#sources` is a `details` containing every resource the era lists;
  - `OpenOnHash` is present;
  - no note is inside a `details` (the safeguarding guard).
- **Ids:** every existing section id, `#people`, `#read`, `#how-the-story-continues`, `#go-deeper` and every `-note` id
  present, compared with the A6 export.
- **Essentials (if approved):**
  - each id exists, in page order, 4–7 per era;
  - the safeguarding rule (§5.1) holds;
  - Era 12 includes `hope-without-fear`.
- **Threads:** every stop links a published section containing its passage reference; the covenant thread ends with
  Era 12 `the-new-jerusalem`; the overview shows seven covenant stops.
- **Integration:**
  - the Home card has exactly four links, the fourth to the overview;
  - the nine topics show the card, and no pastoral or protected topic does (an explicit deny-list).
- **Search:** the §11 tests; every existing ranking and crisis assertion unchanged.

### 14.3 Browser (headless Chrome, production export)

- The A6 pass repeated (7 settings, axe-core, overflow, all anchors, bookmarks for 13 pages), plus:
  - for each era at 390 px: the story's first-section offset and the page height, compared with §2.1;
  - a deep link to `#sources` opens the disclosure and shows it in view;
  - a deep link to a section shows "Section N of M" in view;
  - a deep link to a note shows its heading below 0 px;
  - at 1280 px the sticky contents column stays in view after scrolling and does not overlap the 44rem column;
  - at 390 px it is not rendered (not in the accessibility tree);
  - keyboard: Tab from the skip link reaches the contents summary within 5 stops; Enter opens it; Tab moves through
    the numbered links; Enter on one moves focus to that section;
  - dark mode and 200% text screenshots of the opening and the contents, open and closed.
- A run with JavaScript disabled: content and links are all present; the sources summary is visible and opens by tap.

### 14.4 Human usability evaluation (not replaceable by the checks above)

Five to eight participants: at least two who have never read the Bible, one OCIA participant, one experienced reader
or catechist, one VoiceOver (iOS) user and one screen-magnifier or 200% user. Phones first.

| Scenario | Success looks like |
|---|---|
| 1. "You've heard of Pentecost. Find out what happened, then what happened next." (Start at Learn.) | Reaches Era 11, reads "Pentecost and Shavuot", uses "Next", without scrolling back to the top |
| 2. "Read the heart of Era 4 in about ten minutes." | Finds and follows the marked sections; can say what the covenant at Sinai was |
| 3. "A friend sent you this link" (a deep link to `the-meeting-in-jerusalem`). "Where are you, and what came before?" | Notices "Section 12 of 18", opens the contents |
| 4. "Find the sources the page used for Paul's journeys." | Opens "Sources and further reading" |
| 5. "You are anxious about the end of the world. Look up the antichrist." (Search.) | Reaches Era 12's careful treatment; reports how it felt (a sensitive scenario: run with consent and the option to stop) |
| 6. VoiceOver: "Go to the third section of Era 9, then to its note." | Uses headings or the contents; reports whether the note landmarks help or clutter |
| 7. Compare Era 1 and Era 11 | Reports whether length feels different once navigation is present |

Measures:
- completion;
- time;
- taps or scrolls back to the top;
- what participants say they understood;
- whether they noticed the notes and skipped or read them.

These sessions are the evidence for D5 (collapsing notes) and for current-section highlighting. They are usability
evaluation, not qualified review. The register rows 12.15–12.18 stay open until they are done.

---

## 15. Outstanding decisions and limitations

**Decisions for the owner:**
- **D1. Presentation:** approve Option A+ (§4–6) and reject B and C as separate modes.
- **D2. Step 1 scope:** compact opening, contents disclosure, desktop contents column, section footers, sources
  disclosure, note-heading scroll margin.
- **D3. "The heart of this era":** add the optional `essentials` field with the lists in §5.1 (edited as the owner
  wishes), or omit it.
- **D4. Contents open by default** for eras with 8 sections or fewer (only Era 1 today), or always closed.
- **D5. Deferred until human testing:**
  - collapsing purely evidential notes with an explicit per-note flag;
  - removing note landmarks (`aria-labelledby`);
  - highlighting the current section.
- **D6. Integration:**
  - the Revelation 21:3 stop (§9);
  - the two threads, Presence and King and Messiah (§8);
  - the Home link;
  - the nine back-links (§7): add or remove topics.
- **D7. Search:** the `searchTerms` field and terms (§11), including whether "666" and "antichrist" should lead to
  Era 12.
- **D8. Source integrity:** the corrections in §10 (items 1–2 wording, items 3, 4 and 6 resources, items 7–9 verify or
  qualify).
- **D9. Correcting the A6 evidence document's chip counts** (one note in `docs/evidence/ne4a-batch-a6.md`).
- **D10. Sequence:** steps 1–4 as separate batches (recommended), or 1 and 2 together.

**Limitations of this assessment:**
- The measurements are from headless Chrome with emulated phone metrics, not real devices. "200% text" was emulated
  by doubling the root font size, which is not the same as iOS Dynamic Type or browser zoom.
- The height estimates in §1 and §6 are arithmetic from the current layout, not measured designs.
- Reading times assume 200 words a minute.
- The mockups are text wireframes; no production component was changed to produce them, as the brief instructed.
- The "essential" lists, thread selections and back-link selections are my editorial proposals. A catechist and a
  qualified reviewer may judge differently.
- Source items 7–9 remain unverified, and the Shekhinah sentence in §8 needs a source before it is used.
- Nothing here is human usability evidence, qualified review or ecclesiastical review.
- No review-register item is added, changed or closed by this assessment. If the owner wishes, step 1 would add a row
  for the reading-experience changes to package 10.

**Files created by this assessment:** `docs/ne4a-a7-presentation-assessment.md` only. Measurement scripts, screenshots
and downloaded sources are in the session scratch directory, outside the repository.
