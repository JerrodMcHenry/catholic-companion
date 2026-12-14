# NE4A Batch A1: Salvation History: the overview and eras 1–2 (2026-12-13)

Baseline: the committed `67cbcdc` (the NE4A plan). I confirmed it before starting: a clean tree, `main` level with
`origin/main`, and nothing staged. The plan document was committed. Its code is identical to `f818a40` (NE3 Batch 9). The
baseline export was saved before any change.

Everything added is *Draft*. Nothing here has had qualified, human or ecclesiastical review. Matching a text against
its source is not review, and neither are the automated checks.

## 1. Scope

**Built, as authorized:**
- the content architecture;
- the overview page;
- Era 1, "In the Beginning" (Genesis 1–11);
- Era 2, "Abraham and the Patriarchs" (Genesis 12–50);
- the Learn entry point;
- the link from the `salvation-history` topic;
- search and bookmarks;
- checks;
- the two D12 housekeeping items.

**Not built:**
- eras 3–12, A2, NE4B–E, NE5 and NE6;
- no navigation tab, and no change to Today;
- no dependency, account or backend.

The seven destinations are unchanged; the new pages sit under Learn (`/learn/*` already maps to it).

The twelve eras carry the approved titles. Era 8 is "Exile and Restoration" and era 12 is "The Fulfillment of God's
Plan". The other ten eras appear on the overview as **"In preparation"**: an era number, a title and one line in a
dashed box. They have no page, no link, no search entry and no bookmark. `check:salvation-history` verifies this in the
source and in every built page.

## 2. Architecture and routes

| Piece | File | Notes |
|---|---|---|
| Content and types | `content/salvation-history.ts` | `Era = PublishedEra \| FutureEra`; overview text; the covenant thread; helpers `findEra`, `eraNeighbors`, `eraHref`, `plainText` |
| Overview | `app/learn/salvation-history/page.tsx` | Introduction, the twelve eras, how to read the story, the thread of the covenants, related topics, Draft note |
| Era page | `app/learn/salvation-history/[era]/page.tsx` | `dynamicParams = false`; static pages only for published eras |
| Inline links | `components/linked-text.tsx` | Renders `[text](/path#anchor)` in prose as site links; every one is checked |
| Learn card | `app/learn/page.tsx` | "The Story of Salvation" in "Understand the Catholic Faith", linking the overview and the published eras |
| Topic link | `app/topic/[slug]/page.tsx` | A card on `/topic/salvation-history` only (`salvationHistoryTopics`) |
| Bookmarks | `content/index.ts` | `page:salvation-history`, `page:salvation-history-in-the-beginning`, `page:salvation-history-abraham-and-the-patriarchs` |
| Search | `content/search-entries.ts` | Three entries, labelled "Guide" and "Salvation History · Era N", all `avoid-in-crisis` |
| Checks | `scripts/checks/salvation-history.mjs`, `scripts/checks/navigation.mjs`, `package.json` | New suite `check:salvation-history`, added to `npm run check` |

**New routes:**
- `/learn/salvation-history`;
- `/learn/salvation-history/in-the-beginning`;
- `/learn/salvation-history/abraham-and-the-patriarchs`.

Section anchors are explicit, stable ids. They are not derived from titles, so a reworded heading will not break a link.

**Departures from the plan (§15), all simplifications:**
- No `span` reliability enum, separate `evidence[]` list, or `objectives`. The refinement asked for the distinctions in
  prose, not twelve mechanical labels, so each era has one `when` line, and boxed notes where they help: "Genesis among
  its neighbors", "How to read Genesis 1–11" and "What history can say".
- `leadsTo` became three plain lists: New Testament, Christian tradition and Jewish tradition. This keeps explicit New
  Testament interpretation visibly apart from typology.
- The section anchors differ slightly from those the plan proposed. For example `#image-of-god` replaces
  `#humanity-in-gods-image`, and the A1 eras have more sections than the plan's six or seven.

