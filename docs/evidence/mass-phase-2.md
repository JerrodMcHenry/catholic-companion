# The Holy Mass, Phase 2: source verification (2026-12-19)

This is the record of what was read to write the moments at a glance (`content/topics/mass-moments.ts`) and the new
wording on `/mass`. It is AI-assisted source verification. It is not qualified theological, liturgical, canonical or
pastoral approval, and it does not replace review items 4.1, 4.2, 4.20–4.23, 10.1, 10.37 and 12.24
(`docs/review-packages.md`).

## Sources read

**General Instruction of the Roman Missal, USCCB web edition** (usccb.org, read in Chrome, 2026-12-19). These
paragraphs were read in full or at the passage cited:

- **Chapter II:**
  - 28 (one act of worship);
  - 43 (postures, with the U.S. adaptations);
  - 45 (silence);
  - 46, 47, 49, 50 (the Introductory Rites);
  - 51 (the Penitential Act and the sprinkling rite);
  - 52 (the Kyrie);
  - 53 (the Gloria);
  - 54 (the Collect);
  - 59, 61, 62 (the readings, the psalm and the acclamation);
  - 63, 64 (one reading before the Gospel; the Sequence);
  - 66 (the homily);
  - 67, 68 (the Creed);
  - 69 (the Universal Prayer);
  - 72, 73, 76, 77 (the Preparation of the Gifts and the Prayer over the Offerings);
  - 78, 79 (the Eucharistic Prayer and its elements, a to h);
  - 81, 82, 83, 84, 85, 86, 88, 89 (the Communion Rite);
  - 90 (the Concluding Rites).
