# F3D Checkpoint 1: mission alignment, OCIA Companion and Catholic formation (research and design)

**Date:** 2026-11-30. **Status:** research and design only, awaiting the owner's approval. No application code, route, lesson, article or component was created or changed. These are proposals and automated inventories by Claude, not qualified review.

**Benchmark:** the owner's 2026–2027 parish OCIA curriculum. It is one parish's sequence, not a universal OCIA schedule. Catechumens (never baptized) and baptized candidates follow different rites, and not everyone is received at the Easter Vigil.

## 1. The current homepage: information-architecture audit

| # | Section (F3C) | Pillar served | Observation |
|---|---|---|---|
| 1 | Hero: title, God's love, 1 John 4:19, search | Discover | Strong; keep unchanged |
| 2 | Today with Christ card (readings, morning prayer, Rosary, novena) | Live | Useful daily; the name does not say "Catholic companion" |
| 3 | Life's Greatest Questions (8 illustrated questions with answers) | Discover | About 2 phone screens, placed before every educational path |
| 4 | Where would you like to begin? (6 pathways) | Mixed | Pathways are generic. **OCIA, Foundations, apologetics, Advanced Studies and Bible Study are not named on the homepage.** Apologetics is two taps away (Discover, then Common Questions) |
| — | Footer | — | Required notices |

**Findings:**
- **Learn and Defend are under-represented.** The F3C persona audit measured 2 taps to an objection and 2 to Advanced Studies, with no homepage cue that either exists.
- **The OCIA Companion is three levels deep:** Home, then Become Catholic (`/start`), then scroll to `#ocia`. It is organized as **11 topic groups**, 7 of them collapsed under "More for OCIA". It is not organized by the subjects a parish teaches, and the objections are in a collapsed group.
- **Life's Greatest Questions** comes before any path. That suits a newcomer, but it pushes every other purpose below the fold.

## 2. OCIA curriculum coverage matrix (43 subjects)

**Method:**
- Each parish subject was mapped by hand to existing topics. A **bold** slug is already linked from the OCIA companion on `/start`.
- Counts are generated from the content files (`content/topics`, `learning.ts`, studies, the resource registry):
  - **Foundations:** the units that list the topics.
  - **Advanced lessons:** lessons whose related topics overlap, or whose title matches the subject. This is approximate and may overcount broad subjects.
  - **Apologetics:** objection and debate topics among the subject's topics or their related lists.
  - **CCC / Scripture:** distinct Catechism ranges and Scripture passages cited by the topics.
  - **Fathers and sources:** primary-source resources (`type: "source"`). **Documents:** Church documents.
  - **Media:** registry videos and audio, excluding the 72 held recordings.
- The coverage rating is Claude's judgment: **strong** (dedicated pages, references and media); **adequate** (dedicated pages, thinner support); **partial** (covered only inside a broader page); **missing** (not covered).

**Totals:** **20 strong, 13 adequate, 8 partial, 2 missing.**

#### Encountering God

| Subject | Existing topics (in OCIA companion today) | Foundations | Advanced lessons | Apologetics | CCC / Scripture | Fathers and sources / Church documents | Videos and audio / other | Elsewhere in the app | Coverage | Recommended action | Qualified review |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Introduction to the faith journey | **what-is-ocia**, **how-to-become-catholic**, what-is-faith, divine-revelation, why-did-god-create-us | U10, U1 | 19 (e.g. What Is Theology?; Faith and Reason) | what-is-sacred-tradition, sola-scriptura | 18 ranges / 12 passages | 0 / 6 | 14 / 9 | Journey page; Foundations U1 | **adequate** | Add a short 'Begin here' orientation in the companion that links these; no new article | OCIA director (3.x) |
| Prayer life | what-is-prayer, **how-to-pray**, **basic-catholic-prayers**, **daily-spiritual-life**, **our-father** | U8 | 5 (e.g. Wisdom Literature and the Psalms; Holiness, Prayer and Growth in the Spiritual Life) | praying-directly-to-god, the-rosary | 23 ranges / 14 passages | 0 / 2 | 14 / 8 | Prayer Companion (14 collections); Today; Examen | **strong** | Link the Prayer Companion from the companion subject | — |
| The Trinity | **what-is-the-trinity**, trinity-in-scripture, who-is-god, who-is-the-holy-spirit | U5, U2, U1 | 16 (e.g. Dogma, Doctrine and Theological Opinion; The Five Ways) | trinity-in-scripture, who-is-the-holy-spirit, divinity-of-jesus, problem-of-evil, what-is-the-church | 5 ranges / 13 passages | 0 / 1 | 9 / 8 | — | **strong** | Reuse | Theology package |
| Who is Jesus? | who-is-jesus, divinity-of-jesus, did-jesus-exist, incarnation, **what-did-jesus-teach**, why-did-jesus-die, resurrection | U2 | 27 (e.g. Miracles and the Laws of Nature; How the Gospels Came to Be) | divinity-of-jesus, did-jesus-exist, resurrection, sola-scriptura, real-presence, did-jesus-found-a-church | 24 ranges / 42 passages | 2 / 4 | 16 / 17 | Life's Greatest Questions (home) | **strong** | Reuse | — |

#### Understanding the Church

| Subject | Existing topics (in OCIA companion today) | Foundations | Advanced lessons | Apologetics | CCC / Scripture | Fathers and sources / Church documents | Videos and audio / other | Elsewhere in the app | Coverage | Recommended action | Qualified review |
|---|---|---|---|---|---|---|---|---|---|---|---|
| The Mass | **what-happens-at-mass**, **first-time-at-mass**, mass-in-scripture, mass-as-sacrifice, **real-presence**, **why-go-to-mass-on-sunday**, **mass-responses** | U7 | 9 (e.g. Matter and Form (Hylomorphism); Substance and Accidents) | mass-in-scripture, mass-as-sacrifice, real-presence, resurrection | 16 ranges / 20 passages | 1 / 10 | 18 / 13 | 43 Mass-part pages; Mass responses PDF; Bible Study | **strong** | Reuse | Liturgy package (P0-beta items) |
| Reasons to become Catholic | **did-jesus-found-a-church**, what-does-catholic-mean, apostolic-succession, **catholic-and-protestant-differences**, are-catholics-christians, **how-to-become-catholic** | U4, U10 | 23 (e.g. Scripture and Tradition; Apostolic Succession and Infallibility) | did-jesus-found-a-church, apostolic-succession, catholic-and-protestant-differences, are-catholics-christians, what-is-the-church, peter-the-rock, bishops-priests-deacons, sola-scriptura, catholic-and-orthodox-differences | 13 ranges / 14 passages | 1 / 6 | 9 / 9 | Journey 'considering' questions | **partial** | Group existing pages under one subject ('Why the Catholic Church?'); a short new framing paragraph only if approved | Theology + priest; interreligious fairness (P1-9) |
| Church tour and sacred spaces | mass-holy-water, mass-genuflection, mass-reverence-to-the-altar, statues-and-images, sacramentals, eucharistic-adoration | U8 | 1 (e.g. Veneration and Images) | statues-and-images, real-presence, why-honor-mary, praying-to-saints, the-rosary, who-can-receive-communion | 10 ranges / 19 passages | 0 / 8 | 10 / 9 | Mass-part pages (gestures) | **partial** | **Gap:** no page on the church building (altar, ambo, tabernacle and sanctuary lamp, font, confessional, Stations). Candidate for one new topic | Liturgist |
| Sacred Scripture | what-is-the-bible, inspiration-of-scripture, **catholic-bible-books**, how-to-read-the-bible, **salvation-history**, **where-to-start-reading-the-bible**, which-bible-translation | U3 | 16 (e.g. Inspiration and the Truth of Scripture; How the Canon Formed) | catholic-bible-books, what-is-sacred-tradition, sola-scriptura, how-are-we-saved | 20 ranges / 25 passages | 1 / 8 | 11 / 8 | Liturgical Bible Study (194 studies); Praying with Scripture | **strong** | Reuse | — |
| Sacred Tradition | what-is-sacred-tradition, **sola-scriptura**, what-is-the-magisterium, what-is-dogma, who-are-the-church-fathers, divine-revelation | U4, U5, U1 | 18 (e.g. What Is Theology?; Dogma, Doctrine and Theological Opinion) | what-is-sacred-tradition, sola-scriptura, what-is-dogma, catholic-bible-books, papal-infallibility, apostolic-succession, early-church | 16 ranges / 13 passages | 0 / 5 | 12 / 12 | — | **strong** | Reuse | — |
| The Church as a community of believers | **what-is-the-church**, what-does-catholic-mean, bishops-priests-deacons, what-is-the-pope, **praying-to-saints** | U4, U7, U6 | 17 (e.g. The City of God: Two Loves, Two Cities; Reform and the Medieval Papacy) | what-is-the-church, bishops-priests-deacons, what-is-the-pope, praying-to-saints, did-jesus-found-a-church, what-is-sacred-tradition, are-catholics-christians, apostolic-succession, peter-the-rock, papal-infallibility, praying-directly-to-god, why-honor-mary | 16 ranges / 26 passages | 0 / 5 | 13 / 15 | Find a Parish | **adequate** | Reuse; the communion of saints sits in praying-to-saints | — |
| All Souls' Day and prayer for the departed | **purgatory**, catholic-funerals-and-grief, what-happens-when-we-die, heaven, coping-with-grief | U5 | 7 (e.g. The Soul as the Form of the Body; Death, Judgment and the Vision of God) | purgatory, catholic-bible-books, resurrection, hell, problem-of-evil | 16 ranges / 21 passages | 1 / 5 | 6 / 14 | Prayer Companion (Eternal rest; evening); November devotions and novena for the dead; calendar | **adequate** | Reuse; no dedicated All Souls page needed | Priest (grief items 1.4) |

#### Spiritual and liturgical life

