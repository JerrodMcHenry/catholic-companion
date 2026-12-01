# First parish review package: OCIA director and parish priest (proposed, F4B 2026-12-01)

**Status:** a proposal prepared for the owner. **No parish has been contacted, no parish has approved Catholic Companion, and none has agreed to take part.** Nothing in this package is a review; it asks for one.
**Content version:** the owner names the commit or date when sending (see `docs/review/feedback-process.md`).
**Estimated time:** about 4–6 hours for the OCIA director and 3–5 hours for the priest. These are planning estimates only. Sections A–C can be done together in one 90-minute meeting, plus individual reading.

## About Catholic Companion, and its relationship to the parish

Catholic Companion is a free, non-commercial website, not yet public, that helps people discover God's love, understand the Catholic faith, find hope in every season of life and grow closer to Jesus Christ.

**It supplements, and never replaces, parish catechesis and pastoral guidance.**
- The OCIA Companion says so on the page, and tells readers that only their parish can help them discern when and how they will be received.
- It sets no schedule, tracks nobody and assigns nothing.
- Its seven areas follow one parish's 2026–2027 curriculum (the owner's), which is used as a practical reference, not presented as a universal schedule.

**How to look at it:**
- A private address or a local copy (`npm run build && npm start`, then `http://localhost:3000`).
- Every item below gives the page (route) and the source file.
- Open the companion at `/start#ocia`. Each area and subject has its own link (for example `/start#ocia-scrutinies`).

## Who reviews what

| Reviewer | Sections | Register items |
|---|---|---|
| **OCIA director** (parish or diocesan) | A, B, C, D, F | 3.1–3.8 |
| **Parish priest** | B (Why become Catholic), D, E, F, plus confession and returning (1.1, 1.3, 1.10) | 1.x, 2.19 |

Both may comment on anything. "Outside my competence" is a welcome answer. Items needing a liturgist or canonist (marked **L** or **K**) can be referred.

## A. The OCIA Companion as a whole (items 3.1, 3.6)

- **Structure:** seven learning areas and 43 subjects (`content/ocia.ts`, `components/ocia-companion.tsx`).
- **Each subject shows:**
  - a one-line "what you will learn";
  - "Who this concerns", where rites differ;
  - **Start here** (one page);
  - one video alternative, labelled "content not yet reviewed";
  - common questions and objections;
  - "More on this subject": Scripture and Church history, living the faith, going deeper.
- **Kept from before:** the practical guides (stages and terms, sponsors, preparing for Confession and Communion, essential prayers), the Mass responses guide and "Questions to bring to your priest or catechist".

**Questions:**
1. Is the structure helpful to people in OCIA, and suitable beyond this one parish?
2. Is anything said or implied that a parish would not want a catechumen or candidate to read before a session?
3. Does any page conflict with how your parish forms people?

## B. The 43 subjects and their starting pages (items 3.6, 3.8)

Please check each one-line description, the choice of starting page and the "Who it concerns" line. The descriptions are navigational and new (F3D); they need your review.

**Encountering God**

| # | Subject (link) | Start here | Watch | Questions linked | Who it concerns | Coverage note |
|---|---|---|---|---|---|---|
| 1 | Beginning the faith journey (`/start#ocia-faith-journey`) | What is OCIA? (`/topic/what-is-ocia`) | How to Become Catholic: Where Do I Start? — Catholic Central | 1 | — | adequate |
| 2 | Prayer life (`/start#ocia-prayer`) | What is prayer? (`/topic/what-is-prayer`) | Fr. Mike’s Prayer for Beginners — Fr. Mike Schmitz | 1 | — | strong |
| 3 | The Trinity (`/start#ocia-trinity`) | What is the Trinity? (`/topic/what-is-the-trinity`) | Bishop Barron on the Meaning of the Trinity — Bishop Robert Barron | 2 | — | strong |
| 4 | Who is Jesus? (`/start#ocia-jesus`) | Who is Jesus? (`/topic/who-is-jesus`) | Bishop Barron on Who Jesus Truly Is — Bishop Robert Barron | 3 | — | strong |

