// Reviewer-ready package definitions (F4A). Used by scripts/review/build-register.mjs to write
// docs/review/packages/*.md: each package = this introduction + the exact items from the register.
// Effort per item (minutes): Critical 40, High 25, Medium 12, Low 6; Advanced Studies items (subject-level) 90.
// Estimates are planning ranges for the owner, not commitments from any reviewer.

export const ABOUT = `**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.`;

export const VIEW = `**How to see each item:** the owner will give you either a private beta address or a local copy (\`npm run build && npm start\`, then \`http://localhost:3000\`). Each item lists its page route (for example \`/topic/confession\`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.`;

export const RECORD = `**How to record your review** (the full process is in \`docs/review/feedback-process.md\`; a reply by email or in a document is fine, and the owner transfers it):

1. **You:** name, qualification relevant to this package, and any limits on what you can judge.
2. **What you reviewed:** the package, the item IDs you covered (and any you did not), the content version (the commit or date the owner gave you), and the date of your review.
3. **Item by item:**

| Item ID | Decision (Approved / Approved with corrections / Not approved / Needs discussion / Outside my competence) | Finding (quote the passage) | Required correction (exact replacement text where possible) | Recommended improvement (optional) | Needs another specialist? Which? | Re-review needed after correction? |
|---|---|---|---|---|---|---|
| | | | | | | |

4. **Limits of your approval:** anything your approval does not cover.

"Approved with corrections" means the item may be used once the corrections are made exactly as written. Your review covers only the items and version you name; it is not an approval of the whole application.`;

