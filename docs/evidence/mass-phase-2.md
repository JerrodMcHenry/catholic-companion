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
