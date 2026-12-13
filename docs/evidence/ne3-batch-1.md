# NE3 Batch 1: God and the Holy Trinity (2026-12-12)

**Status:** implemented locally; approved in principle by the owner, subject to the final source verification (§10),
which is complete and awaits the owner's approval. Nothing is staged, committed, pushed or deployed. Batch 2, NE4 and
NE5 are not started.
- **Scope (owner-approved, 2026-12-12):** `does-god-exist`, `who-is-god`, `what-is-the-trinity`, `who-is-the-holy-spirit`,
  `divine-revelation`, `trinity-in-scripture`; and an optional `note` on Scripture references (decision D2), kept minimal.
- **Method:** Claude identified the gaps, read the sources, drafted, and then ran a separate verification pass in which
  each quotation and historical claim was matched against the fetched page. Work resumed after an API interruption from
  the last verified checkpoint; nothing was restarted.
- **What this is not:** automated checks and Claude's own source-matching are **not** qualified, human or ecclesiastical
  review. Every changed topic stays *Draft*. New review items: 2.25, 2.26, 6.12, 6.13, 10.18.

## 1. Summary

| Topic | Paragraphs | Words | Shown open (words) | Scripture refs (with notes) | Catechism links | Documents | Fathers |
|---|---|---|---|---|---|---|---|
| `does-god-exist` | 6 → 11 | 517 → 1,298 | 104 → 104 | 4 → 4 (4) | 2 → 2 | 2 → 2 | 0 → 0 |
| `who-is-god` | 3 → 10 | 121 → 854 | 121 → 234 | 3 → 7 (7) | 1 → 5 | 0 → 0 | 0 → 0 |
| `what-is-the-trinity` | 4 → 12 | 146 → 1,209 | 146 → 243 | 2 → 6 (6) | 1 → 2 | 0 → 2 | 0 → 0 |
| `who-is-the-holy-spirit` | 4 → 11 | 119 → 961 | 119 → 170 | 3 → 9 (8) | 2 → 6 | 1 → 2 | 0 → 2 |
| `divine-revelation` | 4 → 8 | 155 → 625 | 93 → 168 | 2 → 5 (5) | 4 → 5 | 1 → 2 | 0 → 0 |
| `trinity-in-scripture` | 7 → 13 | 541 → 1,500 | 195 → 243 | 6 → 13 (9) | 1 → 1 | 0 → 0 | 0 → 4 |

- The short answer still comes first on every page, and the open text stays under the 250-word limit (`check:depth`).
  Everything new beyond it is under "Learn more".
- Every paragraph has a label and a stable anchor. **Every existing label and anchor is unchanged:** three labels were
  changed by mistake during drafting, caught by comparing the built site with the committed one, and restored.
- **Scripture notes:** 39 in total, on these six topics only; none on crisis-support or pastoral pages. Each was written
  one at a time. Each says what the passage means in its own setting and whether the link to the topic is explicit
  teaching, Catholic interpretation, typology or historical context. Longest: 56 words.
- **Old and New Testament:** 22 of the 44 Scripture references are Old Testament. Each Old Testament passage is read in
  its own setting first, and only then in the light of Christ.

## 2. The Scripture note (D2)

- **Type** (`content/types.ts`): `scripture?: { passage; url; note? }[]`. The field is optional, and no existing
  reference changed.
- **Display** (`app/topic/[slug]/page.tsx`): passages with a note come first, as a short list: the reference (a link
  that opens in a new tab), then the note in body text. Passages without a note keep the existing chips, unchanged. Each
  noted passage has an anchor, for example `/topic/what-is-the-trinity#scripture-matthew-28-19`, so NE4 can link to it.
- **Checks** (`check:depth`): every note is 1–70 words; notes are absent from crisis-support and pastoral pages; note
  anchors are unique on each page; each one appears exactly once in the built HTML.
- No new dependency, component or route.

## 3. Per topic

### `does-god-exist` (Defend)

**Gaps found:**
- The First Way was named but not set out.
- An "infinite regress" objection was mentioned without the distinction it needs.
- Wisdom 13 and Romans 1 were cited without their context.

**Added:**
- **The First Way, step by step:** five numbered steps, with Aquinas's own staff-and-hand example. It ends with his own
  words, "and this everyone understands to be God" (ST I q. 2 a. 3), and says plainly that this is a philosophical
  argument, not a scientific one.
- **Two kinds of series:**
  - A series in time (parents and grandparents) is distinguished from an essentially ordered series (the hand moves the
    staff here and now).
  - Aquinas held that the world's beginning in time cannot be demonstrated ("by no demonstration can it be proved", ST I
    q. 46 a. 2). His argument does not depend on it.
  - He does not claim that everything needs a cause, only that whatever is moved is moved by another.