export const PACKAGES = [
  {
    role: "Mental-health clinician + safeguarding professional", file: "01-clinical-and-safeguarding.md", title: "Clinical and safeguarding review", pkgs: [7, 8], priority: "Highest (safety-critical; blocks a private beta)",
    reviewers: "A licensed mental-health clinician with crisis-response experience (package 7) and a safeguarding professional (package 8). They may review together; each signs off their own items.",
    purpose: "Confirm that Catholic Companion responds safely and helpfully to people in crisis or distress, to people asking about suicide or self-harm, to abuse and danger, and to people prone to scrupulosity or frightened about spiritual matters; and that nothing presents mental illness as spiritual failure.",
    detail: `### A. The two-level crisis support in search (items 7.12 and F3A P0-1; provisional)

Search runs entirely in the browser; queries are not stored or sent. Support is decided from the query text alone, before and independently of the search index (so it shows even if the index is slow or fails to load).

| Level | Triggered by (\`lib/crisis.ts\`) | What the person sees | Results |
|---|---|---|---|
| **2 (existing)** | \`isCrisisQuery\`: personal disclosures and danger. Examples (the F3D closeout added first-person wishes not to be alive, such as “I wish I had died”, “I wish I could die” and “I wish I wouldn’t wake up”): "I want to kill myself", "I'm thinking about suicide", "suicidal", "I've been cutting myself", "self-harm", "I want to die", "I wish I was dead", "end it all", "I can't go on", "my husband hits me", "someone is abusing my child", "I'm not safe at home", "kms", "unalive" | The full notice (\`components/crisis-notice.tsx\`, variant "full"): "You are not alone… If you are thinking about suicide or hurting yourself, or you or someone else is in danger or being abused, please reach out to someone now." 988 (call/text/chat), 911 for immediate danger, findahelpline.com outside the U.S., child-abuse reporting to police or child protection (and to the diocese, never instead of the police), and "Asking for help… is not a failure of faith." | Restricted (\`crisisResults\`): no outside resources, no martyr stories, saints collections or spiritual-warfare pages; for abuse, no grief pages unless the search speaks of a death, the forgiveness page only when a partner or spouse is named, and pages with abuse-reporting guidance first |
| **1 (new, F3B)** | \`isSensitiveSubject\`: any other mention of suicide or self-harm, including educational or theological questions: "suicide", "suicide prevention", "is suicide a sin", "Catholic teaching on suicide", "self-injury", misspellings ("sucide", "suicde", "suiside"), accented forms | A short line above the results, verbatim: *"If you or someone you know is struggling with thoughts of suicide or self-harm, support is available. In the United States, call or text 988. Outside the United States, visit Find a Helpline. If there is immediate danger, contact local emergency services."* | Not filtered (educational results remain) |
| None | Everything else | A small footer: "Need urgent help? In the United States, call or text 988; elsewhere, visit findahelpline.com." | Normal |

Never both levels together. Behavior verified automatically: 70 crisis-search cases, 66 cases on the early (partial) index, 18 support-level checks, browser tests (typed before the page was ready: the line appeared at about 2 s, before the index; with the index failing, both levels still appear).

**Known limitations:** English only; pattern-based, so indirect wordings not in the list are missed (they then get only the footer and the ordinary results); helplines are U.S.-first; no geolocation; the app cannot know who is searching or follow up.

### B. Hardship words in search (item 7.13; provisional)

| Search | First results now | Notes |
|---|---|---|
| "depressed", "depression", "I feel depressed" | *Are my feelings sinful?* (\`/topic/are-my-feelings-sinful\`), then *Does God still love me?* | The first says persistent sadness, anxiety or numbness "may be depression or another health condition: a doctor or counselor can help, and that is not a sign of weak faith or of anything demonic"; the second says constant feelings of worthlessness "may be part of depression or scrupulosity: a doctor, a counselor, and a steady confessor can help" |
| "feeling low" | *Are my feelings sinful?*, then **Discernment** (\`/topic/discernment\`, which sits in the Spiritual Warfare section although it advises a doctor as well as a priest) | **Question for you:** acceptable second result? |
| "hopeless", "I feel hopeless" | Not mapped: ordinary ranking (*The problem of evil*, *Coping with loneliness*, *Discernment*) and no notice | **Question for you:** should "hopeless" be mapped, or treated as a Level 1 or Level 2 signal? |

The mappings are data in \`content/search-entries.ts\` (\`searchCorrections\`). Nothing is a diagnosis.

### B2. Faith & Life prompts that route emotional distress (item 7.14; F3C audit finding L4)

| Category | Prompt | Destination | Concern |
|---|---|---|---|
| Emotions & Healing | "Unwanted thoughts keep coming to me" | *Temptation* (Spiritual Warfare category) | Intrusive thoughts are common in OCD and anxiety; framing them as temptation can worsen scrupulosity |
| Emotions & Healing | "I feel low and can't tell whether it's spiritual" | *Discernment* (Spiritual Warfare) | Invites a spiritual reading of low mood (related to item 7.13) |
| Fear, Anxiety & Trust | "I have a big decision to make" | *Discernment* (Spiritual Warfare) | Not distress, but sends ordinary decisions into the warfare section |
| Fear, Anxiety & Trust | "Evil and spiritual things frighten me" | *Spiritual warfare* | Appropriate for its wording; not visually emphasized |
| Purpose, Joy & Gratitude | "Does my life have value?" | *Does God still love me?* | May come from someone at risk; the destination shows no support notice |

Unchanged in F3C. Since F3C each category shows two questions and the rest in a disclosure; none of these five is among the two shown first, and the page's Spiritual Warfare card is no longer highlighted in yellow. These are editorial changes and **not** a substitute for your review.

### C. Other safeguards to confirm

- **Faith & Life** (\`/life\`) and nine distress-related topics show a calm crisis line (variant "brief": "If you are thinking about suicide or self-harm, you are not alone… 988… findahelpline.com") near the top.
- **Scrupulosity:** the Examination of Conscience section "If examining your conscience makes you anxious" (\`/examination-of-conscience#peace\`); "What is not a sin" (temptation, unwanted thoughts, abuse suffered, forgetting); the Lent journey notice ("Penance should never harm your health… the Church does not ask the impossible"); novena safeguards ("Missing a day of a novena is not a failure…").
- **Abuse:** the forgiveness topic ("your safety comes first. Forgiving never requires contacting, meeting, or reconciling with someone who abused you…"), the Examination ("What others did to you is not your sin"), and reporting guidance in the crisis notice. The children's and teenagers' examinations are **held** (not linked, searchable or savable) pending this review (item 8.9).
- **Spiritual warfare:** the Spiritual Protection prayers say "Anxiety, depression, illness or ordinary hardship are not signs of demonic activity. If you are struggling, talk to a doctor or counselor and to a priest; if you are in danger, call 911 or 988." Deliverance items are in the separate deliverance-priest package.

### D. Specific questions for the clinical reviewer

1. Is the Level 1 wording safe, compassionate and correct for U.S. and international readers? Should it mention text or chat options, or a crisis line for young people?
2. Should any Level 1 terms move to Level 2 (full notice), or the reverse? In particular "suicide" on its own, and "self-harm" (currently Level 2).
3. Under Level 1, should the ordinary results be reordered (for example, putting pastoral pages first) or left unchanged?
4. Are the "depressed" mappings appropriate first destinations? Is *Discernment* acceptable as the second result for "feeling low"?
5. How should "hopeless" and similar words ("worthless", "no one cares about me") be handled?
6. Is the scrupulosity guidance safe for people with religious OCD? Anything that could feed compulsions?
7. Are the grief, anxiety and money-worry topics free of anything that suggests prayer replaces care, or that suffering means insufficient faith?
8. Faith & Life prompts (item 7.14, from the F3C audit): are the destinations for "Unwanted thoughts keep coming to me" (*Temptation*), "I feel low and can't tell whether it's spiritual" (*Discernment*), "I have a big decision to make" (*Discernment*), "Evil and spiritual things frighten me" (*Spiritual warfare*) and "Does my life have value?" (*Does God still love me?*) safe? The audit proposes alternatives for your decision (item 7.14); none has been applied, and moving these prompts into a "more questions" disclosure (F3C) is an editorial change, not a safety measure.

### E. Specific questions for the safeguarding reviewer

1. Is the abuse wording (crisis notice, forgiveness topic, Examination) adequate, including for children and teenagers who may use the site?
2. Should the held youth examinations remain held, be linked with framing, or be replaced?
3. Are the young saints and martyrs safeguards adequate (young saints and martyrs are not featured automatically on Today; profiles are written for general readers)?
4. Is "report to the diocese, never instead of the police" correct and complete for U.S. readers? Should mandatory-reporting language differ?`,
    references: "988 Suicide & Crisis Lifeline (988lifeline.org); findahelpline.com; safe messaging guidelines (for example reportingonsuicide.org); USCCB Charter for the Protection of Children and Young People; CCC 2280–2283 (suicide); the sources cited in each topic.",
    limitations: "The application is not a counseling service; it cannot assess risk or follow up. Detection is pattern-based and English-only. All behavior was verified by automated tests and scripted browsers, not with real people in distress. **Do not ask beta testers to simulate crises; safety testing is reviewer-led only.**",
    consequence: "Unresolved, these items block a private beta: a person in crisis could receive unsafe or unhelpful guidance.",
  },
  {
    role: "Deliverance-ministry priest", file: "02-deliverance-and-spiritual-warfare.md", title: "Spiritual warfare and deliverance review", pkgs: [9], priority: "Highest (safety-critical)",
    reviewers: "A priest appointed to, or experienced in, authorized deliverance ministry (ideally with the clinical reviewer's input on the boundary between spiritual and mental-health language).",
    purpose: "Confirm that the Spiritual Warfare section and related prayers reflect Church teaching and practice, avoid sensationalism and superstition, keep exorcism and deliverance prayers within their proper limits, and never present illness or distress as demonic.",
    detail: "Start with `/category/spiritual-warfare`, `/prayer/spiritual-protection` (notice: lay Catholics do not use exorcism or deliverance prayers, address demons or try to \"bind\" spirits; anxiety, depression and illness are not signs of demonic activity), and the topics named in the items below. Held recordings for this area remain held (release item P1-8).",
    references: "CCC 391–395, 1673, 2115–2117, 2850–2854; the Rite of Exorcism (De Exorcismis, 1999) as described, not reproduced; the sources cited in each topic.",
    limitations: "Some topics quote contemporary authors (for example Fr. Ripperger) whose permissions are also pending (package 10).",
    consequence: "Unresolved, the Spiritual Warfare section should not be shown to beta testers who are distressed or vulnerable; it blocks public release.",
  },
  {
    role: "Catholic priest", file: "03-priest-pastoral.md", title: "Pastoral review (Catholic priest)", pkgs: [1], priority: "High (several items block a beta)",
    reviewers: "A Catholic priest with parish experience. May also take the OCIA or liturgical package if qualified.",
    purpose: "Confirm that pastoral guidance (Confession, returning to the Church, grief, first steps, Bible-study group use, life's circumstances, journeys) is accurate, merciful and practical, and never presents opinion as Church teaching.",
    detail: "Items marked Safety-critical (scrupulosity, grief) overlap with the clinical package; review them together where possible, but sign off separately.",
    references: "CCC (as cited per item); Code of Canon Law as cited; USCCB pages linked in each topic.",
    limitations: "A priest's review of this package approves only these items, not the whole application.",
    consequence: "Unresolved P0 items block public release; P0-beta items block their pages in a beta.",
  },
  {
    role: "Theologian or catechist", file: "04-theology.md", title: "Doctrinal review (theologian or qualified catechist)", pkgs: [2], priority: "High",
    reviewers: "A Catholic theologian (licentiate or doctorate) or an experienced diocesan catechist; a second theologian for spiritual or moral theology where marked.",
    purpose: "Confirm that original Catholic Companion explanations state Church teaching accurately, distinguish dogma, doctrine and opinion, and quote Church documents correctly. Includes the Prayer Companion's original prayers, the Examination text, the 194 Bible-study framings, novenas and devotions, the seasonal journeys and the four DL9 topics.",
    detail: "**What is original and what is not:** text in topic explanations, study themes and questions, devotional explanations and journey invitations is original (drafted for Catholic Companion). Quotations in quotation marks are from the cited Church documents or authors and were matched against their sources where machine-readable. Linked external commentary (Hahn, Barron, publishers' novenas) is not reproduced and is reviewed only as a link choice. A representative-sample approach is acceptable for the 194 studies (for example, one Sunday per season and every Passion study); please say which sample you used.",
    references: "Catechism of the Catholic Church (vatican.va); Compendium; Directory on Popular Piety and the Liturgy; Universal Norms on the Liturgical Year; the documents cited per item.",
    limitations: "Automated checks confirm quotations exist in their sources; they do not judge interpretation or balance.",
    consequence: "Unresolved P0 items block public release.",
  },
  {
    role: "OCIA director", file: "05-ocia.md", title: "OCIA and conversion review", pkgs: [3], priority: "High (sacramental)",
    reviewers: "A parish or diocesan OCIA director.",
    purpose: "Confirm that the Journey to Catholicism and OCIA companion describe the process accurately for U.S. parishes (unbaptized and baptized candidates, marriage situations, the Easter Vigil and other times of reception) and never suggest the app replaces parish formation.",
    detail: "Main route: `/start` (with `#ocia`, `#considering`, `#new-catholic`), the Becoming Catholic category and the topics named below.",
    references: "Order of Christian Initiation of Adults (current U.S. edition) as described; National Statutes for the Catechumenate; CCC 1229–1233, 1247–1249.",
    limitations: "Ritual text is not reproduced; descriptions are paraphrased. **The current approved U.S. ritual book (Order of Christian Initiation of Adults) was not consulted** when the rite descriptions were written (F3D); the Rite of Sending, Rite of Acceptance (Entrance), Rite of Election and Scrutinies are described briefly and marked as limited. Please check them against the ritual book.",
    consequence: "Unresolved, newcomers could be misled about reception; blocks public release.",
  },
  {
    role: "Liturgist + canon lawyer", file: "06-liturgy-and-canon-law.md", title: "Liturgical and canonical review", pkgs: [4, 5], priority: "High (sacramental and obligations)",
    reviewers: "A liturgist or diocesan worship office (package 4) and a canon lawyer (package 5).",
    purpose: "Confirm the U.S. liturgical calendar, obligations and penance, sacramental eligibility, Saint of the Day rules, reading sets, journey boundaries and novena timing.",
    detail: `**Evidence to start from:**
- Calendar: \`docs/liturgical-calendar.md\` (§9 review workflow), \`docs/evidence/dl1-calendar-verification.md\`, \`dl1b-reconciliation.md\` (flagged rows), \`dl1c-verification.md\`. LY2025–LY2028 were transcribed from the USCCB calendars and compared (1,432 dates); **2029–2031 are calculated and labelled provisional**.
- Regional Ascension: the five Thursday provinces (Boston, Hartford, New York, Omaha, Philadelphia) as in the calendar data; Today, Saint of the Day and the journeys name both celebrations "depending on your province".
- Transferred celebrations: for example St. Joseph on March 20, 2028; novenas keep their publishers' traditional dates and say so.
- Obligations and penance: \`lib/liturgical-day.ts\` \`NOTES\` (obligation and penance notes, Eastern Catholics, dispensations).
- **The five Lectionary-table reading sets** (L83, L85, L86, L87, L88) come from Fr. Felix Just's published tables and are labelled "confirmation against the official printed Lectionary is still pending" (\`docs/evidence/dl6b-bible-study.md\`). Please check them against the printed U.S. Lectionary.
- Journeys: \`docs/evidence/dl8-journeys.md\` §3 (boundaries); novenas: \`docs/evidence/dl7-devotions-sources.md\` §5.`,
    references: "Universal Norms on the Liturgical Year and the General Roman Calendar; USCCB liturgical calendars LY2025–2028; Lectionary for Mass (U.S.); Code of Canon Law (cann. 1245–1253, 912–923, 960–991); USCCB complementary norms.",
    limitations: "No liturgist or canonist has reviewed any date or rule; provisional years must keep their labels. The OCIA ritual book was not consulted for the rite descriptions (item 3.8). The General Instruction of the Roman Missal was read on the USCCB site; ritual and Missal texts are not reproduced.",
    consequence: "Unresolved, people could be told the wrong celebration, readings or obligation; blocks public release (and the calendar features in a beta, where marked).",
  },
  {
    role: "Historian + interreligious readers", file: "07-history-and-interreligious.md", title: "Historical and interreligious review", pkgs: [6], priority: "High",
    reviewers: "A Church historian; a reader experienced in Catholic–Jewish relations (Passion and Holy Week items); readers from the traditions described (fairness, release item P1-9).",
    purpose: "Confirm historical claims and uncertainty labels (saints, councils, Church history), fair representation of other Christian traditions and religions, and Jewish–Catholic sensitivity in Passion-related studies and journeys.",
    detail: "Jewish–Catholic items: 6.9 (Passion studies: Palm Sunday A/B/C, Good Friday, Lent 3–5, readings about the Pharisees, the Temple and Israel) and 6.10 (Holy Week journey notice: the Passion must never be read as blaming the Jewish people, then or now; CCC 597–598; Nostra Aetate 4).",
    references: "Nostra Aetate 4; CCC 597–598; Commission for Religious Relations with the Jews, Notes (1985) and \"The Gifts and the Calling of God\" (2015); the traditions' own official statements cited per item.",
    limitations: "Other traditions' sources are quoted briefly; their own readers have not reviewed them.",
    consequence: "Unresolved, the app could misrepresent history or other faiths; blocks public release.",
  },
  {
    role: "Philosophy and theology professors", file: "08-advanced-studies.md", title: "Academic review (Advanced Catholic Studies)", pkgs: [11], priority: "High (public release); not a beta blocker",
    reviewers: "Professors of philosophy and theology, by subject (a seminary or Catholic university faculty is ideal).",
    purpose: "Confirm accuracy, balance and level of the 216 lessons' framing notes, \"Church teaching and open questions\" notes and resource selections.",
    detail: "Each item covers a subject or group of lessons; a representative sample per subject is acceptable if the reviewer records which lessons were read. Evidence: `docs/evidence/studies.md`, `docs/final-curriculum-reconciliation.md`.",
    references: "The primary sources and Church documents cited in each lesson.",
    limitations: "Large: plan it as a series of subject reviews, not one sitting.",
    consequence: "Unresolved, Advanced Studies should stay labelled as a first edition awaiting academic review; blocks public release of those pages.",
  },
  {
    role: "Copyright attorney / rights holders", file: "09-copyright-and-permissions.md", title: "Copyright and permissions review", pkgs: [10], priority: "High (public release); not a beta blocker behind access control",
    reviewers: "A copyright attorney or experienced permissions professional; the rights holders themselves for inquiries (the owner sends them).",
    purpose: "Confirm what may be reproduced, what must stay linked only, and which permissions to request; review the draft inquiries.",
    detail: "Start with `docs/permissions-inventory.md` (\"F4A reconciliation\" and the drafts A–F). Nothing has been sent.",
    references: "Rights holders' published policies (USCCB NABRE and Catechism; ICEL; LEV); ODbL 1.0; U.S. public-domain rules by publication date and renewal.",
    limitations: "This project has no legal advice yet; nothing in the inventory is a legal conclusion.",
    consequence: "Unresolved rows marked as blocking prevent public distribution; link-only or removal are fallbacks for most rows.",
  },
  {
    role: "Accessibility testers", file: "10-accessibility-and-usability.md", effort: "15–30 hours (about 10–14 participant sessions of 45–60 minutes, plus a specialist's 6–10 hour review and analysis)", title: "Human accessibility and usability testing", pkgs: [12], priority: "High (P0-5 blocks public release)",
    reviewers: "An accessibility specialist; screen-reader users (VoiceOver and TalkBack); older adults; low-vision users; beta testers per `docs/beta-testing-plan.md`.",
    purpose: "Find barriers that automated checks cannot: real screen readers, real zoom, motor and cognitive load, and whether people can complete key tasks.",
    detail: "Tasks: `docs/beta-testing-plan.md` (T1–T10, the F3A addendum, and F3-1 to F3-10). Automated results so far: 0 axe violations in 124+80 views (Chrome emulation only).",
    references: "WCAG 2.2 AA.",
    limitations: "No human testing has been done.",
    consequence: "P0-5 stays open until blocking issues found by people are fixed.",
  },
];
