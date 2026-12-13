# Qualified human review packages (Phase 8, 2026-11-29)

**Purpose:** one self-contained package per reviewer, so no one has to read the whole application.

**F4A (2026-11-30):** this file remains the source of truth for items and outcomes. Reviewer-ready packages, the consolidated register (risk-based severity, and beta and public gating), the tracker and the gating matrix are generated from it into `docs/review/` (`npm run review:register`).

**Status:** every item is **Not started**. Nothing in Catholic Companion has been reviewed by a qualified human. When a reviewer finishes an item, record:
- their name and qualification;
- the date;
- the outcome: *Approved*, *Approved with corrections* or *Not approved*;
- the corrections made.

Record this in the item's Status cell and in `docs/review-checklist.md`.

**How to view a page:**
- Run the site locally (`npm run build && npm start`, then open `http://localhost:3000`), or open the private beta address when it exists.
- Each item gives the page path, for example `/topic/confession`.
- Evidence and sources: `docs/editorial-review.md`, `docs/evidence/` and `docs/release-readiness.md`.

**Priority:**
- **P0** must be resolved before public release.
- **P0-beta** must also be resolved before sensitive pages are shown to beta testers.
- **P1** is important but does not block release.

**Consolidated assignments (F1, 2026-11-29):** `docs/final-curriculum-reconciliation.md` §14 groups the items below by reviewer, removing overlaps such as grief recordings and fairness to other traditions. It adds an accessibility and usability grouping for P0-5 and P1-5. The items and questions below remain authoritative.

**Common questions for every reviewer:**
- Is anything stated as Church teaching that is only opinion?
- Is anything inaccurate, unfair, or likely to mislead someone in distress?
- What exact correction do you recommend?

---

## 1. Catholic priest

Pastoral accuracy where a reader may act on the page: sacraments, sin, death and illness.

| # | Page | Passage or resource | Reason | Sources | Questions for the reviewer | Priority | Required before publication | Status |
|---|---|---|---|---|---|---|---|---|
| 1.1 | /topic/how-to-go-to-confession, /topic/confession | The step-by-step guide and the counsel on scrupulosity and repeated sins | Readers will follow it in the confessional | CCC 1450–1460; Rite of Penance | Would a nervous penitent be helped or misled? Is the scrupulosity counsel sound? | P0 | Approve or correct | Not started |
| 1.2 | /topic/who-can-receive-communion, /topic/non-catholics-at-mass | Who may receive; the wording on canon 915; non-Catholics at Mass | Practice errors cause real harm or offense | CCC 1385, 1398–1401; canons 844, 915–916; USCCB guidelines | Is the guidance accurate and pastorally worded for a U.S. parish? | P0 | Approve or correct | Not started |
| 1.3 | /topic/returning-after-mortal-sin, /topic/mortal-and-venial-sin | Grave matter, culpability, returning to Communion | Risk of scrupulosity or despair | CCC 1854–1864 | Is culpability explained without self-diagnosis? | P0 | Approve or correct | Not started |
| 1.4 | /topic/catholic-funerals-and-grief, /topic/coping-with-grief | Funerals, cremation, and the wording on suicide (CCC 2283) | Grieving readers, including those bereaved by suicide | CCC 2282–2283; Order of Christian Funerals; Ad resurgendum cum Christo (2016) | Is the suicide wording hopeful and accurate? | P0 | Approve or correct | Not started |
| 1.5 | /topic/anointing-of-the-sick, /topic/marriage-sacrament, /topic/married-before-ocia | Who may receive Anointing; marriage, annulment and convalidation, explained generally | Readers in hard situations | CCC 1499–1532, 1601–1666 | Is anything presented as an individual determination? | P0 | Approve or correct | Not started |
| 1.6 | Held recordings (grief and unanswered prayer) | 4 grief and 2 unanswered-prayer candidates in `docs/evidence/held-recordings.json` | The documented hold condition is a watch in full plus pastoral sign-off | `docs/evidence/multimedia.md`, Phase 7 | Watch each; is it suitable for grieving readers? | P1 | Approve each or keep held | Not started |
| 1.7 | Homepage questions (/), "Why is there suffering?" and "What happens when I die?" | Their held recordings (Barron, Schmitz, Augustine Institute, FOCUS) | Held until watched in full plus pastoral sign-off | held-recordings.json | Which, if any, may be shown on the homepage? | P1 | Approve or keep held | Not started |
| 1.8 | Illness and death in saint profiles: /topic/carlo-acutis, /topic/chiara-badano, /topic/francisco-and-jacinta-marto, /topic/bernadette-soubirous | How illness and death are described for young readers | Must not suggest illness is a reward, or that children should seek suffering | `docs/evidence/saints.md` §5 | Is suffering presented honestly and safely? | P0-beta | Approve or correct | Not started |
| 1.9 | /topic/martyrdom | The section on young martyrs and the note for young readers | Children read it | CCC 2471–2474; LG 42 | Is the note clear and pastorally right? | P0-beta | Approve or correct | Not started |
| 1.10 | `/examination-of-conscience` (DL5) | Pastoral guidance for first Confession, returning after years, fear and embarrassment, and scrupulosity (one regular confessor; not re-confessing forgiven sins unless the confessor asks) | People in distress or long absence | CCC 1451–1467 | Is the guidance pastorally sound for a U.S. parish, without inventing parish procedures? | P0 | Approve or correct | Not started |
| 1.11 | DL6B studies, for use by families, parish groups and OCIA | The questions and invitations in mixed groups, including with children and catechumens | Pastoral fit | — | Are the questions suitable for a family table, a parish group and OCIA? | P1 | Approve or correct | Not started |
| 1.12 | `/novenas-and-devotions` (DL7) | The "For life's circumstances" section, the missed-day guidance and "Prayer and practical help belong together" | Pastoral tone; no promised outcomes | `docs/evidence/dl7-devotions-sources.md` | Is any suggestion likely to be heard as a promise, or as blame? | P1 | Written outcome | Not started |
| 1.13 | `/spiritual-journeys` (DL8) | The invitations (Obligation, Optional practice, Popular custom, Suggestion), the questions, and the Lent health and scrupulosity notice | Pastoral tone; no burdensome expectations | `docs/evidence/dl8-journeys.md` | Is anything likely to be heard as a requirement, or to burden the scrupulous? | P1 | Written outcome | Not started |
| 1.14 | `/prayer/rosary` (F3C) | The new step-by-step Rosary (bead explanation, six steps, "One decade is one Our Father, ten Hail Marys and one Glory Be"), Today's Rosary ("a recommendation, not an obligation", Rosarium Virginis Mariae 38), and the four Bishop Barron guided recordings (video and audio, Word on Fire), source-verified but not watched or heard in full | Daily prayer for beginners; the recordings carry another teacher's reflections | `docs/evidence/f3c-ux-audit.md` (Checkpoints 4 and 5) | Are the steps accurate and simple enough for a beginner? Are the recordings suitable to recommend (watch or listen in full)? | P1 | Written outcome | Not started |
| 1.15 | `/topic/serving-in-your-parish` (F3D) | Lay apostolate, works of mercy, ministries needing formation or appointment, instituted ministries (lector, acolyte, catechist), catechumens not proclaiming the Word or serving at the altar | New Catholics will act on it | CCC 897–913, 1547, 2447; canon 230; Spiritus Domini; Antiquum Ministerium; National Statutes (2024) Norms 9, 11 | Accurate, encouraging, and clear about what needs the parish's approval? | P1 | Written outcome | Not started |

## 2. Catholic theologian or qualified catechist

Doctrine, and the labels that separate doctrine from opinion.