- **What the arguments show, and what they do not:**
  - They are "preambles to the articles" of faith (q. 2 a. 2 ad 1), not the faith itself.
  - Trying to prove the Trinity by reason "derogates from faith" (q. 32 a. 1).
  - Philosophy, science and Revelation are distinguished.
- **Wisdom 13 in context:**
  - The book was written in Greek by a Jewish author, probably in Alexandria. Its date is debated: the Catholic
    Encyclopedia weighs two candidate periods in the last centuries before Christ.
  - It is an argument against nature-worship, not a treatise.
- **Romans 1 in context:**
  - The passage opens Paul's case that Gentiles and Jews alike need the Gospel (Romans 3:23).
  - It speaks of humanity as a whole, not of individuals who doubt.
- **New debate argument:**
  - The objection: "an endless chain of causes needs no first cause".
  - The answer, in two steps: q. 46 a. 2, then the distinction between the two kinds of series.
  - Hume's reply, quoted from the *Dialogues*, Part IX: the whole is "sufficiently explained in explaining the cause of
    the parts".
  - Marked as a live debate.
- **Scripture notes:** Romans 1:19–20, Wisdom 13:1–9, Acts 17:22–28 and Psalm 19:2–5.

**Audience:** written so that an atheist, agnostic or non-Christian reader can follow the reasoning without first
accepting Scripture. The objections are stated in their own terms.

**Uncertainty:** whether the arguments succeed is stated as philosophically contested. The page shows what Catholics
claim for them (CCC 31: "converging and convincing arguments", not scientific proofs).

### `who-is-god`

**Gaps found:** three short paragraphs, with no Old Testament history, no account of what "one God" excludes, and no
link between creation and human dignity.

**Added** (ten labelled paragraphs, three shown open):
- **What the Church teaches:** one God, a dogma of faith (CCC 200–202).
- **The name God gave:** Exodus 3:14 in its setting. God gives the name while acting to save (CCC 206, 214–215).
- **Why there can be only one God:** Aquinas's three reasons (ST I q. 11 a. 3). The second is that two infinitely
  perfect beings would have to differ, so one would lack something.
- **Abraham:** call, promise and covenant (Genesis 12; 15; 17). Faith as trust (CCC 59–60, 145–146).
- **Moses and the covenant:** God's self-description in Exodus 34:6, paraphrased (CCC 210–214).
- **The Shema in its setting:**
  - Deuteronomy 6:4–5 can be read in more than one way, and in its setting it calls for covenant loyalty.
  - Isaiah 45:5 states it outright, addressed to the exiles (Isaiah 48:20).
  - Scholars debate when this became an explicit denial that any other god exists. Catholics see a gradual pedagogy in
    it (CCC 53).
- **What God is like:**
  - The Lateran IV principle of analogy, quoted in CCC 43.
  - Simplicity, eternity and immutability (Aquinas, qq. 3, 9–10).
  - CCC 213: "the fullness of Being and of every perfection".
- **Creator of all, freely and out of love:**
  - CCC 293–296: love and goodness (293), wisdom and freedom, creation out of nothing.
  - Genesis 1:27, and CCC 357: "not just something, but someone".
- **God is love:** 1 John 4. CCC 221: "an eternal exchange of love".
- **For your life:** CCC 222–227, ending with St. Teresa of Jesus' line "God alone is enough" (CCC 227).

**Scripture notes:**
- Old Testament: Genesis 1:1–2:4 (its contrast with neighbouring cosmologies), Genesis 12:1–3, Exodus 3:13–15,
  Exodus 34:6–7, Deuteronomy 6:4–5, Isaiah 45:5–7.
- New Testament: 1 John 4:7–16.

**Uncertainty:** the history of Israelite monotheism is stated as debated.

### `what-is-the-trinity`

**Gaps found:**
- No account of the terms (nature, person, relation).
- None of the four classic errors was answered.
- The history was absent.

**Added** (twelve paragraphs, four open):
- **One nature, three persons:** "nature" answers *what*, "person" answers *who*.
- **What makes them distinct:** the relations (CCC 252, 254–255).
- **A mystery, not a contradiction:** the existing paragraph, labelled.
- **God is love:** Augustine, *On the Trinity* 8.10.14 (lover, beloved, love), and John 17:24. Marked as reflection on
  Revelation, not a proof.
- **Not three gods (tritheism):**
  - CCC 253.
  - Gregory of Nyssa, *On "Not Three Gods"*: one action, "communicated from the Father through the Son to the Spirit".
- **Not three roles (modalism):**
  - Tertullian on Praxeas: he "put to flight the Paraclete, and he crucified the Father".
  - The baptism of Jesus (Luke 3:21–22), and the promise of a second Advocate (John 14:16).
- **Not parts, and not a lesser God (partialism and subordinationism):**
  - Why the shamrock, water and egg analogies mislead.
  - CCC 242 and 245.
  - Augustine's own humility about his analogies (15.28.51).