- **Chapter IV:**
  - 137 (the bow at the Incarnation in the Creed);
  - 146 (the invitation to pray and the people's response);
  - 151 (the memorial acclamation and the doxology, which the priest alone says);
  - 154 (the Rite of Peace, "if appropriate");
  - 160 (receiving standing as the U.S. norm, and kneeling at the communicant's wish);
  - 169, 170 (the Concluding Rites, and their omission when another liturgical action follows);
  - 274 (the genuflection).
- **Chapter VII:**
  - 364 (the Prefaces);
  - 365, a (the Roman Canon). The rest of 365 (b–d) was not read.

**USCCB Committee on Divine Worship Newsletter, April–May 2015.** It lists the Eucharistic Prayers of the Missal:

- I–IV;
- Reconciliation I and II;
- the four forms for Various Needs.

It does not address what follows the sprinkling rite.

**Spanish guide, *Ordinario de la Misa: Respuestas y textos para participar*** (Diocese of Fort Wayne-South Bend). The
PDF itself was read, 2 pages, on 2026-12-19:

- It prints the people's parts from the Sign of the Cross to the dismissal, for Spanish-language Masses in the United
  States.
- Its notice reads: *Misal Romano, tercera edición* © 2014 United States Conference of Catholic Bishops – Conferencia
  Episcopal Mexicana.
- It is suitable to link. It is linked, not copied, translated or rehosted. It now also appears on `/mass`, beside the
  English guide.

## Open question (recorded, not resolved)

**The Kyrie after the sprinkling rite.** GIRM 51 says the sprinkling rite may replace the Penitential Act, and GIRM 52
says the Kyrie is begun unless it was already part of the Penitential Act. Neither paragraph says what follows the
sprinkling rite.

The rubric in the Missal's Appendix II was not inspected. Forum discussion (forum.musicasacra.com, discussion 7242) and
a secondary article (adoremus.org, "The Asperges Rite", 2020) are not authoritative.

The moment says: "This guide does not settle what happens when the sprinkling rite replaces the Penitential Act; follow
what your parish does." Review item 4.21 asks this question.

## Decisions made with conservative wording

- **Postures and gestures:**
  - Postures follow GIRM 43 with its U.S. adaptations. Anything customary is marked "custom": quiet prayer before Mass,
    the gesture at the Lord's Prayer, and remaining standing during the recessional.
  - The accommodations are kept: the profound bow for those who do not kneel, and kneeling to receive Communion at the
    communicant's wish.
- **No new official wording:**
  - The moments describe each response and never quote it. `npm run check:mass` tests 28 phrases.
  - The four longer quotations already on the topic pages are unchanged and flagged under item 10.1.
- **The Eucharistic Prayer:**
  - It is presented as one prayer, from the dialogue to the Amen.
  - Its elements are shown in the order of Eucharistic Prayers II–IV, which `massOrder` already used.
  - The Roman Canon's different arrangement is noted on the epiclesis and intercessions moments.
- **"After Mass"** is an educational group outside the Order of Mass. It holds no part, because the recessional's kiss
  and bow belong to the Concluding Rites (GIRM 90). It links prayer after Mass and the recessional's own page.
- **The Saint Giles painting** is labelled a historical depiction, not today's Mass.

---

# The Holy Mass, Phase 3: practical participation, first-time experience and usability (2026-12-19)

Kept in this file rather than a new one, so that the Mass destination's evidence stays in one place for the review
items that cite it (4.20–4.27, 5.9, 10.37, 12.24–12.25). Everything below is AI-assisted source verification and
automated or scripted checking. It is not qualified, human or ecclesiastical review, and no screen reader was used.

## Sources read in Phase 3

- **Code of Canon Law, canons 916, 917, 919 and 921** (vatican.va, Book IV, canons 879–958; read 2026-12-19 through a
  fetching agent, which reported the texts):
  - 916: someone conscious of grave sin does not receive without sacramental confession first, unless there is a grave
    reason and no opportunity to confess. In that case the person must make an act of perfect contrition, including the
    intention of confessing as soon as possible.
  - 917: a second reception on the same day is allowed only within a Eucharistic celebration in which the person takes
    part, without prejudice to 921 §2.
  - 919: §1 the one-hour fast, except water and medicine; §2 priests celebrating two or three times; §3 the elderly, the
    infirm and those who care for them.
  - 921: Viaticum in danger of death (§1); receiving again the same day (§2); receiving often, on separate days (§3).
  - Result: `/topic/how-to-receive-communion` agreed with these canons. Phase 3 adds:
    - canon 917's wording ("a second time … within another Mass in which they take part");
    - "strongly urged" (canon 921 §2);
    - a paragraph distinguishing the norm from the exceptions, without judging anyone.
  - Review item 5.9 is new.
- **Redemptionis Sacramentum 90–92** (vatican.va, read verbatim in Chrome):
  - 90: kneeling or standing, as the Conference of Bishops determines, with due reverence before receiving standing.
  - 91: Communion is not to be denied to anyone solely for wishing to kneel or to stand.
  - 92: the right to receive on the tongue.
  - Result: cited on `mass-communion` (atMass and topic) and `how-to-receive-communion`.
- **GIRM 365** (usccb.org, read in Chrome): the choice of Eucharistic Prayer, a) to d).
  - Result: the existing reference (`mass-eucharistic-prayer`, occursNote) stands unchanged.
- **The Order of Mass** (Irish Episcopal Conference, catholicbishops.ie PDF of the ICEL 2010 text, read in full).
  - Confirms, among others:
    - the sprinkling of water may replace the Penitential Act (footnote to no. 4);
    - the Kyrie follows "unless they have just occurred" in the Penitential Act (no. 7);
    - "Then the Priest begins the Eucharistic Prayer" before the dialogue, so the Sanctus lies within the prayer (no. 31);
    - the sign of peace "if appropriate" (no. 128);
    - "If any liturgical action follows immediately, the rites of dismissal are omitted" (no. 146).
  - It does not contain Appendix II.
- **Roman Missal, Appendix II, Rite for the Blessing and Sprinkling of Water**, read in a reproduction only. The copy is
  musicasacra.com's PDF of the 2011 English Missal pages 1453–1456. It is a secondary copy of unknown provenance, not
  the published Missal.
  - No. 1: "If this rite is celebrated during Mass, it takes the place of the usual Penitential Act."
  - No. 6: "Then, when it is prescribed, the hymn Gloria in excelsis … is sung or said."
  - Result: the Kyrie moment now says the Missal's rite goes on to the Gloria, when prescribed, and does not mention
    the Kyrie (Appendix II, no. 6). Review item 4.21 stays open and records that the source was a reproduction.