| # | Page | Passage or resource | Reason | Sources | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 2.1 | /topic/how-are-we-saved, /topic/faith-and-works, /topic/salvation-of-non-christians | Justification, merit, salvation outside the visible Church | Central and easily misstated | Trent, session 6; CCC 846–848, 1987–2029; Dominus Iesus | Accurate, and fair to Protestant positions? | P0 | Approve or correct | Not started |
| 2.2 | /topic/heaven, /topic/hell, /topic/purgatory, /topic/what-happens-when-we-die | The last things, including the Sheen quotations | Sensitive and doctrinal; homepage question | CCC 1020–1060; Spe Salvi | Is anything opinion presented as dogma, or the reverse? | P0 | Approve or correct | Not started |
| 2.3 | /topic/real-presence, /topic/mass-as-sacrifice, /topic/papal-infallibility, /topic/peter-the-rock | Statements labelled "dogma" | Must match the defining texts | Trent, sessions 13 and 22; Vatican I, Pastor Aeternus | Are the dogma labels and wording exact? | P0 | Approve or correct | Not started |
| 2.4 | /topic/who-is-mary, /topic/mother-of-god, /topic/immaculate-conception, /topic/why-honor-mary | The Marian dogmas; worship and veneration | Common objections | Ephesus; Ineffabilis Deus; Munificentissimus Deus; CCC 487–511, 971 | Accurate and non-polemical? | P0 | Approve or correct | Not started |
| 2.5 | /topic/original-sin, /topic/creation-and-evolution | Human origins and the "settled versus open" line | The faith and science boundary | CCC 385–412; Humani Generis 36–37; ITC 2004 | Is the boundary stated correctly? | P0 | Approve or correct | Not started |
| 2.6 | All debate sections (/apologetics) | 155 statements with authority labels: 18 dogma, 72 doctrine, 62 apologetic argument, 3 opinion or pastoral reflection | Labels must not overstate | `docs/editorial-review.md` §1 | Sample at least 30; are the labels right? | P0 | Approve or correct the labels | Not started |
| 2.7 | /topic/what-is-a-saint, /topic/canonization, /topic/martyrdom, /topic/doctors-of-the-church | The foundational teaching on the saints | New in Phase 6B | CCC 828, 957, 2013, 2471–2474; Divinus Perfectionis Magister; Maiorem hac dilectionem | Accurate and clear? | P0 | Approve or correct | Not started |
| 2.8 | The Doctor profiles: /topic/augustine-of-hippo, /topic/thomas-aquinas, /topic/catherine-of-siena, /topic/teresa-of-avila, /topic/therese-of-lisieux | Summaries of their teaching | Doctrinal summaries | Benedict XVI's catecheses; Divini Amoris Scientia | Faithful to their teaching? | P1 | Approve or correct | Not started |
| 2.9 | Homepage (/), Life's Greatest Questions | The 8 short answers | The most-read text | CCC references on the page | Are the answers accurate for a first-time reader? | P0 | Approve or correct | Not started |
| 2.10 | Fátima, Lourdes and the Miraculous Medal (/topic/francisco-and-jacinta-marto, /topic/bernadette-soubirous, /topic/sacramentals) | The private-revelation wording | It must say they add nothing to the faith | CCC 67; DDF Norms (2024) | Correct every time? | P1 | Approve or correct | Not started |
| 2.11 | /topic/human-life-dignity | The new paragraph on the death penalty (F1 closeout) | Teaching revised in 2018; often misunderstood in both directions | CCC 2265–2267 (2018); CDF Letter to the Bishops (2018); Evangelium Vitae 56; Dignitas Infinita 34 | Is the current teaching stated precisely and distinguished from the earlier position, without overstating or understating its authority? | P0 | Approve or correct | Not started |
| 2.12 | `/prayer` and its 14 collections (DL3) | The 20 original prayers (`orig-*` in `content/prayers.ts`) and the explanations of prayer, Marian devotion, the Divine Mercy devotion (private revelation, CCC 67), spiritual communion and the Liturgy of the Hours | New prayers, labelled as written for Catholic Companion, sit beside the Church's prayers | CCC Part Four; Directory on Popular Piety; Rosarium Virginis Mariae; Ecclesia de Eucharistia 34 | Are the original prayers sound, humble and free of any promise of outcomes? Are doctrine, liturgy, devotion and optional personal prayer clearly distinguished? | P0 (before the Prayer Companion is public) | Approve or correct each original prayer and explanation | Not started |
| 2.13 | The 13 DL4 profiles and `/today` Saint of the day | Each profile's summary, history note and lessons ("For today" on Today shows the opening of the first lesson); Newman's teaching on conscience; the Molla note on medical decisions; the claim that saints for reflection are an aid, not the liturgy | New spiritual and moral content | CCC 828, 956–957, 2013, 1782, 2258; Patris Corde; Spe Salvi 3 | Are the lessons sound and the moral note on pregnancy and treatment accurate? | P0 (before release) | Approve or correct each profile | Not started |
| 2.14 | `/examination-of-conscience` (DL5); the Evening Examen on `/today` | The original text: what an examination is; the daily Examen (five steps); preparing for Confession (contrition as a choice of the will; the three conditions for mortal sin; venial sins recommended, not required); "What is not a sin" (temptation, unwanted thoughts and feelings, abuse suffered, forgotten sins); baptized and unbaptized people preparing to enter the Church | New moral and sacramental guidance for everyone | CCC 1263, 1451–1460, 1467, 1857–1860; Hebrews 4:15; 1 John 1:9 | Is every statement accurate, and is anything essential missing or overstated? | P0 (before release) | Approve or correct | Not started |
| 2.15 | `content/bible-study/` (DL6B: 194 studies, all three years) | Each theme, question and invitation (original), the seasonal questions, and the Catechism and topic choices | New Scripture-based teaching | *Dei Verbum* 12; *Verbum Domini*; CCC paragraphs listed per study | Is each theme faithful to the readings and the Church's interpretation, without overreading? | P0 (before the Bible Study is public) | Approve or correct each study | Not started |
| 2.16 | `content/devotions.ts` and `/novenas-and-devotions` (DL7) | The original explanations (about 1,570 words), the eight safeguards, the private-revelation labels (Divine Mercy, First Fridays, First Saturdays), the indulgence sentence, and the choice of linked novena texts | Never reviewed; private revelation and indulgences need care | Directory on Popular Piety; CCC 67, 956, 1471–1479, 1674–1676, 2111, 2735–2737 | Are the explanations accurate and balanced? Is each linked text suitable? | P1 | Written outcome | Not started |
| 2.17 | `content/journeys.ts` (DL8) | About 1,520 original words: each season's explanation, significance and classification, the moments, and the four principles | Never reviewed | Universal Norms on the Liturgical Year; CCC as cited | Accurate and balanced? | P1 | Written outcome | Not started |
| 2.18 | `/topic/christmas`, `/topic/epiphany`, `/topic/ascension`, `/topic/pentecost` (DL9) | Four concise foundational topics (summaries and explanations), written from the Universal Norms and the Catechism | New; never reviewed | Universal Norms 7, 23, 25–26, 32–38; CCC 525–528, 535–537, 659–664, 731–732, 1830–1832 | Accurate, balanced and suitable for beginners? | P1 | Written outcome | Not started |
| 2.19 | `/topic/why-become-catholic` (F3D) | The positive Catholic case in eight parts; “subsists in”; the fullness of the means of salvation; the Church's teaching on other Christians (real but imperfect communion; elements of sanctification; the Orthodox) | Central to evangelization; must be faithful and fair to other Christians (release item P1-9) | CCC 77, 816, 819, 838, 1324; Lumen Gentium 8; Unitatis Redintegratio 3, 15; Ignatius, Smyrnaeans 8 | Is the teaching stated faithfully and without triumphalism? Is the account of Protestant and Orthodox Christians accurate and charitable? | P0 | Written outcome | Not started |
| 2.20 | `/topic/gifts-of-the-holy-spirit` (F3D) | The seven gifts, the twelve fruits, charisms, talents and vocation, and the discernment of charisms (including the caution about unusual experiences) | Readers may misread experiences as gifts | CCC 799–801, 1830–1832, 1936–1937, 2003; Lumen Gentium 12 | Accurate and pastorally safe? | P1 | Written outcome | Not started |
| 2.21 | 29 content files: topics, curriculum, `content/traditions.ts`, `content/resources*.ts` (F5C Checkpoints 4–5) | 204 rewrites that replaced uncertain quotations (vatican.va translations of papal, conciliar and curial texts; the CLSA Code of Canon Law; contemporary authors; Sheen; Ripperger) with attributed paraphrases or the Catechism’s own wording; before-and-after list in `docs/evidence/f5c-permissions-corrections.md` | New theological text written with AI assistance; a paraphrase can shift meaning | Each cited document and paragraph (kept in every rewrite); CCC 36, 86, 105–107, 126, 491, 816, 966, 1074, 1776, 2267 | Does each paraphrase keep the meaning and doctrinal weight of the cited source, without overstating or softening it? Is each attribution accurate? Sample at least 40, weighted to dogma and moral teaching | P0 | Approve or correct | Not started |
| 2.22 | `content/bible-study/*.ts`, shown on `/bible-study` (F5C Checkpoint 6) | 92 rewrites in the study themes, questions and invitations, replacing Lectionary/NABRE phrases with original paraphrases of what the Scripture says | New Scripture-based text; a paraphrase must not change the sense of the passage | The reading sets in each study (unchanged); *Dei Verbum* 12 | Is each paraphrase faithful to the passage? Do the Christological statements (for example “I am the resurrection and the life”, “the bread of life”, the words over the cup) keep their full sense? | P0 | Approve or correct | Not started |
| 2.23 | `/topic/carlo-acutis`, `/topic/chiara-badano`, `/topic/pier-giorgio-frassati`, `/topic/teresa-of-calcutta`, `/topic/therese-of-lisieux`, `/topic/thomas-aquinas`, `/topic/augustine-of-hippo`, `/topic/monica`, `/topic/why-did-god-create-us`, `/topic/discovering-your-vocation` (F5C Checkpoint 6) | Saints’ sayings: 6 now attributed paraphrases in the profile text; 5 now our own translations from the French or Latin originals | New wording attributed to saints and Popes | Confessions I.1 and IX.11; Thérèse, Letters 244; Benedict XVI, general audience, 2 June 2010; the cited homilies and the Angelus | Are the paraphrases and translations accurate, and fairly attributed? | P1 | Approve or correct | Not started |
| 2.24 | `/topic/real-presence`, `/topic/what-is-the-magisterium`, `/topic/what-is-grace`, `/topic/praying-to-saints`, `/topic/inspiration-of-scripture`, `/topic/mass-eucharistic-prayer`, `/topic/what-happens-at-mass`, and the 54 topics whose first paragraphs are now shown open (NE3 Batch 0) | Seven wording corrections, each verified against its source; and, per topic, which paragraphs are shown open as “what the Church teaches and why” (list and sources in `docs/evidence/ne3-batch-0.md`) | Changed teaching text, and a presentation choice about what counts as the core teaching | CCC 888, 1376, 2001; GIRM 78 (USCCB); 2 Maccabees 15:11–14 (NABRE); Lateran IV canon 1; Trent, Session 13, ch. 4 | Is each corrected sentence accurate and fairly weighted? On each topic, do the paragraphs shown open state the teaching and its reasons, without giving secondary material the weight of doctrine? | P1 | Approve or correct | Not started |
| 2.25 | `/topic/who-is-god`, `/topic/what-is-the-trinity`, `/topic/who-is-the-holy-spirit`, `/topic/divine-revelation`, `/topic/trinity-in-scripture` (NE3 Batch 1) | The new explanations of God, the Trinity, the Holy Spirit and Revelation: divine simplicity and analogy; one nature and three persons; the relations; the answers to tritheism, modalism, partialism and subordinationism; the analogies chosen and rejected; the filioque paragraph; development of doctrine; and the 39 new Scripture notes, each of which says whether the link is explicit teaching, Catholic interpretation, typology or historical context (list and sources in `docs/evidence/ne3-batch-1.md`) | New and expanded teaching text; the notes decide how strongly each passage is claimed | CCC 31–43, 50–67, 199–267, 293–296, 357, 683–716; Lateran IV; Dei Filius 2; Dei Verbum 2, 4, 5, 8; Aquinas, ST I qq. 11, 29, 32 | Is each statement accurate and weighted correctly (dogma, teaching, theological opinion)? Do the notes ever claim more for a passage than its own context allows, or less than the Church teaches? Is the filioque paragraph accurate and fair to the Orthodox? | P1 | Approve or correct | Not started |
| 2.26 | `/topic/does-god-exist` (NE3 Batch 1); for a Catholic philosopher, with the theologian | The First Way set out step by step; essentially ordered series distinguished from series in time; the statement that Aquinas did not hold the world's beginning in time to be demonstrable (ST I q. 46 a. 2) and did not argue that everything needs a cause; what the arguments show and do not show; the new endless-chain argument, with Hume's reply (*Dialogues* IX) and the Thomist answer; Wisdom 13 and Romans 1 in context | Philosophical reasoning presented to beginners, including non-believers | Aquinas, ST I q. 2 aa. 2–3, q. 46 a. 2; Hume, *Dialogues Concerning Natural Religion* IX; CCC 31–38 | Is the reasoning stated fairly and correctly, and the objection given its strongest form? Is anything overstated as proof? | P1 | Approve or correct | Not started |

## 3. OCIA director