**Understanding the Church**

| # | Subject (link) | Start here | Watch | Questions linked | Who it concerns | Coverage note |
|---|---|---|---|---|---|---|
| 5 | The Mass (`/start#ocia-mass`) | What happens during Mass? (`/topic/what-happens-at-mass`) | The Mass / Catholic Central — Catholic Central | 2 | — | strong |
| 6 | Reasons to become Catholic (`/start#ocia-why-catholic`) | Why become Catholic? (`/topic/why-become-catholic`) | Why Be Catholic and Not Just Christian? — Fr. Mike Schmitz | 3 | — | adequate |
| 7 | The church building and sacred spaces (`/start#ocia-sacred-spaces`) | What's inside a Catholic church, and what does it mean? (`/topic/inside-a-catholic-church`) | Wonders of the Mass (Episode 01): Entering the Church — Official VEYM USA | 1 | — | adequate |
| 8 | Sacred Scripture (`/start#ocia-scripture`) | What is the Bible? (`/topic/what-is-the-bible`) | The Bible in 10 Minutes (feat. Fr. Mike Schmitz) — Fr. Mike Schmitz | 2 | — | strong |
| 9 | Sacred Tradition (`/start#ocia-tradition`) | What is Sacred Tradition? (`/topic/what-is-sacred-tradition`) | Why Catholics Use Scripture and Tradition — Ascension Presents | 2 | — | strong |
| 10 | The Church: a community of believers (`/start#ocia-church`) | What is the Church? (`/topic/what-is-the-church`) | Can't I Go Straight to Jesus? Do I Need the Catholic Church? [Fr. Mike Weighs In] — Fr. Mike Schmitz | 2 | — | adequate |
| 11 | All Souls' Day and praying for the dead (`/start#ocia-all-souls`) | What is purgatory? (`/topic/purgatory`) | What is Purgatory? — Ascension Presents | 1 | — | adequate |

**Catholic spiritual and liturgical life**

| # | Subject (link) | Start here | Watch | Questions linked | Who it concerns | Coverage note |
|---|---|---|---|---|---|---|
| 12 | The Rosary (`/start#ocia-rosary`) | How do I pray the Rosary? (`/topic/the-rosary`) | How to Pray the Rosary with Bishop Barron — Bishop Robert Barron | 1 | — | strong |
| 13 | The Church calendar (`/start#ocia-calendar`) | What is the liturgical year? (`/topic/liturgical-year`) | The Liturgical Year / Catholic Central — Catholic Central | — | — | strong |
| 14 | Advent (`/start#ocia-advent`) | What is Advent? (`/topic/advent`) | The True Meaning of Advent — Ascension Presents | — | — | strong |
| 15 | Seasonal changes in the liturgy (`/start#ocia-seasonal-liturgy`) | How does the Mass change through the year? (`/topic/how-the-mass-changes-through-the-year`) | The Liturgical Year / Catholic Central — Catholic Central | — | — | adequate: This is our reading of the subject: seasonal changes in the Mass. Your parish's session may cover something else. |
| 16 | Mary and Marian devotions (`/start#ocia-mary`) | Who is Mary? (`/topic/who-is-mary`) | Why Mary Matters - Bishop Barron's Sunday Sermon — Bishop Robert Barron | 3 | — | strong |
| 17 | The Incarnation and the infancy of Jesus (`/start#ocia-incarnation`) | Why did God become man? (`/topic/incarnation`) | Why Did God Take On Our Humanity? — Fr. Mike Schmitz | 1 | — | adequate |

**The seven sacraments**

