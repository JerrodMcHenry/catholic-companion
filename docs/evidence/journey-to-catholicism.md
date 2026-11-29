# Journey to Catholicism & OCIA Companion (2026-11-26)

AI-assisted research, writing, and verification. No catechist, OCIA director, priest, theologian, canonist, or legal reviewer has read this work, and no human usability or screen-reader testing has occurred. Nothing here is Church approval.

## Scope

- `/start` rebuilt as **Journey to Catholicism**: three starting points, eight stages, an OCIA companion, and "After you're received". Data in `content/journey.ts`; page `app/start/page.tsx`.
- One new topic: `what-did-jesus-teach` (category beliefs; Stage 2 essential). Topic count 197 → 198, as planned.
- Four additions to existing topics: sponsors and godparents (`how-to-become-catholic`); unbaptized children of catechetical age (`what-is-ocia`); the works of mercy (`virtues`); an Act of Contrition and a prayer to the Holy Spirit (`basic-catholic-prayers`).

## New topic: What did Jesus teach?

Twelve paragraphs: the Kingdom has begun; conversion; love of God and neighbor (Good Samaritan, new commandment); all eight Beatitudes; the rest of the Sermon on the Mount (fulfilling the law, love of enemies, the Our Father, treasure in heaven, the golden rule, the New Law as grace); mercy, humility, service, and wealth (Luke 15; Matthew 18; Mark 10); parables and miracles; the cost and joy of discipleship (Luke 9; John 15; Matthew 11); the apostles and the Church (Mark 3; Matthew 16; Matthew 28; John 17); eternal life (John 17:3; John 10:10; Matthew 25); and "More than a moral teacher", which ties the teaching to Christ's identity, grace, and his saving death and resurrection.

| Claim | Sources | Authority |
|---|---|---|
| Christ inaugurated the Kingdom; it is present in his word, works, and presence; it is present as a seed in the Church and fulfilled at his coming | Mark 1:14–15; CCC 541, 543–544, 567 (quoting LG 5) | Scripture; Catechism; Council |
| Conversion of heart is essential to the proclamation | CCC 1427, 1430 | Catechism |
| Greatest commandments; Good Samaritan; new commandment | Matt 22:34–40; Luke 10:25–37; John 13:34–35; CCC 1970 | Scripture; Catechism |
| The eight Beatitudes, their meaning | Matt 5:3–12; CCC 1716–1718; Veritatis Splendor 16; Gaudete et Exsultate 63 | Catechism; papal teaching |
| The Sermon on the Mount reforms the heart; the New Law is the grace of the Holy Spirit; Augustine on the "perfect way" | Matt 5:17, 5:43–48, 6:9–13, 6:19–21, 7:12; CCC 1966, 1968 | Scripture; Catechism; Father (via CCC) |
| God seeks the lost; humility; service; wealth | Luke 15; Matt 18:3–4; Mark 10:21–25, 42–45 | Scripture |
| Parables ask for a radical choice; miracles are signs that the Kingdom is present, not magic; Jesus frees from sin | Matt 13:31–32; Mark 2:5–12; CCC 546–549 | Scripture; Catechism |
| Discipleship and friendship with Christ | Luke 9:23–24; John 15:5, 15; Matt 11:28–30 | Scripture |
| The Twelve; Peter the rock and the keys; the commissioning; prayer for unity | Mark 3:13–15; Matt 16:13–19; Matt 28:18–20; John 17:20–21; CCC 551–553 | Scripture; Catechism |
| Eternal life; Christ identified with the least | John 17:3; John 10:10; Matt 25:31–46 | Scripture |
| Jesus as "a living and personal Law" who gives grace | Veritatis Splendor 15 | Papal teaching |

Primary texts read: the Catechism (about 60 paragraphs, `scratchpad/j1/sources/ccc.txt`); Veritatis Splendor 15–16 and Gaudete et Exsultate 63 (vatican.va); Augustine, *On the Sermon on the Mount* (New Advent; quoted only through CCC 1966). Scripture context: 26 passages checked in the public-domain World English Bible; all paraphrased.