**Era page order:**
1. Content note, then "When".
2. A chip menu of the sections.
3. The narrative sections.
4. "People in this era", linking to sections.
5. "Read it in the Bible".
6. "How the story continues", with New Testament, Christian tradition and Jewish tradition kept separate.
7. "Go deeper": topics, Advanced Studies lessons, resources.
8. Draft note.
9. Previous and next.

The page tells the story first (narrative → setting → New Testament → Catholic significance → link to the topic), and
academic detail stays in the boxed notes.

**Previous and next:**
- Era 1: back to the overview; next, Era 2.
- Era 2: previous, Era 1; next, "Next era, in preparation: Passover and the Exodus", shown unlinked.

## 3. Genesis coverage

**Era 1 (seven sections):**
- creation and its goodness (CCC 289, 299, 337);
- the image of God (CCC 357, 362, 2335);
- Adam and Eve, and communion with God (CCC 54, 375–376, 396), including freedom and the tree;
- the Fall (CCC 388, 390, 400, 410–411);
- Cain and Abel, and the spread of sin (CCC 2259; the genealogies of Genesis 4–5);
- Noah, the Flood and the covenant with the rainbow (CCC 56, 58), and the misuse of Genesis 9;
- the nations and Babel (CCC 57), ending with Terah, Abram and Sarai as the transition to Abraham.

The two notes explain revelation, literary genre, theological truth and historical questions together. Genesis's
neighbors are presented as context, not as disproof. *Humani Generis* 38 and CCC 337, 366, 390 and 404 state what is
taught and what is not required. No age of the earth is given, and there is no science debate: that is linked to
`creation#creation-and-science`, `creation-and-evolution#what-is-settled-and-what-is-open` and
`original-sin#settled-teaching-and-open-questions`.