| # | Page | Passage or resource | Reason | Sources | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 3.1 | /start (Journey to Catholicism and the OCIA companion) | All stages, discussion questions and "bring to your catechist" prompts | It must support, not replace, parish formation | Order of Christian Initiation of Adults; National Statutes | Does anything contradict typical parish practice? | P0 | Approve or correct | Not started |
| 3.2 | /topic/how-to-become-catholic, /topic/what-is-ocia, /topic/stages-of-ocia | Terminology and the sequence of rites | Must use the current OCIA terminology | Order of Christian Initiation of Adults (current U.S. edition) | Are the terms and stages correct? | P0 | Approve or correct | Not started |
| 3.3 | /topic/catechumen-or-candidate, /topic/already-baptized | The distinction for baptized Christians (they are not "converts") | Respect and accuracy | National Statutes for the Catechumenate | Correct and respectful? | P0 | Approve or correct | Not started |
| 3.4 | /topic/married-before-ocia, /topic/telling-family, /topic/after-becoming-catholic | Sensitive situations and obligations after reception | Readers act on this | Canon law; OCIA | Pastorally right, and does it point to the parish? | P0 | Approve or correct | Not started |
| 3.5 | Journey recordings (video-where-do-i-start and others on the becoming-catholic pages) | Basic-level recordings | Shown to people preparing for reception | `docs/evidence/multimedia.md` | Watch the priority-A items (Phase 8 queue); keep or remove? | P1 | Watch and decide | Not started |
| 3.6 | `/start#ocia` OCIA Companion (F3D; `content/ocia.ts`) | Seven learning areas and 43 subjects modelled on one parish's 2026–2027 curriculum; the 43 one-line descriptions; the "Who this concerns" lines on rite subjects (catechumens, baptized candidates); the reader notes on the 10 subjects not yet fully covered; the choice of starting page, video and objections for each subject | A guided path for people in OCIA; rite distinctions must be exact and no single timeline implied | `docs/evidence/f3d-checkpoint1.md` (Checkpoint 3) | Is the structure suitable beyond one parish? Are the descriptions and the rite lines accurate? Is each starting page and objection the right one for a catechumen or candidate? | P1 | Written outcome | Not started |
| 3.7 | Doctrine pages: "Common questions and objections" (F3D) | 85 doctrine pages (117 links) now list their related apologetics pages under that label, each with the objection it answers (from the Common Questions list); not on Faith & Life, crisis-support, saint or seasonal pages; the abuse question is not added automatically | Moves readers from a doctrine to the objections raised against it | `app/topic/[slug]/page.tsx`; `docs/evidence/f3d-checkpoint1.md` | Is each pairing relevant and pastorally suitable, and fairly worded toward other Christians? | P1 | Written outcome | Not started |
| 3.8 | `/topic/sponsors-and-godparents`, `/topic/stages-of-ocia` (F3D) | The practical role of sponsors and godparents; the canonical requirements (canons 872–874, 892–893); the Rite of Sending paragraph (the ritual book was not consulted); the name “Rite for Entrance into the Order of Catechumens”; the refined 43 OCIA descriptions and “Who this concerns” lines | Rite terminology and applicability must be exact for catechumens and baptized candidates | USCCB OCIA page; National Statutes (2024); canons 788, 872–874, 892–893; CCC 1255, 1311 | Are the rite descriptions and terms correct for the current U.S. ritual book? Should the Rite of Sending be described more fully from the ritual book? | P0 | Written outcome | Not started |

## 4. Liturgical specialist

| # | Page | Passage or resource | Reason | Sources | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 4.1 | /topic/what-happens-at-mass and the 41 Mass-part pages | Every part's description, words and gestures | Readers follow it at Mass | Roman Missal (2011 U.S.); GIRM (U.S.) | Does each part match the current U.S. books? | P0 | Check each part | Not started |
| 4.2 | /topic/mass-responses, /topic/mass-postures and the printable guide (guide-mass-responses-grd) | People's responses; postures | Exact wording and U.S. adaptations | Roman Missal; GIRM 43 | Exact responses? Correct U.S. postures? | P0 | Approve or correct | Not started |
| 4.3 | /topic/holy-days-of-obligation, /topic/fasting-and-abstinence, /topic/liturgical-year, /topic/lent, /topic/advent, /topic/holy-week | Dates, obligations and U.S. norms | Practice changes by country and year | USCCB norms; Universal Norms on the Liturgical Year | Accurate, and clearly marked as U.S.? | P0 | Approve or correct | Not started |
| 4.4 | Saint profiles (24) | Feast days, and the Martyrology versus the General Roman Calendar | Several dates differ by source (`docs/evidence/saints.md` §2) | Roman Martyrology; General Roman Calendar | Are the feast lines correct? | P1 | Approve or correct | Not started |
| 4.5 | OCIA rites on /start and /topic/stages-of-ocia | Rite names and rubrics | Ritual accuracy | OCIA ritual book | Correct? | P1 (P1-4) | Approve or correct | Not started |
| 4.6 | Liturgical calendar data (DL1B): `public/liturgy/2025.json` … `2031.json`; inventory `docs/evidence/dl1b-review-inventory.csv`; rules `lib/liturgical-calendar.ts` | Celebrations, ranks, colours, optional memorials, transfers and omissions, Lectionary numbers and references, regional Ascension, holy days, penance; the 17 transcription corrections (confirm on the PDF pages given); the provisional rules for 2028-12-03 to 2031 | The shared foundation of the Daily Catholic Companion; matched only by an automated comparison | USCCB calendars LY2025–LY2028; Universal Norms; canons 1246–1253; USCCB norms | Are the data and rules correct? Is the presentation of obligations and penance sound, and general enough? Do the standing notes (`lib/liturgical-day.ts`) say enough? | P0 (before /today or the homepage card is public) | Approve or correct, date by date for the 300 flagged rows; also the presentation on `/today` and the homepage card (DL2: reading roles, obligation and penance lines, provisional wording); sample the rest. Workflow: `docs/liturgical-calendar.md` §9; each inventory row links to the date on `/liturgical-calendar` | Not started |
| 4.7 | `/prayer` (DL3): The Liturgy of the Hours, the Angelus and Regina Caeli (and their calendar-based note), the Rosary's mysteries and days, the Stations of the Cross | Liturgical accuracy of the explanations and the seasonal guidance | Easter Time is used for the Regina Caeli; the Raccolta's 1910 rubric is older | Liturgy of the Hours (General Instruction); Directory on Popular Piety 131–135, 195–202; Rosarium Virginis Mariae | Is each explanation correct for the United States today? | P1 | Approve or correct | Not started |
| 4.8 | `/today` Saint of the day (DL4); `lib/saint-of-the-day.ts` | The selection rules: saints from the calendar (principal and optional memorials), no saint on Sundays, the Lord's solemnities and feasts, Ash Wednesday, Holy Week, the Triduum and the octaves; saints' feasts within the Christmas octave shown; optional memorials there shown after the octave day; Marian and angels days pointing to topics; a saint for reflection only on free weekdays, labelled as not today's celebration | The section must never displace the Lord's day or present a reflection saint as official | General Norms for the Liturgical Year and the Calendar; the USCCB calendar | Are the rules and labels liturgically correct? | P1 | Approve or correct | Not started |
| 4.9 | `/examination-of-conscience` (DL5) | The description of the rite and the Act of Contrition's place in it; face-to-face or behind a screen described as varying by parish | Practice | Rite of Penance; CCC 1480 | Correct for the United States? | P1 | Approve or correct | Not started |
| 4.10 | `content/bible-study/` and `scripts/checks/bible-study.mjs` (DL6B) | Reading-set identity (splits by year: 17, 21, 38, 41, 42, 58, 63, 614; Mass-specific studies; exclusions in `notStudied`); the scrutiny readings; Easter Sunday's Gospels; the regional Ascension; the Pentecost Extended Vigil; the 5 Ordinary Time sets taken from the Lectionary tables (8B, 9A, 9B, 9C, 10A), to be confirmed against the printed Lectionary; the calendar's "Is 50: 4c-9a" | Liturgical accuracy | Lectionary for Mass (USCCB); General Norms | Is every set and note right for the United States? | P1 | Approve or correct | Not started |
| 4.11 | `lib/devotions.ts` (DL7) | Novena timing: the movable feasts from the calendar; fixed dates kept when a celebration is transferred or not kept (St. Joseph on March 20, 2028; St. Monica and St. Thérèse in 2028; Sts. Simon and Jude in 2029); the liturgy/custom labels | Automated only | `docs/evidence/dl7-devotions-sources.md` §5 | Should a novena follow a transferred solemnity? Are the liturgy and custom labels right? | P2 | Written outcome | Not started |
| 4.12 | `lib/journeys.ts` and the journeys (DL8) | Journey boundaries (Holy Week from Palm Sunday; Pentecost journey from the novena; regional Ascension), classifications of Holy Week, the Triduum and Pentecost, and every "Obligation" line | Automated only | `docs/evidence/dl8-journeys.md` §3 | Are the boundaries and obligations stated correctly? | P1 | Written outcome | Not started |
| 4.13 | The four DL9 topics and the regional Ascension wording across Today, Saint of the Day, Bible Study and the journeys | Season boundaries, the U.S. Epiphany and Ascension practice (provinces as in the calendar data), "depending on your province" and the Sunday default for the Bible study choice | Automated only | `docs/evidence/dl9-integration.md` | Correct for the dioceses of the United States? | P1 | Written outcome | Not started |
| 4.14 | `/topic/inside-a-catholic-church`, `/topic/how-the-mass-changes-through-the-year` (F3D) | The church building (sanctuary, altar, ambo, chair, tabernacle and lamp, font, confessional, images, reverence) and the seasonal changes of the Mass (colors, Gloria, Alleluia, Sequence, Advent and Lent norms); “seasonal changes in the liturgy” is our unconfirmed reading of the parish subject | Visitors and catechumens rely on it | GIRM 53, 62–64, 274–275, 295–318, 346; CCC 1159–1162, 1163–1173, 1179–1186, 2132; canons 858, 938, 940, 964, 1188 | Accurate, and is universal law clearly distinguished from custom? | P1 | Written outcome | Not started |

## 5. Canon law specialist

| # | Page | Passage or resource | Reason | Sources | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 5.1 | /topic/infant-baptism, /topic/baptism, /start (sponsors) | Sponsors and godparents; children of catechetical age | General law must be stated correctly | Canons 97, 852, 866, 872–874, 892–893 | Correct, with no individual determinations? | P0 | Approve or correct | Not started |
| 5.2 | /topic/married-before-ocia, /topic/marriage-sacrament | Prior marriages, the declaration of nullity process, convalidation | Readers' life decisions | Canons 1055–1165, 1671–1691 | Accurate, and does it point to the tribunal or priest? | P0 | Approve or correct | Not started |
| 5.3 | /topic/who-can-receive-communion, /topic/mass-arriving | Canons 915–916; the Eucharistic fast (canon 919) | Practice | Canons 915–919 | Correct? | P0 | Approve or correct | Not started |
| 5.4 | /topic/what-is-the-church | Abuse reporting: clergy obligations and the Vos estis wording | Must route reports correctly | Vos estis lux mundi (2019, revised 2023) | Is the description correct, and are civil authorities always first? | P0 | Approve or correct | Not started |
| 5.5 | /topic/canonization | The cause process (five-year wait; martyrs and miracles) | New in 6B | Divinus Perfectionis Magister; Normae servandae | Correct? | P1 | Approve or correct | Not started |
| 5.6 | The 13 DL4 profiles | Status and dates: every Saint, and Frédéric Ozanam as Blessed; Newman as Doctor (2025); the U.S. calendar dates and the Dicastery's memorial dates (Kateri April 17; the Martins July 29 and August 28) | Status must be exact | The Dicastery for the Causes of Saints' records (linked from each profile) | Is every status and date right at the time of release? | P0 | Confirm | Not started |

