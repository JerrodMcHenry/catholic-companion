# NE3 Batch 0: structure, links, anchors and verified corrections (2026-12-12)

**Status:** approved by the owner after personal review, and committed by the owner (`ffc0ab9`). This is development
approval only: it is not qualified theological, pastoral or historical review, and not approval for public release.
The Batch 0 register items (2.24, 6.11) remain open. *(Corrected in NE3 Batch 1, 2026-12-12; this line first read
"implemented locally, awaiting the owner's review".)*
- **Scope:** Batch 0 as authorised by the owner on 2026-12-12 (`docs/ne3-standard.md`). No substantive expansion of
  doctrinal explanations; no new topics; no NE4 or NE5 work.
- **Method:** Claude made the changes. Primary sources were fetched and read by Claude's web-fetch passes, and every
  correction below quotes the fetched wording. Browser measurements were scripted on the production build in headless
  Chrome. A phone is 390×844 with the bottom bar subtracted, so one "screen" is 779px.
- **Not:** theological, historical, pastoral, safeguarding or ecclesiastical review. No review status is changed.

## 1. What changed

| # | Authorised item | Change | Where |
|---|---|---|---|
| 1 | Visibility of the foundational explanation | On 54 priority topics, the first paragraphs that state what the Church teaches and why are shown open beneath the short answer; the rest stay under "Learn more". Chosen per topic (`core`), 46–222 words (median 128). Wording unchanged | `content/types.ts` (`core`), `content/topics/*.ts`, `app/topic/[slug]/page.tsx`, `lib/explanation.ts` |
| 2 | Go deeper | Up to four Advanced Catholic Studies lessons per topic, chosen from the lessons that already name the topic (no new relationships). Labelled with level and subject. Shown on 122 topics; never on crisis-support pages | `lessonsForTopic` in `content/studies.ts`; the topic page |
| 3 | Related topics | 47 links added inside the priority clusters, chosen one by one (§3); not made reciprocal by rule | `content/topics/*.ts` |
| 4 | Stable anchors | Each labelled paragraph has an id from its label: 1,230 anchors on 248 topic pages, for example `/topic/real-presence#the-jewish-roots`. A link to a paragraph under "Learn more" opens it | `lib/explanation.ts`; `components/open-on-hash.tsx` (reused) |
| 5 | Corrections | Ten corrections and three duplicate removals, each verified against its source (§4) | `content/topics/*.ts` |
| 6 | Documentation | The approved standard and batch plan; audit status; roadmap; content log; review items 2.24 and 6.11 | `docs/ne3-standard.md` and others (§8) |

**A new check suite,** `npm run check:depth`, covers all of the above (§6).

**Not changed:**
- **Presentation unchanged** on crisis-support pages, the pastoral model pages, the Confession and sin pages (pastoral
  review comes first, Batch 8), and `what-is-the-church`. The Church page's abuse-crisis material stays where it is until
  the D5 reorganisation has had safeguarding and pastoral review.
- **Also left alone:** `salvation-history` and `fathers-on-the-eucharist`, which are a narrative and a list of
  witnesses rather than a statement of teaching.
- **Topics without `core`** keep "Learn more" exactly as before, but their paragraphs gain anchors.
- No teaching was added, expanded or removed. No route, destination, resource, recording, Save control, search entry or
  review status was removed. Today, the Prayer experience and Advanced Catholic Studies are unchanged.

## 2. Before and after

**`/topic/real-presence` on a phone:**
- **Before:** the short answer, then a closed "Learn more". Everything that explained the teaching (the eight
  paragraphs) needed a tap.
- **After:** the short answer, then three paragraphs open:
  - Christ's presence "most especially" in the Eucharist (CCC 1373);
  - the change called transubstantiation (now correctly dated);
  - the words of Jesus in John 6 and at the Last Supper.

  Then "Learn more" holds the covenant, the Jewish roots, John 6 in context, and the history of the term. "Go deeper"
  offers "The Real Presence and Transubstantiation" first.