| Subject | Existing topics (in OCIA companion today) | Foundations | Advanced lessons | Apologetics | CCC / Scripture | Fathers and sources / Church documents | Videos and audio / other | Elsewhere in the app | Coverage | Recommended action | Qualified review |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Rosary devotion | **the-rosary**, **hail-mary**, **why-honor-mary** | U8 | 3 (e.g. The Mysteries of Christ's Life; The Immaculate Conception and the Assumption) | the-rosary, why-honor-mary, who-is-mary, praying-to-saints, mother-of-god, praying-directly-to-god, statues-and-images | 7 ranges / 9 passages | 1 / 5 | 11 / 7 | Rosary page with Today's mysteries; 8 guided recordings | **strong** | Reuse | 1.14 |
| Church calendar | **liturgical-year**, **holy-days-of-obligation**, **fasting-and-abstinence** | U8 | 3 (e.g. The Mysteries of Christ's Life; Sanctifying Time: The Liturgical Year and the Liturgy of the Hours) | immaculate-conception, mother-of-god | 6 ranges / 8 passages | 0 / 6 | 5 / 2 | Liturgical Calendar; Today | **strong** | Reuse | Liturgy package |
| Advent | advent, christmas | — | 1 (e.g. Sanctifying Time: The Liturgical Year and the Liturgy of the Hours) | immaculate-conception, mother-of-god | 4 ranges / 7 passages | 0 / 2 | 2 / 1 | Advent journey; Christmas Novena; Advent Bible studies | **strong** | Reuse | — |
| Changes in the liturgy | — | — | 3 (e.g. The Council of Trent; The First Vatican Council) | — | 0 ranges / 0 passages | 0 / 0 | 0 / 0 | Liturgical Calendar (season colours) | **missing** | **Gap, and ambiguous:** if it means the liturgical reform after Vatican II (and the 2011 English translation), there is no beginner page; if it means changes through the seasons, the calendar covers it. Ask the parish which | Liturgist |
| Mary and Marian devotions | who-is-mary, **why-honor-mary**, mother-of-god, immaculate-conception, **the-rosary** | U6, U8 | 6 (e.g. Ephesus and Chalcedon: One Christ, Two Natures; One Person in Two Natures) | who-is-mary, why-honor-mary, mother-of-god, immaculate-conception, the-rosary, praying-to-saints, praying-directly-to-god, statues-and-images, divinity-of-jesus, baptism, papal-infallibility | 13 ranges / 16 passages | 1 / 7 | 18 / 20 | Mary collection; Praying with Mary prayers; Marian devotions | **strong** | Reuse (the Assumption has no page of its own; it is covered within Marian pages) | — |
| The Incarnation and infancy narratives | incarnation, christmas, epiphany, who-is-jesus | U2 | 9 (e.g. The Quest for the Historical Jesus; The Gospel of John) | divinity-of-jesus, mother-of-god, baptism, resurrection | 14 ranges / 14 passages | 0 / 2 | 4 / 5 | Christmas Bible studies (Luke 1–2, Matthew 1–2) | **adequate** | Reuse; link the Christmas studies from the subject | — |

#### The seven sacraments

| Subject | Existing topics (in OCIA companion today) | Foundations | Advanced lessons | Apologetics | CCC / Scripture | Fathers and sources / Church documents | Videos and audio / other | Elsewhere in the app | Coverage | Recommended action | Qualified review |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Introduction to the seven sacraments | what-is-a-sacrament, **seven-sacraments** | U7 | 1 (e.g. Signs That Give Grace: The Theology of the Sacraments) | baptism, bishops-priests-deacons | 11 ranges / 2 passages | 0 / 3 | 3 / 2 | — | **strong** | Reuse | — |
| Baptism | **baptism**, infant-baptism, **already-baptized** | U7 | 2 (e.g. Original Sin; Christian Initiation: Baptism, Confirmation and Chrismation) | baptism, infant-baptism, are-catholics-christians, sola-scriptura, who-can-receive-communion | 12 ranges / 12 passages | 0 / 4 | 7 / 7 | — | **strong** | Reuse | Canon law (validity questions) |
| Confirmation | **confirmation**, who-is-the-holy-spirit | U7, U5 | 6 (e.g. The Filioque Controversy; The Divine Missions: Theology and Economy) | who-is-the-holy-spirit, baptism, what-is-the-church | 10 ranges / 7 passages | 0 / 2 | 4 / 6 | — | **adequate** | Reuse | — |
| Eucharist | **what-is-the-eucharist**, **real-presence**, mass-as-sacrifice, fathers-on-the-eucharist, **who-can-receive-communion**, **how-to-receive-communion**, eucharistic-adoration | U7, U8 | 5 (e.g. Matter and Form (Hylomorphism); Substance and Accidents) | real-presence, mass-as-sacrifice, who-can-receive-communion, mass-in-scripture | 21 ranges / 17 passages | 1 / 11 | 17 / 14 | Mass pages; Adoration | **strong** | Reuse | Eligibility items (package 5) |
| Holy Orders | bishops-priests-deacons, apostolic-succession, what-is-the-pope | U7, U4 | 9 (e.g. Scripture and Tradition; Apostolic Succession and Infallibility) | bishops-priests-deacons, apostolic-succession, what-is-the-pope, what-is-the-church, what-is-sacred-tradition, peter-the-rock, did-jesus-found-a-church, papal-infallibility | 12 ranges / 18 passages | 0 / 3 | 9 / 8 | — | **adequate** | Reuse (the sacrament is taught in bishops-priests-deacons) | — |
| Reconciliation | **confession**, **why-confess-to-a-priest**, **how-to-go-to-confession**, mortal-and-venial-sin, returning-after-mortal-sin | U7, U9 | 3 (e.g. Reading Augustine's Confessions; Penance and the Anointing of the Sick) | why-confess-to-a-priest, bishops-priests-deacons, sola-scriptura, who-can-receive-communion | 26 ranges / 19 passages | 0 / 7 | 6 / 8 | Examination of Conscience | **strong** | Reuse | Priest 1.1, 1.3; scrupulosity (clinical) |
| Anointing of the Sick | anointing-of-the-sick | U7 | 1 (e.g. Penance and the Anointing of the Sick) | — | 7 ranges / 4 passages | 0 / 2 | 3 / 2 | Prayers for illness | **adequate** | Reuse | Priest |
| Matrimony | **marriage-sacrament**, **married-before-ocia**, sexuality | U7 | 5 (e.g. Holy Orders and Matrimony; States of Life: Laity, Marriage and Consecrated Life) | who-can-receive-communion, how-catholics-decide-right-and-wrong | 15 ranges / 10 passages | 0 / 7 | 2 / 5 | — | **adequate** | Reuse | Canon law (married-before items) |

#### Preparing to enter the Church

| Subject | Existing topics (in OCIA companion today) | Foundations | Advanced lessons | Apologetics | CCC / Scripture | Fathers and sources / Church documents | Videos and audio / other | Elsewhere in the app | Coverage | Recommended action | Qualified review |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sponsors and godparents | **how-to-become-catholic**, **baptism** | U10, U7 | 3 (e.g. Original Sin; Christian Initiation: Baptism, Confirmation and Chrismation) | baptism, infant-baptism | 11 ranges / 8 passages | 0 / 2 | 7 / 5 | OCIA companion group 'Sponsors and godparents' | **partial** | Covered by a section of how-to-become-catholic (canons 872–874); no page says what a sponsor does week to week. Link the section; a short new page only if approved | OCIA director; canon law |
| Rite of Acceptance (and Rite of Welcoming) | **stages-of-ocia**, **catechumen-or-candidate** | — | 0 | baptism | 6 ranges / 2 passages | 0 / 3 | 4 / 2 | — | **partial** | One paragraph in stages-of-ocia; candidates' Rite of Welcoming mentioned. Make reachable as its own subject entry; no new page unless approved | OCIA director; liturgist |
| Rite of Sending | — | — | 0 | — | 0 ranges / 0 passages | 0 / 0 | 0 / 0 | — | **missing** | **Gap:** not mentioned anywhere (an optional parish rite before the Rite of Election). One sentence in stages-of-ocia would close it, subject to review | OCIA director; liturgist |
| Rite of Election (and Call to Continuing Conversion) | **stages-of-ocia**, lent | U8 | 1 (e.g. Sanctifying Time: The Liturgical Year and the Liturgy of the Hours) | baptism | 5 ranges / 4 passages | 0 / 4 | 3 / 4 | — | **partial** | Paragraph in stages-of-ocia, with the candidates' parallel rite. Surface as a subject entry | OCIA director; liturgist |
| Lent and Lenten conversion | lent, **fasting-and-abstinence**, ash-wednesday, **confession** | U8, U7 | 3 (e.g. Penance and the Anointing of the Sick; Sanctifying Time: The Liturgical Year and the Liturgy of the Hours) | why-confess-to-a-priest | 16 ranges / 15 passages | 0 / 7 | 6 / 6 | Lent journey; Stations of the Cross; Lent Bible studies | **strong** | Reuse | Obligations (package 5) |
| Ash Wednesday | ash-wednesday | — | 0 | — | 2 ranges / 4 passages | 0 / 2 | 2 / 2 | Calendar; Lent journey | **strong** | Reuse | — |
| First, Second and Third Scrutinies | **stages-of-ocia** | — | 0 | baptism | 2 ranges / 1 passages | 0 / 3 | 2 / 2 | Bible Study: the Year A scrutiny readings offered on Lent 3–5 | **partial** | One sentence in stages-of-ocia; the Bible Study already offers the scrutiny Gospels (Samaritan woman, man born blind, Lazarus). Link them from the subject; for the elect only | OCIA director; liturgist |
| Preparation for Christian initiation | **stages-of-ocia**, **catechumen-or-candidate**, **already-baptized**, **how-to-go-to-confession**, **who-can-receive-communion** | U7 | 2 (e.g. Christian Initiation: Baptism, Confirmation and Chrismation; The Eucharist as Sacrifice and Communion) | who-can-receive-communion, baptism, are-catholics-christians, sola-scriptura, why-confess-to-a-priest | 16 ranges / 8 passages | 0 / 8 | 8 / 6 | Questions to bring to your priest | **adequate** | Reuse | OCIA director |

#### Holy Week and Christian initiation

| Subject | Existing topics (in OCIA companion today) | Foundations | Advanced lessons | Apologetics | CCC / Scripture | Fathers and sources / Church documents | Videos and audio / other | Elsewhere in the app | Coverage | Recommended action | Qualified review |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Holy Thursday | holy-week, **what-is-the-eucharist**, bishops-priests-deacons | U7 | 3 (e.g. Bishops, Collegiality and Synodality; Holy Orders and Matrimony) | bishops-priests-deacons, resurrection, real-presence, mass-as-sacrifice, who-can-receive-communion, apostolic-succession, what-is-the-pope, what-is-the-church, what-is-sacred-tradition | 13 ranges / 17 passages | 0 / 7 | 13 / 6 | Holy Week journey; Bible Study (L39) | **adequate** | Reuse | — |
| Good Friday | holy-week, why-did-jesus-die, was-jesus-crucified, **fasting-and-abstinence** | U2 | 5 (e.g. Why the Word Became Flesh; The Resurrection of Jesus Christ) | was-jesus-crucified, resurrection, did-jesus-exist, divinity-of-jesus | 6 ranges / 17 passages | 1 / 6 | 8 / 5 | Stations of the Cross; Good Friday study; Divine Mercy Novena begins | **adequate** | Reuse | — |
| Easter Vigil | **easter-vigil**, resurrection, **baptism** | U2, U7 | 7 (e.g. Miracles and the Laws of Nature; The Quest for the Historical Jesus) | resurrection, baptism, after-becoming-catholic, did-jesus-exist, infant-baptism | 10 ranges / 13 passages | 0 / 4 | 8 / 5 | Easter Vigil Bible study | **strong** | Reuse | — |
| Celebration of the sacraments of initiation | **easter-vigil**, **catechumen-or-candidate**, **already-baptized**, **baptism**, **confirmation**, **what-is-the-eucharist** | U7 | 4 (e.g. The Spirit as Gift: Grace, Gifts and Charisms; Original Sin) | baptism, after-becoming-catholic, resurrection, are-catholics-christians, sola-scriptura, who-can-receive-communion, infant-baptism, who-is-the-holy-spirit, real-presence, mass-as-sacrifice | 28 ranges / 20 passages | 0 / 11 | 15 / 10 | — | **adequate** | Reuse; the pages already say candidates may be received at other times | OCIA director; canon law |

#### Mystagogy and life after OCIA

| Subject | Existing topics (in OCIA companion today) | Foundations | Advanced lessons | Apologetics | CCC / Scripture | Fathers and sources / Church documents | Videos and audio / other | Elsewhere in the app | Coverage | Recommended action | Qualified review |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Continuing the faith journey | **after-becoming-catholic**, **daily-spiritual-life**, **why-go-to-mass-on-sunday** | U8, U7 | 2 (e.g. What Liturgy Is: From Mediator Dei to Sacrosanctum Concilium; Holiness, Prayer and Growth in the Spiritual Life) | after-becoming-catholic, resurrection, real-presence | 12 ranges / 12 passages | 0 / 4 | 6 / 4 | Journey 'After you're received'; Today | **adequate** | Reuse | — |
| The Holy Spirit | who-is-the-holy-spirit, **confirmation**, pentecost | U5, U7 | 6 (e.g. The Filioque Controversy; The Divine Missions: Theology and Economy) | who-is-the-holy-spirit, what-is-the-church, baptism | 12 ranges / 10 passages | 0 / 4 | 4 / 6 | Holy Spirit novena; Pentecost journey | **strong** | Reuse | — |
| Spiritual gifts | **confirmation**, virtues, who-is-the-holy-spirit | U7, U9, U5 | 14 (e.g. The Virtues; Augustine on Freedom, Grace and Knowledge) | who-is-the-holy-spirit, baptism, ten-commandments, how-catholics-decide-right-and-wrong, after-becoming-catholic, what-is-the-church | 15 ranges / 12 passages | 0 / 2 | 6 / 11 | — | **partial** | The seven gifts are listed in confirmation; charisms are not explained. Link the passage; a short new page only if approved | Theology |
| Ministries and service | discovering-your-vocation, what-is-catholic-social-teaching, **after-becoming-catholic** | U9 | 11 (e.g. The Common Good; Ignatian Spirituality and the Spiritual Exercises) | after-becoming-catholic, bishops-priests-deacons, ten-commandments | 18 ranges / 13 passages | 0 / 6 | 9 / 4 | Find a Parish | **partial** | **Gap:** no page on lay ministries and parish service (lector, extraordinary minister, catechist, works of mercy). Candidate for one new topic | Priest |
| Pentecost | pentecost, who-is-the-holy-spirit | U5 | 5 (e.g. The Filioque Controversy; The Divine Missions: Theology and Economy) | who-is-the-holy-spirit, what-is-the-church | 4 ranges / 6 passages | 0 / 3 | 2 / 2 | Pentecost journey; Holy Spirit novena | **strong** | Reuse | — |
| Life as a practicing Catholic | **after-becoming-catholic**, **why-go-to-mass-on-sunday**, **holy-days-of-obligation**, **fasting-and-abstinence**, **how-to-go-to-confession**, **daily-spiritual-life**, ten-commandments | U7, U8, U9 | 8 (e.g. The Virtues; What Is Natural Law?) | after-becoming-catholic, ten-commandments, resurrection, real-presence, immaculate-conception, mother-of-god, why-confess-to-a-priest, how-catholics-decide-right-and-wrong | 21 ranges / 22 passages | 0 / 10 | 12 / 9 | Today with Christ; Live the Faith | **strong** | Reuse | Obligations (package 5) |


**Catechumens and candidates:**
- **Rites for catechumens (the unbaptized) only:** the Rite of Acceptance, the Rite of Election, the Scrutinies and Baptism.
- **Parallel rites for baptized candidates:** the Rite of Welcoming and the Call to Continuing Conversion. Baptism is never repeated. Candidates are usually received by a profession of faith, Confirmation and First Communion, and not always at the Easter Vigil.
- **Existing pages that already say this:** `stages-of-ocia`, `catechumen-or-candidate` and `already-baptized`. The companion should label rite subjects "for catechumens", "for baptized candidates" or "for both", and never imply one timeline.

## 3. Apologetics integration audit

| Doctrine | Doctrine page → objection (related questions) | Objection → back to doctrine | In the Foundations unit's "common questions" | In the OCIA companion |
|---|---|---|---|---|
| Scripture and Tradition | `what-is-sacred-tradition` → sola-scriptura; `what-is-the-bible` → catholic-bible-books | Yes, both | Unit 3: sola-scriptura (catholic-bible-books is only a deeper link) | Collapsed "Common questions" |
| The Church | `what-is-the-church` → what-is-the-pope, did-jesus-found-a-church; `apostolic-succession` → peter-the-rock | Yes | Unit 4: are-catholics-christians, papal-infallibility | did-jesus-found-a-church (under "considering") |
| Salvation | `how-are-we-saved`, `what-is-grace` → faith-and-works | Yes (`are-catholics-christians` has none) | Unit 5: faith-and-works | Collapsed |
| Mary | `who-is-mary` → why-honor-mary, immaculate-conception, mother-of-god | Yes | Unit 6: why-honor-mary | Collapsed |
| Saints | `what-is-a-saint` → praying-to-saints, statues-and-images | Yes (`praying-directly-to-god` has none) | Unit 6: statues-and-images, praying-directly-to-god | Collapsed |
| Eucharist | `what-is-the-eucharist` → real-presence, mass-as-sacrifice | `mass-as-sacrifice` has **no** back-link | Unit 7: **real-presence is not listed** as a common question (only a deeper link) | real-presence (under "considering") |
| Reconciliation | `confession` → why-confess-to-a-priest | Yes | Unit 7: why-confess-to-a-priest | Collapsed |
| Eternal life | `what-happens-when-we-die` → purgatory | Yes | Unit 5: only a deeper link | Collapsed |

**Findings:**
- The links mostly exist, but they are **unlabelled**. A doctrine page shows objections inside a generic "Related questions" list. Foundations Units 2, 8, 9 and 10 list **no** common questions, although Unit 2 has `did-jesus-exist`, `divinity-of-jesus` and `was-jesus-crucified`.
- In the OCIA companion, objections are one collapsed group, not attached to subjects.
- **The authority distinction is already modelled:** the 37 debate topics carry the Catholic position with an `authority` level, other perspectives, and Fathers' witnesses (`content/types.ts`, `Debate`). The integration should link to these pages, not restate them.

## 4. Proposed OCIA Companion (on `/start#ocia`; no new route)

The companion would be organized by the **seven subject areas** above, as **data in `content/journey.ts`** (an `ociaSubjects` list replacing `ociaGroups`).

- **Areas:** each area is a disclosure. Areas expand and collapse, so the page stays short.
- **Subjects:** each subject is a compact card, with:
  - **a one-line purpose** (new text, about 43 lines, for review by an OCIA director);
  - an **"Applies to"** tag where it matters (catechumens, baptized candidates, both);
  - **Start here:** the one best page to read before the session;
  - **Go further:** what Catholics believe, the biblical foundations and the early Church. These are links to existing topics, whose pages already carry their Scripture, Catechism and Fathers' references.
  - **Questions and objections:** existing apologetics pages, labelled as such;
  - **Pray and live:** a Prayer Companion collection, journey, devotion or practice;
  - **Deeper study:** the Foundations unit, and one or two Advanced lessons;
  - **Watch:** one or two existing registry videos, never held ones.
- **How it is used:**
  - **Before a session:** "Start here".
  - **After a session:** "Questions and objections" and "Pray and live".
  - **After reception:** the Mystagogy area, which leads into Today, Faith & Life and Advanced Studies.
- **What stays the same:**
  - the opening note that the companion supplements parish formation;
  - the "Questions to bring to your priest or catechist";
  - the Mass responses guide;
  - the existing anchors (`#ocia`, `#becoming`, `#considering`, `#new-catholic`, and the legacy stage anchors).
- **No progress tracking, checklists, dates or schedules.** Areas are listed in the usual order, with "your parish's order may differ".

**Example subject card:** "Reconciliation"
- **Purpose:** "How Christ forgives sins after Baptism, and how to go to Confession."
- **Applies to:** both; first Confession comes before reception for baptized candidates, as their parish arranges.
- **Start here:** *What is Confession?*
- **Go further:** *How to go to Confession*; *Mortal and venial sin*.
- **Questions:** *Why do Catholics confess their sins to a priest?*
- **Pray and live:** the Examination of Conscience.
- **Deeper:** Foundations Unit 7; Advanced lesson on Penance.

## 5. Proposed homepage

**Mockups:** these are the real homepage rearranged in the browser from its own cards, headings, fonts and colours (scratchpad, `compare-f3d.html`).

| Order | Section (pillar eyebrow) | Content | Direct routes |
|---|---|---|---|
| 1 | Hero (unchanged) | Title, God's love, 1 John 4:19, search | — |
| 2 | **Your Journey in the Catholic Faith** (Learn the faith) | The owner's supporting message; a highlighted **Journey to Catholicism & OCIA** card; Foundations, Liturgical Bible Study, Advanced Catholic Studies | `/start`, `/learn/foundations`, `/bible-study`, `/learn/studies` |
| 3 | **Daily Catholic Companion** (Live the faith) | The renamed Today card, with the same four actions and "Open the Daily Catholic Companion" | `/today` (route and tab label "Today" unchanged) |
| 4 | **Understand & Defend Your Faith** (Defend the faith) | Six existing objection pages: *Is the Bible the only authority?*, *Do Catholics worship Mary?*, *Are we saved by faith or by works?*, *Why do Catholics confess their sins to a priest?*, *What is apostolic succession?*, *What is the Real Presence…?*; then "All 41 common questions and objections" | `/topic/…`, `/apologetics` |
| 5 | **Faith Through Every Season of Life** | One card ("What's on your heart?", God's love, mercy and hope) with the eight categories as quick links | `/life`, `/life#life-…` |
| 6 | **Exploring Christianity?** (Discover the faith) | **All eight** Life's Greatest Questions, with their answers in place, in a tighter grid | — |
| 7 | Find a Parish | One card | `/find-a-parish` |

**Owner decisions:**
- **(a) The apologetics card.** The brief lists "Catholic Apologetics" both among the journey destinations and as its own section. The mockup **does not repeat it** in the journey row, to avoid two links to `/apologetics`. Option B adds it back as a fourth journey card.
- **(b) Life's Greatest Questions.** At Checkpoint 2 the owner asked to keep the illustrated two-column cards and not hide any. The mockup keeps all eight visible, illustrated and expandable, only tighter and lower on the page.
- **(c) The Today card moves to second.** Daily users lose 0.5–1 screen. The Today tab is still one tap. Option: Daily Catholic Companion first, then the Journey.
- **(d) Removing "Where would you like to begin?"** Every one of its six destinations reappears in a named section.

**Length:**

| Width | Current | Proposed |
|---|---|---|
| Phone | 4.3 screens | 6.4 screens |
| Desktop | 2.6 screens | 3.8 screens |

The homepage grows, because it now states four purposes. A shorter variant would drop the six objection cards to three and keep the "all objections" link.

**Navigation:** no change is proposed: Home, Today, Discover, Faith & Life, Spiritual Warfare. The pillars are homepage section eyebrows, not tabs. The Spiritual Warfare tab remains the deferred P3 question.

## 6. Exact content gaps (new material, each only if approved)

| # | Gap | Smallest fix | Review |
|---|---|---|---|
| 1 | The church building and sacred spaces (altar, ambo, tabernacle and sanctuary lamp, font, confessional, Stations) | One new topic | Liturgist |
| 2 | "Changes in the liturgy": the parish meaning needs confirming. If it means the post-Vatican II reform and the 2011 translation, there is no beginner page | Ask first; then possibly one topic | Liturgist |
| 3 | Rite of Sending (optional parish rite) | One sentence in `stages-of-ocia` | OCIA director, liturgist |
| 4 | Lay ministries and parish service | One new topic | Priest |
| 5 | Spiritual gifts and charisms (the seven gifts are listed only within `confirmation`) | Optional short topic, or link the passage | Theologian |
| 6 | What a sponsor or godparent does week to week (canons covered in `how-to-become-catholic`) | Optional short topic | OCIA director, canonist |
| 7 | "Reasons to become Catholic" as one framed page | Optional; otherwise group existing pages | Priest, theologian; P1-9 fairness |
| 8 | 43 one-line subject purposes for the companion | New short text | OCIA director |
| 9 | Foundations Units 2, 8, 9 and 10 list no common questions | Data only: add existing objection slugs (for example `did-jesus-exist`, `divinity-of-jesus`, `statues-and-images`) | None (links only) |

## 7. Existing material to reuse

- 242 topics, of which 37 are debate topics with authority labels and other perspectives;
- 10 Foundations units with their "common questions";
- 216 Advanced lessons;
- the Prayer Companion (48 prayers), the Rosary, 8 novenas, 12 devotions and 7 journeys;
- 194 Bible studies, including the Year A scrutiny readings;
- the Liturgical Calendar and Today;
- 1,827 registry resources.

Nothing is duplicated: the companion and homepage only link.

## 8. Proposed files and architecture

| Change | Files |
|---|---|
| Homepage sections; card rename | `app/page.tsx`; `components/today-card.tsx` (heading and button text) |
| Today page title "Daily Catholic Companion" | `app/today/page.tsx` (h1 and metadata; route and tab label unchanged) |
| Companion data | `content/journey.ts`: `ociaSubjects` replaces `ociaGroups`; `journeySlugs` is derived from it, so `content/index.ts` keeps checking every slug |
| Companion rendering | `app/start/page.tsx`: area disclosures and subject cards, reusing `GuideCard`, `CardLink` and chips |
| Objections labelled on doctrine pages | `app/topic/[slug]/page.tsx`: split "Related questions" into related questions and "Common questions and objections" (an apologetics topic or debate in the related list) |
| Foundations data | `content/learning.ts`: `questions` for Units 2, 8, 9 and 10 |
| Checks | `scripts/checks/learning.mjs` (companion areas, subjects and labels; every subject has a Start here; catechumen and candidate labels on rite subjects); `today.mjs` (the rename); `check:held` already covers videos |
| Gaps 1–8 | Only if approved, in a separate checkpoint |

**No new routes, dependencies or tracking.** One small render component may be added (`OciaSubject`), justified by 43 repetitions.

## 9. Impact on reviews, permissions and release readiness

**Review items:**
- **Package 5 (OCIA director):** the companion structure, the 43 purposes, the "Applies to" labels, and the gap pages 3 and 6.
- **Package 4:** gap pages 1 and 2. **Packages 1 and 2:** gaps 4, 5 and 7.
- **Package 6 / release item P1-9:** putting apologetics on the homepage raises the visibility of interreligious fairness. The six featured objections should be prioritized in the theology and fairness reviews.

**Permissions:** none new, since the changes are links only. Any new topic that quotes the Catechism falls under the existing USCCB/LEV row.

**Release readiness:** unchanged. No blocker closes. New register items would be added at implementation.

## 10. Recommended checkpoints

1. **F3D-2: homepage and rename.** The approved homepage order, "Daily Catholic Companion" on the card and the Today page, and the apologetics entry.
2. **F3D-3: OCIA Companion and apologetics integration.** `ociaSubjects` for all 43 subjects, linking existing pages only (with placeholders where a gap exists); labelled objections on doctrine pages; Foundations questions data.
3. **F3D-4: approved content gaps.** Only the pages the owner approves from section 6, written and then queued for qualified review.
4. **F3D-5: verification.** Persona tasks (OCIA participant before and after a session), accessibility, the regression suites and the export.

---

## Checkpoint 2: the homepage and the Daily Catholic Companion rename (implemented 2026-11-30; awaiting approval)

**Owner's decisions applied:**
- Catholic Apologetics appears both as a learning-path card and as its own section.
- The journey comes above the Daily Catholic Companion.
- The rename applies throughout. The "Today" tab, `/today` and all anchors are unchanged.
- The eight questions sit in one compact disclosure.
- The navigation is unchanged.

### Homepage (`app/page.tsx`)

| # | Section | Content |
|---|---|---|
| 1 | Hero | Unchanged |
| 2 | Your Journey in the Catholic Faith | The owner's supporting message; **Journey to Catholicism & OCIA** (highlighted card, with direct links "OCIA companion" `/start#ocia` and "Considering becoming Catholic" `/start#considering`); Catholic Foundations (`/learn/foundations`); Catholic Apologetics (`/apologetics`); Advanced Catholic Studies (`/learn/studies`); Liturgical Bible Study (`/bible-study`) |
| 3 | Daily Catholic Companion | The card, renamed, with "Open the Daily Catholic Companion". The behaviour is unchanged |
| 4 | Understand & Defend Your Faith | Six existing apologetics pages: *Is the Bible the only authority?*, *Do Catholics worship Mary?*, *Are we saved by faith or by works?*, *Why do Catholics confess their sins to a priest?*, *What is apostolic succession?*, *What is the Real Presence of Jesus in the Eucharist?*. Then "All 41 common questions and objections" (`/apologetics#arguments`). The count is computed from the data |
| 5 | Faith Through Every Season of Life | One card, "What's on your heart?" (`/life`), with the eight categories as direct links (`/life#life-…`) |
| 6 | Life's Greatest Questions | One closed disclosure, with its heading inside the summary. It holds the unchanged `QuestionGrid`: all eight illustrated questions and their answers. A link to a question (for example `/#q-death`) opens it (`components/open-on-hash.tsx`) |
| 7 | Find a Parish | One card |

"Where would you like to begin?" is removed. Its destinations are now under named sections, except two:
- **Discover (`/explore`):** the Discover tab.
- **Prayer Companion (`/prayer`):** reached through the Daily Catholic Companion. The homepage card's Morning prayer and Rosary go to its collections.

### The rename

| Where | Change |
|---|---|
| The Today page | h1 and page title "Daily Catholic Companion" |
| The homepage card | Heading and button |
| The search entry | Title "Daily Catholic Companion"; "Today with Christ" kept as a search alias. The check asserts both queries reach `/today` |
| A Prayer Companion note | Updated |
| Code comments | Updated |
| The review packages' description of the app | Regenerated |

### New file

`components/open-on-hash.tsx` holds `OpenOnHash`, moved out of `components/prayer-today.tsx`. It is now shared by the Rosary page and the homepage, so the homepage does not load the Rosary component.

### Check updates

- **`check:today`:** adds the query "Daily Catholic Companion" → `/today` and keeps "Today with Christ" → `/today`.
- **`check:bible-study`:** the DL6 rule that "the homepage is unchanged" is now "the homepage links the Bible Study once, as a learning path; the card does not". This change was approved.

### Verification (automated; not testing with people)

**Suites:** lint and TypeScript are clean. **Unit tests:** 103 of 103. **`npm run check`:** 13 of 13 suites pass. **Build:** 540 routes.

**Static crawl** of 535 pages:

| Check | Result |
|---|---|
| Duplicate ids | 0 |
| Pages without exactly one h1 | 0 |
| Heading skips | 0 |
| Broken page links | 0 |
| Broken anchors | 0 new. The only anchors reported are the 67 known `#study-…` links, which the Bible Study page opens in script |

**Homepage destinations:** each of the 53 links on the homepage returned 200, and each anchor (`#ocia`, `#considering`, `#today`, `#arguments`, eight `#life-…`, `#novena-christmas`) exists.

**Life's Greatest Questions:**
- Closed by default.
- Opening the disclosure shows the eight illustrated questions.
- Each question opens an answer of 200 or more characters.
- `/#q-death` opens the disclosure.

**axe-core** (WCAG 2.1 A/AA and best practice), on Home and the Daily Catholic Companion page at 390 and 1280 px, light and dark: **clean**, with the disclosures closed and with them open.

**Layout:** no control under 44 px, and no horizontal overflow at 320 px or at 200% text (390 and 1280 px).

**Dates:**

| Date | Case | Result |
|---|---|---|
| 18 Dec 2026 | Ordinary day | Card and page as before (Sorrowful; Christmas Novena day 3) |
| 6 May 2027 | Regional Ascension | Both provinces shown |
| 14 Mar 2029 | Provisional year | Notice shown |
| 5 Jan 2032 | Unsupported year | Fallback shown |

**Midnight:** Friday changed to Saturday (Joyful) without a reload. **Console errors:** none.

**Safety and held content:** `check:safety` (70 + 66 + 18) and `check:held` (72; 0 problems) pass.

| Measure | Before (F3C) | After |
|---|---|---|
| Homepage, phone (390 px) | 4.3 screens | 6.0 |
| Homepage, desktop (1280 px) | 2.6 screens | 3.5 |
| First phone screen | Hero, Daily card | Hero, "Your Journey in the Catholic Faith" |
| Homepage transferred | 392 KB | 363 KB |
| Homepage HTML | 24 KB | 27 KB |
| Homepage load | 0.50 s | 0.50 s |
| Today page | 9.0 screens, 359 KB | 9.1 screens, 360 KB |

The homepage is longer, by design: it now names the learning paths, apologetics and Faith & Life. The Daily card is now about 2 phone screens down; the Today tab still reaches it in one tap.

### Review impact

- The six featured apologetics pages are now on the homepage. Their fairness review (release item P1-9, package 7, and theology items) should come first. **No new text needs review:** the section titles and the owner's journey message are headings and framing. The six descriptions are category names.
- The rename is a label change only.
- No register item was added or closed. Every release blocker remains open.

### Unresolved

- **Homepage length at 200% text:** the Daily card and later sections need more scrolling. The tab bar mitigates this.
- **Discover and the Prayer Companion** no longer have their own homepage cards; they are reachable through the Discover tab and the Daily Catholic Companion.
- **OCIA Companion (Checkpoint 3):** the homepage links straight to `/start#ocia`, but the companion is still the current 11-group version until Checkpoint 3.


---

## Checkpoint 3: the OCIA Companion and apologetics integration (implemented 2026-11-30; awaiting approval)

### What changed

**OCIA Companion on `/start#ocia`:**
- **Data:** `content/ocia.ts` holds 7 areas and 43 subjects, using existing pages and resources only.
- **Rendering:** `components/ocia-companion.tsx`.
- **Areas:** each area is a closed disclosure whose summary lists its subjects.
- **Each subject shows:**
  - "What you will learn" (one line);
  - "Who this concerns", where rites differ;
  - **Start here** (one page);
  - one video as an alternative, with its review label;
  - **Common questions and objections**;
  - a reader note where the app has no page yet.
- **"More on this subject"** holds Scripture and Church history (topic links, plus the start page's own Scripture and Catechism references), Living the faith, and Go deeper (Foundations unit, Advanced lessons). Not every subject has every part.
- **Navigation:** a link to a subject (`/start#ocia-<id>`) or an area (`#ocia-area-<id>`) opens it (`OpenOnHash`). The homepage's "OCIA companion" link lands on the section.
- **Kept:**
  - the opening note (supplements parish formation; rites and schedules differ);
  - "Practical help for OCIA" (stages and terms, sponsors, preparing for Confession and Communion, essential prayers);
  - the Mass Responses guide;
  - "Questions to bring to your priest or catechist";
  - every anchor (`#ocia`, `#becoming`, `#considering`, `#new-catholic`, `#curious`, the legacy stages).
- **Removed:** the six teaching groups ("More for OCIA"). Every page they linked (31) is linked from a subject, which the check asserts.

**Foundations** (`content/learning.ts`). Every unit now lists common questions:
- **Unit 2:** *Did Jesus exist?* and *Was Jesus crucified?* move from "deeper" to "common questions"; *the Council of Nicaea* is added.
- **Unit 8:** *Praying directly to God*; *statues and images*.
- **Unit 9:** *after becoming Catholic* (answering "too many rules").
- **Unit 10:** *what is the Church*; *did Jesus found a Church*.
- I made no other unit changes. Units 3 and 7 already link their remaining objections as deeper reading.

**Eucharist backlink:** `mass-as-sacrifice` now lists `what-is-the-eucharist` first among its related questions.

**Doctrine pages** (`app/topic/[slug]/page.tsx`):
- **85 pages** (117 links) now show **"Common questions and objections"**: related pages written to answer an objection (an apologetics page with a Catholic response), each with the objection it answers ("Answers the objection: …", from the Common Questions list). They are no longer in the generic "Related questions" list.
- **Not shown** on Faith & Life, crisis-support, saint or seasonal pages.
- **The abuse question is not added automatically**; it stays on `/apologetics` and on its own page.
- **The rule was tightened** after a relevance review of the first draft. Only apologetics pages count, which stopped Epiphany pointing to Baptism and Advent to the Immaculate Conception as "objections".

### Coverage, starting points and videos

Coverage: {"adequate":13,"strong":20,"partial":9,"missing":1}; subjects with a video: 35; with common questions: 21; distinct apologetics pages linked: 30.

#### Encountering God

| Subject | Coverage | Start here | Watch | Common questions and objections | Applies to / reader note |
|---|---|---|---|---|---|
| Beginning the faith journey | **adequate** | What is OCIA? | How to Become Catholic: Where Do I Start? (Catholic Central) | Does God exist? | — |
| Prayer life | **strong** | What is prayer? | Fr. Mike’s Prayer for Beginners (Fr. Mike Schmitz) | Why not just pray directly to God? | — |
| The Trinity | **strong** | What is the Trinity? | Bishop Barron on the Meaning of the Trinity (Bishop Robert Barron) | Is the Trinity in the Bible?; What happened at the Council of Nicaea? | — |
| Who is Jesus? | **strong** | Who is Jesus? | Bishop Barron on Who Jesus Truly Is (Bishop Robert Barron) | Is Jesus truly God?; Did Jesus really exist?; Was Jesus really crucified? | — |

#### Understanding the Church

| Subject | Coverage | Start here | Watch | Common questions and objections | Applies to / reader note |
|---|---|---|---|---|---|
| The Mass | **strong** | What happens during Mass? | The Mass / Catholic Central (Catholic Central) | Is the Mass a sacrifice?; What is the Real Presence of Jesus in the Eucharist? | — |
| Reasons to become Catholic | **partial** | Did Jesus found a Church? | Why Be Catholic and Not Just Christian? (Fr. Mike Schmitz) | Are Catholics Christians?; How are Catholics and Protestants different?; How are Catholics and Orthodox different? | A single page presenting the positive case for becoming Catholic is planned; for now these pages cover its parts. |
| The church building and sacred spaces | **partial** | Why do Catholics bless themselves with holy water? | Wonders of the Mass (Episode 01): Entering the Church (Official VEYM USA) | Do Catholics worship statues? | A page on the parts of a church (altar, ambo, tabernacle, font, confessional, Stations of the Cross) is planned. Your parish's church tour covers them. |
| Sacred Scripture | **strong** | What is the Bible? | The Bible in 10 Minutes (feat. Fr. Mike Schmitz) (Fr. Mike Schmitz) | Why do Catholic Bibles have more books?; Is the Bible the only authority? | — |
| Sacred Tradition | **strong** | What is Sacred Tradition? | Why Catholics Use Scripture and Tradition (Ascension Presents) | Is the Bible the only authority?; What is a dogma, and how is it different from opinion? | — |
| The Church: a community of believers | **adequate** | What is the Church? | Can't I Go Straight to Jesus? Do I Need the Catholic Church? [Fr. Mike Weighs In] (Fr. Mike Schmitz) | Did Jesus make Peter the leader of the apostles?; What is papal infallibility? | — |
| All Souls' Day and praying for the dead | **adequate** | What is purgatory? | What is Purgatory? (Ascension Presents) | What is purgatory? | — |

#### Catholic spiritual and liturgical life

| Subject | Coverage | Start here | Watch | Common questions and objections | Applies to / reader note |
|---|---|---|---|---|---|
| The Rosary | **strong** | How do I pray the Rosary? | How to Pray the Rosary with Bishop Barron (Bishop Robert Barron) | How do I pray the Rosary? | — |
| The Church calendar | **strong** | What is the liturgical year? | The Liturgical Year / Catholic Central (Catholic Central) | — | — |
| Advent | **strong** | What is Advent? | The True Meaning of Advent (Ascension Presents) | — | — |
| Seasonal changes in the liturgy | **partial** | What is the liturgical year? | — | — | A short page on how the liturgy changes from season to season is planned. This is our reading of the subject; ask your parish what it covers. |
| Mary and Marian devotions | **strong** | Who is Mary? | Why Mary Matters - Bishop Barron's Sunday Sermon (Bishop Robert Barron) | Do Catholics worship Mary?; Why do Catholics pray to saints?; Why not just pray directly to God? | — |
| The Incarnation and the infancy of Jesus | **adequate** | Why did God become man? | Why Did God Take On Our Humanity? (Fr. Mike Schmitz) | Is Jesus truly God? | — |

#### The seven sacraments

| Subject | Coverage | Start here | Watch | Common questions and objections | Applies to / reader note |
|---|---|---|---|---|---|
| The seven sacraments | **strong** | What are the seven sacraments? | What Are the 7 Catholic Sacraments? / Chris Stefanick (Chris Stefanick and Dr. Elizabeth Klein) | — | — |
| Baptism | **strong** | What is Baptism? | Baptism / Catholic Central (Catholic Central) | Why do Catholics baptize babies?; What is Baptism?; Are we saved by faith or by works? | Catechumens are baptized; baptized candidates are not baptized again. |
| Confirmation | **adequate** | What is Confirmation? | Confirmation / Catholic Central (Catholic Central) | — | — |
| The Eucharist | **strong** | What is the Eucharist? | The Body and Blood of Christ: John 6 Explained / Dr. Brant Pitre (Dr. Brant Pitre) | What is the Real Presence of Jesus in the Eucharist?; Is the Mass a sacrifice? | — |
| Holy Orders | **adequate** | What do bishops, priests, and deacons do? | Holy Orders / Catholic Central (Catholic Central) | What do bishops, priests, and deacons do?; Did Jesus make Peter the leader of the apostles? | — |
| Reconciliation | **strong** | What is Confession? | Reconciliation / Catholic Central (Catholic Central) | Why do Catholics confess their sins to a priest? | Baptized candidates usually make a first Confession before being received; the newly baptized are forgiven all sins in Baptism. |
| Anointing of the Sick | **adequate** | What is the Anointing of the Sick? | Anointing of the Sick / Catholic Central (Catholic Central) | — | — |
| Matrimony | **adequate** | What makes marriage a sacrament? | Marriage / Catholic Central (Catholic Central) | — | — |

#### Preparing to enter the Church

| Subject | Coverage | Start here | Watch | Common questions and objections | Applies to / reader note |
|---|---|---|---|---|---|
| Sponsors and godparents | **partial** | How do I become Catholic? | — | — | The sponsor's role is covered in a section of this page; a shorter practical page is planned. |
| The Rite of Acceptance | **partial** | What are the stages of OCIA? | How to Become Catholic: If You Are Unbaptized (Catholic Central) | — | For catechumens. Baptized candidates may have a parallel Rite of Welcoming. |
| The Rite of Sending | **missing** | What are the stages of OCIA? | — | — | An optional parish rite; not every parish celebrates it. Note: This app does not yet explain the Rite of Sending; a short explanation is planned. Your parish will tell you whether it celebrates it. |
| The Rite of Election | **partial** | What are the stages of OCIA? | — | — | For catechumens, who then become “the elect”. Baptized candidates may take part in a parallel Call to Continuing Conversion. |
| Lent and conversion | **strong** | What is Lent? | Lent / Catholic Central (Catholic Central) | — | — |
| Ash Wednesday | **strong** | Why do Catholics receive ashes? | Ash Wednesday / Catholic Central (Catholic Central) | — | — |
| The Scrutinies | **partial** | What are the stages of OCIA? | OCIA and the Scrutinies (Archdiocese of San Antonio) | — | For the elect (catechumens). Baptized candidates do not celebrate the Scrutinies. |
| Preparing for the sacraments | **adequate** | What's the difference between a catechumen and a candidate? | Bishop Vetter's Friday Message / Catechumens & Candidates (Bishop Vetter) | — | — |

#### Holy Week and Christian initiation

| Subject | Coverage | Start here | Watch | Common questions and objections | Applies to / reader note |
|---|---|---|---|---|---|
| Holy Thursday | **adequate** | What is Holy Week? | Holy Week Explained: From Palm Sunday to Easter (Formed) | — | — |
| Good Friday | **adequate** | Why did Jesus die on the cross? | Good Friday / Catholic Central (Catholic Central) | — | — |
| The Easter Vigil | **strong** | What happens at the Easter Vigil? | The Easter Vigil with Bishop Sis (Bishop Michael Sis) | Did Jesus really rise from the dead? | — |
| Celebrating the sacraments of initiation | **adequate** | I'm already a baptized Christian. What changes for me? | — | — | Catechumens receive all three sacraments. Baptized candidates make a profession of faith and are confirmed and receive Communion, not always at the Easter Vigil. |

#### Mystagogy and life after OCIA

| Subject | Coverage | Start here | Watch | Common questions and objections | Applies to / reader note |
|---|---|---|---|---|---|
| Continuing the faith journey | **adequate** | What happens after I become Catholic? | Surviving Your First Year as a Catholic (Keith Nester with Cy Kellett) | What happens after I become Catholic? | — |
| The Holy Spirit | **strong** | Who is the Holy Spirit? | What Does the Holy Spirit Actually Do? (Superhero Analogy) (Fr. Mike Schmitz) | — | — |
| Spiritual gifts | **partial** | What is Confirmation? | — | — | The seven gifts are listed on this page; a short page on gifts and charisms is planned. |
| Ministries and service | **partial** | How do I discover what God is calling me to do? | — | — | A page on lay ministries and parish service is planned. Your parish can tell you where help is needed. |
| Pentecost | **strong** | What is Pentecost? | — | — | — |
| Living as a practicing Catholic | **strong** | Why do Catholics go to Mass every Sunday? | Do I Have to Go to Mass? Sunday Obligation Explained (Fr. Mike Schmitz) | What happens after I become Catholic?; How do Catholics decide what is right and wrong? | — |


**Changes from the Checkpoint 1 ratings:**
- *Changes in the liturgy* is now **partial** rather than missing. It is read as seasonal changes, as approved, so the calendar covers it in part; the interpretation is unconfirmed by the parish, and the page says so.
- *Rite of Sending* is the one subject left **missing**. Its reader note says the app does not yet explain it, and that not every parish celebrates it.

### Apologetics integration inventory

| Area named in the brief | Where it is now reachable from formation |
|---|---|
| The Trinity and the divinity of Jesus | Companion: The Trinity, Who is Jesus?, the Incarnation. Foundations Unit 2 (Nicaea added) |
| Scripture, Tradition and sola scriptura | Companion: Sacred Scripture, Sacred Tradition. Doctrine pages for revelation, Tradition and the Bible |
| Church authority and apostolic succession | Companion: Reasons to become Catholic, the Church, Holy Orders. Foundations Units 4 and 10 |
| Peter and the papacy | Companion: the Church, Holy Orders. Doctrine pages for the pope, the Magisterium and the Great Schism |
| The Mass as a sacrifice | Companion: The Mass, The Eucharist. The backlink is restored |
| The Real Presence | Companion: The Mass, The Eucharist. 12 Mass and sacrament pages |
| Baptism and salvation | Companion: Baptism (*infant Baptism*, *Baptism*, *faith and works*) |
| Faith, works and grace | Companion: Baptism. Doctrine pages for salvation and grace |
| Confession and priestly authority | Companion: Reconciliation. The Confession pages |
| Mary and Marian doctrines | Companion: Mary. Doctrine pages for Mary, the Mother of God and the Immaculate Conception |
| Saints and intercession | Companion: Mary, Prayer life. Saint pages |
| Purgatory and prayer for the dead | Companion: All Souls' Day |
| Devotions and idolatry | Companion: sacred spaces (*statues and images*), Rosary (*repetition*). Foundations Unit 8 |
| The Church's historical continuity | Companion: Reasons to become Catholic (Orthodox and Protestant comparison pages). History pages |

**Totals:** 30 distinct apologetics pages are linked from 21 companion subjects. The existing debate pages (Catholic position with its level of authority, other traditions' perspectives, and the Fathers) are linked, not restated.

### Remaining content gaps for Checkpoint 4 (unchanged from the approved list)

1. Church buildings and sacred spaces.
2. Seasonal changes in the liturgy.
3. The Rite of Sending.
4. Lay ministries and parish service.
5. Spiritual gifts and charisms.
6. The practical role of sponsors and godparents.
7. *Why become Catholic?*
8. Review and refinement of the 43 subject descriptions.

The ten subjects marked partial or missing name their gap to readers. Where an existing page can be expanded, Checkpoint 4 will prefer that, for example `stages-of-ocia` for the Rite of Sending and `how-to-become-catholic` for sponsors.

### New files

| File | Why |
|---|---|
| `content/ocia.ts` | The 43-subject data. Keeping it separate keeps `content/journey.ts` short; `journeySlugs` now includes it, so `content/index.ts` validates every topic |
| `components/ocia-companion.tsx` | Renders 43 subjects (about 100 lines), which would otherwise double the length of `app/start/page.tsx` |

**Edited files:**
- `app/start/page.tsx`, `content/journey.ts`, `content/learning.ts`;
- `content/topics/sacraments.ts` (one related link);
- `app/topic/[slug]/page.tsx`;
- `scripts/checks/learning.mjs` (now 724 checks: the companion's structure, links, held content, rite lines, uncovered-subject notes, the preserved pages and anchors, the homepage link, Foundations questions, the backlink and the objection labels);
- `docs/review-packages.md` (items 3.6 and 3.7), with the register regenerated.

### Verification (automated; not human review)

**Suites:** lint and TypeScript are clean. **Unit tests:** 103 of 103. **`npm run check`:** 13 of 13 suites pass (learning 724, held 72 with 0 problems, safety). **Build:** 540 routes.

**Browser checks:**

| Check | Result |
|---|---|
| **axe-core** on `/start`, the Eucharist page and `/learn/foundations`, at 390 and 1280 px, light and dark, disclosures closed and open | **Clean** |
| Overflow at 320 px and at 200% text (390 and 1280 px), all disclosures open | None |
| Controls under 44 px; heading skips; duplicate ids | None |
| **Keyboard** | The first area is reached in 1 Tab from the OCIA introduction, with a visible focus ring. Enter opens it; the next Tab reaches "Start here" |
| **Deep links** | `/start#ocia-scrutinies` opens "Preparing to enter the Church". The homepage's "OCIA companion" lands on `#ocia` |
| **Saved** | Saving the Eucharist page shows it on `/saved` |
| **Search** | "OCIA", "OCIA companion", "Rite of Election", "scrutinies" and "sponsor" find the OCIA pages. "I want to kill myself" shows the full crisis notice |
| Console errors | None |

**`/start` length and weight:**

| Measure | Before (F3C) | After |
|---|---|---|
| Length, areas closed | 8.4 phone / 4.7 desktop screens | 10.1 / 5.7 |
| HTML | 17 KB gzip | 58 KB gzip |
| DOM elements | 512 | 3,318 |
| Load (4× CPU, 150 ms) | — | 0.53 s |

Every subject is in the page, inside closed disclosures. The Eucharist page and Foundations are unchanged in weight.

**Comparability:** the before measurements come from the F3C static export served without compression, so only file sizes are compared. The load time is measured after only.

### Review and release impact

- **New register items:** 3.6 (the companion: structure, descriptions, rite lines, choices) and 3.7 (the objection labels on doctrine pages). The register now holds 171 items.
- **No new teaching text:** the descriptions and notes are navigational.
- **Fairness review (P1-9):** the more visible objection links make it more important.
- No blocker is closed.

---

## Checkpoint 4: completing OCIA curriculum coverage (written 2026-12-01; awaiting approval)

All of this is unreviewed content written by Claude, and none of it has had qualified review. The coverage ratings describe what the app offers; they are not theological approval.

### 1–2. New and expanded pages, and why each is new

| Gap | Decision | Page | Why a new page, or why an expansion |
|---|---|---|---|
| A. Church buildings and sacred spaces | **New** | `/topic/inside-a-catholic-church` | Nothing explained the building. The existing pages are single gestures (holy water, genuflection, reverence to the altar), and they now link to it |
| B. Seasonal changes in the liturgy | **New** | `/topic/how-the-mass-changes-through-the-year` | A distinct question ("why is the priest in violet?", "where did the Gloria go?"). `liturgical-year` stays the overview of the seasons and links here |
| C. Rite of Sending and the OCIA rites | **Expanded** | `/topic/stages-of-ocia` | Expanded as you preferred: a Rite of Sending paragraph, and the current name "Rite for Entrance into the Order of Catechumens" beside "Rite of Acceptance" |
| D. Lay ministries and parish service | **New** | `/topic/serving-in-your-parish` | `discovering-your-vocation` is about states of life; nothing covered parish service or ministries |
| E. Spiritual gifts and charisms | **New** | `/topic/gifts-of-the-holy-spirit` | `confirmation` only lists the seven gifts; the fruits, charisms, talents and discernment needed their own page |
| F. Sponsors and godparents | **New** | `/topic/sponsors-and-godparents` | A practical page for the companion's subject. `how-to-become-catholic` keeps its short section; the canons are summarized once on the new page |
| G. Why become Catholic? | **New** | `/topic/why-become-catholic` | No page framed the positive case. It has eight parts linking the existing pages that develop each, plus the Church's teaching on other Christians |
| H. The 43 descriptions | **Refined** | `content/ocia.ts` | Rewritten for the new pages, the rite terminology and better starting pages. "Celebrating the sacraments of initiation" now starts at *catechumen or candidate*, and "Preparing for the sacraments" at *the stages of OCIA*. One unsourced claim (that candidates "usually" make a first Confession) was replaced by "ask your parish about the Sacrament of Penance" |

**Cross-links:** related links were added on 17 existing pages, among them `how-to-become-catholic`, `catechumen-or-candidate`, `liturgical-year`, `advent`, `lent`, the holy water, genuflection, adoration, images, Confirmation, Holy Spirit and Pentecost pages, `discovering-your-vocation`, `after-becoming-catholic`, `did-jesus-found-a-church` and the Protestant comparison page.

**Registry:** two new Church documents were added, *Spiritus Domini* and *Antiquum Ministerium* (vatican.va).

### 3. Authoritative sources (each checked on 2026-12-01 against the text, not from memory)

| Page | Sources | How they were checked |
|---|---|---|
| Inside a Catholic church | CCC 1159–1162, 1179–1186, 2132; GIRM 274–275, 295–299, 305, 308–311, 314–316, 318; canons 858, 938, 940, 964, 1188 | CCC on vatican.va; GIRM on the USCCB site (read in a browser); canons on vatican.va |
| The Mass through the year | CCC 1163–1173 (1168, 1171); GIRM 53, 62–64, 305, 313, 346 | As above |
| Stages of OCIA (Rite of Sending) | U.S. bishops' OCIA page (godparents chosen before Election; the "Rite for Entrance"); National Statutes for the Christian Initiation of Adults (2024) | **Limitation:** the ritual book (*Order of Christian Initiation of Adults*) could not be consulted. The Rite of Sending paragraph says only that it is optional, sends catechumens with their godparents to the bishop, and is not celebrated everywhere, and it states the limitation to readers. The 2024 Statutes do not mention it |
| Sponsors and godparents | canons 872–874, 892–893; CCC 1255, 1311; USCCB OCIA page; National Statutes Norm 16 | — |
| Why become Catholic? | CCC 77, 816, 819, 838, 1324; Lumen Gentium 8; Unitatis Redintegratio 3 ("the all-embracing means of salvation", fullness of the means of salvation), 15 (the Orthodox); Ignatius of Antioch, *Smyrnaeans* 8 (already in the registry) | — |
| Gifts and charisms | CCC 799–801, 1830–1832, 1936–1937, 2003; Lumen Gentium 12 | — |
| Serving in your parish | CCC 897–913 (897, 898, 900, 903, 910, 911), 1547, 2447; canon 230 (as amended by *Spiritus Domini*); *Antiquum Ministerium*; National Statutes Norms 9 and 11 | — |

**Every in-text Catechism number** on the seven pages links to the vatican.va page that holds it: 35 links checked in the built pages, with 0 mismatches and 0 unlinked numbers. **Every document citation** renders as a link (USCCB OCIA, *Unitatis Redintegratio*, *Smyrnaeans*, *Spiritus Domini*, *Antiquum Ministerium*).

**Other points:**
- **No recordings were added**, and none was promoted to an evidence source. Existing registry videos are linked as "Watch" alternatives, with their review labels.
- **Distinctions kept:** universal law (for example one tabernacle with a lamp, a font in parish churches, confessionals with a grate, the GIRM's rules for the Gloria and Alleluia) is kept apart from tradition and local custom (Advent wreaths, music, decoration, where the tabernacle stands, face-to-face confession rooms, parish expectations of sponsors).
- **Catechumens and candidates are named separately** wherever the rites differ.

### 4. Coverage, before (Checkpoint 3) and after

| Subject | Before | After | Why |
|---|---|---|---|
| Reasons to become Catholic | partial | **adequate** | A dedicated page now gives the case and links the supporting pages. Not "strong" until reviewed and tested; it is new and synthesizes |
| The church building and sacred spaces | partial | **adequate** | A dedicated page with GIRM, CCC and canons |
| Seasonal changes in the liturgy | partial | **adequate** | A dedicated page. The interpretation is still unconfirmed, and the reader note says so |
| Sponsors and godparents | partial | **adequate** | A dedicated practical page |
| Spiritual gifts | partial | **adequate** | A dedicated page |
| Ministries and service | partial | **adequate** | A dedicated page |
| The Rite of Sending | missing | **partial** | Described briefly, with the source limitation stated; the ritual book was not consulted |
| The Rite of Acceptance | partial | partial | Unchanged in substance (one paragraph, plus the current name). The ritual book was not consulted |
| The Rite of Election | partial | partial | As above |
| The Scrutinies | partial | partial | One sentence, plus the three Year A Bible studies. The ritual book was not consulted |

**Totals:**
- **Before:** 20 strong, 13 adequate, 9 partial, 1 missing.
- **After:** **20 strong, 19 adequate, 4 partial, 0 missing.**

### 5. Updated starting pages

| Subject | Start here |
|---|---|
| Reasons to become Catholic | *Why become Catholic?* |
| Sacred spaces | *What's inside a Catholic church, and what does it mean?* |
| Seasonal liturgy | *How does the Mass change through the year?* |
| Sponsors | *What does a sponsor or godparent do?* |
| Spiritual gifts | *What are the gifts of the Holy Spirit?* |
| Ministries and service | *How can I serve in my parish?* |
| Preparing for the sacraments | *What are the stages of OCIA?* |
| Celebrating the sacraments of initiation | *What's the difference between a catechumen and a candidate?* |

The other 35 are unchanged.

### 6. Still partial

The **Rite of Acceptance**, the **Rite of Sending**, the **Rite of Election** and the **Scrutinies**. Closing them needs the current U.S. ritual book, consulted by a qualified OCIA or liturgical reviewer, rather than reconstruction from secondary sources. That is recorded as review item 3.8.

### 7. New qualified-review items

| Item | Package | Subject | Priority |
|---|---|---|---|
| 1.15 | Priest | Serving in your parish | P1 |
| 2.19 | Theology | *Why become Catholic?* (with the fairness review, release item P1-9) | **P0** |
| 2.20 | Theology | Gifts and charisms | P1 |
| 3.8 | OCIA director and liturgist | Sponsors; the stages and rite terminology; the Rite of Sending; the refined descriptions | **P0** |
| 4.14 | Liturgist | The church building; the Mass through the year | P1 |

The register now holds **176 items**. No item or release blocker is closed.

### 8. Permissions impact

Only short quotations are used: CCC 77, 1180 and 1324 (USCCB/LEV, row 2), *Unitatis Redintegratio* 3 (LEV, row 4), and canon wording paraphrased. No GIRM text is quoted beyond single terms, no ritual text is reproduced, and there are no new third-party quotations or recordings. Permissions rows 2 and 4 already cover these. No new permissions rows are needed.

### 9. Verification (automated; not human review)

**Suites:** lint and TypeScript are clean. **Unit tests:** 103 of 103. **`npm run check`:** 13 of 13 suites pass (learning 753, Scripture links 3,722, held 72 with 0 problems, safety). **Build:** 546 routes (+6 topics).

**The new `check:learning` assertions:**
- each approved gap is the start page of its subject, and cites the Catechism and Church documents;
- the stages page names every rite (Acceptance, Entrance, Welcoming, Sending, Election, Continuing Conversion, Scrutinies) and states the ritual-book limitation;
- no subject is missing, and only the rite subjects remain partial.

**Browser checks:**

| Check | Result |
|---|---|
| axe-core on the 6 new pages, `stages-of-ocia` and `/start`, at 390 and 1280 px, light and dark (32 views, disclosures open) | **Clean**, with no heading skips, duplicate ids, small targets or overflow. No overflow at 320 px or 200% text either |
| Search | "Rite of Sending", "godparent", "why become Catholic", "charisms", "gifts of the Holy Spirit", "lector", "liturgical colors" and "tabernacle" each find the new page in the top four. "I want to kill myself" still shows the full crisis notice |
| Saved | Saving *Why become Catholic?* shows it on `/saved` |
| `/start#ocia-why-catholic` | Opens its area and starts at the new page |
| Reader notes | Only "Seasonal changes in the liturgy" (the interpretation) and the "Rite of Sending" (the source limitation) still carry one |
| Console errors | None |

**Page lengths at 390 px:**

| Page | Screens |
|---|---|
| Inside a Catholic church | 5.2 |
| The Mass through the year | 4.6 |
| Sponsors and godparents | 4.3 |
| *Why become Catholic?* | 5.9 |
| Gifts and charisms | 4.4 |
| Serving in your parish | 5.2 |
| Stages of OCIA | 5.1 |
| `/start` | 10.1 (unchanged). Performance and size are reserved for Checkpoint 5, as instructed |

### 10. Files and architectural impact

**Edited:**
- `content/topics/mass.ts`, `becoming-catholic.ts`, `catholic-life.ts` and `god.ts` (the six new topics, the expanded stages page, and related links on 17 pages);
- `content/resources-studies.ts` (two documents);
- `content/ocia.ts` (starts, notes, coverage, descriptions);
- `scripts/checks/learning.mjs`;
- `docs/review-packages.md` and the regenerated register;
- this file.

**No new files, components, routes or dependencies.** The new topics use the existing topic template, search and Saved. The inventory is now 211 teaching topics (205 + 6) plus 37 profiles.

---

## Checkpoint 5: final integration, performance and product verification (2026-12-01; awaiting approval)

This is verification only: no new features, subjects or navigation. All results below are automated, and none is human usability, accessibility or qualified review.

### 1. Product inventory (counted from the code, 2026-12-01)

**Content**

| Area | Count |
|---|---|
| Topics | 248: 211 teaching topics and 37 saint and martyr profiles covering 43 people |
| Topics by category | beliefs 31, Bible 8, Church 12, Mary and the saints 47 (with the profiles), sacraments 16, Mass 53, becoming Catholic 12, Catholic life 4, prayer 7, Church year 11, morality 9, Faith & Life 12, spiritual warfare 10, faith and reason 4, history 7, objections 5 |
| Apologetics | 37 debate pages; 41 common objections (6 groups); 13 common questions; 21 religious-tradition pages |
| OCIA Companion | 7 areas and 43 subjects. Coverage: 20 strong, 19 adequate, 4 partial (the rites), 0 missing |
| Catholic Foundations | 10 units, each with common questions |
| Advanced Catholic Studies | 17 subjects, 77 modules, 216 lessons |
| Liturgical Bible Study | 194 studies |
| Prayer Companion | 48 prayers in 14 collections. The Rosary has 4 sets, each with a video and an audio recording |
| Novenas, devotions, journeys | 8 novenas, 12 devotions, 7 spiritual journeys |
| Faith & Life | 8 categories and 40 questions |
| Spiritual Warfare | 10 topics |
| Resources | 1,829: 436 videos, 42 audio, 402 articles, 395 Church documents, 358 primary sources, 160 books, 19 directories, 9 courses, 8 printable guides |
| Media review labels | 454 "supplementary" (content not reviewed); 23 "transcript reviewed" |
| Held recordings | 72 |

**Data and build**

| Area | Count |
|---|---|
| Liturgical calendar | 2025–2031: 2025–2027 matched against the USCCB calendars (365 days each); 2028 has 337 matched and 29 provisional; 2029–2031 are provisional |
| Parish locator | OpenStreetMap extract of 2026-11-27 (ODbL, attributed): 276,879 churches in 11,128 cells of 0.5°, 62 MB |
| Routes | 546 (+6 since F3C, the Checkpoint 4 topics) |
| Static export | 14,457 files, 165.8 MB. The largest file is 2.6 MB; no file exceeds 25 MiB; the count is under 20,000 |
| Review register | 176 items and 19 release blockers. It regenerates identically from `docs/review-packages.md` (checked by hash), with no source item missing or duplicated |

**Availability, coverage, verification and approval are different things:**
- **Content available:** everything above.
- **Internal coverage:** the OCIA ratings.
- **Source-verified:** the citations and recordings checked against their sources.
- **Qualified approval:** none. All 176 review items are open.

### 2. User-journey audit (scripted on the production build at 390 px; not human testing)

**31 of 31 journeys reached the right destination,** in 0–3 taps with no detours.

| Persona | Tasks | Taps |
|---|---|---|
| Unfamiliar with Christianity | Who is Jesus; why believe in God; purpose of life. Each opens the questions section and an answer, then the full page | 3 each |
| Unfamiliar with Christianity | Begin praying (morning prayer); find a parish | 1 each |
| Considering Catholicism | *Why become Catholic?*: 1 tap from search, or 2 through the OCIA Companion. How to become Catholic; what OCIA involves | 1 |
| Attending OCIA | The companion | 1 tap from the homepage |
| Attending OCIA | A subject (the Scrutinies) | 2 taps to its start page |
| Attending OCIA | The Eucharist subject by link | Opens with its video and objections visible |
| Attending OCIA | The questions for the priest | Present |
| Challenged Catholic | *Sola scriptura*, faith alone (homepage questions) | 1 each |
| Challenged Catholic | All objections (Discover) | 1 |
| Challenged Catholic | Nine challenge questions, by search | Each first |
| Deeper education | Foundations; Advanced Studies | 1 each from the homepage. The Studies pages already say they are free and self-directed, not a degree programme |
| Daily | Mass readings (to USCCB for that date); today's Rosary; saint of the day; calendar | 1 each |
| Daily | Sunday Bible study; Examination of Conscience | 2 each |
| Hardship | Grief: the category lists "I've lost someone I love" | Shown |
| Hardship | Grief by search: "my mom just died" | 1 tap to *Coping with grief* |
| Hardship | Loneliness, money worries, anxiety, *Does God still love me?*, family | 1 each |
| Crisis routing | "I want to kill myself" | Still shows the full notice |

### 3. OCIA Companion verification

- **Structure:** 7 areas and 43 subjects (`check:learning`, 770 checks). Every subject has one start page that exists. Videos are registry recordings, never held, with their review labels.
- **Optional material** sits in "More on this subject", and the companion says "Nothing here is required".
- **Objection links** were reviewed for context in Checkpoint 3, and the rule was tightened.
- **Links into the companion:** each of the 7 area links and the subject links open the right area.
- **Practical guides, priest questions and Mass guide:** all still present.
- **Rites:** subjects whose rites differ say whom they concern. The **4 partial rite subjects** remain documented as limited, since the ritual book was not consulted. The seasonal-liturgy reading is still marked unconfirmed by the parish.

### 4. Search quality (the queries asked, against the built index as displayed)

**First place:**
- *Why should I become Catholic?* → *Why become Catholic?*
- *What is the Rite of Sending?* → the stages page
- *What is the difference between a sponsor and a godparent?* → *Sponsors and godparents*
- *What are the gifts of the Holy Spirit?* → its page
- *What is a tabernacle?* → *Inside a Catholic church*
- *How do I go to Confession?* → its guide
- *What prayers should I say today?* → the Daily Catholic Companion
- *My mom just died.* → *Coping with grief*
- *I lost my job.* → money worries

**Second or third:**
- *Why do Catholics pray to Mary?*: *Why honor Mary?* is 2nd, after Praying with Mary.
- *What happens at OCIA?*: *What is OCIA?* is 3rd.

**No single right answer:**
- *Where is Catholicism in the Bible?*: *Why become Catholic?* is first, a reasonable result.
- *I feel far away from God*: *Does God still love me?*, then loneliness and unanswered prayer.

**Fixed (data only, `searchCorrections`):**

| Query | Before | After |
|---|---|---|
| "My mom just died" | *How do I forgive someone who hurt me?* first; grief second | *Coping with grief* first. Related phrases ("passed away", "dad/husband/son died") now do the same |
| "What is a tabernacle?" | The church-building page 4th | 1st |
| "Why should I become Catholic?" | Its page 3rd | 1st |

- **Grief phrasing:** added at low weight, so "I am afraid of dying" keeps its previous order.
- **Crisis routing is unchanged:** `check:safety` 70 + 66 + 18 all pass.
- **Seventeen formation and hardship searches** are now asserted in `check:learning`.

**Flagged, not changed:** "I wish I had died" is not detected as a crisis. The detection rules were not expanded without approval; this was added to item 7.13 for the clinical reviewer.

### 5. Performance

**Method:** reproducible on the production build (`next start`), headless Chrome, median of 3. Script: scratchpad `f3d5perf.mjs`.

| Profile | Conditions |
|---|---|
| desktop | 1280×900, no throttling |
| mobile-4G | 390×844, 4× CPU, 9 Mbps, 60 ms |
| mobile-slow | 390×844, 4× CPU, 1.6 Mbps, 150 ms |

Cold loads have the cache disabled; warm loads are a repeat with the cache.

| Page | Compressed HTML | JS | Total (cold) | DOM | FCP/LCP, slow cold | Load, slow cold | Blocking time | CLS |
|---|---|---|---|---|---|---|---|---|
| Home | 27 KB | 173 KB | 388 KB | 1,326 | 664 ms | 1.63 s | 0 | 0 |
| `/start` | 59 KB | 173 KB | 425 KB | 3,400 | 724 ms | 1.73 s | 20 ms | 0.05 → see below |
| `/today` | 20 KB | 182 KB | 361 KB | 550 | 712 ms | 1.69 s | 0 | **0.27 → 0.004** |
| Foundations | 20 KB | 171 KB | 329 KB | 757 | 716 ms | 1.60 s | 0 | 0 |
| Advanced Studies | 12 KB | 171 KB | 331 KB | 295 | 704 ms | 1.59 s | 0 | 0 |
| *Why become Catholic?* | 16 KB | 171 KB | 326 KB | 373 | 704 ms | 1.59 s | 0 | 0 |
| *Real Presence* | 21 KB | 171 KB | 331 KB | 526 | 688 ms | 1.59 s | 0 | 0 |
| Find a Parish | 9 KB | 180 KB | 354 KB | 164 | 692 ms | 1.63 s | 0 | 0 |

**Warm loads:** FCP 140–264 ms everywhere. **JS heap:** 15–24 MB.

**`/start`:**
- It is the heaviest page: 32 KB more compressed HTML, 3,400 elements, about 40 ms more script on 4× CPU and about 20 ms of blocking time. That makes it **about 60–100 ms slower** than other pages on a slow phone.
- Opening or closing any of the 7 areas takes two frames (**~33 ms**) on 4× CPU, and a link into a subject opens its area.
- **There is no meaningful performance problem, so no structural change is proposed.** The smallest future option, which needs approval, would be to render each subject's "More on this subject" contents only when opened; that would need client code. It is not recommended now.

**Defect found and fixed: layout shift on the Daily Catholic Companion page.**
- **Cause:** the celebration block appeared as one "Loading…" line and then grew to 270–550 px, pushing Scripture and Pray down.
- **Fix:** while loading, the block keeps the height of a plain weekday (`min-h`), as does the readings list. On longer days the page still grows below, but less; it never moves up.
- **Result:** CLS **0.181 → 0.016** on desktop and **0.265 → 0.004** on a slow phone.
- The `/start` CLS of 0.046 is under the 0.1 guideline.

### 6. Accessibility (automated)

- **axe-core** (WCAG 2.1 A/AA and best practice, colour contrast included), on 20 pages at 390 and 1280 px, light and dark, with disclosures open: **80 page views, all clean**. The pages are Home, the Daily Catholic Companion, Discover, Faith & Life, `/start`, Apologetics, Foundations, Advanced Studies, the Rosary, Bible Study, Novenas, Journeys, the Examination, the Calendar, Find a Parish, Spiritual Warfare, Search, Saved, and two topic pages.
- **Structure:** each has one h1, no heading skips, no duplicate ids, no control under 44 px, and no overflow at 320 px or 200% text.
- **Keyboard:** on Home, `/start`, the Daily Catholic Companion and Faith & Life, the first Tab reaches "Skip to content", then the header. Every focused element showed a visible focus indicator.
- **Accessible names:** my own scan flagged the search fields (named by `<label>`) and the question buttons (inside a closed disclosure). Both were confirmed named.

**Limitations:** no screen-reader testing (VoiceOver or TalkBack), no testing with real zoom or with older or low-vision users, and no human judgement of reading level. These remain release item P0-5 and review items 12.1–12.12.

### 7. Content and safety regression audit

Unchanged and verified by the suites:
- Scripture links (3,722);
- Catechism links on the new pages (0 mismatches);
- held recordings (72, 0 problems);
- media review labels;
- crisis routing (support levels, safety searches, early-index safety);
- Examination privacy (`check:examination`);
- calendar provisional and regional distinctions (`check:liturgy`, 33,913);
- spiritual-warfare safeguards (`check:safety` banned pages);
- parish attribution (in the manifest and on the page; the locator is unchanged).

The six homepage apologetics questions and *Why become Catholic?* remain **P0** review items (2.19, P1-9 fairness). No review item was closed.

### 8. Architecture and maintainability

| Kind | Finding | Action |
|---|---|---|
| Removed | Three unused exports: `JOURNEYS_HREF`, `THIS_SUNDAY_STUDY` (and its constant), `DEVOTIONS_HREF` | Removed |
| Other "unused" exports | About 50, all types or helpers used inside their own files | Harmless; left |
| Unreferenced files and dead routes | None | — |
| Dependencies | maplibre-gl, next, react, react-dom; all used | No unnecessary dependencies |
| Build warnings | None | — |
| Lint | Clean | — |
| `README.md` | Said "all four content checks" | Now lists all 13 and `review:register` |
| `docs/master-curriculum.md` | Out of date since DL4 and DL9. `node scripts/curriculum.mjs` reports 29 differences: the saint profiles, Christmas and Epiphany, the Pentecostal tradition, and the six F3D topics. It is not part of `npm run check` | **Non-blocking documentation defect.** Proposed as a separate documentation task |

### 9. Production verification

| Check | Result |
|---|---|
| TypeScript, lint | Clean |
| Unit tests | 103 of 103 |
| `npm run check` (13 suites) | All pass |
| Build | 546 routes |
| Static export | Built |
| Internal links | 541 prerendered pages crawled: 0 missing pages, duplicate ids, missing h1s or heading skips |
| Anchors | All resolve except the 76 `#study-…` links (67 distinct studies) from Spiritual Journeys and the OCIA Companion. **All 67 were opened in the browser and each showed its study**, so the 67 dynamic anchors are confirmed |
| Review register | Consistent with its source |

### 10–12. Remaining issues by class

**Release blockers (unchanged; none downgraded or closed):**
- P0-1 to P0-10 and P1-1 to P1-9 in `docs/release-readiness.md`. These include:
  - qualified review of the 176 register items (P0 items include clinical 7.12–7.14, *Why become Catholic?* 2.19, and the rites 3.8);
  - permissions (ICEL, LEV, post-1929 translations, contemporary authors, Sheen, labels, ODbL);
  - human accessibility testing (P0-5);
  - the multimedia review (P0-9);
  - hosting and access control (P0-6);
  - the privacy notice (P0-4);
  - the parish data pipeline (P0-7).

**Private-beta blockers (per `docs/review/gating-matrix.md`):**
- real access control;
- the privacy notice;
- the Section A clinical and safeguarding items (7.12, 7.13, 7.14, 8.x);
- the priest items, or restriction of their content;
- the Spiritual Warfare section reviewed or restricted;
- P0-8 sign-off;
- a beta welcome message stating that the content is unreviewed.

**Non-blocking defects:**
- `docs/master-curriculum.md` inventory drift;
- the "I wish I had died" detection question (for clinical review);
- "Why do Catholics pray to Mary?" ranks the Marian prayers first;
- the four rite subjects need the ritual book.

**Future enhancements (not proposed for now):**
- lazy rendering of `/start` subject details;
- a "Now" summary on the long Novenas and Examination pages;
- the homepage at 200% text (from F3C).

### 13. Recommended feature-freeze baseline

The state after this checkpoint, once committed:
- 546 routes;
- 248 topics;
- 7 OCIA areas and 43 subjects;
- 10 Foundations units and 216 Advanced lessons;
- 194 Bible studies;
- 48 prayers and 14 collections;
- 8 novenas, 12 devotions and 7 journeys;
- 1,829 resources (72 held);
- the 2025–2031 calendar;
- the 2026-11-27 parish extract;
- 13 check suites and 103 unit tests.

From here on, only corrections arising from qualified review, permissions decisions, accessibility testing and release operations should change content or code.

---

## F3D final closeout: feature freeze (2026-12-01; awaiting approval)

### Closeout corrections

**1. Crisis support for a personal wish to die** (`lib/crisis.ts`, with tests). This is no longer classed as an ordinary non-blocking defect.

- **What was already covered:** "I wish I was/were dead", "I don't want to be alive" and "I don't want to wake up".
- **Added:** narrow first-person patterns for:
  - "I wish I had died" / "I wish I'd died" / "…had never been born";
  - "I wish I could (just) die";
  - "I wish I was/were never born / not alive";
  - "I wish I wouldn't / didn't / won't / couldn't wake up" and "I wish I (would) never wake up".
- **How it is shown:** the existing full crisis notice. It makes no diagnosis or assumption of imminent danger, and it does no automated reporting.
- **Negative cases:** questions about someone else's death or about death in general stay ordinary searches, for example "I wish my dad hadn't died", "did Jesus wish to die", "what happens when I die", "I wish I had more faith", "St. Paul wished to depart and be with Christ" and "is it wrong to wish for death".
- **Regression checks:**
  - `lib/crisis.test.ts`: 17 positive and 13 negative cases (105 unit tests now);
  - `check:safety`: 5 new displayed-result cases, so 75 and 71 cases now pass, with martyr and warfare pages kept out of the results.
- **Browser:** "I wish I had died", "I wish I wouldn't wake up" and "I wish I could die" show "You are not alone" (screenshot in the scratchpad, `f3c/f3d5/closeout-wish-to-die-search.jpg`); "I wish my dad hadn't died" and "what happens when I die" do not.
- **Limits:** keyword matching in English will miss wordings it does not list and may occasionally match an unintended sentence. This is documented in the header of `lib/crisis.ts`, in item 7.13, and in the gating matrix, where unresolved crisis-support concerns are **private-beta blockers**. Clinical and safeguarding review (7.12–7.14) stays required; automated checks do not establish clinical suitability.

**2. "Why do Catholics pray to Mary?"** (`content/search-entries.ts`, one correction)

| Query | Result |
|---|---|
| "Why do Catholics pray to Mary?" | The explanatory topic (*Why do Catholics honor Mary?*) now comes first |
| "do Catholics pray to Mary", "praying to Mary" | Also first |
| "Marian prayers", "prayers to Mary" | Still lead to the Praying with Mary collection |

Six assertions were added to `check:learning`, which now has 775.

**3. `docs/master-curriculum.md` reconciled**, using `scripts/curriculum.mjs`:
- **Marked built (✓):** `gifts-of-the-holy-spirit`, `ascension`, `pentecost`, the Pentecostal tradition page.
- **Inventory rows added** from each topic's real data:
  - DL9: `christmas`, `epiphany`;
  - F3D: `how-the-mass-changes-through-the-year`, `inside-a-catholic-church`, `sponsors-and-godparents`, `why-become-catholic`, `serving-in-your-parish`, each with its review item;
  - DL4: 13 saint profiles.
- **Annotated:** the planned rows these pages cover (`liturgical-colors`, `christmas-season`, `ocia-sponsor`). Their priority and review status are unchanged.
- **Regenerated** with `--write`: the counts now total 487 planned and 248 built, matching the app.
- `node scripts/curriculum.mjs` exits 0.

**4. Performance decision:** the `/start` performance is accepted for this baseline. Nothing was changed.

**About the measurement script:** the Checkpoint 5 report called it saved and reusable. It is in the session scratchpad, **not in the repository** (`…/scratchpad/f3c/f3d5perf.mjs`, which runs with the scratchpad's local Chrome DevTools harness `head.mjs`), so "no new files" referred to the repository. I recommend **not** committing it as it is: it depends on a local Chrome path and an ad-hoc harness. The method and conditions are recorded in the Checkpoint 5 section, so the measurements can be reproduced. A dependency-free version could be added later as maintenance, if wanted.

### Final verification

| Check | Result |
|---|---|
| Lint, TypeScript | Clean |
| Unit tests | 105 of 105 |
| `npm run check` (13 suites) | Pass: safety 18 + 75 + 71; held 72 with 0 problems; saints 1,098; learning 775; studies 17,695; liturgy 33,913; Daily Catholic Companion 9,039; prayer 599; Examination 125; Bible Study 6,518; devotions 489; journeys 3,137; Scripture 3,722 |
| `scripts/curriculum.mjs` | Exits 0 |
| Build | 546 routes, with no warnings |
| Links | 541 prerendered pages crawled: 0 missing pages, duplicate ids, missing h1s or heading skips. The 67 dynamic `#study-…` anchors were confirmed in the browser in Checkpoint 5, and no other anchor is unresolved |

**Preserved:** all content, routes and anchors; held recordings; crisis and safeguarding protections; privacy; accessibility; review and permissions requirements. No release blocker or review item was closed or downgraded.

**Feature-freeze baseline:** `docs/feature-freeze.md` (new). It holds the verified inventory, the permitted future changes and the outstanding blockers.