**Teachers.** No attributed explanation was added. Checked: Bishop Barron (the Word on Fire Show episode "The Greatest Sermon Ever Preached" is audio with a summary page only; the Sunday sermon is video only), Fr. Mike Schmitz (Catechism in a Year Day 233 and Bible in a Year Day 259 are audio and video; no accessible written column on these subjects found), Fulton Sheen, Brant Pitre, and Scott Hahn (no accessible text on these subjects found). Per the standing rule, nothing is attributed from video metadata.

## Additions

| Addition | Claims | Sources |
|---|---|---|
| A. Sponsors and godparents | Purpose (assist in initiation, help live the baptismal life); one sponsor, or two, one man and one woman; among other requirements: 16 (with exceptions), confirmed Catholic who has received the Eucharist and leads a life of faith, not under a canonical penalty, not the parent; a baptized non-Catholic may be a witness only, with a Catholic sponsor; Confirmation sponsor meets the same requirements, ideally the baptismal godparent; "a truly ecclesial function"; terminology; parish confirms individual cases | Canons 872, 873, 874, 892, 893; CCC 1255, 1311 |
| B. Unbaptized children of catechetical age | Use of reason presumed at seven; adult-Baptism canons apply; age-suited preparation; normally Confirmation and Eucharist at Baptism; parishes organize preparation differently | Canons 97 §2, 852 §1, 866 |
| C. Works of mercy | CCC 2447 definition; traditional seven corporal and seven spiritual works; U.S. bishops' list adds almsgiving ("one of the chief witnesses to fraternal charity"); Matthew 25; practical examples | CCC 2447; Compendium, Appendix B; USCCB "The Corporal Works of Mercy" and "The Spiritual Works of Mercy" (read in Chrome) |
| D. Prayers | Act of Contrition (traditional form, exact); other approved forms in the Rite of Penance; "Come, Holy Spirit!" (Compendium 561); opening stanza of Veni Creator ("Come, Creator Spirit"); devotional vs. liturgical distinction | Compendium, Appendix A and Q.561 (vatican.va) |

The 2024 National Statutes for the Catechumenate were checked for sponsor and children provisions; they do not add sponsor qualifications beyond the Code, so none are cited for these points. The adapted rite for children of catechetical age and the OCIA ritual book itself were not accessible and are not quoted; ritual verification remains a blocker.

## Independent verification

A separate agent checked the new topic and all four additions against the source files (no web access, no edits). Every quotation was found verbatim; prayer texts matched the Compendium exactly, including capitalization.

| Severity | Finding | Resolution |
|---|---|---|
| Error | Canon 873: "one or two" omitted that two must be one man and one woman | "one sponsor, or two, one man and one woman (canon 873)" |
| Should fix | Kingdom presented as fully arrived | "had begun in him"; "The Kingdom has begun"; added the seed-and-fulfillment sentence (CCC 541) |
| Should fix | Canon 874 list read as complete; Confirmation sponsor requirements not stated | "Among other requirements…"; added "not under a canonical penalty"; Confirmation sponsor "must meet the same requirements" |
| Should fix | Children sentence did not say "unbaptized" | "Unbaptized children who have reached the age of reason" |
| Should fix | Works of mercy led with the USCCB list (almsgiving) rather than the traditional list (clothe the naked, as in Matthew 25) | Traditional Compendium list given first; USCCB's almsgiving noted with CCC 2447 |
| Should fix | Veni Creator called devotional only | "Prayed on your own, these are devotional prayers… (the Veni Creator is also sung in the Church's liturgy, for example at Pentecost)" |
| Minor | Beatitudes: CCC 1716 also quotes Matt 5:11–12; "rock" is CCC 552; Matthew 25 list omitted "the naked"; tie the Sermon to grace; Scripture panel incomplete; "another community" wording; "Church law uses one word"; CCC 1255 and 1311 on the panel; Veni Creator English title; drop "so" in the children sentence | All applied |