| Cluster | Paragraphs shown open (of the explanation), and their length |
|---|---|
| God's existence | `does-god-exist` 2 of 6, 104 words; `who-is-god` 3 of 3, 121; `what-is-truth` 2 of 8, 145; `what-is-faith` 2 of 6, 95; `divine-revelation` 2 of 4, 93; `faith-and-science` 1 of 6, 52; `creation-and-evolution` 2 of 6, 137; `creation` 3 of 5, 115 |
| Trinity | `what-is-the-trinity` 4 of 4, 146; `trinity-in-scripture` 4 of 7, 195; `who-is-the-holy-spirit` 4 of 4, 119; `council-of-nicaea` 2 of 6, 161 |
| Jesus Christ | `who-is-jesus` 3 of 8, 195; `did-jesus-exist` 2 of 4, 104; `incarnation` 2 of 4, 68; `divinity-of-jesus` 2 of 6, 154; `why-did-jesus-die` 3 of 6, 130; `was-jesus-crucified` 2 of 6, 88; `resurrection` 2 of 4, 85; `what-did-jesus-teach` 2 of 11, 180 |
| Salvation and grace | `how-are-we-saved` 4 of 8, 212; `what-is-grace` 3 of 5, 152; `faith-and-works` 2 of 7, 119; `original-sin` 4 of 11, 183; `salvation-of-non-christians` 3 of 5, 183; `what-is-sin` unchanged |
| Eucharist | `what-is-the-eucharist` 3 of 5, 117; `real-presence` 3 of 8, 222; `eucharistic-adoration` 1 of 6, 71; `who-can-receive-communion` 1 of 6, 79; `fathers-on-the-eucharist` unchanged |
| Church | `did-jesus-found-a-church` 3 of 4, 170; `apostolic-succession` 2 of 5, 124; `bishops-priests-deacons` 4 of 14, 143; `what-is-the-magisterium` 3 of 5, 141; `what-does-catholic-mean` 4 of 4, 128; `what-is-the-church` unchanged |
| Papacy | `what-is-the-pope` 4 of 4, 194; `peter-the-rock` 2 of 6, 221; `papal-infallibility` 2 of 6, 143 |
| Scripture and Tradition | `what-is-sacred-tradition` 2 of 7, 148; `sola-scriptura` 2 of 6, 198; `what-is-the-bible` 2 of 6, 110; `catholic-bible-books` 1 of 7, 84; `inspiration-of-scripture` 3 of 7, 162; `how-to-read-the-bible` 2 of 5, 105; `salvation-history` unchanged |
| Mary | `who-is-mary` 3 of 7, 199; `why-honor-mary` 2 of 6, 110; `mother-of-god` 2 of 5, 122; `immaculate-conception` 3 of 9, 156; `praying-to-saints` 2 of 6, 87 |
| Mass | `mass-as-sacrifice` 2 of 9, 164; `what-happens-at-mass` 1 of 5, 46; `mass-in-scripture` 2 of 5, 112; `why-go-to-mass-on-sunday` 1 of 5, 55; `mass-consecration` 2 of 5, 127; `mass-eucharistic-prayer` 1 of 6, 62 |
| Confession; suffering | All unchanged (pastoral review first), except `why-did-jesus-die` (above) |

**How the open paragraphs were chosen:**
- Leading paragraphs only, so that no paragraph moves.
- Only paragraphs that state the teaching or its reasons.
- Not long historical evidence, detailed objections, or other traditions' views.
- At most 250 words (the check enforces it).

Where the whole explanation is short and foundational (`who-is-god`, `what-is-the-trinity`, `who-is-the-holy-spirit`,
`what-does-catholic-mean`, `what-is-the-pope`), all of it is open and there is no "Learn more".

## 3. Related topics added (47)
Appended after the existing links; existing order kept. Chosen for teaching value, not symmetry.
- **God:** `who-is-god` → `does-god-exist`, `divine-revelation`; `what-is-faith` → `does-god-exist`.
- **Trinity:**
  - `what-is-the-trinity` → `trinity-in-scripture`, `council-of-nicaea`;
  - `who-is-the-holy-spirit` → `trinity-in-scripture`;
  - `council-of-nicaea` → `who-is-the-holy-spirit`.