- **Ordinario de la Misa** (Diocese of Fort Wayne-South Bend PDF, read 2026-12-19).
  - Title as printed: "Ordinario de la Misa · Respuestas y textos para participar".
  - Two pages, US Letter.
  - Notice: "Misal Romano, tercera edición © 2014 United States Conference of Catholic Bishops – Conferencia Episcopal
    Mexicana."
  - Result: the registry title is correct. The guide is marked `lang="es"`, linked and never copied (item 10.37).

## Mobile findings before changes (390 × 844, the Phase 2 build)

- The page was 9,670px long: 8,723px of page and the 947px site footer.
- The first section (First Time) began at 1,055px.
- Follow the Mass began at 2,774px.
- The first moment was at 3,563px.
- The six ways in took 346px: six cards with descriptions.
- The two printable guides took 747px between them. That is more than the seven topic cards above them (590px).
- Follow's two introductory paragraphs and its step-by-step card took about 480px before the tabs.
- Each stacked link card took 77px. The moment card took 452px.
- A part's page had no posture or "what do I do now" near the top. The link into the guided Order was at 2,902px.

## Measurements at 390 × 844, before and after

The same script (`measure.mjs` in the session scratchpad) was run on the Phase 2 build (HEAD `6bd7b83`, exported
read-only with `git archive`) and on the Phase 3 build.

| Measure | Before | After |
|---|---|---|
| Page length (with the 947px footer) | 9,670 | 8,353 |
| Page length without the footer | 8,723 | 7,406 |
| Without JavaScript (all six groups open) | 27,717 | 26,661 |
| First actionable link (first way in) | 662 | 572 |
| First full educational topic (Your First Mass) | 1,190 | 942 |
| Follow the Mass, top | 2,774 | 2,014 |
| First moment (Arriving) | 3,563 | 2,666 |
| Spanish guide | 2,184 | 1,568 |
| Ways in | 346 | 195 |
| First Time section | 1,671 | 1,152 |
| Follow section (Before Mass open) | 2,759 | 2,607 |
| One moment card | 452 | 448 |
| /topic/mass-gloria: what to do at this moment | not on the page | 717 (strip at 619, 391px tall) |
| /topic/mass-gloria: link into the guided Order | 2,902 | 942 |
| /topic/mass-gloria length | 4,341 | 4,756 |

**The 6,000px objective.** The page is 8,353px, or 7,406px without the site-wide footer, which this phase did not change.
The remaining length is mostly two things:
- the Before Mass panel, whose four moment cards (about 1,800px) are open by default so the guided Order is usable at
  once;
- the two section art headers (Understand and Holy Communion), kept as authentic art under the visual standard.

Shortening further would mean closing the moments behind another disclosure, or removing art or descriptions. That is
the essential guidance and the content the brief says not to hide or remove, so it was not done.

## Simulated newcomer journeys (390 × 844)

- **Taps** count links and tabs.
- **Scroll** is the distance in pixels beyond the first screen to each tap target and to the destination, from wherever
  the previous step left the page.

| Journey | Before: taps, scroll | After: taps, scroll |
|---|---|---|
| Home → what to expect at a first Mass | 3, 0 | 3, 0 |
| The Holy Mass → the Consecration in the guided Order | 2, 3,470 | 2, 3,432 |
| The Holy Mass → the Spanish responses | 2, 389 | 2, 14 |
| The Holy Mass → how to receive Communion | 2, 2 | 2, 0 |
| A part's page → what to do now (the Gloria) | 1, 2,138 (via the guided Order) | 0, 0 (the strip) |
| Today → prepare for Sunday Mass | 3, 151 (Live → The Holy Mass → Prepare) | 2, 20 (Sunday → Prepare for Sunday Mass) |

The Consecration is the 28th moment, so reaching it still means scrolling through the Liturgy of the Eucharist panel.
The `/mass#mass-consecration` link and each part page's strip go there directly.

## Browser validation (Phase 3 build, headless Chrome through the DevTools protocol)