| # | Subject (link) | Start here | Watch | Questions linked | Who it concerns | Coverage note |
|---|---|---|---|---|---|---|
| 18 | The seven sacraments (`/start#ocia-sacraments`) | What are the seven sacraments? (`/topic/seven-sacraments`) | What Are the 7 Catholic Sacraments? / Chris Stefanick — Chris Stefanick and Dr. Elizabeth Klein | — | — | strong |
| 19 | Baptism (`/start#ocia-baptism`) | What is Baptism? (`/topic/baptism`) | Baptism / Catholic Central — Catholic Central | 3 | Catechumens are baptized; baptized candidates are not baptized again. | strong |
| 20 | Confirmation (`/start#ocia-confirmation`) | What is Confirmation? (`/topic/confirmation`) | Confirmation / Catholic Central — Catholic Central | — | — | adequate |
| 21 | The Eucharist (`/start#ocia-eucharist`) | What is the Eucharist? (`/topic/what-is-the-eucharist`) | The Body and Blood of Christ: John 6 Explained / Dr. Brant Pitre — Dr. Brant Pitre | 2 | — | strong |
| 22 | Holy Orders (`/start#ocia-holy-orders`) | What do bishops, priests, and deacons do? (`/topic/bishops-priests-deacons`) | Holy Orders / Catholic Central — Catholic Central | 2 | — | adequate |
| 23 | Reconciliation (`/start#ocia-reconciliation`) | What is Confession? (`/topic/confession`) | Reconciliation / Catholic Central — Catholic Central | 1 | Baptism forgives all sins of those being baptized. Baptized candidates should ask their parish about the Sacrament of Penance before they are received. | strong |
| 24 | Anointing of the Sick (`/start#ocia-anointing`) | What is the Anointing of the Sick? (`/topic/anointing-of-the-sick`) | Anointing of the Sick / Catholic Central — Catholic Central | — | — | adequate |
| 25 | Matrimony (`/start#ocia-matrimony`) | What makes marriage a sacrament? (`/topic/marriage-sacrament`) | Marriage / Catholic Central — Catholic Central | — | — | adequate |

**Preparing to enter the Church**

| # | Subject (link) | Start here | Watch | Questions linked | Who it concerns | Coverage note |
|---|---|---|---|---|---|---|
| 26 | Sponsors and godparents (`/start#ocia-sponsors`) | What does a sponsor or godparent do? (`/topic/sponsors-and-godparents`) | Hey, Father! Can anyone be a Confirmation sponsor? — Fr. Marty Smith | — | — | adequate |
| 27 | The Rite of Acceptance (`/start#ocia-rite-of-acceptance`) | What are the stages of OCIA? (`/topic/stages-of-ocia`) | How to Become Catholic: If You Are Unbaptized — Catholic Central | — | For those who are not baptized. Baptized candidates may have a parallel Rite of Welcoming. | partial |
| 28 | The Rite of Sending (`/start#ocia-rite-of-sending`) | What are the stages of OCIA? (`/topic/stages-of-ocia`) | — | — | An optional parish rite; not every parish celebrates it. | partial: The stages page describes this rite briefly; the ritual book itself has not been consulted. Your parish will tell you whether and how it celebrates it. |
| 29 | The Rite of Election (`/start#ocia-rite-of-election`) | What are the stages of OCIA? (`/topic/stages-of-ocia`) | — | — | For catechumens, who then become “the elect”. Baptized candidates may take part in a parallel Call to Continuing Conversion. | partial |
| 30 | Lent and conversion (`/start#ocia-lent`) | What is Lent? (`/topic/lent`) | Lent / Catholic Central — Catholic Central | — | — | strong |
| 31 | Ash Wednesday (`/start#ocia-ash-wednesday`) | Why do Catholics receive ashes? (`/topic/ash-wednesday`) | Ash Wednesday / Catholic Central — Catholic Central | — | — | strong |
| 32 | The Scrutinies (`/start#ocia-scrutinies`) | What are the stages of OCIA? (`/topic/stages-of-ocia`) | OCIA and the Scrutinies — Archdiocese of San Antonio | — | For the elect (catechumens). Baptized candidates do not celebrate the Scrutinies. | partial |
| 33 | Preparing for the sacraments (`/start#ocia-preparing-for-initiation`) | What are the stages of OCIA? (`/topic/stages-of-ocia`) | Bishop Vetter's Friday Message / Catechumens & Candidates — Bishop Vetter | — | — | adequate |