- **Christ:**
  - `divinity-of-jesus` → `who-is-jesus`, `incarnation`;
  - `did-jesus-exist` → `was-jesus-crucified`;
  - `who-is-jesus` → `did-jesus-exist`;
  - `resurrection` → `was-jesus-crucified`;
  - `why-did-jesus-die` → `was-jesus-crucified`, `how-are-we-saved`.
- **Salvation:**
  - `how-are-we-saved` → `original-sin`;
  - `original-sin` → `how-are-we-saved`, `what-is-grace`, `salvation-history`;
  - `what-is-grace` → `original-sin`.
- **Eucharist:**
  - `what-is-the-eucharist` and `real-presence` → `fathers-on-the-eucharist`, `eucharistic-adoration`;
  - `who-can-receive-communion` → `real-presence`.
- **Church:**
  - `what-is-the-church` → `apostolic-succession`, `what-is-the-magisterium`;
  - `what-is-the-magisterium` → `what-is-the-church`, `bishops-priests-deacons`;
  - `what-does-catholic-mean` → `did-jesus-found-a-church`, `apostolic-succession`.
- **Scripture and Tradition:**
  - `what-is-sacred-tradition` → `inspiration-of-scripture`, `catholic-bible-books`;
  - `what-is-the-bible`, `divine-revelation` and `how-to-read-the-bible` → `salvation-history`, which had no inbound
    links and now has four;
  - `catholic-bible-books` → `inspiration-of-scripture`;
  - `inspiration-of-scripture` → `catholic-bible-books`, `sola-scriptura`.
- **Mary:**
  - `why-honor-mary` → `mother-of-god`, `immaculate-conception`;
  - `mother-of-god` → `immaculate-conception`;
  - `immaculate-conception` → `why-honor-mary`.
- **Mass:**
  - `what-happens-at-mass` → `mass-as-sacrifice`, `why-go-to-mass-on-sunday`;
  - `mass-as-sacrifice` → `mass-consecration`;
  - `why-go-to-mass-on-sunday` and `mass-consecration` → `mass-as-sacrifice`.
- **Not touched:** the Confession, grief, unanswered prayer and suffering pages (the pastoral rule).

## 4. Corrections, with sources

Each item is marked:
- **[Internal]:** the audit found it as an inconsistency.
- **[External]:** verified against the source named.

As the owner instructed, an internal inconsistency was never treated as proof of which version is right: every change
rests on the external source.