- **How the teaching developed:**
  - Arius's letter (Theodoret, EH 1.4).
  - Nicaea: "consubstantial".
  - Constantinople: "the Lord and giver of life" (CCC 245).
  - Basil, Letter 236.6: ousia and hypostasis.
  - CCC 251: "had to develop her own terminology".
  - It also answers the claim that the doctrine was "invented at Nicaea".
- **Why the word person:** Augustine 5.9.10, and Aquinas ST I q. 29 a. 4.
- **One work, three persons:** CCC 258–259. Galatians 4:4–6, paraphrased.
- **For your life:**
  - Baptism and adoption (Galatians 4:5–7).
  - Prayer to the Father, through the Son, in the Spirit (Ephesians 2:18). God's indwelling (John 14:23).
  - CCC 260 and the prayer of St. Elizabeth of the Trinity.

**Analogies:** none is offered as a model. The page explains why the common ones fail, and which error each one implies.

**Scripture notes:** Matthew 28:19, 2 Corinthians 13:13, Luke 3:21–22, Galatians 4:4–7, Ephesians 2:18, John 14:16–26.

**Documents added:** Nicaea (325), Constantinople (381).

### `who-is-the-holy-spirit`

**Gaps found:**
- No Old Testament background.
- No New Testament case for personhood and divinity.
- No account of 381.
- No mention of the filioque.

**Added** (four original paragraphs, now labelled and kept open; seven new ones):
- **In the Old Testament:**
  - The spirit as God's life-giving power: Genesis 1:2, Psalm 104:30, 1 Samuel 16:13, Isaiah 11:2 and 61:1.
  - Promises: Ezekiel 36:26–27 and Joel 3:1.
  - Read in their own setting. CCC 702: "remains hidden, but it is at work".
- **Fulfilled in Jesus:** Luke 4:18–21. Acts 2:17 and 2:33.
- **A person, in the New Testament:**
  - He teaches, testifies, speaks, intercedes and can be grieved.
  - He is distinct from the Father and from the Son.
- **Truly God, in the New Testament:** Acts 5:3–4, 1 Corinthians 6:19, Matthew 28:19, 2 Corinthians 13:13.
- **The Council of Constantinople (381):**
  - The Pneumatomachi.
  - Basil, *On the Holy Spirit* 1.3 (about 375).
  - Gregory of Nazianzus, *Oration* 31.10 (380).
  - Canon 1.
  - What the creed says, and what it does not say in so many words.
- **From the Father, and the Son:**
  - The creed's original wording and the Latin addition.
  - The Orthodox objection, paraphrased from the Orthodox Church in America's catechism.
  - The complementarity of the two formulas (CCC 247–248).
  - The 2003 North American agreed statement, named only.
  - Links to the filioque lesson under Go deeper, and to the Great Schism.
- **For your life:** adoption (Romans 8:14), prayer (Romans 8:26), the gifts.

**Scripture notes:**
- New Testament: John 14:15–26, John 15:26, Acts 2:1–4, Romans 8:14–16.
- Old Testament: Genesis 1:1–2, Ezekiel 36:26–27, Joel 3:1–2, Isaiah 61:1–2.
- Acts 5:3–4 was added as a plain chip.

**Fathers added:** Basil, Gregory of Nazianzus.

**Fairness:** the Orthodox position is stated as the Orthodox state it, and an ecumenical reader is requested (6.13).

### `divine-revelation`

**Gaps found:**
- No account of natural and supernatural knowledge of God.
- No covenants.
- No account of development.

**Added** (eight paragraphs, two open):
- **Two ways of knowing God:** Dei Filius 2. CCC 36, 38 and 50.
- **Step by step, in deeds and words:**
  - Dei Verbum 2: "deeds and words having an inner unity".
  - Hebrews 1:1–2.
  - The existing paragraph, labelled.
- **Why God reveals himself:** Dei Verbum 2 (God speaks to us as friends). CCC 51–53.
- **The covenants:**
  - Noah, Abraham, Sinai, David, and the new covenant promised in Jeremiah 31 (CCC 54–64).
  - Each read first in its own setting, then as a stage leading to Christ (Luke 22:20).
- **Christ, the fullness of revelation:**
  - John 1:14, 18.
  - St. John of the Cross (CCC 65).
  - Dei Verbum 4: "we now await no further new public revelation". CCC 66.
- **Complete, but not fully explicit:** Dei Verbum 8, growth in understanding, and how development differs from addition.
- **The response of faith:** Dei Verbum 5, "the obedience of faith". CCC 143 and 160.
- **Private revelations:** the original paragraph, labelled.

**Scripture notes:** Hebrews 1:1–2, John 1:18, Genesis 9:8–17, Exodus 19:3–8, Jeremiah 31:31–34.

**Document added:** Dei Filius (Vatican I).