**Holy Week and Christian initiation**

| # | Subject (link) | Start here | Watch | Questions linked | Who it concerns | Coverage note |
|---|---|---|---|---|---|---|
| 34 | Holy Thursday (`/start#ocia-holy-thursday`) | What is Holy Week? (`/topic/holy-week`) | Holy Week Explained: From Palm Sunday to Easter — Formed | — | — | adequate |
| 35 | Good Friday (`/start#ocia-good-friday`) | Why did Jesus die on the cross? (`/topic/why-did-jesus-die`) | Good Friday / Catholic Central — Catholic Central | — | — | adequate |
| 36 | The Easter Vigil (`/start#ocia-easter-vigil`) | What happens at the Easter Vigil? (`/topic/easter-vigil`) | The Easter Vigil with Bishop Sis — Bishop Michael Sis | 1 | — | strong |
| 37 | Celebrating the sacraments of initiation (`/start#ocia-initiation`) | What's the difference between a catechumen and a candidate? (`/topic/catechumen-or-candidate`) | — | — | Catechumens receive all three sacraments. Baptized candidates make a profession of faith and are confirmed and receive Communion, not always at the Easter Vigil. | adequate |

**Mystagogy and life after OCIA**

| # | Subject (link) | Start here | Watch | Questions linked | Who it concerns | Coverage note |
|---|---|---|---|---|---|---|
| 38 | Continuing the faith journey (`/start#ocia-continuing`) | What happens after I become Catholic? (`/topic/after-becoming-catholic`) | Surviving Your First Year as a Catholic — Keith Nester with Cy Kellett | 1 | — | adequate |
| 39 | The Holy Spirit (`/start#ocia-holy-spirit`) | Who is the Holy Spirit? (`/topic/who-is-the-holy-spirit`) | What Does the Holy Spirit Actually Do? (Superhero Analogy) — Fr. Mike Schmitz | — | — | strong |
| 40 | Spiritual gifts (`/start#ocia-gifts`) | What are the gifts of the Holy Spirit? (`/topic/gifts-of-the-holy-spirit`) | The 5 Powerful Effects of the Sacrament of Confirmation — Ascension Presents | — | — | adequate |
| 41 | Ministries and service (`/start#ocia-service`) | How can I serve in my parish? (`/topic/serving-in-your-parish`) | Answering God’s Call - Bishop Barron's Sunday Sermon — Bishop Robert Barron | — | — | adequate |
| 42 | Pentecost (`/start#ocia-pentecost`) | What is Pentecost? (`/topic/pentecost`) | — | — | — | strong |
| 43 | Living as a practicing Catholic (`/start#ocia-practicing`) | Why do Catholics go to Mass every Sunday? (`/topic/why-go-to-mass-on-sunday`) | Do I Have to Go to Mass? Sunday Obligation Explained — Fr. Mike Schmitz | 2 | — | strong |

**Questions:**
4. Is each starting page the right first read for that subject?
5. Are the descriptions accurate and simple enough for someone with no background?
6. Are any videos unsuitable to recommend? None has been watched in full by a reviewer.

## C. The four rite subjects that are only partly covered (item 3.8; **L**)

The Rite of Acceptance (now also called the Rite for Entrance into the Order of Catechumens), the Rite of Sending, the Rite of Election, and the Scrutinies.
- **Where they are described:** briefly, in `/topic/stages-of-ocia`. The Rite of Sending paragraph tells readers that the ritual book was not consulted.
- **Sources:** canon 788, the USCCB OCIA page, and the 2024 National Statutes for the Christian Initiation of Adults.
- **Source limitation:** the **current approved U.S. ritual book (*Order of Christian Initiation of Adults*) was not consulted.** These subjects stay marked partial until someone qualified checks them against it.