| # | Topic | Before | After | Source checked, and what it says | Remaining uncertainty |
|---|---|---|---|---|---|
| 1 | `did-jesus-exist` | Tacitus: "Christus, from whom the name had its origin, suffered the extreme penalty during the reign of Tiberius" | "Christus, the founder of the name, had undergone the death penalty in the reign of Tiberius, by sentence of the procurator Pontius Pilatus" | [Internal] `was-jesus-crucified` quoted another wording, and both pages cite the same source (`tacitus-annals-15`, LacusCurtius, Loeb). [External] The LacusCurtius page (Loeb Classical Library, vol. V, 1937) reads exactly the new wording; "suffered the extreme penalty" does not appear there | **Neither wording was a mistranslation.** The old wording is the Church and Brodribb translation, against which Batch 1 checked it (content log, Batch 1). The fault was the attribution. The page now quotes the translation it cites |
| 2 | `inspiration-of-scripture` | "…is the subject of a separate topic on inerrancy…" | "…is taken up below…" | [Internal] No such topic exists. The page's own paragraphs 6–7 ("How far does inerrancy extend?", "Apparent errors and contradictions") treat it | None. The dedicated topic (D4) comes in Batch 5 and will be linked then. No link to a page that does not exist was added. A repeated search keyword was also removed |
| 3 | `real-presence` | "The Council of Trent named this change transubstantiation." | "The Church calls this change transubstantiation, a name the Council of Trent confirmed as fitting and proper (CCC 1376); the word was already in use at the Fourth Lateran Council in 1215." | [Internal] The page's own explanation 8 dates the term to 1215. [External] Lateran IV, canon 1 (Fordham Medieval Sourcebook): "the bread being changed (transsubstantiatio) by divine power into the body". Trent, Session 13 (11 October 1551), ch. 4 (Waterworth, Hanover College): "suitably and properly called Transubstantiation". CCC 1376 (vatican.va): "This change the holy Catholic Church has fittingly and properly called transubstantiation" | Whether theologians used the term before 1215 was not checked. The sentence claims only that it was "already in use" at Lateran IV, which the source supports. The page's explanation 8 is unchanged |
| 4 | `faith-and-works` | "The Declaration concerns Lutherans and Catholics; other Protestant churches are not parties to it." | "The Declaration was signed by Lutherans and Catholics in 1999. The World Methodist Council (2006) and the World Communion of Reformed Churches (2017) later formally associated themselves with it, and the Anglican Consultative Council welcomed and affirmed its substance (2016); other Protestant churches are not parties to it." | [External] Each body's act: see the rows below this table | **The Anglican act is confirmed only from Lutheran and Reformed pages:** anglicancommunion.org refused automated access (HTTP 403). The Vatican's Christian-unity pages did not state the associations. Review item 6.11 asks a historian to confirm |
| 5 | `mass-eucharistic-prayer` (two places) | "the center and summit of the Mass" | "the center and high point of the Mass" | [External] GIRM 78 (USCCB): "Now the center and high point of the entire celebration begins, namely, the Eucharistic Prayer itself" | None for the U.S. translation, which the page cites |
| 6 | `what-is-the-magisterium` | "Bishops, with priests as co-workers, are “authentic teachers” of the apostolic faith (CCC 888)." | "Bishops are “authentic teachers” of the apostolic faith, and priests are their co-workers in preaching the Gospel (CCC 888)." | [External] CCC 888 (vatican.va): "Bishops, with priests as co-workers, have as their first task 'to preach the Gospel of God to all men'…" and "they are 'authentic teachers' of the apostolic faith". The subject of "authentic teachers" is the bishops | None |
| 7 | `what-happens-at-mass` | Justin Martyr described without a citation | "(First Apology 65–67)" added | [External] New Advent: ch. 65 (the Eucharist after baptism), 66 ("not as common bread and common drink"), 67 ("on the day called Sunday") | None |
| 8 | `praying-to-saints` | "Second Maccabees describes the prophet Jeremiah, long dead, as one who prays earnestly… (2 Maccabees 15:14)" | "Second Maccabees tells of a dream, “a kind of waking vision,” in which Judas Maccabeus saw the dead high priest Onias praying for the whole Jewish community, and the prophet Jeremiah, long dead, presented as one who prays earnestly… (2 Maccabees 15:11–14)" | [External] NABRE (bible.usccb.org), verse 11: Judas "cheered them all by relating a dream, a kind of waking vision"; verse 12: Onias "praying with outstretched arms for the whole Jewish community"; verse 14: "the prophet of God, Jeremiah" | The rest of the sentence ("Protestants do not accept this book…") is unchanged. The Marian baseline (`docs/evidence/marian-snapshot.json`) was updated for this one sentence, so `check:saints` still guards every other original paragraph |
| 9 | `what-is-grace` | "…but “we are only collaborating with God who works, for his mercy has gone before us.”" | "…but, as St. Augustine wrote, “we are only collaborating with God who works, for his mercy has gone before us” (On Nature and Grace 31, quoted in CCC 2001)." | [External] CCC 2001 (vatican.va): the phrase carries footnote 51, "St. Augustine, De natura et gratia, 31: PL 44, 264" | None |
| 10 | Duplicates | `original-sin` listed Romans 5:12–21 twice, and Genesis 3:1–24 beside Genesis 3; `problem-of-evil` listed *Salvifici Doloris* twice; `confirmation` listed canon law on the Eucharist twice | Each listed once | [Internal] The duplicates also produced repeated list keys | None. Each link still appears once on its page |

**The Joint Declaration (row 4):**
- **World Methodist Council:** a Statement of Association, Seoul, 23 July 2006 (worldmethodistcouncil.org). It reads:
  "the World Methodist Council and its member churches affirm their fundamental doctrinal agreement with the teaching
  expressed in the Joint Declaration".
- **World Communion of Reformed Churches:**
  - The Executive Committee recommended association in May 2016.
  - A statement of association "was signed in Wittenberg during the 2017 General Council" (wcrc.eu).
