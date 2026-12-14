# Pastoral review (Catholic priest)

**Package for:** A Catholic priest with parish experience. May also take the OCIA or liturgical package if qualified.
**Priority:** High (several items block a beta). **Items:** 22 (Critical 6; High (sacramental or obligation) 2; Medium 14); 6 block a private beta. **Estimated time:** 6–11 hours (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Confirm that pastoral guidance (Confession, returning to the Church, grief, first steps, Bible-study group use, life's circumstances, journeys) is accurate, merciful and practical, and never presents opinion as Church teaching.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

Items marked Safety-critical (scrupulosity, grief) overlap with the clinical package; review them together where possible, but sign off separately.

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 1.1 | Critical | Yes / Yes | /topic/how-to-go-to-confession, /topic/confession (`content/topics/sacraments.ts`) | The step-by-step guide and the counsel on scrupulosity and repeated sins | Would a nervous penitent be helped or misled? Is the scrupulosity counsel sound? |
| 1.3 | Critical | Yes / Yes | /topic/returning-after-mortal-sin, /topic/mortal-and-venial-sin (`content/topics/catholic-life.ts, content/topics/sacraments.ts`) | Grave matter, culpability, returning to Communion | Is culpability explained without self-diagnosis? |
| 1.4 | Critical | Yes / Yes | /topic/catholic-funerals-and-grief, /topic/coping-with-grief (`content/topics/catholic-life.ts, content/topics/faith-and-life.ts`) | Funerals, cremation, and the wording on suicide (CCC 2283) | Is the suicide wording hopeful and accurate? |
| 1.8 | Critical | Yes / Yes | Illness and death in saint profiles: /topic/carlo-acutis, /topic/chiara-badano, /topic/francisco-and-jacinta-marto, /topic/bernadette-soubirous (`content/topics/saints.ts`) | How illness and death are described for young readers | Is suffering presented honestly and safely? |
| 1.9 | Critical | Yes / Yes | /topic/martyrdom (`content/topics/mary-and-saints.ts`) | The section on young martyrs and the note for young readers | Is the note clear and pastorally right? |
| 1.10 | Critical | Yes / Yes | `/examination-of-conscience` (DL5) | Pastoral guidance for first Confession, returning after years, fear and embarrassment, and scrupulosity (one regular confessor; not re-confessing forgiven sins unless the confessor asks) | Is the guidance pastorally sound for a U.S. parish, without inventing parish procedures? |
| 1.2 | High (sacramental or obligation) | No / Yes | /topic/who-can-receive-communion, /topic/non-catholics-at-mass (`content/topics/sacraments.ts, content/topics/mass.ts`) | Who may receive; the wording on canon 915; non-Catholics at Mass | Is the guidance accurate and pastorally worded for a U.S. parish? |
| 1.5 | High (sacramental or obligation) | No / Yes | /topic/anointing-of-the-sick, /topic/marriage-sacrament, /topic/married-before-ocia (`content/topics/sacraments.ts, content/topics/becoming-catholic.ts`) | Who may receive Anointing; marriage, annulment and convalidation, explained generally | Is anything presented as an individual determination? |
| 1.6 | Medium | No / No (recommended) | Held recordings (grief and unanswered prayer) | 4 grief and 2 unanswered-prayer candidates in `docs/evidence/held-recordings.json` | Watch each; is it suitable for grieving readers? |
| 1.7 | Medium | No / No (recommended) | Homepage questions (/), "Why is there suffering?" and "What happens when I die?" | Their held recordings (Barron, Schmitz, Augustine Institute, FOCUS) | Which, if any, may be shown on the homepage? |
| 1.11 | Medium | No / No (recommended) | DL6B studies, for use by families, parish groups and OCIA | The questions and invitations in mixed groups, including with children and catechumens | Are the questions suitable for a family table, a parish group and OCIA? |
| 1.12 | Medium | No / No (recommended) | `/novenas-and-devotions` (DL7) | The "For life's circumstances" section, the missed-day guidance and "Prayer and practical help belong together" | Is any suggestion likely to be heard as a promise, or as blame? |
| 1.13 | Medium | No / No (recommended) | `/spiritual-journeys` (DL8) | The invitations (Obligation, Optional practice, Popular custom, Suggestion), the questions, and the Lent health and scrupulosity notice | Is anything likely to be heard as a requirement, or to burden the scrupulous? |
| 1.14 | Medium | No / No (recommended) | `/prayer/rosary` (F3C) | The new step-by-step Rosary (bead explanation, six steps, "One decade is one Our Father, ten Hail Marys and one Glory Be"), Today's Rosary ("a recommendation, not an obligation", Rosarium Virginis Mariae 38), and the four Bishop Barron guided recordings (video and audio, Word on Fire), source-verified but not watched or heard in full | Are the steps accurate and simple enough for a beginner? Are the recordings suitable to recommend (watch or listen in full)? |
| 1.15 | Medium | No / No (recommended) | `/topic/serving-in-your-parish` (F3D) (`content/topics/catholic-life.ts`) | Lay apostolate, works of mercy, ministries needing formation or appointment, instituted ministries (lector, acolyte, catechist), catechumens not proclaiming the Word or serving at the altar | Accurate, encouraging, and clear about what needs the parish's approval? |
| 1.16 | Medium | No / No (recommended) | `/topic/why-go-to-mass-on-sunday`, `/topic/what-is-the-eucharist` (NE3 Batch 3) (`content/topics/mass.ts, content/topics/sacraments.ts`) | The new Sunday paragraphs (the Sabbath and the Lord's Day, early witnesses, Dies Domini 46–47, the gathered community) placed beside the unchanged paragraphs on the obligation, serious reasons and grave matter; the new spiritual paragraphs on the Eucharist (food for the journey, one body, committed to the poor, eternal life, "For your life"). No new guidance on mortal sin, scrupulosity or who may receive Communion was written | Is the pastoral balance right? Would a reader who has missed Mass, or who is scrupulous, be helped or misled by the new context? |
| 1.17 | Medium | No / No (recommended) | `/topic/eucharistic-adoration` (NE3 Batch 3 extension) (`content/topics/sacraments.ts`) | The spiritual paragraphs ("How to pray", "For your life"), the welcome to people who are not Catholic, and the statements that adoration is recommended, not required, and that the Church promises no particular feelings or results. No new pastoral guidance was written; `who-can-receive-communion` was not changed | Is the pastoral tone right? Is anything promised, or anything presented as required, that should not be? |
| 1.18 | Medium | No / No (recommended) | `/topic/what-is-the-church` ("Living in the Church"; the three short new paragraphs on the abuse crisis and the help card), `/topic/abuse-crisis` (the short answer), `/topic/marks-of-the-church` ("Holiness and sin", "Living the marks") (NE3 Batch 4) (`content/topics/index.ts, content/topics/church.ts`) | The invitations to find a parish and ask about OCIA; the marks as a pattern for life (Baptism, Eucharist, Confession, prayer for unity, charity, mission); the statement that the Church's holiness judges its members and never excuses them. No new eligibility, sacramental or pastoral guidance was written | Is the pastoral tone right for a newcomer, a returning Catholic and someone harmed by Church ministers? |
| 1.19 | Medium | No / No (recommended) | `/topic/how-are-we-saved` ("The heart of the Gospel", "Through the sacraments", "Promises and warnings together", "Hope, presumption and despair", "For your life"), `/topic/what-is-sin` ("In the light of God's love", "David and Nathan", "Grace greater than sin"; presentation unchanged), `/topic/salvation-of-non-christians` ("Holding both truths") (NE3 Batch 6) (`content/topics/salvation.ts, content/topics/morality.ts`) | Assurance and hope without guarantees about any individual; despair and presumption (CCC 2090–2092); the pointer to the existing scrupulosity guidance; the statements that suffering, poverty and illness are no measure of God's love and that the sacraments are Christ's actions, not magic; on the sin page, theology and hope only (no lists of grave matter, no new guidance on Confession, which stays in Batch 8). No new eligibility, sacramental or pastoral guidance was written | Is the pastoral tone right for an anxious believer, a convert, and someone grieving a non-Catholic relative? Does anything invite obsessive self-examination or false security? |
| 1.20 | Medium | No / No (recommended) | `/topic/why-honor-mary` ("Worship and honor in plain words", "Apparitions and private revelation"), `/topic/the-rosary` ("No guarantees", "Not instead of Jesus", "The Rosary today"), `/topic/praying-to-saints` ("What the Church does not claim") (NE3 Batch 7) (`content/topics/mary-and-saints.ts, content/topics/prayer.ts`) | Marian devotion presented without promises of protection or outcomes; lists of Rosary "promises" described as private revelation or legend; apparitions not required belief (CCC 67; DDF Norms 2024, 12); devotion never replacing the Mass, the sacraments or prayer to God; the saints not all-knowing | Is the pastoral tone right for someone devoted to Marian prayer and for a convert wary of it? Is anything likely to discourage legitimate devotion, or to encourage superstition? |
| 1.21 | Medium | No / No (recommended) | `/topic/confession` ("God's mercy comes first", "Sin and reconciliation", "Mercy in the Gospels", "Contrition", "Confession", "Absolution", "Penance does not buy forgiveness", "Grace and healing"), `/topic/why-confess-to-a-priest` ("Ask God directly, always", "Why say sins aloud"), `/topic/mortal-and-venial-sin` ("How the distinction developed") (NE3 Batch 8; pages under "pastoral review first", standard §2.6) (`content/topics/sacraments.ts`) | Paragraphs added to the Confession and sin pages, which stay on the pastoral KEEP list (no text shown open, no Scripture notes). God's mercy now opens the Learn more section of "What is Confession?". Doctrinal explanations of contrition and attrition, confession, absolution and satisfaction; Trent on venial sins that may be omitted without fault. No new practical guidance, no lists of grave matter, no guidance on forgotten sins, frequency, validity or Communion; the practical paragraphs and both model pages unchanged (snapshot check) | Is the tone merciful and free of fear? Could the paragraph on contrition, or the one on venial sins, unsettle a scrupulous reader? Should the new mercy paragraph lead the page? Should any of this be shown open once review allows? |
| 1.22 | Medium | No / No (recommended) | `/topic/problem-of-evil` (16 new paragraphs in Learn more, from "The strongest case" to "Other voices") (NE3 Batch 9; a crisis-support page under "pastoral review first", standard §2.6) (`content/topics/index.ts`) | Theological, philosophical, biblical and historical paragraphs added to a page where people in pain land from searches such as "I want to die" and "is God punishing me". The page stays on the KEEP list (no text shown open, no Scripture notes); its summary, keywords, crisis notice, every earlier paragraph and "If you are suffering now" (still last) are unchanged (snapshot check). New text on redemptive suffering states that Christ's sacrifice is complete, that suffering is not good in itself, and that no one is asked to seek suffering, refuse treatment, stay in danger or put up with abuse; no instruction on "offering up" | Is the added material pastorally safe on a crisis-support page? Is "Suffering joined to Christ, rightly understood" framed so no one hears that their pain is deserved or required? Should the philosophy move to the Advanced Studies lesson instead? Should any of this ever be shown open? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

CCC (as cited per item); Code of Canon Law as cited; USCCB pages linked in each topic.

## Known limitations

A priest's review of this package approves only these items, not the whole application.

**How to record your review** (the full process is in `docs/review/feedback-process.md`; a reply by email or in a document is fine, and the owner transfers it):

1. **You:** name, qualification relevant to this package, and any limits on what you can judge.
2. **What you reviewed:** the package, the item IDs you covered (and any you did not), the content version (the commit or date the owner gave you), and the date of your review.
3. **Item by item:**

| Item ID | Decision (Approved / Approved with corrections / Not approved / Needs discussion / Outside my competence) | Finding (quote the passage) | Required correction (exact replacement text where possible) | Recommended improvement (optional) | Needs another specialist? Which? | Re-review needed after correction? |
|---|---|---|---|---|---|---|
| | | | | | | |

4. **Limits of your approval:** anything your approval does not cover.

"Approved with corrections" means the item may be used once the corrections are made exactly as written. Your review covers only the items and version you name; it is not an approval of the whole application.

## If these items stay unresolved

Unresolved P0 items block public release; P0-beta items block their pages in a beta.

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