Two verifier notes go beyond the provided sources and are recorded for the reviewer, not cited in the app: the 1993 Ecumenical Directory (n. 98) on Eastern Orthodox godparents, and the ritual book's distinction between a catechumenate "sponsor" and a "godparent" from the Rite of Election. The app's closing referral to the parish covers both.

## Journey page

**Stages and essentials (40 topics, each essential in exactly one stage; build-checked):**

| Stage | Pillars | Essential |
|---|---|---|
| 1 Discovering God | What we believe | does-god-exist, who-is-god, why-did-god-create-us, divine-revelation |
| 2 Discovering Jesus Christ | What we believe | who-is-jesus, **what-did-jesus-teach**, divinity-of-jesus, why-did-jesus-die, resurrection, how-are-we-saved |
| 3 Why Catholicism? | What we believe | did-jesus-found-a-church, peter-the-rock, apostolic-succession, what-is-sacred-tradition |
| 4 Essential Catholic Beliefs | What we believe | what-do-catholics-believe, what-is-the-trinity, what-is-the-church, who-is-mary, what-happens-when-we-die |
| 5 Common Questions & Objections | What we believe · How we worship | sola-scriptura, faith-and-works, why-honor-mary, real-presence, why-confess-to-a-priest |
| 6 The Mass & Sacraments | How we worship | seven-sacraments, what-happens-at-mass, first-time-at-mass, what-is-the-eucharist, baptism, confession |
| 7 Becoming Catholic | How we worship | how-to-become-catholic, what-is-ocia, catechumen-or-candidate, stages-of-ocia, finding-a-parish |
| 8 Living as a Catholic | How we live · How we pray | after-becoming-catholic, how-to-pray, why-go-to-mass-on-sunday, ten-commandments, virtues |