- **Anglican Consultative Council:**
  - Lusaka, April 2016: it "welcomes and affirms the substance" of the Joint Declaration.
  - Presented at Westminster Abbey in October 2017 (lutheranworld.org, "Milestones"; wcrc.eu).
- **All five together:** the Lutheran World Federation describes "Five Christian World Communions" and lists the
  Methodist, Anglican and Reformed churches as having "expanded and affirmed" the Declaration.

**Checked and found accurate (no change):**
- **`council-of-nicaea`:** Socrates, *Ecclesiastical History* 1.8 (New Advent) reads "Five only would not receive it,
  objecting to the term homoousios". They were Eusebius of Nicomedia, Theognis, Maris, Theonas and Secundus. "Eusebius
  and Theognis" later "tendered a written declaration of their change of sentiment". Eusebius of Caesarea "had held
  aloof for a short time" before subscribing. The page's "five bishops refused… (two later accepted it)" and "hesitated"
  match.
- **`faith-and-science`:** *Communion and Stewardship* 70 (vatican.va) does warn against inserting "divine agency to
  fill in the 'gaps' in human scientific understanding". The paragraph's own context is the creation of the human soul;
  Batch 1 may add that nuance.

**Verified but carried forward,** because the change would be a teaching or pastoral one rather than a correction:
- **`why-honor-mary`:** the response that "the Church uses these titles" (Advocate, Mediatrix, Queen of Heaven) is
  supported by CCC 969. The Dicastery for the Doctrine of the Faith's *Mater Populi Fidelis* (4 November 2025) adds that
  "special prudence is required when applying the term 'Mediatrix' to Mary" (24) and that "Co-redemptrix" is "always
  inappropriate" (22). The page does not use "Co-redemptrix". The nuance belongs in Batch 7 (Mary), with review.
- **`unanswered-prayer`:** the Gethsemane nuance (Hebrews 5:7; CCC 2741) is a pastoral page. It waits for pastoral
  review (Batch 9).
- **The other "to verify" items** in the audit (§7.1) are interpretive. Each goes to the batch that owns its topic.

## 5. Go deeper: how lessons are chosen
- **Source:** the lessons' own `related` topic lists, written when the lessons were made. No new relationship was
  invented.
- **Order:**
  1. Lessons whose title shares the topic's own words ("The Real Presence and Transubstantiation" for "The Real
     Presence").
  2. Then lessons that name the topic first.
  3. Then the more introductory level.
  4. Then the curriculum's reading order.
- **At most four.** 23 topics have more than four related lessons and show the first four. Each card shows the
  lesson's level and subject.
- **Examples:**
  - `what-is-the-trinity`: The Mystery of the Trinity; Augustine's On the Trinity; Athanasius and the Cappadocians;
    Processions, Relations and Persons.
  - `faith-and-works`: three lessons on justification, then Luther and the Protestant Reformation.
- **Not on crisis-support pages** (`coping-with-grief`, for example, would otherwise have offered a lesson on
  end-of-life ethics).
- **Advanced Catholic Studies itself is unchanged.**

## 6. Verification
**Build and checks (final build, from a clean `.next`):**
- `npm run build` passed. `export:verify` passed.
- `npm run check` passed all **15** suites. The new one is `check:depth`, at 5,572/5,572. Others:
  - Safety: 75/75 and 71/71 safety searches, 18/18 support levels, 7/7 privacy.
  - Held recordings: 0 problems.
  - Saints 1,098/1,098; learning 784/784; studies 18,775/18,775; prayer 751/751.
  - Navigation 13,015/13,015.
  - Everything else unchanged and passing.
- `npm test` passed 111/111 (four new tests for labels, anchors and the split). Lint and typecheck are clean.
- **Mutation tests:** `check:depth` failed, as it should, in each of three cases:
  - `core` set on `coping-with-grief`;
  - "center and summit" reintroduced;
  - a built page linking to `/topic/real-presence#no-such-anchor`.

**Preservation** (the pre-Batch 0 build against the final build):