- **JavaScript on: 853 of 853 checks passed.**
  - `/mass` at 320, 375, 390, 430, 768, 1024, 1280 and 1440, in light and dark:
    - no horizontal overflow;
    - the six ways in, First Time and Follow first;
    - one panel at a time, so no duplicate panels;
    - both compact guides with their bookmarks, and the Spanish title marked;
    - nine destinations, with Mass current;
    - every tap target at least 44px;
    - no console errors.
  - The 41 part pages at 390 and 1280 (light) and 320 (dark):
    - one strip, immediately after the short answer, with part n of 41;
    - Posture or Gesture, You, When and Response;
    - a link of 44px or more;
    - no icons, no overflow, no errors.
  - From each of the 41 strips into `/mass#slug`: the right group opens and the moment has focus. Back returns to the
    part's page (checked for 5 of the 41).
  - Keyboard: Tab from the strip reaches its link, with a visible focus indicator.
  - Moment card: "Why it matters" opens, and the link follows below it.
  - Enlarged text (200% at 390 and 1024, 150% at 390, 125% at 320) on `/mass`, two part pages and First Time at Mass:
    no overflow.
  - Cross-links shown: Today › Sunday, Pray › The Eucharist, OCIA › Mass & Sacramental Preparation, Find a Parish.
  - Regressions at 390 and 1280: Warfare, capital sins, Defend, OCIA, Today, Learn, Live, Parishes, the Mass alias and
    two Mass topics.
- **JavaScript off: 757 of 757 checks passed.** The same `/mass`, strip and cross-link checks ran at 320, 390, 768 and
  1440. Every group and all 41 moments are visible, and each strip's link lands on its moment.
- **Phase 2 suites, run again on the Phase 3 build: 309 of 309 and 15 of 15 passed.**

## Decisions made with conservative wording

- **The registry order is unchanged.** The Eucharistic Prayer overview still sits after the Sanctus in `massOrder`. It
  now says the prayer has already begun with the Preface dialogue and includes the Sanctus. The strip marks it as "the
  whole prayer, from the Preface dialogue to the Amen", and each element as "one element of the one prayer".
- **Accommodation for those who cannot come forward** ("receive in the way you can … ask an usher or the parish") is
  practical advice, not a norm.
  - It is worded that way and is under review (items 4.22 and 4.25).
- **The blessing in the Communion line** is described as a local custom, not part of the Order of Mass and not found
  everywhere.
- **Parishes already linked First Time at Mass** ("Your first Mass", Before you go), so that link was kept unchanged.

## Phase 4: final acceptance (2026-12-19)

### Sources: what was read, and how

| Source | Classification | How, and what it showed |
|---|---|---|
| Code of Canon Law, canons 916, 917, 919 §1–3, 921 §1–3 | Directly inspected | vatican.va (`cic_lib4-cann879-958_en.html`), read by the assistant in Chrome, not through a fetching agent. The app's paraphrases match: 916 (grave sin, its one exception and perfect contrition), 917 (a second time only within a celebration one takes part in, without prejudice to 921 §2), 919 §1 (an hour, except water and medicine) and §3 (the elderly, the infirm and those who care for them), 921 (Viaticum). |
| Redemptionis Sacramentum 90–92; GIRM 365 | Directly inspected (Phase 3) | Not reread in Phase 4. |
| GIRM (USCCB edition), other paragraphs cited | Existing citation, not reverified in Phase 4 | Read in Phase 2 (`## Sources read`). |
| Roman Missal, Appendix II (Rite for the Blessing and Sprinkling of Water) | Secondary reproduction (two) | Phase 3: a musicasacra.com copy of the 2011 Missal's pages. Phase 4: a diocesan worship-office copy (rcan.org, "Easter Time Introductory Rites"), read from the file itself: the rite "takes the place of the Penitential Act", and "Then, when it is prescribed, the hymn Gloria in excelsis … is sung or said". Neither mentions the Kyrie. The published Missal was not inspected, so item 4.21 stays open. |
| ICEL, *Publication Policies* (effective 1995, amended 2008, 2010, 2013) | Directly inspected | icelweb.org/PubPolicy.PDF, read from the file. Permission is required for reproduction "whatever the means". The appendix on the Internet allows promulgated texts on a non-commercial site without written permission, on conditions: no fee, the acknowledgment on the first and last pages, the texts exactly, no implied endorsement; ICEL may end or change it. This is policy, not permission; item 10.1 stays open. |
| ICEL copyright pages (icelweb.org/copyright.htm, copyrightICEL.htm) | Agent-reported | A summary of the same booklet and a list of works; the agent could not read the PDF, which was then read directly (above). |
| USCCB newsletter 2019-05 (PDF) | Unresolved | The browser's PDF viewer exposed no text; not used. |
| Catechism (CCC 1322–1419 and others cited) | Existing citation, not reverified in Phase 4 | Read in Phase 2. |
| Sacrosanctum Concilium 56, Dei Verbum 21 | Existing citation, not reverified in Phase 4 | As cited on /topic/what-happens-at-mass. |
| USCCB Guidelines for the Reception of Communion | Existing citation, not reverified in Phase 4 | As cited on /topic/non-catholics-at-mass and First Time at Mass. |

