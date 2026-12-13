# Doctrinal review (theologian or qualified catechist)

**Package for:** A Catholic theologian (licentiate or doctorate) or an experienced diocesan catechist; a second theologian for spiritual or moral theology where marked.
**Priority:** High. **Items:** 26 (High (sacramental or obligation) 3; High 13; Medium 10); 0 block a private beta. **Estimated time:** 7–13 hours (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Confirm that original Catholic Companion explanations state Church teaching accurately, distinguish dogma, doctrine and opinion, and quote Church documents correctly. Includes the Prayer Companion's original prayers, the Examination text, the 194 Bible-study framings, novenas and devotions, the seasonal journeys and the four DL9 topics.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

**What is original and what is not:** text in topic explanations, study themes and questions, devotional explanations and journey invitations is original (drafted for Catholic Companion). Quotations in quotation marks are from the cited Church documents or authors and were matched against their sources where machine-readable. Linked external commentary (Hahn, Barron, publishers' novenas) is not reproduced and is reviewed only as a link choice. A representative-sample approach is acceptable for the 194 studies (for example, one Sunday per season and every Passion study); please say which sample you used.

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 2.12 | High (sacramental or obligation) | If the Prayer Companion is in the beta / Yes | `/prayer` and its 14 collections (DL3) | The 20 original prayers (`orig-*` in `content/prayers.ts`) and the explanations of prayer, Marian devotion, the Divine Mercy devotion (private revelation, CCC 67), spiritual communion and the Liturgy of the Hours | Are the original prayers sound, humble and free of any promise of outcomes? Are doctrine, liturgy, devotion and optional personal prayer clearly distinguished? |
| 2.14 | High (sacramental or obligation) | No (before public release) / Yes | `/examination-of-conscience` (DL5); the Evening Examen on `/today` | The original text: what an examination is; the daily Examen (five steps); preparing for Confession (contrition as a choice of the will; the three conditions for mortal sin; venial sins recommended, not required); "What is not a sin" (temptation, unwanted thoughts and feelings, abuse suffered, forgotten sins); baptized and unbaptized people preparing to enter the Church | Is every statement accurate, and is anything essential missing or overstated? |
| 2.19 | High (sacramental or obligation) | No / Yes | `/topic/why-become-catholic` (F3D) (`content/topics/becoming-catholic.ts`) | The positive Catholic case in eight parts; “subsists in”; the fullness of the means of salvation; the Church's teaching on other Christians (real but imperfect communion; elements of sanctification; the Orthodox) | Is the teaching stated faithfully and without triumphalism? Is the account of Protestant and Orthodox Christians accurate and charitable? |
| 2.1 | High | No / Yes | /topic/how-are-we-saved, /topic/faith-and-works, /topic/salvation-of-non-christians (`content/topics/salvation.ts`) | Justification, merit, salvation outside the visible Church | Accurate, and fair to Protestant positions? |
| 2.2 | High | No / Yes | /topic/heaven, /topic/hell, /topic/purgatory, /topic/what-happens-when-we-die (`content/topics/salvation.ts`) | The last things, including the Sheen quotations | Is anything opinion presented as dogma, or the reverse? |
| 2.3 | High | No / Yes | /topic/real-presence, /topic/mass-as-sacrifice, /topic/papal-infallibility, /topic/peter-the-rock (`content/topics/sacraments.ts, content/topics/index.ts`) | Statements labelled "dogma" | Are the dogma labels and wording exact? |
| 2.4 | High | No / Yes | /topic/who-is-mary, /topic/mother-of-god, /topic/immaculate-conception, /topic/why-honor-mary (`content/topics/mary-and-saints.ts`) | The Marian dogmas; worship and veneration | Accurate and non-polemical? |
| 2.5 | High | No / Yes | /topic/original-sin, /topic/creation-and-evolution (`content/topics/creation.ts, content/topics/faith-and-reason.ts`) | Human origins and the "settled versus open" line | Is the boundary stated correctly? |
| 2.6 | High | No / Yes | All debate sections (/apologetics) | 155 statements with authority labels: 18 dogma, 72 doctrine, 62 apologetic argument, 3 opinion or pastoral reflection | Sample at least 30; are the labels right? |
| 2.7 | High | No / Yes | /topic/what-is-a-saint, /topic/canonization, /topic/martyrdom, /topic/doctors-of-the-church (`content/topics/mary-and-saints.ts`) | The foundational teaching on the saints | Accurate and clear? |
| 2.9 | High | No / Yes | Homepage (/), Life's Greatest Questions | The 8 short answers | Are the answers accurate for a first-time reader? |
| 2.11 | High | No / Yes | /topic/human-life-dignity (`content/topics/morality.ts`) | The new paragraph on the death penalty (F1 closeout) | Is the current teaching stated precisely and distinguished from the earlier position, without overstating or understating its authority? |
| 2.13 | High | No (before public release) / Yes | The 13 DL4 profiles and `/today` Saint of the day | Each profile's summary, history note and lessons ("For today" on Today shows the opening of the first lesson); Newman's teaching on conscience; the Molla note on medical decisions; the claim that saints for reflection are an aid, not the liturgy | Are the lessons sound and the moral note on pregnancy and treatment accurate? |
| 2.15 | High | If the Bible Study is in the beta / Yes | `content/bible-study/` (DL6B: 194 studies, all three years) | Each theme, question and invitation (original), the seasonal questions, and the Catechism and topic choices | Is each theme faithful to the readings and the Church's interpretation, without overreading? |
| 2.21 | High | No / Yes | 29 content files: topics, curriculum, `content/traditions.ts`, `content/resources*.ts` (F5C Checkpoints 4–5) | 204 rewrites that replaced uncertain quotations (vatican.va translations of papal, conciliar and curial texts; the CLSA Code of Canon Law; contemporary authors; Sheen; Ripperger) with attributed paraphrases or the Catechism’s own wording; before-and-after list in `docs/evidence/f5c-permissions-corrections.md` | Does each paraphrase keep the meaning and doctrinal weight of the cited source, without overstating or softening it? Is each attribution accurate? Sample at least 40, weighted to dogma and moral teaching |
| 2.22 | High | No / Yes | `content/bible-study/*.ts`, shown on `/bible-study` (F5C Checkpoint 6) | 92 rewrites in the study themes, questions and invitations, replacing Lectionary/NABRE phrases with original paraphrases of what the Scripture says | Is each paraphrase faithful to the passage? Do the Christological statements (for example “I am the resurrection and the life”, “the bread of life”, the words over the cup) keep their full sense? |
| 2.8 | Medium | No / No (recommended) | The Doctor profiles: /topic/augustine-of-hippo, /topic/thomas-aquinas, /topic/catherine-of-siena, /topic/teresa-of-avila, /topic/therese-of-lisieux (`content/topics/saints.ts`) | Summaries of their teaching | Faithful to their teaching? |
| 2.10 | Medium | No / No (recommended) | Fátima, Lourdes and the Miraculous Medal (/topic/francisco-and-jacinta-marto, /topic/bernadette-soubirous, /topic/sacramentals) (`content/topics/saints.ts, content/topics/spiritual-warfare.ts`) | The private-revelation wording | Correct every time? |
| 2.16 | Medium | No / No (recommended) | `content/devotions.ts` and `/novenas-and-devotions` (DL7) | The original explanations (about 1,570 words), the eight safeguards, the private-revelation labels (Divine Mercy, First Fridays, First Saturdays), the indulgence sentence, and the choice of linked novena texts | Are the explanations accurate and balanced? Is each linked text suitable? |
| 2.17 | Medium | No / No (recommended) | `content/journeys.ts` (DL8) | About 1,520 original words: each season's explanation, significance and classification, the moments, and the four principles | Accurate and balanced? |
| 2.18 | Medium | No / No (recommended) | `/topic/christmas`, `/topic/epiphany`, `/topic/ascension`, `/topic/pentecost` (DL9) (`content/topics/church-year.ts`) | Four concise foundational topics (summaries and explanations), written from the Universal Norms and the Catechism | Accurate, balanced and suitable for beginners? |
| 2.20 | Medium | No / No (recommended) | `/topic/gifts-of-the-holy-spirit` (F3D) (`content/topics/god.ts`) | The seven gifts, the twelve fruits, charisms, talents and vocation, and the discernment of charisms (including the caution about unusual experiences) | Accurate and pastorally safe? |
| 2.23 | Medium | No / No (recommended) | `/topic/carlo-acutis`, `/topic/chiara-badano`, `/topic/pier-giorgio-frassati`, `/topic/teresa-of-calcutta`, `/topic/therese-of-lisieux`, `/topic/thomas-aquinas`, `/topic/augustine-of-hippo`, `/topic/monica`, `/topic/why-did-god-create-us`, `/topic/discovering-your-vocation` (F5C Checkpoint 6) (`content/topics/saints.ts`) | Saints’ sayings: 6 now attributed paraphrases in the profile text; 5 now our own translations from the French or Latin originals | Are the paraphrases and translations accurate, and fairly attributed? |
| 2.24 | Medium | No / No (recommended) | `/topic/real-presence`, `/topic/what-is-the-magisterium`, `/topic/what-is-grace`, `/topic/praying-to-saints`, `/topic/inspiration-of-scripture`, `/topic/mass-eucharistic-prayer`, `/topic/what-happens-at-mass`, and the 54 topics whose first paragraphs are now shown open (NE3 Batch 0) (`content/topics/sacraments.ts, content/topics/church.ts, content/topics/salvation.ts, content/topics/mary-and-saints.ts, content/topics/bible.ts, content/topics/mass-parts.ts`) | Seven wording corrections, each verified against its source; and, per topic, which paragraphs are shown open as “what the Church teaches and why” (list and sources in `docs/evidence/ne3-batch-0.md`) | Is each corrected sentence accurate and fairly weighted? On each topic, do the paragraphs shown open state the teaching and its reasons, without giving secondary material the weight of doctrine? |
| 2.25 | Medium | No / No (recommended) | `/topic/who-is-god`, `/topic/what-is-the-trinity`, `/topic/who-is-the-holy-spirit`, `/topic/divine-revelation`, `/topic/trinity-in-scripture` (NE3 Batch 1) (`content/topics/god.ts, content/topics/foundations.ts, content/topics/index.ts`) | The new explanations of God, the Trinity, the Holy Spirit and Revelation: divine simplicity and analogy; one nature and three persons; the relations; the answers to tritheism, modalism, partialism and subordinationism; the analogies chosen and rejected; the filioque paragraph; development of doctrine; and the 39 new Scripture notes, each of which says whether the link is explicit teaching, Catholic interpretation, typology or historical context (list and sources in `docs/evidence/ne3-batch-1.md`) | Is each statement accurate and weighted correctly (dogma, teaching, theological opinion)? Do the notes ever claim more for a passage than its own context allows, or less than the Church teaches? Is the filioque paragraph accurate and fair to the Orthodox? |
| 2.26 | Medium | No / No (recommended) | `/topic/does-god-exist` (NE3 Batch 1); for a Catholic philosopher, with the theologian (`content/topics/index.ts`) | The First Way set out step by step; essentially ordered series distinguished from series in time; the statement that Aquinas did not hold the world's beginning in time to be demonstrable (ST I q. 46 a. 2) and did not argue that everything needs a cause; what the arguments show and do not show; the new endless-chain argument, with Hume's reply (*Dialogues* IX) and the Thomist answer; Wisdom 13 and Romans 1 in context | Is the reasoning stated fairly and correctly, and the objection given its strongest form? Is anything overstated as proof? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

Catechism of the Catholic Church (vatican.va); Compendium; Directory on Popular Piety and the Liturgy; Universal Norms on the Liturgical Year; the documents cited per item.

## Known limitations

Automated checks confirm quotations exist in their sources; they do not judge interpretation or balance.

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

Unresolved P0 items block public release.

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