| Item | Before | After |
|---|---|---|
| Routes | 544 | 544 |
| Element ids | 6,155 | 7,809 (none missing; 1,230 paragraph anchors and the section ids added) |
| Internal link targets | 780 | 780 (none lost) |
| Distinct external links | 2,246 | 2,246 (none lost) |
| External link occurrences | 7,180 | 7,177 (the duplicates in row 10 removed, plus one new CCC 1376 citation link) |
| Save controls | 3,599 | 3,597 (the two duplicated document cards; each document keeps its Save) |
| Pages with a crisis notice | 13 | 13 |
| Pages whose main content changed | | 248, **all topic pages** (anchors on every topic; open text on 54) |

Today, Home, the calendar, Pray and the Rosary have byte-identical main content.

**Page length on a phone (54 topics with open text):**
- Pages are longer by 1.5 screens on average: the reasoning that was behind a tap is now on the page, and Go deeper
  adds a short section.
- The range is +0.4 screens (`mass-eucharistic-prayer`) to +2.3 (`how-are-we-saved`).
- **Examples:**
  - `real-presence`: 8.8 → 10.9 screens. "Learn more" moves from 1.0 to 2.4 screens down.
  - `what-is-the-trinity`: 4.7 → 6.5.
  - `faith-and-works`: 6.6 → 8.2.
- The short answer is unchanged and still first.

**In the browser:**
- **Reflow:** the 54 pages were loaded at five settings (270 page views): 320px; 320px at 200% text; 390px dark at 200%;
  1280px; 1024px at 200%. No horizontal overflow.
- **axe-core:** 0 violations on 84 combinations: 12 topic pages, including a profile, a crisis page and an unchanged
  page, × 7 settings. After the final ranking change, `real-presence` and `faith-and-works` were re-checked at 390px
  and at 1280px dark: 0 violations.
- **Anchors:** links into a paragraph under "Learn more" open the panel and bring the paragraph into view, below the
  header. Tested on `real-presence`, `immaculate-conception`, `salvation-history`, `peter-the-rock` and
  `how-to-go-to-confession`. A link to an open paragraph scrolls to it.
- **Screenshots** were captured before and after on a phone for `real-presence`, `what-is-the-trinity`,
  `faith-and-works`, `who-is-mary` and `what-is-the-magisterium`, plus Go deeper, an anchor, and desktop. They are in
  the session scratchpad, not the repository.

## 7. Remaining limitations
1. **The choice of open paragraphs is an editorial judgment per topic.** It moves no text and changes no wording, but
   it decides what a reader sees first as "the teaching". Review item 2.24 asks a theologian to confirm it.
2. **Anchors come from labels.** Editing a label changes its anchor. `check:depth` fails if any link in the built site
   then points at a missing anchor, so NE4 links cannot break silently. Unlabelled paragraphs (212 of 1,442) have no
   anchor.
3. **Go deeper ranking is mechanical.** It uses title words and the lessons' own lists, so a lesson can rank above a
   more central one when titles differ. Four is a fixed limit.
4. **Corrections rest on fetched sources,** not on qualified review. The Anglican act in row 4 is confirmed only from
   secondary (Lutheran and Reformed) pages.
5. **Not done in Batch 0, by instruction:**
   - Scripture notes (D2).
   - New topics (D4).
   - The abuse-crisis reorganisation (D5).
   - Orthodox perspectives (D6).
   - Any substantive expansion.
6. **Review:** every topic stays Draft. The register gains items 2.24 and 6.11 (182 items), and none is closed or
   downgraded.

## 8. Changed files
- **Code:**
  - `app/topic/[slug]/page.tsx`;
  - `lib/explanation.ts` (new) and `lib/explanation.test.ts` (new);
  - `content/types.ts` and `content/studies.ts`;
  - `scripts/checks/depth.mjs` (new);
  - `package.json`.
- **Content:** `content/topics/` (apologetics, bible, church, creation, faith-and-reason, foundations, god, history,
  jesus, mary-and-saints, mass-parts, mass, sacraments, salvation).
- **Docs:**
  - `docs/ne3-standard.md` (new), `docs/ne3-depth-audit.md` (new at Checkpoint 1, status updated), this file (new);
  - `docs/educational-vision.md`, `docs/content-log.md`, `README.md`;
  - `docs/review-packages.md`, and the regenerated `docs/review/` (register, CSV, packages 04 and 07);
  - `docs/evidence/marian-snapshot.json` (one sentence, row 8).