**Questions:**
7. Are the names, the order and the applicability (catechumens; baptized candidates: Rite of Welcoming, Call to Continuing Conversion) correct?
8. What should be corrected or added, from the ritual book?

## D. Sacramental preparation (items 3.2–3.4, 3.8, 1.1, 1.3, 1.10; **K** where marked)

| Page | Route | What to check |
|---|---|---|
| How do I become Catholic? | `/topic/how-to-become-catholic` | Steps and sponsors |
| What is OCIA? | `/topic/what-is-ocia` | — |
| Stages of OCIA | `/topic/stages-of-ocia` | — |
| Catechumen or candidate | `/topic/catechumen-or-candidate` | Baptism is never repeated; how candidates are received |
| I'm already baptized | `/topic/already-baptized` | — |
| Sponsors and godparents | `/topic/sponsors-and-godparents` | Canons 872–874 and 892–893; **K** |
| Married before OCIA | `/topic/married-before-ocia` | **K**; sensitive |
| How to go to Confession; Confession | `/topic/how-to-go-to-confession`, `/topic/confession` | Includes scrupulosity |
| Examination of Conscience | `/examination-of-conscience` | First Confession and returning after years |
| Who can receive Communion | `/topic/who-can-receive-communion` | — |

**Questions:**
9. Is anything inaccurate, or likely to cause a catechumen or candidate needless anxiety?
10. In the companion, "Reconciliation" now says: "Baptism forgives all sins of those being baptized. Baptized candidates should ask their parish about the Sacrament of Penance before they are received." Is this right?

## E. Why become Catholic? (item 2.19, **P0**; the fairness review P1-9)

- **Page:** `/topic/why-become-catholic` (`content/topics/becoming-catholic.ts`).
- **Its structure:** the positive Catholic case in eight parts:
  1. Christ;
  2. the Church he established;
  3. the apostles and their successors;
  4. Scripture and Tradition;
  5. historical continuity;
  6. the Eucharist and the sacraments;
  7. communion with the universal Church;
  8. holiness and eternal life.
- **What it says about other Christians:** a real but imperfect communion; elements of sanctification and truth; communion with the Orthodox that "lacks little"; the fullness of the means of salvation (CCC 816, 819, 838; *Unitatis Redintegratio* 3, 15).

**Questions:**
11. Is the Church's teaching stated faithfully and without triumphalism or pressure?
12. Would a Protestant or Orthodox friend find their tradition fairly described?

## F. Apologetics in formation (items 3.7, 2.6; the fairness review P1-9)

**The six homepage objections**, each linking to an existing debate page that has authority labels and other traditions' perspectives:

| Homepage question | Route | Register items |
|---|---|---|
| Is the Bible the only authority? | `/topic/sola-scriptura` | 2.6 |
| Do Catholics worship Mary? | `/topic/why-honor-mary` | 2.4, 2.6 |
| Are we saved by faith or by works? | `/topic/faith-and-works` | 2.1, 2.6 |
| Why do Catholics confess their sins to a priest? | `/topic/why-confess-to-a-priest` | 2.6 |
| What is apostolic succession? | `/topic/apostolic-succession` | 2.6 |
| What is the Real Presence…? | `/topic/real-presence` | 2.3, 2.6 |

**Within formation:**
- Each OCIA subject links its related objections.
- 85 doctrine pages show a "Common questions and objections" list naming the objection each page answers. For example, `/topic/what-is-the-eucharist` lists the Real Presence and the Mass as a sacrifice.

**Questions:**
13. Is it right to put these six questions on the homepage for newcomers?
14. Are the objection links helpful in formation, or would some unsettle a catechumen? Please name any to remove.

## Recording your review

Use the form in `docs/review/feedback-process.md` §2: item by item, with the decision, the passage, the correction, any referral and whether re-review is needed, plus the version you reviewed and the limits of your approval.