**Deviations from the approved mapping (both explained):**
1. The new topic was added as a Stage 2 essential. It is foundational: the plan listed it as optional only because it did not yet exist.
2. In Stage 5, `what-is-the-church` was essential in both Stage 4 and Stage 5 in the plan. To avoid a repeated card, Stage 5 uses `why-confess-to-a-priest` (one of the brief's priority questions), and `what-is-the-church` moves to Stage 5's "Go deeper" list (it is still a Stage 4 essential).

Result: 40 essential topics (38 approved, plus the new topic, plus the replacement for the duplicate). "Go deeper" lists are as approved: 83 optional links (79 distinct topics; 118 distinct topics across the stages), plus links to Common Questions, Faith & Life, and Live the Faith.

**Other sections:**
- "Need something today?": first Mass, receiving Communion, Confession, essential prayers, finding a parish.
- "If you're considering becoming Catholic": five questions and five practical steps.
- "OCIA companion": a statement that it supplements parish formation, that schedules differ, and that baptized and unbaptized paths differ.
  - Five groups shown open: stages and terms; sponsors and godparents; Confession; Holy Communion; essential prayers.
  - Six further groups under "More for OCIA", because they repeat stage content.
  - The owner's eight discussion questions, labeled as suggestions, not assignments.
- "After you're received": five topics plus Live the Faith and Faith & Life.

**Anchors:** `#curious` (the stages), `#considering`, `#ocia`, `#becoming` (alias for `#ocia`), `#new-catholic`, `#stage-1` … `#stage-8`.

**Pillars:** all four are represented among the essentials:
- What we believe: Stages 1–5.
- How we worship: Stages 5–7.
- How we live: Stage 8 (ten-commandments, virtues, after-becoming-catholic).
- How we pray: Stage 8 (how-to-pray), plus the essential-prayers group.

## Multimedia

Level 1 added, with metadata checked. None of these were watched, and nothing is attributed:
- The Catechism in a Year, "Day 233: The Beatitudes" (Fr. Mike Schmitz; 2023; the publisher states USCCB conformity review of the episode).
- Bishop Barron, "The Key to Happiness" (Sunday sermon on the Beatitudes, 2023).
- Bishop Barron, "What Is The Kingdom of God?" (#AskBishopBarron, 2014).

New references:
- Gaudete et Exsultate (vatican.va).
- Augustine, *On the Sermon on the Mount* (New Advent).
- The USCCB pages on the corporal and spiritual works of mercy.

## Search

Added one search entry for the journey. It carries broad conversion and "where to start" wording at alias weight, and the stage titles and descriptions at summary weight.

Separate stage entries were not added, because stage titles ("The Mass & Sacraments", "Discovering God") would compete with categories and topics that answer those searches directly.

Keywords added to existing topics:
- virtues: works of mercy.
- basic-catholic-prayers: act of contrition, prayer to the Holy Spirit, Veni Creator.
- what-is-ocia: older children.

Scenarios: 24 of 24 reach a target in the top three (the owner's 16 plus 8 variations).

- **Broad queries lead to the journey:**
  - "I'm interested in Catholicism"
  - "I'm thinking about converting"
  - "Where should I start learning about Catholicism?"
  - "I'm Protestant and interested in Catholicism"
  - "What should I learn before OCIA?"
  - "OCIA study guide"
  - "Catholic conversion"
- **Specific queries lead to their topic:**
  - "How do I become Catholic?" → how-to-become-catholic
  - "What do Catholics believe?" → what-do-catholics-believe
  - "What is OCIA?" → what-is-ocia
  - "What did Jesus teach?" and "What are the Beatitudes?" → what-did-jesus-teach
  - "What are the works of mercy?" → virtues (second, after the Faith & Life section, whose "Mercy & Forgiveness" group matches "mercy")
  - "What does a Catholic sponsor do?" → how-to-become-catholic
  - "How do I prepare for my first Mass?" → first-time-at-mass (second, after "Arriving at Mass")
  - "What happens after I become Catholic?" → after-becoming-catholic

Existing suites are unchanged: 303/303, 14/14, 37/37, 36/36, 22/22. Crisis detection is unchanged (23/23 unit tests).

## Technical checks (2026-11-26)

| Check | Result |
|---|---|
| Lint, typecheck, unit tests | Lint clean; typecheck clean; 23/23 unit tests |
| Production build | 235 pages |
| Internal links | 4,893 on 231 pages, 0 problems |
| Inline citation links | 1,544 (902 Catechism, 575 Scripture, 67 teacher), 0 problems |
| Catechism panel references | 579, 0 problems |
| Curriculum inventory | Passes |
| Routes | `/start`, `/start#becoming`, `/start#curious`, and `/start#new-catholic` all load; `#becoming` lands on the OCIA companion |
| Accessibility (axe) | 0 violations on `/start` (light and dark, 390 and 1280 px, with all disclosures open), Discover, the new topic, the four amended topics, the Becoming Catholic category, Live the Faith, and the homepage |
| Layout | No horizontal overflow at 320, 390, 768, 1280, and 1536 px; all three starting points visible without scrolling at 390 × 844 |
| Navigation | Five destinations; the Discover tab is now marked active on `/start` |
| Counts | 198 topics, 41 objections, seven sacraments, ten Spiritual Warfare topics, twelve Faith & Life topics, eight homepage questions, 41-part Mass guide; 603 resources, 131 recordings |

## Outstanding

Required review:
- Catechist: the learning sequence.
- OCIA director: the conversion experience and the discussion questions.
- Priest or theologian: `what-did-jesus-teach`.
- Canonist or experienced pastor: the sponsor and children additions.

Other verification and testing:
- Verification against the current approved OCIA ritual book, including the adapted rite for children.
- Human usability testing with curious non-Catholics and OCIA participants.
- Screen-reader testing.

Permissions:
- The Compendium prayer texts (LEV; see the permissions inventory).