Reading a source is AI-assisted verification. It is not a qualified, human or ecclesiastical review, and no review item
was changed to "approved".

### Consistency audit (53 Mass topics, 41 moments)

Method: every sentence of the summaries, explanations and `atMass` fields of the 53 Mass topics, with What is the
Eucharist?, The Real Presence, Who can receive Communion? and Eucharistic Adoration, was searched for each focus area
(postures and kneeling, the Gloria and the Creed, "every Mass" and "always", the Kyrie and the sprinkling rite, where
the Eucharistic Prayer begins, the fast, Communion in the hand and on the tongue, customs, sacrifice, Real Presence,
Word and Eucharist) and the results read side by side with `/mass`'s introduction.

Consistent across the pages: the purpose of the Mass (thanksgiving, the one sacrifice made present and not repeated,
CCC 1366–1367), the Real Presence, the Word and the Eucharist as one act of worship (SC 56), the Eucharistic Prayer as
one prayer from the dialogue to the Amen, its elements in varying order, the U.S. kneeling norms and their
accommodations, Communion standing as the norm with kneeling permitted (RS 90–91), the fast and its exceptions (canon
919), customs marked as customs (the blessing in the Communion line, holy water at the door, striking the breast at
"Lord, I am not worthy", the recessional).

Three corrections, each the smallest change:

1. **/topic/mass-postures, short answer:** "kneel during the Eucharistic Prayer" became "kneel for the Eucharistic
   Prayer from after the Holy, Holy, Holy to its Amen". The page's own explanation, the guided Order and the Sanctus,
   Eucharistic Prayer and Great Amen pages all put the kneeling after the Sanctus (GIRM 43).
2. **/topic/mass-responses:** the people's prayers listed "the Gloria, the Creed" without qualification; now "the Gloria
   and the Creed on the days they are prescribed" (GIRM 53, 68), as the moments and How the Mass changes say.
3. **/topic/mass-sanctus:** the posture sentence said "at the consecration … after the consecration" around the
   profound bow; now said once, as on the Consecration and Eucharistic Prayer pages (GIRM 43).

Checked and left unchanged: "the Gloria on most Sundays" (What happens at Mass) is accurate (no Gloria in Advent and
Lent); the second reading "on Sundays and solemnities" is accurate; the Eucharistic Prayer overview's position after the
Sanctus in the step-by-step order is explained on the page (Phase 3 decision).

### Permissions audit

- **No new official text.** The moment index lists the existing 41 part titles. No responses were added to the guided
  Order, the strips or the index. There is no consolidated people's missal, and no existing quotation was expanded:
  `npm run check:mass` still tests the 28 phrases.
- **Unchanged and still documented:**
  - the three titles that are a text's opening words, and the one rite name (10.37);
  - the four longer quotations (10.1);
  - the Spanish guide, still link-only (`lang="es"`);
  - art attribution, which `npm run check:art` checks.
- **The footer** carries the ICEL acknowledgment on every page. The 2013 booklet names the corporation differently;
  that is recorded for the reviewer in 10.1.
- **No gate was cleared.**

### Search regression audit

