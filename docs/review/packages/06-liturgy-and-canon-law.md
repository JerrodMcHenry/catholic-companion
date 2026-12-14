# Liturgical and canonical review

**Package for:** A liturgist or diocesan worship office (package 4) and a canon lawyer (package 5).
**Priority:** High (sacramental and obligations). **Items:** 26 (High (sacramental or obligation) 9; Medium 15; Low 2); 0 block a private beta. **Estimated time:** 5–10 hours (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Confirm the U.S. liturgical calendar, obligations and penance, sacramental eligibility, Saint of the Day rules, reading sets, journey boundaries and novena timing.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

**Evidence to start from:**
- Calendar: `docs/liturgical-calendar.md` (§9 review workflow), `docs/evidence/dl1-calendar-verification.md`, `dl1b-reconciliation.md` (flagged rows), `dl1c-verification.md`. LY2025–LY2028 were transcribed from the USCCB calendars and compared (1,432 dates); **2029–2031 are calculated and labelled provisional**.
- Regional Ascension: the five Thursday provinces (Boston, Hartford, New York, Omaha, Philadelphia) as in the calendar data; Today, Saint of the Day and the journeys name both celebrations "depending on your province".
- Transferred celebrations: for example St. Joseph on March 20, 2028; novenas keep their publishers' traditional dates and say so.
- Obligations and penance: `lib/liturgical-day.ts` `NOTES` (obligation and penance notes, Eastern Catholics, dispensations).
- **The five Lectionary-table reading sets** (L83, L85, L86, L87, L88) come from Fr. Felix Just's published tables and are labelled "confirmation against the official printed Lectionary is still pending" (`docs/evidence/dl6b-bible-study.md`). Please check them against the printed U.S. Lectionary.
- Journeys: `docs/evidence/dl8-journeys.md` §3 (boundaries); novenas: `docs/evidence/dl7-devotions-sources.md` §5.

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 4.1 | High (sacramental or obligation) | No / Yes | /topic/what-happens-at-mass and the 41 Mass-part pages (`content/topics/mass.ts`) | Every part's description, words and gestures | Does each part match the current U.S. books? |
| 4.2 | High (sacramental or obligation) | No / Yes | /topic/mass-responses, /topic/mass-postures and the printable guide (guide-mass-responses-grd) (`content/topics/mass.ts`) | People's responses; postures | Exact responses? Correct U.S. postures? |
| 4.3 | High (sacramental or obligation) | No / Yes | /topic/holy-days-of-obligation, /topic/fasting-and-abstinence, /topic/liturgical-year, /topic/lent, /topic/advent, /topic/holy-week (`content/topics/church-year.ts, content/topics/catholic-life.ts`) | Dates, obligations and U.S. norms | Accurate, and clearly marked as U.S.? |
| 4.6 | High (sacramental or obligation) | If /today or the homepage card is in the beta / Yes | Liturgical calendar data (DL1B): `public/liturgy/2025.json` … `2031.json`; inventory `docs/evidence/dl1b-review-inventory.csv`; rules `lib/liturgical-calendar.ts` | Celebrations, ranks, colours, optional memorials, transfers and omissions, Lectionary numbers and references, regional Ascension, holy days, penance; the 17 transcription corrections (confirm on the PDF pages given); the provisional rules for 2028-12-03 to 2031 | Are the data and rules correct? Is the presentation of obligations and penance sound, and general enough? Do the standing notes (`lib/liturgical-day.ts`) say enough? |
| 5.1 | High (sacramental or obligation) | No / Yes | /topic/infant-baptism, /topic/baptism, /start (sponsors) (`content/topics/sacraments.ts`) | Sponsors and godparents; children of catechetical age | Correct, with no individual determinations? |
| 5.2 | High (sacramental or obligation) | No / Yes | /topic/married-before-ocia, /topic/marriage-sacrament (`content/topics/becoming-catholic.ts, content/topics/sacraments.ts`) | Prior marriages, the declaration of nullity process, convalidation | Accurate, and does it point to the tribunal or priest? |
| 5.3 | High (sacramental or obligation) | No / Yes | /topic/who-can-receive-communion, /topic/mass-arriving (`content/topics/sacraments.ts, content/topics/mass-parts.ts`) | Canons 915–916; the Eucharistic fast (canon 919) | Correct? |
| 5.4 | High (sacramental or obligation) | No / Yes | /topic/abuse-crisis (moved word for word from /topic/what-is-the-church in NE3 Batch 4); the short accountability paragraph on /topic/what-is-the-church (`content/topics/index.ts`) | Abuse reporting: clergy obligations and the Vos estis wording | Is the description correct, and are civil authorities always first? |
| 5.6 | High (sacramental or obligation) | No / Yes | The 13 DL4 profiles | Status and dates: every Saint, and Frédéric Ozanam as Blessed; Newman as Doctor (2025); the U.S. calendar dates and the Dicastery's memorial dates (Kateri April 17; the Martins July 29 and August 28) | Is every status and date right at the time of release? |
| 4.4 | Medium | No / No (recommended) | Saint profiles (24) | Feast days, and the Martyrology versus the General Roman Calendar | Are the feast lines correct? |
| 4.5 | Medium | No / No (recommended) | OCIA rites on /start and /topic/stages-of-ocia (`content/topics/becoming-catholic.ts`) | Rite names and rubrics | Correct? |
| 4.7 | Medium | No / No (recommended) | `/prayer` (DL3): The Liturgy of the Hours, the Angelus and Regina Caeli (and their calendar-based note), the Rosary's mysteries and days, the Stations of the Cross | Liturgical accuracy of the explanations and the seasonal guidance | Is each explanation correct for the United States today? |
| 4.8 | Medium | No / No (recommended) | `/today` Saint of the day (DL4); `lib/saint-of-the-day.ts` | The selection rules: saints from the calendar (principal and optional memorials), no saint on Sundays, the Lord's solemnities and feasts, Ash Wednesday, Holy Week, the Triduum and the octaves; saints' feasts within the Christmas octave shown; optional memorials there shown after the octave day; Marian and angels days pointing to topics; a saint for reflection only on free weekdays, labelled as not today's celebration | Are the rules and labels liturgically correct? |
| 4.9 | Medium | No / No (recommended) | `/examination-of-conscience` (DL5) | The description of the rite and the Act of Contrition's place in it; face-to-face or behind a screen described as varying by parish | Correct for the United States? |
| 4.10 | Medium | No / No (recommended) | `content/bible-study/` and `scripts/checks/bible-study.mjs` (DL6B) | Reading-set identity (splits by year: 17, 21, 38, 41, 42, 58, 63, 614; Mass-specific studies; exclusions in `notStudied`); the scrutiny readings; Easter Sunday's Gospels; the regional Ascension; the Pentecost Extended Vigil; the 5 Ordinary Time sets taken from the Lectionary tables (8B, 9A, 9B, 9C, 10A), to be confirmed against the printed Lectionary; the calendar's "Is 50: 4c-9a" | Is every set and note right for the United States? |
| 4.12 | Medium | No / No (recommended) | `lib/journeys.ts` and the journeys (DL8) | Journey boundaries (Holy Week from Palm Sunday; Pentecost journey from the novena; regional Ascension), classifications of Holy Week, the Triduum and Pentecost, and every "Obligation" line | Are the boundaries and obligations stated correctly? |
| 4.13 | Medium | No / No (recommended) | The four DL9 topics and the regional Ascension wording across Today, Saint of the Day, Bible Study and the journeys | Season boundaries, the U.S. Epiphany and Ascension practice (provinces as in the calendar data), "depending on your province" and the Sunday default for the Bible study choice | Correct for the dioceses of the United States? |
| 4.14 | Medium | No / No (recommended) | `/topic/inside-a-catholic-church`, `/topic/how-the-mass-changes-through-the-year` (F3D) (`content/topics/mass.ts`) | The church building (sanctuary, altar, ambo, chair, tabernacle and lamp, font, confessional, images, reverence) and the seasonal changes of the Mass (colors, Gloria, Alleluia, Sequence, Advent and Lent norms); “seasonal changes in the liturgy” is our unconfirmed reading of the parish subject | Accurate, and is universal law clearly distinguished from custom? |
| 4.15 | Medium | No / No (recommended) | `/topic/what-happens-at-mass`, `/topic/why-go-to-mass-on-sunday`, `/topic/mass-in-scripture` (NE3 Batch 3) (`content/topics/mass.ts`) | One act of worship (SC 56; GIRM 28); a sacrifice and a meal (GIRM 78–79; CCC 1352–1354); the dismissal and mission (GIRM 90, paraphrased; Sacramentum Caritatis 51); "Rites and customs" (universal teaching, Roman Rite norms and local custom kept apart); the shape of the Mass in Luke 24 and Acts 2:42. The site cites the USCCB GIRM; the vatican.va English of GIRM 78 and 79 differs in wording ("center and summit"; "the spotless Victim"), and the USCCB GIRM chapter 2 page refused automated reading (403), so the USCCB wording of 79 and 90 was not re-read in Batch 3 | Accurate? Is universal law kept distinct from Roman Rite practice and local custom? Are the GIRM paraphrases faithful to the USCCB text? |
| 4.16 | Medium | No / No (recommended) | `/topic/mass-consecration`, `/topic/eucharistic-adoration`, `/topic/mass-intercessions` (NE3 Batch 3 extension) (`content/topics/mass-parts.ts, content/topics/sacraments.ts`) | The parts of the Eucharistic Prayer (GIRM 78–79, paraphrased from the USCCB edition, read in the browser on 2026-12-12); the epicleses of Eucharistic Prayers II–IV and the Roman Canon; the elevation (Catholic Encyclopedia; GIRM 150); exposition and Benediction (Holy Communion and Worship of the Eucharist outside Mass, ICEL 1974, nos. 5, 89; Eucharisticum Mysterium 3, 49, 61); the history of Eucharistic devotion. **Edition note:** GIRM 79 is now quoted on `mass-intercessions` in the USCCB wording ("unblemished sacrificial Victim… offer their very selves"); the vatican.va 2002 English reads "spotless Victim… offer themselves". The U.S. edition of the rite for worship outside Mass that took effect at Advent 2024 was not checked; its numbering may differ | Are the GIRM paraphrases faithful to the USCCB text? Are the norms on exposition and Benediction stated correctly, and should the 2024 U.S. edition be cited instead? |
| 4.18 | Medium | No / No (recommended) | `/topic/confession` ("Absolution", "Today", "The seal explained") (NE3 Batch 8) (`content/topics/sacraments.ts`) | The Rite of Penance (2 December 1973) and its three forms; general absolution only in grave necessity (CCC 1483; canon 961); the seal under canons 983–984 and canon 1386 (as revised in 2021; CCC 1467 still cites the former canon 1388); the statement that the seal covers sacramental confession only, binds the confessor and others who learn what was confessed, and exists to protect the penitent | Are the canonical statements exact? Is the description of the seal's scope (what it covers, whom it binds) correct and complete? |
| 4.19 | Medium | No / No (recommended) | The Books of the Bible (NE4B): every liturgical placement named in a book's "In Catholic faith and life" section | Lectionary and Liturgy of the Hours placements written from memory, among them the Easter Vigil readings, Sunday readings by year, weekday cycles, the Evening and Morning Prayer canticles, the psalm numbering in English liturgical books, GILH 131 on omitted psalms and verses, and the Maccabean martyrs on 1 August (now in the Roman Martyrology, not the General Roman Calendar). Many were spot-checked against the lectionary by the developer; none against the books themselves | Is each placement right? |
| 5.5 | Medium | No / No (recommended) | /topic/canonization (`content/topics/mary-and-saints.ts`) | The cause process (five-year wait; martyrs and miracles) | Correct? |
| 5.7 | Medium | No / No (recommended) | `/topic/eucharistic-adoration` (NE3 Batch 3 extension) (`content/topics/sacraments.ts`) | The canons on reservation, the tabernacle, the sanctuary lamp, exposition, Benediction and processions (canons 934–944), paraphrased; the tabernacle's placement (Sacramentum Caritatis 69, the bishop's judgment) | Are the canons summarized correctly, without adding obligations? |
| 4.11 | Low | No / No (recommended) | `lib/devotions.ts` (DL7) | Novena timing: the movable feasts from the calendar; fixed dates kept when a celebration is transferred or not kept (St. Joseph on March 20, 2028; St. Monica and St. Thérèse in 2028; Sts. Simon and Jude in 2029); the liturgy/custom labels | Should a novena follow a transferred solemnity? Are the liturgy and custom labels right? |
| 4.17 | Low | No / No (recommended) | `/topic/the-rosary` ("Why each part is there", "Lepanto and the feast", "Paul VI and John Paul II"), `/topic/assumption` ("The feast in East and West"), `/topic/who-is-mary` ("The woman clothed with the sun"), `/prayer/rosary` (one added link, "The history and meaning of the Rosary", in "Understanding the Rosary") (NE3 Batch 7) (`content/topics/prayer.ts, content/topics/mary-and-saints.ts`) | The Rosary's parts and optional customs (RVM 29–35); the memorial of Our Lady of the Rosary (7 October) and its history from Pius V and Gregory XIII to Clement XI; the Assumption on 15 August and the Byzantine Dormition with its fast; the Revelation reading at Mass on the Assumption; the Rosary not to be recited during the liturgy (MC 48). The praying sections of `/prayer/rosary` are unchanged | Are the feast histories, the Lectionary reading and the description of the Rosary's parts accurate? Is the history link placed well on the prayer page? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

Universal Norms on the Liturgical Year and the General Roman Calendar; USCCB liturgical calendars LY2025–2028; Lectionary for Mass (U.S.); Code of Canon Law (cann. 1245–1253, 912–923, 960–991); USCCB complementary norms.

## Known limitations

No liturgist or canonist has reviewed any date or rule; provisional years must keep their labels. The OCIA ritual book was not consulted for the rite descriptions (item 3.8). The General Instruction of the Roman Missal was read on the USCCB site; ritual and Missal texts are not reproduced.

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

Unresolved, people could be told the wrong celebration, readings or obligation; blocks public release (and the calendar features in a beta, where marked).

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
