# NE3: Understanding the Why. The approved educational standard and batch plan (2026-12-12)

**Status:** approved by the owner on 2026-12-12, after the NE3 Checkpoint 1 audit (`docs/ne3-depth-audit.md`). Batch 0
is approved and committed (`ffc0ab9`; `docs/evidence/ne3-batch-0.md`). Batch 1 is approved and committed (`af0ed7d`;
`docs/evidence/ne3-batch-1.md`). Batch 2 (five topics, then the owner-authorized extension with
three more topics and the new page "Understanding the Four Gospels") is approved and committed (`10c3cdb`;
`docs/evidence/ne3-batch-2.md`). Batch 3 (the Eucharist and the Mass: six topics, then the owner-authorized extension with three more topics
and the new tradition page "Oriental Orthodoxy") is approved and committed (`beca4e3`; `docs/evidence/ne3-batch-3.md`).
Batch 4 (the Church and the papacy: six topics, the new topic on the four marks, and at its final checkpoint the
owner-authorized page on the abuse material), Batch 5 (Sacred Scripture and Tradition: six topics and the
authorized new topic "Can the Bible contain errors?", `inerrancy`) and Batch 6 (Salvation and Grace: six topics, no
new page) are approved and committed together (`9bc877b`; `docs/evidence/ne3-batch-4.md`, `-5.md`, `-6.md`). Batch 7
(the Blessed Virgin Mary: five Marian topics deepened, the two authorized new topics `perpetual-virginity` and
`assumption`, and the owner's Rosary amendment, placed in the existing `the-rosary`) is approved and committed
(`1c78465`; `docs/evidence/ne3-batch-7.md`). Batch 8 (Confession and Reconciliation: the three Confession and sin
topics deepened with theological, biblical and historical paragraphs only; they stay on the pastoral KEEP list, and the
model pages are unchanged) is approved and committed (`a61b4a0`; `docs/evidence/ne3-batch-8.md`). Batch 9 (Suffering,
Evil and Christian Hope: `problem-of-evil` deepened with theological, philosophical, biblical and historical paragraphs
only; it stays on the pastoral KEEP list, and the model pages `unanswered-prayer` and `coping-with-grief` are unchanged)
is implemented locally and awaits the owner's review (`docs/evidence/ne3-batch-9.md`). Batch 9 is the last NE3 batch.

**What approval means here.** Three kinds of approval are kept apart:
- **Development approval** (the owner): authorises a defined batch or checkpoint to be built, and accepts it after
  personal review. The owner has approved NE3, this standard and the roadmap in `docs/educational-vision.md` §6.
- **Qualified review** (theologians, historians, pastors and other reviewers in `docs/review-packages.md`): not yet
  started for any NE3 batch. Owner approval does not close or downgrade any review item.
- **Public-release approval:** governed by `docs/release-readiness.md`; unchanged by NE3.

Approval covers the defined roadmap and each individually authorised checkpoint, not unrestricted development. The
feature-freeze protections (`docs/feature-freeze.md`) still apply to everything outside it.

**Read with:** `docs/educational-vision.md` (mission, standards, roadmap) and `docs/ne3-depth-audit.md` (the findings).

**Not review.** This standard guides writing. Meeting it is not theological, historical, pastoral or ecclesiastical
review, and no automated check is described as such.

## 1. The owner's decisions (D1–D7)

| | Decision | Where it is carried out |
|---|---|---|
| D1 | **Show the reasoning.** The fundamental explanation of what the Church teaches and why is visible by default, not hidden behind "Learn more". Concise openings stay. Expandable sections remain for advanced theology, detailed historical evidence, further objections and supplementary material. No identical structure is imposed, and pages are not lengthened needlessly | Batch 0 (presentation); Batches 1–9 (content) |
| D2 | **Scripture notes,** optional, alongside references. A note says what the passage means in its own context, why it is relevant, how it informs Catholic teaching, and whether the link is explicit biblical teaching, Catholic interpretation or traditional typology. No proof-texting, no repetition, no forced connections; the Old and New Testaments have equal importance | Batches 1–9 only. **Not mass-generated** |
| D3 | **Go deeper** links from topics to existing Advanced Catholic Studies lessons, reusing the lessons' own topic links, with meaningful labels and only the most relevant lessons. Advanced Catholic Studies is unchanged | Batch 0 |
| D4 | **New topics, later:** the Assumption; the Perpetual Virginity of Mary; the Four Marks of the Church; Biblical Inspiration and Inerrancy. Existing overview explanations stay and link to them | Batches 4, 5 and 7. **Not Batch 0** |
| D5 | **The abuse-crisis material** moves, in a later batch, into its own prominently linked topic. Not a removal or softening: its substance, accountability, safeguarding information, support resources, search discoverability and existing access paths are preserved. The Church overview explains what the Church is, still acknowledges the crisis, and links prominently to the dedicated topic. **Safeguarding and pastoral review first** | Batch 4, after review. **Not Batch 0** |
| D6 | **Other Christians in their own words:** Eastern Orthodox, Oriental Orthodox and Protestant positions are distinguished, from their own authoritative sources where possible; shared belief and real disagreement are both acknowledged; no tradition is treated as uniform; the Catholic position is presented confidently, accurately and charitably | Batches 1–9 |
| D7 | **The flexible standard** below, approved. Quality is not measured mainly by word count | All batches |

## 2. The standard

### 2.1 What an essential doctrine should receive, as it needs it
Not every topic needs every element (owner's list, D7):
- What the Church teaches, with its authority level.
- Why the Church teaches it.
- Scripture in context.
- Old Testament foundations.
- New Testament fulfilment.
- Early Christian testimony.
- Historical evidence.
- Church councils and authoritative documents.
- Theological and philosophical reasoning.
- Doctrinal continuity and development.
- Common objections.
- Other Christian perspectives.
- Spiritual and practical significance.
- Recommended resources.

### 2.2 How a topic page presents it (from Batch 0)
- **The short answer** stays first and short.
- **What the Church teaches, and why,** is shown open beneath it: the first paragraphs of the explanation, chosen per
  topic (`core` in `content/types.ts`). Typically 100–250 words.
- **Learn more** keeps the deeper material: Scripture read closely, history, development, other Christians, objections.
- **Labels** begin most paragraphs ("Why: …", "Old Testament priesthood: …"). Each label gives a stable anchor
  (`/topic/real-presence#the-jewish-roots`) so later experiences can link to a paragraph rather than copy it.
- **Go deeper:** up to four Advanced Catholic Studies lessons, chosen automatically from the lessons that already name
  the topic.
- **Unchanged in Batch 0:** crisis-support pages, the pastoral model pages, the Confession and sin pages, and the Church
  overview (see §4).

### 2.3 Labels a topic may use
A toolkit, not a template. Use only the labels a topic needs, in the order that suits it.

| Label | Purpose |
|---|---|
| What the Church teaches | The teaching and its authority level (dogma, doctrine, common teaching, opinion) |
| Why | The Church's reasons, theological and where relevant philosophical |
| In Scripture | Passages read in context: what the text says, then how the Church reads it |
| In the Old Testament | Foundations and figures, original sense first, then the Christian reading, labelled |
| In the early Church | Primary witnesses by work and chapter, with honest dating |
| How the teaching developed | What was explicit early, what was defined later, and why that is development, not invention |
| Other Christians / Common questions | Each view as its holders state it; the Catholic response with its authority label |
| For your life | Spiritual and practical significance |

### 2.4 Distinctions every paragraph keeps
From the vision's standards (`docs/educational-vision.md` §3), in the house style already used:
- **Historical evidence:** "(This paragraph summarizes historical evidence, not Church teaching.)"
- **Typology:** "Christians have long seen in … a figure of …", always after the original sense.
- **Interpretation:** "Catholics read this passage as …"; "This is the Church's reading (CCC …)".
- **Opinion and debate:** the authority label "theological opinion"; "Theologians differ on …".
- **Uncertainty:** "Scholars debate …", with both sides fairly stated.
- **Traditional attribution:** "Tradition attributes … to …; many scholars date it …".

### 2.5 Historical integrity (owner's instruction)
- Address difficult evidence rather than omit it. Named examples: Pope Honorius; Cyprian and Pope Stephen; early
  differences over the biblical canon; how the Church's explanation of salvation outside the Church developed.
- Distinguish established fact, authoritative doctrine, Catholic interpretation, historical controversy, scholarly
  disagreement and uncertainty. Disputed conclusions are never presented as settled.
- Verify the original document before quoting or relying on it.
- **Corrections:** an internal inconsistency shows that something needs checking. It does not show which version is
  right; only the source can (Batch 0 applied this to every correction).

### 2.6 Pastoral rule
- Applies to Confession, sin, grief, suffering, salvation, and any page with a crisis or scrupulosity concern.
- Deepening goes into theology and hope, never into lists of grave matter or warnings.
- Any change to these pages first enters a pastoral review item (and a safeguarding item where relevant).
- The model pages (`how-to-go-to-confession`, `returning-after-mortal-sin`, `unanswered-prayer`, `coping-with-grief`)
  stay as they are unless review asks otherwise.

## 3. Batches

Each batch: a short plan; sources fetched and read; drafting to this standard; an independent pass matching every
quotation to its source; all checks; an evidence file (`docs/evidence/ne3-batch-N.md`); review-register items; the
owner's approval before the next batch. Batch size is 4–7 topics.

| Batch | Scope | Topics | Notes |
|---|---|---|---|
| **0** | Structure: the reasoning shown open, Go deeper, related topics, anchors, verified corrections, this document | Priority topics | **Approved and committed** (`ffc0ab9`) |
| 1 | God and the Trinity | `who-is-god`, `what-is-the-trinity`, `who-is-the-holy-spirit`, `divine-revelation`; Old Testament additions to `trinity-in-scripture`; `does-god-exist` (added by the owner) | **Approved and committed** (`af0ed7d`; `docs/evidence/ne3-batch-1.md`). Introduced the optional Scripture note (D2) |
| 2 | Jesus Christ and the Four Gospels | `why-did-jesus-die`, `incarnation`, `who-is-jesus`, `resurrection`, `did-jesus-exist`; extension (owner-authorized): `what-did-jesus-teach`, `divinity-of-jesus`, `ascension` and the new page `understanding-the-four-gospels` | **Approved and committed** (`10c3cdb`; `docs/evidence/ne3-batch-2.md`, Parts I and II) |
| 3 | The Eucharist and the Mass | `what-is-the-eucharist`, `mass-in-scripture`, `real-presence`, `fathers-on-the-eucharist`, `what-happens-at-mass`, `why-go-to-mass-on-sunday` | **Approved and committed** (`beca4e3`; `docs/evidence/ne3-batch-3.md`, with the extension, Part II) |
| 4 | The Church and the papacy | `what-is-the-church` (D5, after review), `what-does-catholic-mean`, `what-is-the-magisterium`, `apostolic-succession`, `peter-the-rock`, `papal-infallibility`; new topic: the Four Marks | Heavy historical review. Honorius; Cyprian and Stephen. **Implemented, awaiting the owner's review** (`docs/evidence/ne3-batch-4.md`); the new topic is `marks-of-the-church`; at the final checkpoint the owner authorized moving the abuse material to its own page, `abuse-crisis` (organization only; safeguarding review 8.11 stays open at P0) |
| 5 | Scripture and Tradition | `what-is-sacred-tradition`, `sola-scriptura`, `what-is-the-bible`, `inspiration-of-scripture`, `how-to-read-the-bible`, `salvation-history`; new topic: Inspiration and Inerrancy | **Approved and committed** (`9bc877b`; `docs/evidence/ne3-batch-5.md`). Canon history goes to NE4C, with a link |
| 6 | Salvation and grace | `what-is-grace`, `what-is-sin`, `original-sin`, `how-are-we-saved`, `salvation-of-non-christians`, `faith-and-works` | **Approved and committed** (`9bc877b`; `docs/evidence/ne3-batch-6.md`). The history of *extra ecclesiam* |
| 7 | Mary | `who-is-mary`, `mother-of-god`, `why-honor-mary`, `praying-to-saints`; new topics: the Assumption, the Perpetual Virginity | **Approved and committed** (`1c78465`; `docs/evidence/ne3-batch-7.md`; with the owner's Rosary amendment, placed in `the-rosary`). Include *Mater Populi Fidelis* (2025) on Marian titles |
| 8 | Confession | `confession`, `why-confess-to-a-priest`, `mortal-and-venial-sin` | **Approved and committed** (`a61b4a0`; `docs/evidence/ne3-batch-8.md`): theology, Scripture and history added; the pages stay on the KEEP list and **pastoral review first** still applies before any further change (review items 1.21, 7.16, 8.12) |
| 9 | Suffering and evil | `problem-of-evil` | **Implemented, awaiting the owner's review** (`docs/evidence/ne3-batch-9.md`): theology, philosophy, Scripture and history added in Learn more; the page stays on the KEEP list and **pastoral review first** still applies before any further change (review items 1.22, 2.36, 6.25, 7.17, 8.13, 10.28). `unanswered-prayer` and `coping-with-grief` unchanged; the Gethsemane / Hebrews 5:7 item stays deferred |

**Carried forward from Batch 0** (verified but not changed, because they are teaching or pastoral changes):
- `unanswered-prayer`: Gethsemane and Hebrews 5:7 (Batch 9, pastoral review first).
- `why-honor-mary`: the Mediatrix title and *Mater Populi Fidelis* 22–24 (Batch 7). Done in Batch 7: the debate answer on Mary's titles is corrected and the titles are explained (`docs/evidence/ne3-batch-7.md`).
- The other "to verify" items in the audit (§7.1) go to the batch that owns their topic.

## 4. Integration with NE4

- Topics remain the **single home** of each doctrine's explanation. NE4 journeys (Salvation History, the Story of
  Sacred Scripture, How We Got the Bible, the History of Christ's Church, Catholic Beliefs Through History) link into
  topics through the paragraph anchors; they do not hold parallel copies.
- NE3 builds no timelines. "In the Old Testament" and "How the teaching developed" sections become the stops on those
  journeys.
- `npm run check:depth` fails if a link anywhere in the built site points at a topic anchor that does not exist, so an
  edited label cannot silently break an NE4 link.