78 queries were compared between the Phase 2 commit (6bd7b83) and the Phase 4 tree, by their top three results:
- the Mass queries;
- beliefs, Scripture, the sacraments, prayer, Spiritual Warfare and the moral life;
- OCIA, apologetics, the saints and parishes;
- spiritual journeys and advanced studies.

72 were unchanged. The six that changed are the intended Phase 3 changes:
- "mass" and "the mass" now go to `/mass` first (navigational intent; the Mass entry's exact-name preference);
- "mass in spanish" and "spanish mass" keep Finding a parish first (navigational: finding a Mass in Spanish), now
  followed by the Spanish guide;
- "misa en español" now returns only the Spanish guide, without two spurious part pages;
- "returning to the church" keeps its topic first, with First Time at Mass second.

No regression was found and no search change was made.

### Direct moment navigation and the first-time journey

- **"Go to a moment"** is a closed `<details>` at the start of Follow the Mass. Inside it is a
  `<nav aria-label="Moments of the Mass">` with the 41 moments, numbered and grouped by liturgical section and by the
  three parts of the Liturgy of the Eucharist.
  - It is built from `massGuide`: no new registry and no new wording.
  - Each link is the moment's own anchor (`#mass-consecration`), so the Chooser's existing `followHash` opens the group
    and moves focus to the moment. Without JavaScript every group is open and the browser follows the anchor.
  - One small addition to `components/chooser.tsx`: a click on a link to the anchor already in the address now follows
    it too. The browser fires no `hashchange` in that case, for example after a different group was chosen by hand.
- **The Home card's "First time at Mass" chip** now goes to `/topic/first-time-at-mass` itself, not to the `/mass`
  section that lists it. The `#first-time` section and its anchor are unchanged.

### Measurements at 390 × 844 (Phase 2 commit 6bd7b83, Phase 3 commit 7644174, Phase 4 working tree)

Each build was made read-only from its commit (`git archive`) and measured with the same script.

| /mass | Phase 2 | Phase 3 | Phase 4 |
|---|---|---|---|
| Total height | 9,670 | 8,353 | 8,419 |
| Without the footer | 8,723 | 7,406 | 7,472 |
| First actionable item (ways in) | 662 | 572 | 572 |
| First full topic link | 1,190 | 942 | 942 |
| Follow the Mass | 2,774 | 2,014 | 2,014 |
| Go to a moment | — | — | 2,438 |
| First moment | 3,563 | 2,666 | 2,732 |
| Without JavaScript | 27,717 | 26,661 | 26,727 |
| /topic/mass-gloria: the strip / its posture | none | 619 / 717 | 619 / 717 |

The index adds 66px when closed. The part pages are unchanged.

| Journey (taps / extra scroll px) | Phase 2 | Phase 3 | Phase 4 |
|---|---|---|---|
| Home → First Time at Mass, by the Mass tab and its row | 2 / 474 | 2 / 226 | 2 / 226 |
| Home → First Time at Mass, by the Mass tab and the section anchor (the route reported in Phases 2–3) | 3 / 0 | 3 / 0 | 3 / 0 |
| Home → First Time at Mass, by the first link to it on Home ("Attend Mass") | 1 / 2,823 | 1 / 2,823 | 1 / 2,823 |
| Home → the guided Order (the Home card's Follow the Mass) | 1 / 4,071 | 1 / 4,071 | 1 / 4,071 |
| /mass → the Consecration, by the group tabs | 2 / 3,530 | 2 / 3,492 | 2 / 3,558 |
| /mass → the Consecration, by Go to a moment | — | — | 3 / 1,158, focused |
| /mass → the Spanish responses | 2 / 437 | 2 / 62 | 2 / 62 |
| /mass → how to receive Communion | 2 / 50 | 2 / 0 | 2 / 0 |
| Gloria page → what to do there | strip absent | 0 / 0 | 0 / 0 |
| Today → Sunday preparation | 3 / 151 (Phase 2 report) | 2 / 339 | 2 / 339 |
| Gloria page → the guided Order → Back | 2 / 2,186 | 2 / 226 | 2 / 226; Back restores the scroll position |

Notes on these numbers:
- **Two taps from Home to First Time at Mass already existed in Phase 3:** the Mass tab, then the First Time at Mass
  row, 226px down. The Phase 3 report counted 3 taps because it measured the route through the `#first-time` section
  anchor. Phase 4 adds no clutter to Home. The Home card's chip now leads to the guidance itself, but on a phone the
  card sits about 4,700px down.
- **The Consecration by the index** takes one tap more than the tabs, with about a third of the scrolling
  (1,158px against 3,558px), and focus lands on the moment.
- **The Phase 2 Gloria journey** went through the "More about" link, because Phase 2 had no strip.
- **These are simulated journeys, not research with people.**

### Permanent browser checks (`npm run check:browser`)

- **One new file,** `scripts/checks/browser.mjs`. It holds the driver and the checks in one readable file: a separate
  driver module would have no other user. It is registered in `package.json` apart from `npm run check` and documented
  in the README, under "Browser checks".
- **It reuses the scratch suites of earlier phases,** rewritten against the app's own data (`massSections`,
  `massGuide`) instead of copied lists:
  - the Phase 2 navigation and group checks;
  - the Phase 3 strip, journey, enlarged-text and no-JavaScript checks;
  - the Warfare Phase 8B virtue-chooser and keyboard checks;
  - the no-JavaScript maintenance suite for OCIA, Defend and the shared Chooser.
- **New in Phase 4:**
  - the moment index (all 41 links at 390 and 1280; keyboard; Back, Forward, reload and direct links; the same link
    after choosing another group; 200% text);
  - the first-time journey from Home;
  - the shared pages at eight widths in light and dark (landmarks, one h1, unique ids, `lang`, console and hydration
    errors);
  - 200% text on the shared pages;
  - focus rings reached by Tab;
  - cross-page anchors;
  - the Skip to content link.
- **Result on the Phase 4 build: 1,392 of 1,392 checks passed, in 10 suites:**

  | Suite | Checks |
  |---|---|
  | Navigation | 112 |
  | Mass page | 183 |
  | Moment index | 100 |
  | Mass part pages | 375 |
  | First-time journey | 11 |
  | Spiritual Warfare | 50 |
  | Defend and OCIA | 26 |
  | Shared pages | 375 |
  | No-JavaScript Mass | 126 |
  | No-JavaScript experiences | 34 |

- **It also reports what passing checks do not show:**
  - **inert controls without JavaScript:** the 6 Mass group buttons, the 7 Warfare sin buttons, the 5 OCIA milestone
    buttons and the 9 Defend comparison buttons stay visible but do nothing, while all their content is shown;
  - **two older defects, recorded as "known, deferred",** never counted as passes and checked on every run:
    - `/learn` gives the id `understand-title` to both its section heading and the map's h4, and
      `/learn/faith-journeys` links to it;
    - `/start` at 768px with 200% text has a video card (MediaCard) running a few pixels past the edge.
    - (Both were corrected on 2026-12-19 in final stabilization and are now ordinary checks; see
      `docs/evidence/final-stabilization.md`.)
- **Still manual:**
  - screen readers (none was used);
  - switch access;
  - colour independence beyond the checked focus rings and current-page markers;
  - real phones;
  - the quality of art alt text (only its presence is checked).

### Accessibility (automated and scripted only)

- **Covered:**
  - widths 320, 375, 390, 430, 768, 1024, 1280 and 1440, in light and dark, with text at 200%;
  - one h1 and one main, header and footer, `lang="en"` and the Spanish `lang="es"`;
  - unique ids;
  - targets of at least 44px on /mass and the navigation;
  - no horizontal overflow;
  - focus rings reached by the keyboard, with focus moving to the chosen moment;
  - the native disclosure;
  - alt attributes on the part pages' images.
- **Not used:** no screen reader or other assistive technology. Items 12.24 and 12.25 stay open.

### Decisions kept

- **App-wide canonical metadata stays deferred.** `/category/mass` remains a no-index alias without a canonical link,
  because the app sets no `metadataBase`.
- **No search change:** the audit found no regression.
- **The two older defects** found by the browser checks are recorded for the owner, not fixed in passing: the `/learn`
  duplicate id involves an existing anchor, and the `/start` card is OCIA, which is not reopened.