### `trinity-in-scripture`

**Gaps found:**
- The Old Testament appeared only through the Shema.
- The Matthew 28:19 paragraph overstated the grammar.
- There were no first- and second-century witnesses before the existing third-century ones.

**Correction** (Matthew 28:19):
- **Before:** "in the name (singular) of the Father, the Son, and the Holy Spirit (Matthew 28:19), one name for three."
- **After:** "in the name (singular in the Greek) … The Catechism reads the single name as a sign of the one God:
  Christians are baptized “not in their names,” for there is only one God (CCC 233). The grammar alone does not prove
  it, but the verse sets the Son and the Spirit beside the Father in Baptism."
- **Why:** the Greek is singular (εἰς τὸ ὄνομα, SBLGNT), but the theological reading belongs to the Catechism, not to the
  grammar.

**Added:**
- **God's Word:** Genesis 1:3, Psalm 33:6, Isaiah 55:10–11, then John 1.
- **God's Wisdom:**
  - Proverbs 8, Wisdom 7:26, Sirach 24:8 and 24:23, then Hebrews 1:3 and John 1:14.
  - The Arian reading of Proverbs 8:22, as Athanasius quotes it, and his answer (*Against the Arians* 2.1, 2.11).
- **God's Spirit:** Genesis 1:2, Psalm 104:30, 1 Samuel 16:13, Isaiah 11:2, Joel 3:1, Isaiah 63:10.
- Each of these three paragraphs says that the Old Testament texts do not themselves describe a second or third divine
  person.
- **How Christians later read these passages:**
  - Genesis 1:26 and Genesis 18.
  - Irenaeus's "hands" (*Against Heresies* 4.20.1).
  - Rashi's reading of Genesis 1:26, paraphrased.
  - CCC 237: "traces".
  - Gregory of Nazianzus, *Oration* 31.26, on the gradual revelation. Marked as later readings, not the texts' original
    sense.
- **The Shema and Jesus:**
  - 1 Corinthians 8:4–6, paraphrased.
  - The Septuagint's *kyrios heis*.
  - The NABRE note's observation, paraphrased.
  - "Not yet the language of Nicaea".
- **Second-century witnesses:**
  - Ignatius (*Magnesians* 13; *Ephesians* 7) and Justin (*First Apology* 6, 13), with the scholarly debate about Justin's
    ordering stated.
  - Irenaeus (*Against Heresies* 1.10.1).
  - Marked as historical evidence, not as later doctrine read back.

**Scripture notes:**
- On existing references: Deuteronomy 6:4, John 1:1–14.
- New: Psalm 33:6, Proverbs 8:22–31, Wisdom 7:24–27, Sirach 24:1–23, Genesis 1:26–27, Joel 3:1–2, 1 Corinthians 8:4–6.

**Fathers added:** Ignatius, Justin, Irenaeus, Gregory of Nazianzus.

**Common misunderstandings answered across the batch:**

| Misunderstanding | Where it is answered |
|---|---|
| Three gods | `what-is-the-trinity`, `trinity-in-scripture` |
| Jesus a creature | `what-is-the-trinity`: Arius and Nicaea. `trinity-in-scripture`: Proverbs 8:22 |
| Modalism | `what-is-the-trinity` |
| "Invented at Nicaea" | `what-is-the-trinity`, development; `trinity-in-scripture`, second-century witnesses |
| "The word Trinity is not in the Bible" | `trinity-in-scripture` (existing summary, kept) |

## 4. Verification

Sources were fetched and read. The fetch tool caps verbatim quotation at about 125 characters, so long quotations were
confirmed as short exact excerpts. Where the tool's model-written summary disagreed with the verbatim text, the
verbatim text was used: the tool's summary was wrong twice, on Gregory's *Oration* 31.26 and on the SEP's *per se*
series.

**Confirmed against the fetched page:**
- **Catechism** (vatican.va), paragraphs:
  - 31–43, 50–53, 56–60, 65–66
  - 200–202, 206, 210–215, 221–227
  - 233–260, 293–296, 357, 535–536
  - 683–716
- **Councils and the Magisterium:**
  - Dei Filius 2 and 4.
  - Dei Verbum 2, 4, 5, 6 and 8.
  - Nicaea (325).
  - Constantinople (381): the creed's Spirit clause and canon 1 (Tanner).
- **Aquinas** (New Advent), *Summa Theologiae* I:
  - q. 2 a. 2 ad 1, and a. 3 (the staff and hand)
  - q. 11 a. 3 (the second reason)
  - q. 29 a. 4
  - q. 32 a. 1
  - q. 46 a. 2