## 6. Church historian (with readers from the traditions concerned where possible)

| # | Page | Passage or resource | Reason | Sources | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 6.1 | /topic/church-history-overview, /topic/early-church, /topic/council-of-nicaea, /topic/great-schism, /topic/protestant-reformation, /topic/who-are-the-church-fathers | Historical summaries | Accuracy and fairness | The sources cited on each page | Accurate, balanced, current scholarship? | P0 | Approve or correct | Not started |
| 6.2 | /topic/jose-sanchez-del-rio | The Cristero conflict | A complex civil war | Dicastery biography | Fair and accurate? | P0-beta | Approve or correct | Not started |
| 6.3 | /topic/thomas-more-and-john-fisher | The English Reformation | Fairness to Protestants | John Paul II, 2000 letter; Dicastery | Fair to all Christians? | P0 | Approve or correct | Not started |
| 6.4 | /topic/paul-miki-and-companions, /topic/korean-martyrs, /topic/uganda-martyrs, /topic/pedro-calungsod | Persecution contexts | Governments and events, never whole peoples | Canonization homilies; Dicastery | Accurate and fair? | P0 | Approve or correct | Not started |
| 6.5 | /topic/polycarp-of-smyrna, /topic/perpetua-and-felicity, /topic/stephen-first-martyr | Dating and use of primary sources | Historicity | Martyrdom of Polycarp; Passion; Acts | Are the uncertainties stated correctly? | P1 | Approve or correct | Not started |
| 6.6 | /topic/maximilian-kolbe | The Holocaust context and the note on 1930s publications; **with a reviewer experienced in Catholic–Jewish relations** | Respect for Jewish memory | John Paul II homily (1982); Dicastery | Is the page respectful and accurate? | P0 | Approve or correct | Not started |
| 6.7 | /apologetics and the 9 tradition pages | How each tradition is described | Fairness | Each tradition's own sources (linked) | Would a member recognize the description of their own faith? | P0 | Approve or correct | Not started |
| 6.8 | The 13 DL4 profiles (`content/topics/saints.ts`, `everydayLife`) | Historical claims and uncertainty labels; especially Isidore (legends), Juan Diego (historicity debated; the Nican Mopohua), Kateri (Jesuit sources; colonization), Martin de Porres (racism in colonial Lima), Joseph (Gospels and later apocrypha), Edith Stein (Jewish–Catholic relations, with a Jewish reader if possible) | New biographies | `docs/evidence/saints.md` §8; the Dicastery's records | Is each claim accurate and each uncertainty fairly stated? Would Indigenous and Jewish readers find their history respected? | P0 | Approve or correct | Not started |
| 6.9 | DL6B studies on the Passion (Palm Sunday A, B, C; Good Friday), Lent 3–5, and Ordinary Time readings about the Pharisees, the Temple and Israel | Jewish–Catholic sensitivity: the studies cite CCC 597–598 (no collective Jewish responsibility for Christ's death) and avoid hostile framing | Passion narratives and polemical Gospel passages | *Nostra Aetate* 4; CCC 597–598; *The Gifts and the Calling of God* | Is every theme free of anti-Jewish framing? | P0 (before the Bible Study is public) | Approve or correct | Not started |
| 6.10 | `/spiritual-journeys`, Holy Week and the Paschal Triduum (DL8) | The notice that the Passion must never be read as blaming the Jewish people (CCC 597–598), and the Passion links | Automated only | CCC 597–598; *Nostra Aetate* 4 | Is the safeguard adequate? | P1 | Written outcome | Not started |
| 6.11 | `/topic/did-jesus-exist`, `/topic/faith-and-works`, `/topic/real-presence`, `/topic/council-of-nicaea` (NE3 Batch 0) | Tacitus now quoted in the Loeb translation the pages cite; the Joint Declaration's later associations (World Methodist Council 2006, Anglican Consultative Council 2016, World Communion of Reformed Churches 2017); the term transubstantiation dated to Lateran IV (1215); Socrates' account of the bishops at Nicaea checked and unchanged | Historical and ecumenical claims; the Anglican act is confirmed from Lutheran and Reformed pages only (the Anglican Communion site refused automated access) | Tacitus, *Annals* 15.44 (Loeb, LacusCurtius); LWF, WMC and WCRC pages; Socrates, *Ecclesiastical History* 1.8; Lateran IV canon 1 | Accurate and current? Is the Anglican act described correctly (“welcomed and affirmed its substance”)? | P1 | Approve or correct | Not started |
| 6.12 | `/topic/what-is-the-trinity`, `/topic/who-is-the-holy-spirit`, `/topic/trinity-in-scripture`, `/topic/does-god-exist` (NE3 Batch 1) | Historical claims: Ignatius (about 110), Justin (about 155) and Irenaeus (about 180) as witnesses, with the debate about Justin's “second place” stated; Arius's letter (Theodoret 1.4); the Arian use of Proverbs 8:22 and Athanasius's answer; Nicaea (325) and Constantinople (381), canon 1 and the Pneumatomachi; Basil (about 375) and Gregory of Nazianzus (380); the Book of Wisdom's language, place and date (NABRE introduction: about fifty years before Christ; earlier dates in older scholarship); Isaiah 40–55 and the exile (NABRE introduction) | Historical and dating claims; the NABRE introductions are the contemporary source, the Catholic Encyclopedia (1907–1912) only for older scholarship | New Advent texts named in the evidence file; Tanner, *Decrees*; Catholic Encyclopedia, “Book of Wisdom” | Accurate and current? Are the dates and the scholarly debates stated as current scholarship would state them? | P1 | Approve or correct | Not started |
| 6.13 | `/topic/who-is-the-holy-spirit`, `/topic/trinity-in-scripture` (NE3 Batch 1); with Orthodox and Jewish readers where possible | The Orthodox position on the filioque, paraphrased from the Orthodox Church in America; the 2003 North American Orthodox–Catholic agreed statement: history (Toledo 589, Leo III, 1014) and two recommendations, verified from the official text and presented as a recommendation, not a binding decision (final source verification, `docs/evidence/ne3-batch-1.md` §10); Rashi's reading of Genesis 1:26, paraphrased | Fairness to other traditions (see also 6.7, P1-9) | OCA, *The Orthodox Faith*, “Holy Spirit”; Rashi on Genesis 1:26 (Judaica Press translation); the 2003 agreed statement | Would an Orthodox or Jewish reader recognize their position as stated? | P1 | Approve or correct | Not started |

## 7. Mental-health professional

| # | Page | Passage or resource | Reason | Sources | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 7.1 | `lib/crisis.ts`; the search page | The crisis detection list, the notice wording, and which results are hidden under it (`crisisResults`) | Missed crises or harmful results | `docs/release-readiness.md` §15; `npm run check:safety` (70 cases) | Are the patterns and notice adequate? Anything to add or remove? | P0 | Approve or correct | Not started |
| 7.2 | /life and the 12 Faith & Life topics | Anxiety, loneliness, grief, shame ("Does God still love me?"), money worries | Readers in distress | The pages' own sources | Could anything diagnose, discourage treatment, or delay emergency help? | P0-beta | Approve or correct | Not started |
| 7.3 | /topic/temptation | The counsel on scrupulosity and OCD | Risk of conflating scrupulosity with sin | — | Accurate and safe? | P0 | Approve or correct | Not started |
| 7.4 | /topic/exorcism-and-deliverance, /topic/discernment | The line between mental illness and the demonic | Must never present illness as demonic | CCC 1673 | Is the line clear and safe? | P0 | Approve or correct | Not started |
| 7.5 | Held anxiety and loneliness recordings (4) | `held-recordings.json`, Phase 7 | Clinical review is the hold condition | — | Watch; suitable? | P1 | Approve each or keep held | Not started |
| 7.6 | `/prayer/seasons-of-life`, `/prayer/spiritual-protection`, `/prayer/evening` ("Look back with God") (DL3) | Prayers for anxiety, grief, illness, loneliness and hardship; the statement that prayer does not replace medical, mental-health or emergency help; the scrupulosity safeguard | People in distress land here | Existing Faith & Life clinical notes | Is the wording safe and appropriate? Are the crisis notice and referrals enough? | P0 | Approve or correct | Not started |
| 7.7 | `/topic/gianna-beretta-molla`, `/topic/monica`, `/topic/louis-and-zelie-martin` (DL4) | Molla: her choice in pregnancy and the note that the Church does not require every mother to make it; Monica: a difficult marriage and the line that patience never means staying in danger; the Martins: the deaths of four children and Louis's mental illness | Readers facing a high-risk pregnancy, an abusive marriage, child loss or a parent's dementia | Saints plan §7; existing Faith & Life notes | Is the wording pastorally safe? Are the safety lines enough? | P0 (before Molla and Monica appear on Today) | Approve or correct | Not started |
| 7.8 | `/examination-of-conscience` "If examining your conscience makes you anxious"; the Evening Examen (DL5) | Scrupulosity guidance, the line on anxiety and OCD, the 988 line; the Examen presented as optional | People with scrupulosity or OCD may use examinations compulsively | Existing Faith & Life notes | Is the wording clinically safe? Could anything encourage checking or reassurance seeking? | P0 | Approve or correct | Not started |
| 7.9 | DL6B studies on suffering, death and grief (Lent 5 A, Lazarus; OT 10C, the widow's son; OT 13B, Jairus; OT 32C, the Maccabean martyrs; All Souls) and on enemies and forgiveness (OT 7A, 7C, 24A) | Pastoral wording; the notes that forgiveness never requires remaining in danger | Grieving and harmed readers | Faith & Life notes; DL5 guidance | Is the wording pastorally safe? | P0 | Approve or correct | Not started |
| 7.10 | `/novenas-and-devotions` (DL7) | Lines on anxious or compulsive prayer, illness, finances and grief; "never a sign that someone did not pray enough"; the crisis line | Automated only | `docs/evidence/dl7-devotions-sources.md` | Are these safe for people who are scrupulous, ill or grieving? | P1 | Written outcome | Not started |
| 7.11 | `/spiritual-journeys`, Lent (DL8) | "Penance should never harm your health …", the link to scrupulosity help, "Choose what you can sustain; Lent is not a test" | Automated only | — | Safe for people with eating disorders, illness or scrupulosity? | P1 | Written outcome | Not started |
| 7.12 | Search crisis support, two levels (F3B; audit P0-1) | **Level 1** (new): any search mentioning suicide or self-harm (`isSensitiveSubject` in `lib/crisis.ts`: "suicide", "suicide prevention", "is suicide a sin", "self-injury", misspellings) shows, above unfiltered results: *"If you or someone you know is struggling with thoughts of suicide or self-harm, support is available. In the United States, call or text 988. Outside the United States, visit Find a Helpline. If there is immediate danger, contact local emergency services."* **Level 2** (existing, unchanged): personal disclosures and danger keep the full notice and restricted results. Never both; both independent of the search index | Provisional safety improvement; automated checks only | `docs/evidence/f3b-refinements.md` §4 | Is the wording right? Should any Level 1 terms be Level 2, or the reverse? Should results be ordered differently under Level 1? | **P0** | Written outcome | Not started |
| 7.13 | Search mappings for hardship words (F3B) | "depressed", "depression", "feeling low" → `are-my-feelings-sinful` (first), `does-god-still-love-me`; "feeling low" shows `discernment` (Spiritual Warfare category) second. "hopeless" left unmapped (deferred). Not a diagnosis; no spiritual-failure framing; the topics recommend a doctor or counselor F3D (2026-12-01) added grief phrases ("my mom just died", "passed away") that bring *Coping with grief* first; is that right? F3D closeout (2026-12-01, owner-approved): first-person wishes not to be alive ("I wish I had died", "I wish I were dead", "I wish I wouldn't wake up", "I wish I could die", "I wish I was never born") now show the full crisis notice; others' deaths ("I wish my dad hadn't died") do not. Is this list right, and what else should it cover? Keyword detection has false negatives and occasional false positives. | Provisional; automated checks only | `content/search-entries.ts` `searchCorrections` | Are these destinations safe and helpful? Should "hopeless" or other words be mapped, or treated as crisis signals? | P0-beta (raised by the owner, F5A: mandatory before a private beta) | Written outcome | Not started |
| 7.14 | `/life` Faith & Life prompts that route emotional distress (F3C audit, finding L4; `content/faith-and-life.ts`) | "Unwanted thoughts keep coming to me" → `temptation` (Spiritual Warfare category); "I feel low and can't tell whether it's spiritual" → `discernment` (Spiritual Warfare); "I have a big decision to make" → `discernment`; "Evil and spiritual things frighten me" → `spiritual-warfare`; "Does my life have value?" → `does-god-still-love-me` (no crisis notice on the destination) | Intrusive thoughts (common in OCD and anxiety) framed as temptation can worsen scrupulosity; low mood routed into the Spiritual Warfare section invites a spiritual reading of a health condition; "Does my life have value?" may come from someone at risk | F3C audit §2 L4 (`docs/evidence/f3c-ux-audit.md`). F3C did not change any prompt, destination or notice; since F3C these prompts sit inside each category's "more questions" disclosure (none of them is among the two questions shown first), which is an editorial change and not a safety measure | Are these destinations safe? Proposed for your decision, not applied: "Thoughts I don't want keep coming back" leading first to a page that says intrusive thoughts are not sins and that a doctor can help; "I've been feeling low for a while" → `are-my-feelings-sinful`; should `does-god-still-love-me` show the brief support notice? Should `discernment` stay in the Spiritual Warfare category? | P0-beta | Written outcome | Not started |

## 8. Safeguarding professional

| # | Page | Passage or resource | Reason | Sources | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 8.1 | Search: "someone is abusing my child", "my dad hurts me", and 50 more | **P0-8 sign-off.** Behavior: the urgent notice first; martyr, saint, warfare, grief, forgiveness (for child disclosures) and external results are hidden | Abuse disclosures | `docs/release-readiness.md`, Phase 8; `npm run check:safety` | Is this the right behavior? Should any result be shown at all for a child disclosure? | P0 | Sign off P0-8 or correct | Not started |
| 8.2 | /topic/what-is-the-church, /topic/raising-children-in-faith, /topic/forgiving-someone-who-hurt-you | Abuse-reporting guidance; police first; forgiveness never requires contact | Unsafe reconciliation; reporting to the Church instead of the police | USCCB reporting page | Is anything unsafe? | P0 | Approve or correct | Not started |
| 8.3 | Young martyr profiles: /topic/jose-sanchez-del-rio, /topic/pedro-calungsod, /topic/uganda-martyrs, /topic/korean-martyrs; the Young Saints introduction; the note for young readers | Children read these | No child encouraged to stay in danger | `docs/evidence/saints.md` §5 | Is every page safe for a child? | P0-beta | Approve or correct | Not started |
| 8.4 | The held Pedro Calungsod sentence (`docs/evidence/saints.md` §7) | "could have fled but stayed…" | Held pending this review | — | May it return, with what framing, or should it stay out? | P1 | Decide | Not started |
| 8.5 | St. Maria Goretti (unpublished) | Deferred profile | Must be co-written with a safeguarding professional and a priest | Plan §7.3 | Do you agree to co-author? | P1 | Co-author, or keep deferred | Not started |
| 8.6 | Hotline numbers (decision D7) | Whether to add verified domestic-violence and child-abuse hotlines to the notice | Today: 988, 911 and findahelpline.com only | `components/crisis-notice.tsx` | Which numbers, and for which countries? | P0 | Decide | Not started |
| 8.7 | Private beta (`docs/beta-testing-plan.md`) | Excluding vulnerable testers from unreviewed sensitive pages | Duty of care | — | Is the plan adequate? | P0-beta | Approve | Not started |
| 8.8 | `/topic/josephine-bakhita`, `/topic/kateri-tekakwitha`, `/topic/teresa-benedicta-of-the-cross`, and every young or martyr profile when shown on `/today` (DL4) | Bakhita: enslavement told without describing the abuse, with a line on trafficking help; Kateri: a young person, harsh penances "not something to imitate"; Edith Stein: murder at Auschwitz; whether young-martyr profiles may be named and linked on their feast days on Today | Children and survivors may read these pages; Today reaches everyone | Saints plan §7; `content/today.ts` todayHold | Is each page safe? May each held profile be featured on Today (introduction and lesson) after review? | P0 (before these profiles appear on Today) | Approve, correct, or keep held | Not started |
| 8.9 | The children's and teenagers' examinations (USCCB *Let the Children Come* and *What Must I Do?*), **held**: not linked, searchable or savable, kept only in `docs/evidence/dl5-held-examinations.json` (DL5 closeout); the line "What others did to you is not your sin" (DL5) | Whether each may be recommended to its audience (the young-adults text asks directly about sexuality, abortion and drugs); and the rejected Little Rock and Arlington guides (`docs/evidence/dl5-examination-sources.md`) | Children and teenagers; abuse survivors | Safeguarding plan; CCC 2282 | May each be recommended, with what note? Is the abuse line enough? | P0 (before these are recommended publicly) | Approve, add a note, or remove | Not started |
| 8.10 | `/novenas-and-devotions` (DL7) | The abuse and safety line in the circumstances section; the St. Jude Shrine link, whose site invites petitions (optional, labelled) | Automated only | — | Is the safety guidance adequate? | P1 | Written outcome | Not started |

## 9. Priest experienced in authorized deliverance ministry

| # | Page | Passage or resource | Reason | Sources | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 9.1 | /category/spiritual-warfare (10 topics) | Whole section | Avoid sensationalism and fear; ordinary Christian life first | CCC 391–395, 407–409, 2850–2854 | Balanced, sober, faithful? | P0 | Approve or correct | Not started |
| 9.2 | /topic/exorcism-and-deliverance, /topic/satan-and-demons, /topic/occult-practices | Terms (oppression, obsession, infestation); when to contact a priest; no self-diagnosis | High misuse risk | CCC 1673, 2115–2117 | Accurate? Any instruction a layperson could misuse? | P0 | Approve or correct | Not started |
| 9.3 | /topic/sacramentals | No "charm" language; the Miraculous Medal as private revelation | Superstition risk | CCC 1667–1679; Directory on Popular Piety | Correct? | P1 | Approve or correct | Not started |
| 9.4 | Passages attributed to Fr. Chad Ripperger (/topic/temptation, /topic/capital-sins, /topic/spiritual-warfare) | One theologian's views | Must be distinguished from Church teaching | Sensus Traditionis texts | Is the attribution clear and balanced? | P1 | Approve or correct | Not started |
| 9.5 | Held candidates: the devil (2), the occult (1), exorcism (2); rejected deliverance prayers | `docs/evidence/multimedia.md`, Phase 7 | Hold condition | — | Watch; suitable? Do you agree with the rejections? | P1 | Approve each or keep held | Not started |
| 9.6 | `/prayer/spiritual-protection` (DL3) | The lay protection prayers (Sign of the Cross, Our Father, the short St Michael antiphon, Leo XIII's prayer to St Michael in its 1925 text (DL3 closeout), Guardian Angel prayer, "Visit, we beseech Thee"), and the guidance that exorcism and deliverance formulas are reserved, and that anxiety or illness is not evidence of demonic activity | Spiritual warfare is a restricted area | CCC 1673, 2850–2854; the existing spiritual warfare topics | Is anything here inappropriate for lay use, or anything missing? | P0 | Approve or correct | Not started |

## 10. Copyright and permissions reviewer

Inventory: `docs/permissions-inventory.md` ("Phase 8 reconciliation"). The draft inquiries there are ready to adapt; none has been sent.

| # | Material | Where | Reason | Questions | Priority | Required | Status |
|---|---|---|---|---|---|---|---|
| 10.1 | Roman Missal people's responses (ICEL) | 41 Mass pages; /topic/mass-responses | ICEL's web policy covers non-commercial use; confirm it is current and applies | Does our use fall within the policy? | P0 | Written confirmation, or remove the texts | Not started |
| 10.2 | Vatican and LEV texts: documents, papal quotations (including Phase 6B homilies), Compendium prayers | Throughout; /topic/our-father, /topic/hail-mary | LEV copyright | Is short attributed quotation acceptable? Draft A | P0 | Written outcome | Not started |
| 10.3 | Catechism quotations | Throughout | USCCB permission terms; the footer notice | Does the notice meet the terms? | P0 | Confirm | Not started |
| 10.4 | Scripture | Throughout | Paraphrase policy (no NABRE wording) | Spot-check 20 paraphrases for closeness | P0 | Confirm | Not started |
| 10.5 | Archbishop Sheen's books (1936–1941) quoted and linked as Internet Archive scans; the held Vision Video recording | 6 pages; held list | U.S. renewal status unknown | Are they public domain? May we link the scans? | P0 | Confirm, or remove the links and quotations | Not started |
| 10.6 | Contemporary authors (Barron, Schmitz, Akin, Heschmeyer, Scalia and others) and Fr. Ripperger | Throughout | Short attributed quotations | Is this fair use, or should we ask? Draft B | P0 | Legal advice or permission | Not started |
| 10.7 | Teresa of Calcutta's name and words | /topic/teresa-of-calcutta | Protected by the Missionaries of Charity; only a Pope's quotation is used | Is this acceptable? Draft C | P1 | Confirm | Not started |
| 10.8 | Other traditions' texts (Qur'an translations, LDS, Watchtower, OCA and others) | Debate sections; tradition pages | Short quotations stating their own positions | Acceptable? | P1 | Confirm | Not started |
| 10.9 | OpenStreetMap parish data (ODbL), OpenFreeMap and OpenMapTiles | /find-a-parish | Attribution and share-alike for the derived dataset | Is our attribution and dataset notice compliant? | P0 | Confirm | Not started |
| 10.10 | Recordings and printable PDFs | 365 recordings; 4 guides | Linked on the publishers' own channels and sites, not hosted | Confirm that linking needs no permission | P1 | Confirm | Not started |
| 10.11 | Liturgical calendar facts (DL1B), as shown on `/liturgical-calendar`, `/today` and the homepage (DL2) | `content/liturgy/transcribed/`, `public/liturgy/` | Facts compiled from the USCCB annual calendars (© USCCB, all rights reserved): dates, titles, ranks, colours, Lectionary numbers, reading references and short functional phrases ("or, for the Day of Prayer, …"). No calendar prose; the PDFs are not committed or hosted. Interpretation: *Feist* (facts not protected; compilations only in selection and arrangement); Copyright Office Circular 33 (names and short phrases) | Is the compilation acceptable as it is? Is the structure our own, rather than the USCCB's selection and arrangement? Should anything be removed (for example the votive-Mass phrases)? | P0 (before DL1C is public) | Written outcome | Not started |
| 10.12 | Prayer texts (DL3): `content/prayers.ts`; record `docs/evidence/dl3-prayer-permissions.md` | 26 texts from the Baltimore Catechism (1885/1921), the Raccolta (1910) and Blessed Be God (1925, added in the DL3 closeout); short formulas; the texts linked rather than reproduced | Public-domain reasoning by publication date | Is each public-domain conclusion sound? Is the treatment of the Divine Mercy, St Michael, Creed and Liturgy of the Hours texts right? | P0 (before the Prayer Companion is public) | Written outcome | Not started |
| 10.13 | Saint profiles (DL4): quotations in the 13 new profiles (Augustine's *Confessions* IX.11, Pilkington translation, 1876; Newman, *Meditations and Devotions*, 1893) and the external biography links (`docs/evidence/dl4-saint-links.json`) | Public-domain quotations; links only, no external biography text reproduced | Is each quotation public domain, and is linking (not copying) Vatican News, the Dicastery and vatican.va appropriate? | P1 | Written outcome | Not started |
| 10.14 | DL5 examinations: linked only (USCCB, Archdiocese of Washington and Diocese of Arlington brochure, Catholic Review, Jesuits); the public-domain Act of Contrition (Baltimore Catechism) reused | Linking, not copying; the USCCB PDF's own reuse statement | Is linking to each appropriate? | P1 | Written outcome | Not started |
| 10.15 | DL6B: links to St. Paul Center (Hahn), Word on Fire (Barron) and Catholic Productions (paid); the *Catena Aurea* on isidore.co (the Matthew and Mark pages state the 1842 Oxford translation; the Luke and John pages state no edition, but DL6C phrase-matching found their text in the Oxford 1843 and 1845 scans: Luke 28/40, John 21/40, control 0/40; `docs/evidence/dl6c-verification.md`) | Linking only; *Catena* public-domain status | Is linking appropriate? Is the isidore.co text of Luke and John the public-domain Oxford translation? | P1 | Written outcome | Not started |
| 10.16 | DL7: eight novena texts and the USCCB litanies and antiphons, linked only (USCCB; Diocese of La Crosse; Archdiocese of Los Angeles; Marian Fathers; Society of the Little Flower; Claretians; Catholic Culture); no text copied (checked) | Linking only | Is linking appropriate? Is any linked copy unauthorized? | P2 | Written outcome | Not started |
| 10.17 | Material that stays quoted after the F5C corrections (Checkpoints 4–6) | `docs/evidence/f5c-permissions-corrections.md` (“What remains quoted” and the Checkpoint 6 section) | The owner retained it on a stated basis (public domain, the Catechism or ICEL notice, short terms, prayers), and the Bible Study themes were checked by reading, not by machine comparison | Is each retained item acceptable on the stated basis? Do any Bible Study themes still follow the NABRE too closely? Are our own translations of public-domain originals free to use? | P0 | Written outcome | Not started |
| 10.18 | New Scripture paraphrases and notes (NE3 Batch 1) | The six Batch 1 topics; `docs/evidence/ne3-batch-1.md` (“Permissions”) | Under the paraphrase policy (10.4): NABRE wording replaced by original paraphrase; what remains quoted is single words, phrases worded identically in the King James or Douay-Rheims, phrases already in the committed text, and Scripture quoted by the Catechism or Dei Verbum. Rashi and the OCA are paraphrased with attribution; short quotations from public-domain New Advent translations | Are any paraphrases too close to the NABRE? Are the remaining quotations acceptable? | P0 | Confirm | Not started |

---

## 11. Academic reviewers: Advanced Catholic Studies, subjects 0–3 (batch E2, 2026-11-28)

**Who:** a professor of philosophy (subjects 1–3) and a professor of theology (subject 0 and every "Church teaching and open questions" note), ideally at a Catholic university or seminary. **Not contacted** (decision 10: qualified academic review is required before public publication).

**Where:**
- `/learn/studies` and the four subject pages;
- 50 lesson pages under `/learn/studies/…`;
- data in `content/curriculum/*.ts`;
- every resource, with what each lesson asks the learner to read: `docs/evidence/studies.md`.

**Status of the material:**
- Lesson text was written with AI assistance, from general knowledge of the field and the resources' own descriptions and tables of contents.
- Links, titles and authors were verified by request. No resource was read or watched in full.

| # | Item | Questions | Priority | Required | Status |
|---|---|---|---|---|---|
| 11.1 | Subject and module structure (4 subjects, 17 modules, 50 lessons) | Is the order sound? Are important topics missing, such as philosophy of language, aesthetics, or a separate history of medieval Jewish and Islamic thought? Is anything misplaced? | P0 | Written assessment | Not started |
| 11.2 | Every lesson's introduction, "why it matters", outcomes and key terms | Accurate? Fair to the positions described? Level labels right? | P0 | Corrections | Not started |
| 11.3 | Every "Church teaching and open questions" note (26 lessons) | Is anything stated as doctrine that is opinion, or as open that is taught? Are the cited Catechism, council and encyclical paragraphs right? | P0 | Corrections (theologian) | Not started |
| 11.4 | Resource choices and the sections assigned | Are these the best free resources? Are the assigned sections (chapters, articles, Stephanus pages, encyclopedia sections) right? Are any too advanced or too slight for their step? | P0 | Corrections | Not started |
| 11.5 | Non-Catholic and secular perspectives (Hume, Kant, Mill, Kenny, Mackie, Plantinga, the SEP and IEP) | Are opposing views represented at full strength and labelled fairly? | P0 | Assessment | Not started |
| 11.6 | Thomism and legitimate pluralism (lessons "Thomism and the Church Today", "Essence and Existence", "Analogy and the Transcendentals", "Debates in Natural Law Theory") | Is St. Thomas commended without presenting Thomism as binding? Are Scotist, Suárezian, transcendental, analytical and new-natural-law positions treated fairly? | P0 | Assessment | Not started |
| 11.7 | Optional books (23) and their editions | Are these the right books? Are the editions and levels right? | P1 | Corrections | Not started |
| 11.8 | Gaps to decide: biblical languages and Latin, which have no verified free grammar yet; paid courses, of which none was found that could be verified as adding value; the excluded Open Yale PHIL 176 | Should these be filled, and with what? | P1 | Recommendation | Not started |
| 11.9 | Open Yale PHIL 176 candidate lectures 2, 3, 5 and 10–13 (held; decision D10). Details in `docs/evidence/held-recordings.json` and `docs/evidence/studies.md` | Do they fit the mind-and-body and personal-identity lessons, labelled as a secular argument against the soul? A safeguarding reviewer (package 8) must also approve the lecture pages | P1 | Philosophy and safeguarding sign-off | Not started |
| 11.10 | The 18 references marked "Relevant section reviewed" and the closeout corrections | Do the corrected sections support the lessons? | P0 | Confirm | Not started |

**Also added to existing packages:**
- **Package 10 (permissions):** the Fordham translator licence for *On Being and Essence*; Early Modern Texts' terms; the exclusion of isidore.co texts.
- **Package 8 (safeguarding):** the "Problem of Evil" lesson's pointer to Faith & Life; whether Open Yale PHIL 176 may be linked (its course description includes the permissibility of suicide); confirmation that no Advanced Studies page appears under crisis guidance, which `check:studies` tests.

### Package 11 additions: subjects 5–8 (batch E3, 2026-11-28)

**Who:** a Scripture scholar (subject 5), a Church historian and a patristics scholar (subjects 7–8), and a theologian (subject 6 and all teaching notes). Not contacted.

| # | Item | Questions | Priority | Required | Status |
|---|---|---|---|---|---|
| 11.11 | Subject 5: inspiration, inerrancy and the canon lessons; the balance of historical-critical (Yale) and Catholic resources | Is the teaching on inerrancy stated accurately, including the open questions after Dei Verbum 11? Are the historical-critical resources labelled fairly? | P0 | Corrections | Not started |
| 11.12 | Subject 5: Gospels, historical Jesus and Paul lessons | Are the descriptions of the Synoptic problem, the historical-Jesus quests and the New Perspective accurate and fair? | P0 | Corrections | Not started |
| 11.13 | Subject 6: development of doctrine, infallibility and the sense of the faithful | Are defined teaching and theological theory (Newman) clearly distinguished? Are the conditions of infallibility stated precisely? | P0 | Corrections | Not started |
| 11.14 | Subject 7: patristic dates, attributions and the Origen note | Are dates and authorship (the Didache, Diognetus) stated with appropriate uncertainty? Is the note on the Origenist condemnations accurate? | P0 | Corrections | Not started |
| 11.15 | Subject 8: Unam Sanctam, the schism and Vatican II interpretation | Is the statement on what in Unam Sanctam is generally regarded as defined accurate? Are the Catholic and Orthodox narratives and the continuity and rupture debate fairly presented? | P0 | Corrections | Not started |
| 11.16 | The 95 E3 references marked "Relevant section reviewed" | Do the cited passages support the lessons? | P1 | Confirm | Not started |

### Package 11 addition: E3 closeout (2026-11-28)

| # | Item | Questions | Priority | Required | Status |
|---|---|---|---|---|---|
| 11.17 | "The Filioque Controversy" (Subject 8) | Are the Catholic position (Catechism 246–248, Florence) and the Orthodox position stated accurately and fairly? Is the history (Toledo, Photius, Benedict VIII, Florence) accurate? Ideally reviewed by both a Catholic and an Orthodox scholar | P0 | Corrections | Not started |

**Package 10 additions:**
- the Tanner translation on papalencyclicals.net (council texts used by topic pages and by Lateran IV, Florence, Trent and Unam Sanctam);
- the EWTN copy of the 1995 Vatican clarification.

**Package 8 addition:** confirm that the wording of the content notes (martyrdom lessons) and the Yale lecture notes is appropriate.

### Package 11 additions: subjects 9–11 (batch E4, 2026-11-28)

**Who:**
- a systematic (dogmatic) theologian for all three subjects;
- ideally specialists in Trinitarian theology and Christology, ecclesiology, and Mariology;
- an Orthodox reader for the procession, primacy and Marian lessons;
- a Lutheran or Reformed reader for justification, the atonement and the saints.

None has been contacted.

| # | Item | Questions | Priority | Required | Status |
|---|---|---|---|---|---|
| 11.18 | Subject 9: Trinity and the procession of the Spirit | Are the dogmatic terms (procession, relation, person, mission) stated precisely? Are Augustine, Aquinas, the Cappadocians and the Orthodox emphasis on the Father as sole source represented accurately and fairly? Is the line between dogma and explanatory model clear? | P0 | Corrections | Not started |
| 11.19 | Subject 9: Christology | Are the hypostatic union, the two wills and the Oriental Orthodox common declarations stated accurately? Is the debate on Christ's knowledge, including Pius XII (*Mystici Corporis* 75) and the ITC (1985), fairly presented? | P0 | Corrections | Not started |
| 11.20 | Subject 10: original sin, grace and justification | Are Trent, Orange, the Thomist–Molinist question (Paul V, 1607), de Lubac and the Joint Declaration stated accurately? Are the Lutheran and Orthodox positions fair? Is the treatment of evolution and *Humani Generis* 37 accurate? | P0 | Corrections | Not started |
| 11.21 | Subject 10: atonement and eschatology | Is penal substitution fairly presented and the Catholic position precisely stated? Are purgatory, hell and the debate on hope for universal salvation (Balthasar and Martin) presented with the right authority levels? | P0 | Corrections | Not started |
| 11.22 | Subject 11: Church, papacy and collegiality | Are "subsists in", *Communionis Notio*, collegiality and the ecumenical documents on primacy (Ravenna; the Moscow response; *The Bishop of Rome*, 2024) stated with the correct status? | P0 | Corrections | Not started |
| 11.23 | Subject 11: Mariology and the saints | Are the four Marian dogmas, the 2025 note *Mater Populi Fidelis*, the 2024 norms on apparitions and the status of canonizations stated precisely? Are the Orthodox, Anglican and Lutheran positions fair? | P0 | Corrections | Not started |
| 11.24 | The 198 E4 references marked "Relevant section reviewed" | Do the cited passages support the lessons? | P1 | Confirm | Not started |

**Package 10 additions:**
- *Benedictus Deus* on Papal Encyclicals (translator not named);
- the Council of Orange canons on Fordham (translation not credited);
- the Papal Encyclicals texts of Vatican I and *Ineffabilis Deus*, now also used in E4 (translations not credited);
- the Lutheran confessions on BookOfConcord.org (confirm the edition and rights).

**Package 8 addition:** whether "Purgatory, Hell and Christian Hope" needs a short pastoral note for anxious or scrupulous readers.

### Package 11 additions: E4 closeout (2026-11-28)

| # | Item | Questions | Priority | Required | Status |
|---|---|---|---|---|---|
| 11.25 | "The Resurrection of Jesus Christ" and "The Mysteries of Christ's Life" (Subject 9) | Are the distinctions between historical event, transcendent event, theological interpretation and defined teaching stated accurately? Is Aquinas fairly represented? | P0 | Corrections | Not started |
| 11.26 | "Predestination, Grace and Human Freedom" (Subject 10) | Are Orange, Trent, Catechism 600 and 1037, Aquinas on reprobation, and the Thomist–Molinist question stated precisely? Are the Lutheran and Reformed positions fair? Is anything in the lesson deterministic or likely to cause distress? | P0 | Corrections | Not started |
| 11.27 | Coverage commitments for E5 and E6 (Palamas; laity and religious life; Eastern Catholic Churches; liberation and feminist theologies) | Are the placements and the intended coverage academically appropriate and balanced? | P1 | Confirm | Not started |

**Packages 1 and 8 additions:** review the wording of the two pastoral notes, on "Purgatory, Hell and Christian Hope" and "Predestination, Grace and Human Freedom". The questions:
- Do they point readers with persistent religious anxiety or scrupulosity to appropriate pastoral and professional help?
- Do they avoid encouraging reassurance-seeking or self-diagnosis?

### Package 11 additions: subjects 12–13 (batch E5, 2026-11-28)

**Who:**
- a sacramental and liturgical theologian, ideally with an Eastern Catholic liturgist;
- a spiritual theologian;
- a moral theologian;
- a scholar of Catholic social teaching;
- a Catholic bioethicist.

None has been contacted.

| # | Item | Questions | Priority | Required | Status |
|---|---|---|---|---|---|
| 11.28 | Subject 12: sacramental and Eucharistic lessons | Are Trent, Florence and the Catechism stated precisely? Are the Eastern practices (Chrismation, married clergy, the minister of marriage) and the Lutheran, Reformed and Baptist positions fair? | P0 | Corrections | Not started |
| 11.29 | Subject 12: liturgy lessons | Are liturgical law (Traditionis Custodes, current on 2026-11-28), doctrine and legitimate diversity correctly distinguished? Is the Eastern Catholic lesson accurate, and does it avoid treating the Latin Church as the whole Church? | P0 | Corrections | Not started |
| 11.30 | Subject 12: spiritual theology, mysticism and discernment | Are the schools fairly presented? Is it clear that extraordinary experiences are not required for holiness? Is the states-of-life teaching complete? | P0 | Corrections | Not started |
| 11.31 | Subject 13: moral foundations and virtues | Are the sources of morality, conscience, sin and culpability, double effect and cooperation stated precisely and with the right authority levels? | P0 | Corrections | Not started |
| 11.32 | Subject 13: Catholic social teaching and liberation theology | Are binding principles distinguished from prudential judgments? Is the lesson politically non-partisan? Are Gutiérrez and the 1984 and 1986 instructions represented accurately? | P0 | Corrections | Not started |
| 11.33 | Subject 13: bioethics and sexual ethics | Is the teaching accurate, including the declarations in *Evangelium Vitae* 57, 62 and 65? Is the language compassionate and precise? Are *Amoris Laetitia* 8 and *Fiducia Supplicans* presented fairly? | P0 | Corrections | Not started |
| 11.34 | The 198 E5 references marked "Relevant section reviewed" | Do the cited passages support the lessons? | P1 | Confirm | Not started |

**Package 1 (pastoral) and package 8 (safeguarding) additions:** review the seven pastoral notes and three content notices in E5, covering:
- holiness and fasting;
- the dark night and depression;
- conscience and scrupulosity;
- sin and culpability;
- the beginning and end of life (including the 988 and findahelpline.com notice);
- sexual ethics;
- abuse reporting in spiritual direction.

The questions: do they avoid encouraging scrupulosity or self-diagnosis, and do they point to appropriate pastoral, medical and civil help? **The bioethics and sexual-ethics lessons need pastoral review before release** (plan §14).

**Package 10 additions:** the Peers translations on CCEL (*Dark Night*; *Way of Perfection*); Quo Primum on Papal Encyclicals; the Catholic Culture copy of the 1996 Eastern instruction.

### Package 11 additions: subjects 4 and 14–16 (batch E6, 2026-11-29)

**Who:**
- a patristic and medieval scholar (Augustine, Anselm, Aquinas, Bonaventure);
- a Newman scholar;
- a historian of twentieth-century theology;
- an ecumenist, ideally with an Orthodox reader and an Eastern Catholic reader;
- a scholar of Catholic–Jewish relations, ideally with a Jewish reader;
- a scholar of Islam, ideally with a Muslim reader;
- a fundamental theologian;
- a theologian familiar with feminist theology;
- a historian or philosopher of science;
- a philosopher of mind;
- a scholar of AI ethics.

None has been contacted.

| # | Item | Questions | Priority | Required | Status |
|---|---|---|---|---|---|
| 11.35 | Subject 4: Augustine, Aquinas, Anselm, Bonaventure | Are the works, dates and arguments accurate? Is it clear what the Church adopted from each author and what remains one theological voice? Is the Aquinas reading path well chosen? | P0 | Corrections | Not started |
| 11.36 | Subject 4: Newman and the twentieth-century masters | Are Newman, Gilson, Maritain, de Lubac, Congar and Ratzinger represented fairly, including the *Humani Generis* debate and the status of Ratzinger's writings? | P0 | Corrections | Not started |
| 11.37 | Subject 14: ecumenism and the Christian East | Is every dialogue text's status correct (agreed statement, study document, joint or common declaration)? Are the Orthodox, Oriental Orthodox, Assyrian and Eastern Catholic positions fair in their own terms? Is the Palamas lesson balanced? | P0 | Corrections | Not started |
| 11.38 | Subject 14: Protestant traditions, Judaism, Islam, other religions | Are other traditions represented by their own sources and without triumphalism? Is the teaching on the Jewish people (including *Gifts and Calling*) and on Islam precise? | P0 | Corrections | Not started |
| 11.39 | Subject 15: apologetics and contemporary challenges | Are opposing arguments stated at full strength? Are claims about the historical Jesus and the Resurrection measured? Is the authority lesson accurate about infallibility? | P0 | Corrections | Not started |
| 11.40 | Subject 15: feminist theology | Are the history, approaches, diversity, contributions and criticisms accurate and fair? Is scholarship distinguished from advocacy? Are the CDF 2004 and USCCB 2011 documents described within their scope? | P0 | Corrections | Not started |
| 11.41 | Subject 16: science, mind and AI | Is the science current and correctly separated from hypothesis, philosophy, teaching, prudential judgment and speculation? Are the Galileo, evolution and AI lessons accurate? Is *Magnifica Humanitas* represented faithfully? | P0 | Corrections | Not started |
| 11.42 | The 139 E6 references marked "Relevant section reviewed" | Do the cited passages support the lessons? | P1 | Confirm | Not started |

**Package 1 (pastoral) and package 8 (safeguarding) additions:**
- the pastoral notes on doubt (atheism lesson), suffering (evil lesson) and AI companionship (with 988 and findahelpline.com);
- the Shoah content notice on the lesson on the Jewish people.

The question: are they accurate, compassionate and appropriately directive toward pastoral and professional help?

**Package 10 additions:**
- Galileo's *Letter to the Grand Duchess Christina* on Fordham (copyright status uncertain, per Fordham);
- the Maritain Center's online books (rights not stated);
- the St Andrews Encyclopaedia articles (CC BY-NC);
- the *Pensées* (Trotter) and *Orthodoxy* on CCEL (public domain per CCEL).

### Package 11 and package 10 additions: F1 closeout (2026-11-29)

| # | Item | Questions | Priority | Required | Status |
|---|---|---|---|---|---|
| 11.43 | Subject 13 "Political Authority, War and Peace": the death-penalty additions | Are Catechism 2267 (2018), the CDF letter, *Evangelium Vitae* 56, *Fratelli Tutti* 263–270 and Aquinas (II-II q. 64 a. 2) represented accurately, with current authoritative teaching distinguished from historical positions? (moral theologian) | P0 | Corrections | Not started |
| 11.44 | The Pentecostal tradition page and the lesson "Evangelical and Pentecostal Christianity" | Are the Assemblies of God and Church of God statements represented fairly, the denominational differences right, and the Catholic comparison accurate? (ecumenist, ideally with a Pentecostal reader) | P0 | Corrections | Not started |
| 11.45 | The lesson "Miracles and the Laws of Nature": new primary sources | Do *Dei Filius* ch. 3 and canon 3.4 and Summa I q. 105 a. 7 support the outcomes, with defined teaching separated from Aquinas's definition? (philosopher or theologian) | P1 | Confirm | Not started |

**Package 10 additions (F1 closeout):**
- The Boas translation of the *Itinerarium* (1953) is in copyright: renewal RE094493, 1981. It is **not linked**, although CCEL and EWTN host it.
- Gilson's *Reason and Revelation in the Middle Ages* (1938) is in copyright: renewal R375693, 1965. It is **not linked**, although an archive.org copy carries a Public Domain Mark.
- The Assemblies of God and Church of God statements are linked, with short quotations only.
- The Joint Declaration quotations in four beginner topics were read against two third-party HTML copies (IARCCUM and Catholic Culture), which agree. Human verification against the official PDF remains required (package 2).

---

## 12. Accessibility and usability reviewer (new grouping, F1 closeout)

**Who:** an accessibility specialist with experience of screen readers, together with usability testers from the beta (`docs/beta-testing-plan.md`). None has been contacted.

| # | Page | Item | Why | Reference | Question | Priority | Required | Status |
|---|---|---|---|---|---|---|---|---|
| 12.1 | Whole site | Assistive-technology testing: VoiceOver (iPhone and Safari) and TalkBack (Android and Chrome), keyboard only, zoom to 200% | Automated checks only so far | `docs/release-readiness.md` P0-5; §20 A–C | Can every task be completed? What blocks? | P0 | Fix blockers | Not started |
| 12.2 | Home, Discover, Journey, Educational Paths | Guided usability tasks T1–T9 | No user observed yet | P1-5; beta plan | Where do people get lost? | P1 | Log and fix | Not started |
| 12.3 | `/`, `/explore`, `/start`, `/learn` | Beginner wayfinding (F1 findings F1-06 and F1-07, approved for F3) | Several similarly named entry points | `docs/final-curriculum-reconciliation.md` §4 | Does the F3 design give one clear starting point? | P1 | Approve the F3 design | Not started |
| 12.4 | `/liturgical-calendar` (DL1C), `/today` and the homepage Today card (DL2) | The month grid (arrow keys, announcements), the selects, the day details and disclosures, with VoiceOver, TalkBack, keyboard only and real 200% zoom | Automated checks only (axe 0 violations; `docs/evidence/dl1c-verification.md` §3) | WCAG 2.2 AA | Can a screen-reader user find a date and hear its celebration? Is the grid's keyboard model clear? On Today and the homepage: is the day announced sensibly, and are the four parts easy to move between? The homepage Explore grid overflows at 200% text (F3) | P0 (before the calendar is linked) | Fix blockers | Not started |
| 12.5 | `/prayer` and its collections (DL3) | Reading prayer texts with a screen reader (the ℣ and ℟ markers are announced as "Leader" and "All"), page navigation chips, real zoom, keyboard use | Automated checks only (axe 0 violations in 32 runs; `docs/evidence/dl3-verification.md`) | WCAG 2.2 AA | Can someone pray from these pages comfortably with assistive technology? | P1 | Fix blockers | Not started |
| 12.6 | `/today` Saint of the day (DL4) | The Saint of the day section: labels for celebrations, optional memorials and saints for reflection; external links that open new tabs | Automated checks only (axe 0 violations in 24 runs; `docs/evidence/dl4-verification.md`) | WCAG 2.2 AA | Is the section clear and comfortable with a screen reader, keyboard and zoom? | P1 | Fix blockers | Not started |
| 12.7 | `/examination-of-conscience` and the Evening Examen on `/today` (DL5) | Long page with an in-page menu, PDF and web cards, the Act of Contrition | Automated checks only (axe 0 violations in 8 runs; keyboard focus visible; `docs/evidence/dl5-verification.md`) | WCAG 2.2 AA | Is the page comfortable with a screen reader, keyboard and zoom? | P1 | Fix blockers | Not started |
| 12.8 | `/bible-study` and the Bible Study link on `/today` (DL6C) | This Sunday's reading choices (radios), Browse (selects, study buttons, focus moving to the opened study), the six-part study, external links | Automated checks only (axe 0 violations in 6 runs; keyboard focus and 200% text checked by script; `docs/evidence/dl6c-verification.md`) | WCAG 2.2 AA | Can someone choose Sunday's readings, browse and open a study with a screen reader, keyboard only and real zoom? | P1 | Fix blockers | Not started |
| 12.9 | `/novenas-and-devotions` and the novena line on `/today` (DL7) | A long page with an in-page menu, a dates table inside a disclosure, cards and external links | Automated checks only (axe 0 violations in 8 runs; keyboard and 200% text checked by script; `docs/evidence/dl7-devotions-sources.md`) | WCAG 2.2 AA | Is the page easy to use with a screen reader, keyboard only and real zoom? | P1 | Fix blockers | Not started |
| 12.10 | `/spiritual-journeys` and the journey line on `/today` (DL8) | Seven `<details>` journeys that open by date or link, the "Now" card with obligations, keyboard use | Automated checks only (axe 0 violations in 12 runs; `docs/evidence/dl8-journeys.md`) | WCAG 2.2 AA | Are the disclosures and the automatic opening clear with a screen reader? | P1 | Fix blockers | Not started |
| 12.11 | F3B refinements | The Today in-page menu (horizontal scroll on phones), the novena and devotion disclosures, the `/start` stage-map disclosure (anchor opening), the Start here card, the search support line | Automated checks only (80 views clean; `docs/evidence/f3b-refinements.md` §6) | WCAG 2.2 AA | Are these clear with VoiceOver, TalkBack, a keyboard and real zoom? | P1 | Fix blockers | Not started |
| 12.12 | F3C refinements | Home (Today card actions, six pathways), Today (new order, closed guide disclosures, Today's Rosary), Discover (four sections), Faith & Life (two questions per category with "more questions" disclosures; support cards), the Rosary (steps with prayer disclosures; four collapsed sets; Watch and Listen links), the regional Ascension heading fix | Automated checks only (56 page views clean across 14 pages; `docs/evidence/f3c-ux-audit.md` Checkpoint 5) | WCAG 2.2 AA | Are these clear with VoiceOver, TalkBack, a keyboard and real zoom? Can an older adult find the daily tasks without help? | P1 | Fix blockers | Not started |

---

## Consolidated reviewer assignments (adopted, F1 closeout, 2026-11-29; ranges reconciled with DL1–DL9 in DL9, 2026-11-30)

This table groups the items above by reviewer, so that one qualified person can take a coherent assignment. **It removes no item:** every numbered item and its questions above remain an individual obligation, and each reviewer signs off item by item.

Where the same subject appears in several packages, the overlapping items are reviewed together but signed off separately. Examples:
- grief recordings: 1.6, 7.5 and release item P1-8;
- fairness to other traditions: 6.7, 11.38, 11.44 and P1-9;
- abuse-reporting wording: 5.4, 8.2 and the E5 lesson notice.

| Reviewer | Items | Priority |
|---|---|---|
| Catholic theologian (systematic) | 2.1–2.18 (2.13–2.18 added in DL5–DL9); 11.3, 11.6, 11.13, 11.18–11.23, 11.25–11.27; 11.30 (spiritual theology, ideally with a spiritual director); 11.40 (feminist theology, with a theologian familiar with the field); the Joint Declaration quotations | P0 |
| Priest or experienced catechist | 1.1–1.13 (1.10–1.13 added in DL5–DL8); 2.9 (with the theologian); 2.12 (a pastoral reading of the original prayers, with the theologian); the pastoral-note additions to package 1 (E5, E6) | P0, P0-beta |
| OCIA director | 3.1–3.5 | P0 |
| Biblical scholar | 11.11–11.12; 10.4 (with permissions) | P0 |
| Church historian | 6.1–6.6; 6.8; 6.9–6.10 (with a Catholic–Jewish relations reader); 11.14–11.15, 11.17; the Galileo part of 11.41 | P0 |
| Catholic philosopher | 11.1–11.10; 11.35–11.36; 11.39 (apologetics, with a fundamental theologian); the mind and AI parts of 11.41; 11.45 | P0 / P1 |
| Sacramental and liturgical specialist | 4.1–4.13 (4.6 workflow: `docs/liturgical-calendar.md` §9; 4.8–4.13 added in DL4–DL9, including the 5 Lectionary-table reading sets in 4.10); 11.28–11.29; P1-4 | P0 |
| Eastern Catholic specialist | The Eastern parts of 11.28–11.29 and 11.37 | P0 |
| Canon lawyer | 5.1–5.6 | P0 |
| Moral theologian | 11.31; 11.43; 2.11 (with the theologian) | P0 |
| Catholic bioethicist | 11.33; the enhancement part of 11.41 | P0 |
| Catholic social teaching specialist | 11.32; the AI, work and war part of 11.41 | P0 |
| Ecumenical and interreligious specialists, with readers from the traditions | 6.7; 11.37–11.38; 11.44; P1-9 | P0 / P1 |
| Clinical mental-health professional | 7.1–7.13 (7.7–7.11 added in DL4–DL8; 7.12 (P0) and 7.13 in F3B); the E4–E6 pastoral notes (scrupulosity, doubt, suffering, AI companionship) | P0 |
| Safeguarding specialist | 8.1–8.10 (including P0-8 and D7; 8.9 is the held youth examinations); the abuse notices in lessons; the Shoah note (with a Catholic–Jewish relations reader) | P0, P0-beta |
| Priest experienced in deliverance ministry | 9.1–9.6 | P0 |
| Copyright and permissions reviewer | 10.1–10.12 and every package 10 addition (E2–E6, F1 closeout) | P0 |
| Accessibility and usability reviewer | 12.1–12.11, and the DL9 whole-experience pass (`docs/evidence/dl9-integration.md`) | P0 / P1 |
| Multimedia reviewer (priest or catechist) | P0-9; P1-8 (with the clinician and the deliverance priest) | P0 |
| Academic confirmation of section-reviewed references | 11.10, 11.16, 11.24, 11.34, 11.42 (shared among the academic reviewers by subject) | P1 |

**Kinds of review:**
- automated checks (done);
- AI-assisted editorial review (partial, done);
- human content review (not done);
- qualified professional review (not started);
- ecclesiastical approval (not sought; none implied).