**Era 2 (fourteen sections):**
- the call (CCC 145, 2570);
- Abraham and Sarah, including the two wife-sister episodes and Machpelah;
- Melchizedek (CCC 58, 1333, 1544);
- the covenant (Genesis 15 and 17; CCC 706, 1150), with Paul and James both reading Genesis 15:6;
- Hagar and Ishmael (Galatians 4 labelled allegory; Qur'an 2:127; *Nostra Aetate* 3);
- Mamre and Abraham's prayer for Sodom (CCC 2571; Ezekiel 16:49);
- the binding of Isaac (CCC 2572; Leviticus 18:21, Deuteronomy 12:31, Jeremiah 7:31; Megillah 31a; Irenaeus);
- Rebekah;
- Jacob and Esau;
- Jacob's encounters with God (Bethel and Peniel; John 1:51);
- Leah and Rachel, with Bilhah and Zilpah;
- the sons of Jacob (Dinah; Judah and Tamar);
- Joseph, his forgiveness of his brothers, and Genesis 47:13–26;
- the family of Israel in Egypt, the transition to Exodus, and "What history can say".

**Figures:** Era 1 introduces 7 entries and Era 2 introduces 16, inside the eras, each linking to its section. There are
no biography pages. No dialogue, motive or detail is invented; where the text is silent, the page says so (for example,
that Dinah is given no words, and that Bilhah and Zilpah's consent is never recorded).

**Women:** the page gives real attention to Eve, Sarah (her laughter, her danger, the promise depending on her), Hagar
(she names God), Rebekah ("I will go", the oracle, the deception), Leah ("God saw"), Rachel, Bilhah and Zilpah, Dinah
and Tamar.

## 4. The distinctions, carried in prose

- **Dates.** There are no calendar dates for Genesis 1–11 or the patriarchs; each era's "When" line says why. The only
  dates are for documents (Humani Generis, 1950) and a scholarly debate (the "1970s"; "second millennium BC" for the
  Nuzi and Mari tablets). The check rejects any BC number or "years ago" in the narrated eras.
- **Narrated time and composition.** The overview's "When a story is set, and when it was written"; Era 1's "How the
  text was written" (Moses in tradition, sources in scholarship, CCC 289); Era 2's "What history can say".
- **Doctrine, tradition and scholarship.**
  - Church teaching is attributed to the Catechism or a named document.
  - Christian readings are under "In Christian tradition", introduced as later readings not stated in the passages; the
    Babel and Pentecost pairing says Acts does not mention Babel.
  - Scholarship is attributed to a named scholar.
- **Typology:** Genesis 3:15 (the Protoevangelium, the new Eve "as many Fathers and Doctors" read it); the ark as the
  Church (CCC 845) and the Flood as Baptism (CCC 1219); Isaac and the wood (Irenaeus); Melchizedek's bread and wine
  (CCC 1333); Mamre (CCC 2571); Babel and Pentecost (Gregory of Nazianzus).
- **Explicit New Testament readings:** Matthew 19:4–6; Romans 5:14; 1 Corinthians 15:22, 45; 2 Corinthians 5:17;
  John 1:1; 1 Peter 3:20–21; Hebrews 11; Matthew 1:1; Luke 1:55, 73; Romans 4; Galatians 3:8; James 2:21–23; John 8:56;
  Matthew 22:32; Acts 7; Hebrews 5–7; Galatians 4:21–31 ("allegory", Paul's word).
- **Archaeology.** No proof is claimed. "Archaeology has not proved or disproved particular events in their lives"; "we
  do not know whether Abraham existed" is attributed to Hendel; the Church has not tied faith to any one reconstruction.
  The PBC is described only through *Humani Generis* and is never presented as defined doctrine.

## 5. Sources and verification (opened and read, 2026-12-13 unless noted)

**Catechism.** Paragraph text read from the official Vatican pages:
- 54–62, 64, 72, 121–123, 128–130, 145–147;
- 289, 299, 337, 357, 362, 366, 375–376, 388–391, 396, 400–401, 404, 410–411;
- 706, 839, 845, 1094, 1150, 1219, 1333, 1544, 1935, 2259, 2335, 2414, 2569–2572.

Every quoted phrase was matched. Two drafting errors were caught and corrected:
- CCC 2571 says "the true Son of the promise", not "another son of the promise".
- CCC 2572 says the Father "will not spare", not "did not spare".

**Church documents:**
- *Dei Verbum* 12;
- *Humani Generis* 36–38 (38: "pertain to history in a true sense", "simple and metaphorical language");
- *Verbum Domini* 42;
- *Nostra Aetate* 3–4;
- PBC 1993, preface: "not an organ of the teaching office". Used only to weigh authority; the page does not cite it.

**Scripture.** Every King James quotation was matched word for word in the Project Gutenberg KJV text (public domain)
or through bible-api.com: Genesis 2:23, 3:9, 3:20, 4:9, 6:11, 9:13, 12:3, 15:6, 16:13, 17:16, 21:6, 22:8, 24:58, 28:16,
32:28, 38:26, 49:10; Exodus 1:8; Psalm 110:4; Ezekiel 16:49; Hosea 6:7; Matthew 22:32; Romans 5:14.

Short phrases such as "walked with God" (Genesis 5:24) were also matched. No NABRE wording is reproduced. Bible links
use the existing `bible()` helper (bible.usccb.org) with Genesis chapter slugs of the verified pattern.

**Fathers (New Advent):**
- Irenaeus, *Against Heresies* 4.5.4 (Isaac and the wood);
- Gregory of Nazianzus, *Oration* 41.16 (Babel and Pentecost; section number confirmed).

**Scholarship:**
- **Christine Hayes, Yale RLST 145.** Transcripts read:
  - lecture 3: *Enuma Elish*, Marduk making humans so that the gods may rest, Nahum Sarna;
  - lecture 4: Atrahasis, the gods kept from sleep by human noise; Gilgamesh XI; the Sumerian flood story;
  - lecture 5: Babel and Babylon, the ziggurat; Albright;
  - lecture 6: Nuzi (adoption of a slave; a barren wife's maidservant), Mari, and Thompson and Van Seters on customs
    lasting into the first millennium. The transcript spells "Jon"; the scholar is John Van Seters.
- **Bible Odyssey (Society of Biblical Literature):**
  - Ronald Hendel, "Abraham": we do not know whether Abraham existed; old memories of Haran and El.
  - Mark E. Biddle, "The Curse of Ham": Noah curses Canaan; the proslavery reading is a misreading.

**Jewish sources (Sefaria API, text read):**
- Genesis Rabbah 38:13 (The Sefaria Midrash Rabbah, CC-BY);
- Pirkei Avot 5:3 (Kulp, CC-BY);
- Megillah 31a (Davidson, CC-BY-NC): Genesis 22 read on the second day of Rosh Hashanah "to mention the merit of the
  binding of Isaac";
- Sanhedrin 56a (Davidson, CC-BY-NC).

Sefaria's web pages refuse automated requests (403), so the links follow the format of existing registry entries, and
the API confirmed that each reference exists.

**Qur'an 2:127** (Saheeh International, through api.alquran.cloud): Abraham and Ishmael raising the foundations of the
House.

**Not verified:**
- Ascension's Great Adventure pages returned identical generic pages, so they are not used.
- Bible Odyssey's "abraham-and-sarah" page is a 404.
- EWTN's copy of PBC 1993 is "Not Found".

**Resources added (10, now 2,044):**
- `yale-rlst145-lecture-5`, `yale-rlst145-lecture-6`;
- `bibleodyssey-hendel-abraham`, `bibleodyssey-curse-of-ham`;
- `irenaeus-against-heresies-4-5`, `gregory-nazianzen-oration-41`;
- `sefaria-genesis-rabbah-38-13`, `sefaria-pirkei-avot-5-3`, `sefaria-megillah-31a`, `sefaria-sanhedrin-56a`.

The Yale lectures are general resources, not `st-` ones, because the content check requires every study resource to
belong to a lesson.

**Reused:** `dei-verbum`, `humani-generis`, `pbc-jewish-people-2001`, `st-yale-ot-3`, `st-yale-ot-4`,
`ascension-bible-in-a-year`, and three Thomistic Institute and Barron videos already attached to `creation` and
`original-sin`.

## 6. Reuse and teaching connections

No topic was changed. The eras link 25 places in 14 existing topics, 17 of them to a section anchor; every link and
anchor is checked. The anchors include:
- `creation#reading-genesis`, `#creation-and-science`;
- `why-did-god-create-us#dignity`, `#to-know-and-love-god`;
- `marriage-sacrament#from-creation`;
- `original-sin#the-beginning`, `#what-genesis-teaches`, `#not-personal-guilt`, `#effects-of-the-fall`,
  `#settled-teaching-and-open-questions`;
- `creation-and-evolution#what-is-settled-and-what-is-open`;
- `mass-in-scripture#melchizedek-and-a-priest-for-ever`;
- `problem-of-evil#providence`;
- `who-is-god#abraham`;
- `salvation-history#creation-and-the-fall`, `#covenants`;
- `how-to-read-the-bible#reading-the-old-testament`.

Whole topics linked: `faith-and-works`, `catholics-and-muslims`, `forgiving-someone-who-hurt-you`, `inerrancy`.

The eras also link 4 Advanced Studies lessons: `genesis-1-11`, `covenant-and-law`, `christian-and-jewish-readings`,
`typology`. The check fails if any era paragraph shares a 12-word run (outside quotations) with a topic paragraph. It
found one coincidental phrase shared with `immaculate-conception`, which I reworded.

## 7. Judaism, Islam and non-replacement

- The overview says that "the Old Covenant has never been revoked" (CCC 121), and quotes *Nostra Aetate* 4: the Jews
  "should not be presented as rejected or accursed by God".
- Each era has a "Jewish tradition" list that presents Jewish readings in their own right, not as foils.
- Ishmael is introduced with God's promise to him and with Islam's honor for him (*Nostra Aetate* 3).
- The check rejects replacement and anti-Jewish vocabulary.

## 8. Search, bookmarks, Learn and the topic link

**Search:** three new entries. Under crisis guidance they are never offered ("I want to kill myself", "I want to die",
"my husband hits me" and "suicide" are checked).

| Query | Result |
|---|---|
| "salvation history", "story of the bible", "bible timeline" | Find the overview in the top 3 |
| "Noah", "Tower of Babel" | Find Era 1 in the top 5 |
| "Joseph in Egypt", "patriarchs", "Hagar" | Find Era 2 in the top 5 |
| "original sin", "creation", "evolution", "salvation" | Still open their topics first |
| Plain "Joseph" | Still leads to St. Joseph |

Search safety stays 75/75 and 71/71; crisis detection (`lib/crisis.ts`) is unchanged.

**Bookmarks:** the overview and both eras can be saved. In the browser, each page was saved with its own button, and
Saved listed all three with working links. Future eras cannot be saved.

**Learn:** a "Story of Salvation" card beside "The Bible & Sacred Tradition". "The Early Church & Church History" no
longer spans two columns, so the six cards make three even rows; no card or destination was removed.

**Topic:** `/topic/salvation-history` shows a card to the overview, placed with the other journey cards.

## 9. Safeguards

- Both eras open with a content note.
- Hard passages are told as Scripture tells them, with the narrative's own judgment where it gives one (Jacob condemns
  Simeon and Levi; Judah admits Tamar is more righteous). Where it does not, the page says plainly that the text reports
  without approving.
- The binding of Isaac says that child sacrifice was condemned outright by Israel's Law and prophets, that the story
  ends with God forbidding it, that "It is not an example to imitate", and that "No one should ever harm a child, or
  anyone else, believing that God asks it."
- The so-called curse of Ham is named as a historic misuse and rejected (CCC 1935, 2414).
- There is no individualized pastoral advice. Forgiveness is linked to `forgiving-someone-who-hurt-you`, with its
  existing safeguards.
- All three pages are `avoid-in-crisis`. No existing safeguard was changed.

## 10. Housekeeping (D12)

**"All 41 objections".** The Learn page now derives the count from `commonArguments`, as Home does: "All 47
objections". It is checked in the source and the build.

**The duplicate PBC 2001 resource is genuine, but was documented and deferred.** There are two entries:
- `pbc-jewish-people-2001` (`content/resources.ts`, used by `content/topics/bible.ts`);
- `st-pbc-jewish-people` (`content/resources-studies.ts`, used by two Advanced Studies lessons).

Both point to the same vatican.va URL. Removing either id would silently drop any reader's saved `resource:<id>`
bookmark, because Saved skips unknown ids and there is no alias mechanism. Safe consolidation needs a resource-alias map:
a broader change, so per D12 it is recorded in `docs/educational-vision.md` ("Deferred from NE4A Batch A1") and not
done. A1 uses `pbc-jewish-people-2001`.

## 11. Verification (against the baseline `67cbcdc`)

| Check | Result |
|---|---|
| `npx tsc --noEmit`, `npm run lint` | Clean |
| `npm test` | 111/111 |
| `npm run check` | Exit 0 |
| Within it: safety, support levels, privacy | 75/75 and 71/71; 18/18; 7/7; held recordings, none found |
| Within it: saints, learning, studies | 1100; 798; 18802 |
| Within it: liturgy | 33919 (33916 when Batch 9 was recorded; this batch made no liturgy change) |
| Within it: Today, prayer, examination, Bible study, devotions, journeys | 9041; 753; 125; 6432; 489; 3137 |
| Within it: Scripture links, navigation | 4782; 13263 (554 pages, the three new routes highlighting Learn) |
| Within it: depth | 8730, including the Marian, Confession and suffering snapshots, all unchanged |
| Within it: **salvation-history (new)** | **291/291** |
| `node scripts/curriculum.mjs` | Inventory checks passed |
| `npm run build`, `npm run export:verify` | Pass; 554 pages; 17,197 internal links and 2,556 anchors checked |
| `npm run review:register` | 245 items, 19 release blockers |

**Export compared with the baseline:**
- Routes 551 → 554, none missing; element ids 8,788 → 8,862, none missing.
- Crisis-notice pages 13 → 13.
- Main content changed only on `/learn`, `/explore` (its alias), `/resources` (the new resources) and
  `/topic/salvation-history`.
- 16 new external links: the 10 resources and 6 Genesis chapters.
- The one missing internal target is a renamed CSS chunk (a build hash).

**Browser (headless Chrome, production export):**
- 63 views of 9 pages (overview, both eras, Learn, `/topic/salvation-history`, `creation`, `original-sin`, Saved,
  Search) at 7 settings: 320 and 390 wide, desktop, dark mode, and 200% text.
- No horizontal overflow; axe-core found 0 violations.
- All 29 era section and page anchors land in view.
- The bookmark flow above passed.
- Screenshots were reviewed by eye; this led to bold labels in the boxed notes and clearer wording on Hosea 6:7 and
  Eve's name.

## 12. Permissions

- **Scripture:** quoted only from the King James Version, named, or as quoted by Church documents.
- **Church documents:** short quotations from vatican.va.
- **New Advent:** Fathers' texts in the public domain.
- **Yale lecture transcripts (CC BY-NC-SA) and Bible Odyssey:** paraphrased and attributed, not quoted.
- **Sefaria:** described, not quoted. Davidson texts are CC-BY-NC.
- **Charts and timelines:** none reproduced.
- **Review:** item 10.29.

## 13. Uncertainties and review requirements

- Era 1, "How to read Genesis 1–11": the summary of *Humani Generis* 38 and its relation to later teaching is the most
  sensitive weighting (item 2.37).
- The "What history can say" note compresses a large scholarly debate into four paragraphs (item 11.46).
- The ziggurat identification, the Atrahasis summary and the Nuzi and Mari customs rest on Hayes's lectures. They are
  standard accounts, but have no second source here.
- Lot's offer, Dinah and Tamar are retold in a sentence or two each. Whether that is enough care, or too much detail, is
  for safeguarding and pastoral review (items 1.23, 8.14).
- Jewish and Muslim readers should check sections 7 and 9 (item 6.26).

New review items:
- 1.23 (priest);
- 2.37 (theologian);
- 6.26 (historian, with Jewish and Muslim readers);
- 7.18 (mental health);
- 8.14 (safeguarding);
- 10.29 (permissions);
- 11.46 (biblical scholar and archaeologist);
- 12.13 (accessibility).

No review or release requirement was closed or downgraded.

## 14. Files changed

**New:**
- `content/salvation-history.ts`
- `app/learn/salvation-history/page.tsx`
- `app/learn/salvation-history/[era]/page.tsx`
- `components/linked-text.tsx`
- `scripts/checks/salvation-history.mjs`
- `docs/evidence/ne4a-batch-a1.md`

**Modified:**
- `app/learn/page.tsx` (Learn card; objection count)
- `app/topic/[slug]/page.tsx` (topic link)
- `content/index.ts` (bookmarks)
- `content/search-entries.ts` (search)
- `content/resources.ts` (10 resources)
- `package.json` (`check:salvation-history`)
- `scripts/checks/navigation.mjs` (three routes)
- `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/ne4a-salvation-history-plan.md`
  (status note), `docs/review-packages.md`
- the regenerated `docs/review/register.csv`, `docs/review/register.md` and seven files in `docs/review/packages/`

`docs/master-curriculum.md` is unchanged: it is the topic inventory, and the eras are not topics.