- **Fathers** (New Advent):
  - Ignatius, *Ephesians* 7 and 18, *Magnesians* 13.
  - Justin, *First Apology* 6 and 13.
  - Irenaeus, 1.10.1 and 4.20.1.
  - Tertullian, *Against Praxeas* 1–3. Theophilus, 2.15.
  - Arius's letter (Theodoret, EH 1.4).
  - Athanasius, Discourse I §5 and Discourse II §§1, 11.
  - Basil, *On the Holy Spirit* 1.3 and 18.45, Letter 236.6.
  - Gregory of Nazianzus, *Oration* 31.10 and 31.26.
  - Gregory of Nyssa, *On "Not Three Gods"*.
  - Augustine, *On the Trinity* 1.4.7, 5.5.6, 5.9.10, 8.10.14, 15.28.51.
- **Dates and other facts:**
  - Basil, *On the Holy Spirit*, about 375; Gregory's Theological Orations, 380 (Catholic Encyclopedia).
  - St. Elizabeth of the Trinity canonized on 16 October 2016 (vatican.va homily page).
- **Other sources:**
  - Hume, *Dialogues* IX (Project Gutenberg).
  - Rashi on Genesis 1:26 (chabad.org, Judaica Press translation).
  - The Orthodox Church in America, "Holy Spirit".
  - Catholic Encyclopedia, "Book of Wisdom".
  - SEP, "Cosmological Argument": the *per se* / *per accidens* series.
- **NABRE** (bible.usccb.org):
  - Exodus 3, Isaiah 48 and Luke 4.
  - John 1, Matthew 28, 1 Corinthians 8, 2 Corinthians 13, Galatians 4 and Romans 8, which were read before the API
    interruption.
- **Greek** (SBLGNT): Matthew 28:19 and 1 Corinthians 8:6. **Septuagint:** Deuteronomy 6:4.

**Corrected after verification:**
- **CCC 245:** "the Lord, the giver of life" → "the Lord and giver of life". The new `check:depth` assertion prevents a
  return.
- **CCC 295–296:** cited for "out of love". Love is in CCC 293, so the chip and the citation are now 293–296.
- **"No one can say 'Jesus is Lord'…":** now attributed to CCC 683, which quotes 1 Corinthians 12:3.
- **Aquinas q. 46:** "cannot be proved" → "by no demonstration can it be proved".
- **Irenaeus:** "Let us make man" → "Let Us make man".
- **Proverbs 8:22:** attributed to the Arians as Athanasius quotes them, not to Arius personally.
- **Justin:** "a lower rank" softened to "Scholars debate…".
- **Wisdom:** "shortly before the time of Christ" → "in the last centuries before Christ (its exact date is debated)".
  The Catholic Encyclopedia weighs 221–204 BC against 145–117 BC.
- **Critics' reply on endless chains:** now quoted from Hume directly. The SEP's account of it was available only as a
  model summary.

**Limitations at implementation, since resolved:** most NABRE chapters, the 2003 agreed statement and a contemporary
source for the Book of Wisdom could not be reached by automated fetch. All three were checked in the final source
verification (§10), which also made six corrections.

## 5. Permissions

The project's policy (`docs/permissions-inventory.md`; content log, development closeout): Scripture is paraphrased, not
reproduced. The USCCB no longer grants digital permission for the NABRE.

The first draft of this batch quoted NABRE text and notes in about twenty places, so they were rewritten in original
words before the batch was finished. What remains in quotation marks:
- **Phrases worded identically in the King James or Douay-Rheims:** "God is love", "In the beginning was the Word",
  "the Word was God", "The Spirit of the Lord is upon me", "in the image of God", "Let us make".
- **Phrases already in the committed text:** "I am who I am", "Hear, O Israel".
- **Single words:** "Abba", "wind", "God", "name".
- **Scripture quoted by the Catechism or Dei Verbum, attributed to them:** "the obedience of faith"; "No one can say
  'Jesus is Lord'…".

**Other modern copyrighted wording:** Rashi (the Judaica Press translation) and the Orthodox Church in America are
paraphrased with attribution.

**Quotations kept:** the Fathers and Aquinas are quoted briefly from New Advent's public-domain translations. Short
attributed quotations of the Catechism and Vatican documents remain (existing items 10.2 and 10.3).

New item 10.18 asks the copyright reviewer to spot-check the paraphrases.

## 6. Checks

All run on the final tree after a clean build.

| Check | Result |
|---|---|
| `npm run lint` | clean |
| `npm run typecheck` | clean |
| `npm test` | 111/111 |
| `npm run build` | static export, 544 HTML pages |
| `npm run export:verify` | verified: 16,666 internal links, 2,471 anchors |
| `npm run check` (15 suites) | all pass |
| `check:safety` | 75/75 and 71/71 (explanations are indexed in search) |
| `check:studies` | 18,775/18,775 |
| `check:scripture` | 3,804/3,804 |
| `check:navigation` | 13,015/13,015 |
| `check:depth` | 6,058/6,058, including the new note and Batch 1 assertions |
| `npm run review:register` | 187 items, 19 release blockers |

Two problems were found and fixed during the checks:
- **Search indexing (`check:studies`):** four new registry entries duplicated Advanced Studies resources, which broke
  "study resources are indexed by title only". The duplicates were removed and the topics now rely on the existing study
  entries, shown through Go deeper. Two study-only resources were also removed from topic lists.
- **Anchors:** the built-site comparison found three missing anchors, from the label slip in §1. They were restored.

**Preservation** (the committed build compared with the Batch 1 build, page by page):

| Measure | Before | After |
|---|---|---|
| Routes | 544 | 544 (none missing) |
| Element ids | 7,809 | 7,900 (none missing) |
| Internal link targets | 780 | 780 (none missing) |
| External links | 2,246 | 2,267 (none missing) |
| Save controls | 3,101 | 3,114 |
| Pages with a crisis notice | 13 | 13 |

- Pages whose main content changed: the six topics; `/resources` (new entries); `/start` (the Trinity chip, now
  "232–260"); `/topic/baptism` (an existing mention of Ezekiel 36:25–27 is now a link, because the app now knows
  Ezekiel).
- The seven navigation destinations, Today, Prayer and the Rosary are unchanged.

**In the browser** (headless Chrome, production export):
- **Reflow and axe-core:** 10 pages at 7 settings, 70 views. The pages: the six topics, `baptism`, an unchanged topic
  (`real-presence`), a crisis-support page (`coping-with-grief`) and a pastoral page (`what-is-prayer`). The settings:
  320px; 320px at 200% text; 390px dark at 200%; 1280px; 1024px at 200%; 390px; 1280px dark.
  - No horizontal overflow, and 0 axe-core violations, with every disclosure opened.
- **Anchors:** all 45 anchors tested land in view: every note anchor, and the last "Learn more" paragraph on each topic,
  whose panel opens.
- The browser script and the comparison script are scratch tools and are not added to the repository.

## 7. Connections

- **Existing:**
  - Go deeper is unchanged and still shows the matching lessons; on `who-is-the-holy-spirit` it includes *The Filioque
    Controversy*.
  - Related topics now include `great-schism` from `who-is-the-holy-spirit`.
  - The text links to `salvation-history`, `council-of-nicaea`, `what-is-sacred-tradition` and
    `gifts-of-the-holy-spirit`.
- **Future (documented, not built):**
  - **NE4A (Salvation History):** the covenant paragraph in `divine-revelation`, and the Abraham and Moses paragraphs.
  - **NE4E (Beliefs Through History):** the development and second-century paragraphs.
  - **NE4B (Story of Scripture):** the Wisdom 13, Proverbs 8 and Sirach 24 notes.
  - Each paragraph and note has a stable anchor to link to.
- **NE5 resource gaps:**
  - A short, verified beginner's video on the First Way.
  - An Orthodox–Catholic explanation of the filioque from both sides.
  - An introduction to Old Testament monotheism and Wisdom literature.
  - A Jewish source on the Shema suitable to link.

## 8. Before and after (representative)

**`who-is-god`, opening (before):** "Belief in one God is the foundation of the Creed. It is rooted in God's revelation to
Israel, summed up in the prayer that begins “Hear, O Israel” (Deuteronomy 6:4)."

**After:** "What the Church teaches: … The Church professes that God is one, the Creator of all things, and that this one
God is Father, Son and Holy Spirit (CCC 200–202). This is a dogma of faith." It is followed, under Learn more, by Abraham,
Moses, the Shema in its setting, God's attributes and creation.

**`what-is-the-trinity` (before):** four short paragraphs, ending "Because God is a communion of love, the Christian life
is an invitation to share in the life of the Trinity."

**After:** the same opening, then the terms explained, each error answered, the history from Arius to Constantinople,
and "For your life" (Baptism, adoption, prayer, indwelling, St. Elizabeth's prayer).

**`does-god-exist` (before):** "St. Thomas Aquinas set out five “ways,” beginning with change … Not every philosopher
accepts that an endless chain of dependent causes is impossible; see the objections below."

**After:** the same paragraph, then "The First Way, step by step" and "Two kinds of series". That paragraph explains that
Aquinas's argument concerns causes acting here and now, not a chain stretching back in time, which he held cannot be
proved to have a beginning.

**`trinity-in-scripture`, Matthew 28:19:** see §3.

## 9. Files changed

- `content/types.ts`: the optional `note`.
- `app/topic/[slug]/page.tsx`: noted passages displayed with anchors; chips unchanged.
- `content/topics/god.ts`: `who-is-god`, `what-is-the-trinity`, `trinity-in-scripture`, `who-is-the-holy-spirit`.
- `content/topics/foundations.ts`: `divine-revelation`.
- `content/topics/faith-and-reason.ts`: `does-god-exist`.
- `content/resources.ts`: nine public-domain primary sources on New Advent.
  - Ignatius, *Magnesians*.
  - Irenaeus, 1.10 and 4.20.
  - Theodoret, EH 1.
  - Athanasius, Discourse II.
  - Basil, Letter 236.
  - Aquinas, I qq. 11 and 32.
- `scripts/checks/depth.mjs`: the note checks, the Batch 1 assertions and the note-anchor build check.
- **Documents:**
  - This file.
  - `docs/content-log.md` and `docs/review-packages.md`, with `docs/review/` regenerated.
  - `docs/ne3-standard.md`, `docs/educational-vision.md`, `docs/evidence/ne3-batch-0.md` (status corrected) and
    `docs/feature-freeze.md` (update note and reconciled counts).

## 10. Final source verification (2026-12-12, owner-requested checkpoint)

Scope: the limitations in §4 only. No new features, topics or scope. Every passage below was read on the page named;
nothing is marked verified from familiarity with the text.

### Scripture

**How:** each chapter was opened in a normal browser (the owner's Chrome, through Claude in Chrome) on
bible.usccb.org, the NABRE, which is the translation the app links to. The cited verses were read with a small
read-only script that returns only the verses asked for, and the NABRE footnotes and book introductions were read the
same way. All 45 chapters listed in §4 (25 Old Testament, 20 New Testament) loaded and were read; none was inaccessible. The verse text was read for checking
only and is not reproduced in the app (§5). The USCCB links are unchanged.

**Chapters read:**
- **Old Testament:** Genesis 1 (vv. 1–3, 14–18, 26–27, and the notes on 1:1–2:3 and 1:2), 9 (8–17), 12 (1–3), 15 (18),
  17 (1–2, 7), 18 (1–3); Exodus 19 (3–8), 34 (1, 6–7); Deuteronomy 6 (4–5 and the notes on 6:4 and 6:4–5); 1 Samuel 16
  (13); Psalms 19 (2–5), 33 (6), 104 (29–30); Proverbs 8 (22–23, 27–31); Wisdom 7 (25–26), 13 (1–2, 5–6, 9); Sirach 24
  (8, 23); Isaiah 11 (1–2), 45 (5–7), 55 (10–11), 61 (1–2), 63 (10); Jeremiah 31 (31–33); Ezekiel 36 (26–27);
  Joel 3 (1–2).
- **New Testament:** John 14 (16–17, 23, 26), 15 (26), 17 (24); Luke 3 (21–22), 22 (20); Mark 12 (29–30); Acts 2 (1–4,
  17, 33), 5 (3–4), 13 (2), 17 (23, 27–28); Romans 1 (19–23), 3 (23), 16 (26); 1 Corinthians 6 (19), 12 (3);
  Ephesians 2 (18), 4 (30); Hebrews 1 (1–3), 8 (8); 1 John 4 (7–9, 16).
- **Book introductions (NABRE):** Wisdom, Isaiah, Ezekiel and Jeremiah.

**Result:** the paraphrases, contexts and notes are supported, with five exceptions, all corrected:

| Where | Before | Found | After |
|---|---|---|---|
| `trinity-in-scripture`, God's Word | God's word and breath made "the heavens and all their stars" (Psalm 33:6) | The psalm says the heavens "and all their host"; "stars" narrowed it to one reading | "the heavens and everything in them" |
| `what-is-the-trinity`, God is love | "from all eternity the Father loves the Son, in the Holy Spirit (John 17:24)" | The verse says the Father loved the Son before the foundation of the world; "in the Holy Spirit" is not in it | "the Father loved the Son before the world was made (John 17:24), and the tradition sees the Holy Spirit as the love between them" (interpretation marked as such) |
| `who-is-the-holy-spirit`, note on Joel 3:1–2 | "young and old, slave and free" | The verse names sons and daughters, old and young, and male and female servants; nothing about the free | "sons and daughters, old and young, even servants" |
| `who-is-god`, note on Genesis 1:1–2:4 | "The sun and moon, which many of Israel's neighbors worshiped, appear here only as created lights" | No source read in this checkpoint supports the clause about the neighbors | "appear only as lights that God makes and sets in the sky (Genesis 1:14–18); the Book of Wisdom later criticizes those who took such lights for gods (Wisdom 13:2)" |
| `does-god-exist`, Wisdom 13 | dated "in the last centuries before Christ" (from the Catholic Encyclopedia) | The NABRE introduction gives a contemporary date (below) | see Book of Wisdom |

**Context confirmed from the NABRE notes and introductions:**
- **Deuteronomy 6:4** can be translated in several ways. The note lists "the Lord is one" among the alternatives, and
  the note on 6:4–5 reads the passage as undivided love for the one God, cited by Jesus in Mark 12:29–30.
- **Isaiah 40–55** is attributed to a poet who prophesied toward the end of the Babylonian exile. Isaiah 61 and 63
  belong to chapters 56–66, which the introduction places after the exile. The app's text does not assign them to the
  exile.
- **Ezekiel** prophesied among the exiles, and chapters 36–37 concern the new heart and breath.
- **Jeremiah** prophesied in Judah's final days, which supports "spoken to a people facing exile".
- **Exodus 34:1** refers to the tablets Moses broke, which supports "after Israel's sin with the golden calf".
- **Genesis 1:** the note on 1:1–2:3 supports creation "merely by uttering a word", bringing order from chaos. The note
  on 1:2 supports "wind".

**Explicit teaching, interpretation and typology:** each note was re-read against its verses. The notes that call a
passage "explicit teaching" match what the verse says, for example Isaiah 45:5, Hebrews 1:1–2, 1 Corinthians 8:6, and
John 1:1, 14. The Christian readings of Genesis 1:26, Genesis 18, Psalm 33:6 and Genesis 1:2 remain marked as later
interpretation.

### The filioque

**Source:** the 2003 agreed statement itself, the official text on usccb.org as a PDF
(`usccb.org/resources/filioque-a-church-dividing-issue.pdf`).
- The HTML page at the address used in §4 now redirects to a "delete-" address and returns 403 in a normal browser too.
- The PDF loaded, and its text was extracted and read in full: about 11,000 words.
- The Canadian Conference of Catholic Bishops' page on the statement was also read. It says the text has not been
  endorsed by the CCCB and does not necessarily have the Canadian bishops' approval.

**Verified from the statement:**
- **History:** the earliest creedal use of the filioque is at the regional Council of Toledo (589). Around 810 Pope Leo
  III affirmed the term's orthodoxy but disapproved its inclusion in the creed of 381. The creed with the filioque was
  first sung at a papal Mass in Rome in 1014.
- **Eastern objections:** both theological, and because the phrase entered the creed of a received ecumenical council
  "without corresponding ecumenical agreement".
- **Recommendations** (§IV), offered "to the members and the bishops of our own Churches", among them:
  - that Orthodox and Catholics "refrain from labeling as heretical" each other's traditions on the procession;
  - that the Spirit's divinity, a received dogma, be distinguished from the manner of his origin, which "still awaits
    full and final ecumenical resolution".

**Correction:** the filioque paragraph in `who-is-the-holy-spirit` now separates three questions:
- the history (381; Toledo 589; Leo III; 1014);
- the addition to the creed, with the Eastern objection;
- the theology, with the Orthodox position (OCA, paraphrased) and the Catholic position (CCC 247–248).

It also gives the consultation's two recommendations and says plainly that the statement is a recommendation to the
Churches, not a binding decision of either. CCC 248 is now paraphrased closer to its own words ("a legitimate
complementarity" that "does not affect the identity of faith"). The earlier text had nothing wrong in it, but it ran
these questions together and its "without an ecumenical council" objection was unsourced.

### Book of Wisdom

**Source:** the NABRE introduction to the Book of Wisdom (USCCB). It says the book was written about fifty years before
Christ, probably by a member of the Jewish community at Alexandria, writing in Greek. This is a contemporary Catholic
biblical source.

The Catholic Encyclopedia (1907–1912) is kept only as a sign that older scholarship proposed earlier dates. It weighs
221–204 BC against 145–117 BC.

**Correction:** `does-god-exist` now reads "about fifty years before Christ according to the introduction in the NABRE
(older scholarship proposed earlier dates; the exact date is debated)". The Wisdom note reads "about fifty years before
Christ". The uncertainty is kept.

### Remaining limitations

- **Britannica** still refuses automated access. It was not needed, because the NABRE introductions are the
  contemporary source.
- **Rashi:** the paraphrase rests on the Judaica Press translation on chabad.org (read verbatim in §4). No Hebrew
  edition was consulted.
- **This checkpoint is not review:** none of it is qualified, human or ecclesiastical review. Review items 2.25, 2.26,
  6.12, 6.13 and 10.18 stay open. Owner approval remains development approval only.

### Checks after the corrections

- Lint and typecheck are clean.
- 111/111 tests pass, and the build succeeds: 544 HTML pages.
- `export:verify` passes.
- All 15 suites pass: safety 75/75 and 71/71, studies 18,775, Scripture 3,804, navigation 13,015, depth 6,058.
- The register is unchanged: 187 items, 19 release blockers.
- **Compared with the committed build:**
  - 544/544 routes.
  - No missing element ids, external links or Save controls.
  - Crisis notices: 13/13.
  - The only changed internal targets are one stylesheet and one font, rebuilt under new content-hashed file names
    (12 font files before and after). `export:verify` confirms every reference resolves.
- **Browser:** 70 views; 0 overflow, 0 axe-core violations; all 45 anchors in view.
