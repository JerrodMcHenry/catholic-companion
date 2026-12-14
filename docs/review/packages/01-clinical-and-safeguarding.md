# Clinical and safeguarding review

**Package for:** A licensed mental-health clinician with crisis-response experience (package 7) and a safeguarding professional (package 8). They may review together; each signs off their own items.
**Priority:** Highest (safety-critical; blocks a private beta). **Items:** 32 (Critical 20; Medium 11; Low 1); 20 block a private beta. **Estimated time:** 12–23 hours (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Confirm that Catholic Companion responds safely and helpfully to people in crisis or distress, to people asking about suicide or self-harm, to abuse and danger, and to people prone to scrupulosity or frightened about spiritual matters; and that nothing presents mental illness as spiritual failure.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

### A. The two-level crisis support in search (items 7.12 and F3A P0-1; provisional)

Search runs entirely in the browser; queries are not stored or sent. Support is decided from the query text alone, before and independently of the search index (so it shows even if the index is slow or fails to load).

| Level | Triggered by (`lib/crisis.ts`) | What the person sees | Results |
|---|---|---|---|
| **2 (existing)** | `isCrisisQuery`: personal disclosures and danger. Examples (the F3D closeout added first-person wishes not to be alive, such as “I wish I had died”, “I wish I could die” and “I wish I wouldn’t wake up”): "I want to kill myself", "I'm thinking about suicide", "suicidal", "I've been cutting myself", "self-harm", "I want to die", "I wish I was dead", "end it all", "I can't go on", "my husband hits me", "someone is abusing my child", "I'm not safe at home", "kms", "unalive" | The full notice (`components/crisis-notice.tsx`, variant "full"): "You are not alone… If you are thinking about suicide or hurting yourself, or you or someone else is in danger or being abused, please reach out to someone now." 988 (call/text/chat), 911 for immediate danger, findahelpline.com outside the U.S., child-abuse reporting to police or child protection (and to the diocese, never instead of the police), and "Asking for help… is not a failure of faith." | Restricted (`crisisResults`): no outside resources, no martyr stories, saints collections or spiritual-warfare pages; for abuse, no grief pages unless the search speaks of a death, the forgiveness page only when a partner or spouse is named, and pages with abuse-reporting guidance first |
| **1 (new, F3B)** | `isSensitiveSubject`: any other mention of suicide or self-harm, including educational or theological questions: "suicide", "suicide prevention", "is suicide a sin", "Catholic teaching on suicide", "self-injury", misspellings ("sucide", "suicde", "suiside"), accented forms | A short line above the results, verbatim: *"If you or someone you know is struggling with thoughts of suicide or self-harm, support is available. In the United States, call or text 988. Outside the United States, visit Find a Helpline. If there is immediate danger, contact local emergency services."* | Not filtered (educational results remain) |
| None | Everything else | A small footer: "Need urgent help? In the United States, call or text 988; elsewhere, visit findahelpline.com." | Normal |

Never both levels together. Behavior verified automatically: 70 crisis-search cases, 66 cases on the early (partial) index, 18 support-level checks, browser tests (typed before the page was ready: the line appeared at about 2 s, before the index; with the index failing, both levels still appear).

**Known limitations:** English only; pattern-based, so indirect wordings not in the list are missed (they then get only the footer and the ordinary results); helplines are U.S.-first; no geolocation; the app cannot know who is searching or follow up.

### B. Hardship words in search (item 7.13; provisional)

| Search | First results now | Notes |
|---|---|---|
| "depressed", "depression", "I feel depressed" | *Are my feelings sinful?* (`/topic/are-my-feelings-sinful`), then *Does God still love me?* | The first says persistent sadness, anxiety or numbness "may be depression or another health condition: a doctor or counselor can help, and that is not a sign of weak faith or of anything demonic"; the second says constant feelings of worthlessness "may be part of depression or scrupulosity: a doctor, a counselor, and a steady confessor can help" |
| "feeling low" | *Are my feelings sinful?*, then **Discernment** (`/topic/discernment`, which sits in the Spiritual Warfare section although it advises a doctor as well as a priest) | **Question for you:** acceptable second result? |
| "hopeless", "I feel hopeless" | Not mapped: ordinary ranking (*The problem of evil*, *Coping with loneliness*, *Discernment*) and no notice | **Question for you:** should "hopeless" be mapped, or treated as a Level 1 or Level 2 signal? |

The mappings are data in `content/search-entries.ts` (`searchCorrections`). Nothing is a diagnosis.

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

- **Faith & Life** (`/life`) and nine distress-related topics show a calm crisis line (variant "brief": "If you are thinking about suicide or self-harm, you are not alone… 988… findahelpline.com") near the top.
- **Scrupulosity:** the Examination of Conscience section "If examining your conscience makes you anxious" (`/examination-of-conscience#peace`); "What is not a sin" (temptation, unwanted thoughts, abuse suffered, forgetting); the Lent journey notice ("Penance should never harm your health… the Church does not ask the impossible"); novena safeguards ("Missing a day of a novena is not a failure…").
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
4. Is "report to the diocese, never instead of the police" correct and complete for U.S. readers? Should mandatory-reporting language differ?

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 7.1 | Critical | Yes / Yes | `lib/crisis.ts`; the search page | The crisis detection list, the notice wording, and which results are hidden under it (`crisisResults`) | Are the patterns and notice adequate? Anything to add or remove? |
| 7.2 | Critical | Yes / Yes | /life and the 12 Faith & Life topics | Anxiety, loneliness, grief, shame ("Does God still love me?"), money worries | Could anything diagnose, discourage treatment, or delay emergency help? |
| 7.3 | Critical | Yes / Yes | /topic/temptation (`content/topics/spiritual-warfare.ts`) | The counsel on scrupulosity and OCD | Accurate and safe? |
| 7.4 | Critical | Yes / Yes | /topic/exorcism-and-deliverance, /topic/discernment (`content/topics/spiritual-warfare.ts`) | The line between mental illness and the demonic | Is the line clear and safe? |
| 7.6 | Critical | Yes / Yes | `/prayer/seasons-of-life`, `/prayer/spiritual-protection`, `/prayer/evening` ("Look back with God") (DL3) | Prayers for anxiety, grief, illness, loneliness and hardship; the statement that prayer does not replace medical, mental-health or emergency help; the scrupulosity safeguard | Is the wording safe and appropriate? Are the crisis notice and referrals enough? |
| 7.7 | Critical | Yes / Yes | `/topic/gianna-beretta-molla`, `/topic/monica`, `/topic/louis-and-zelie-martin` (DL4) (`content/topics/saints.ts`) | Molla: her choice in pregnancy and the note that the Church does not require every mother to make it; Monica: a difficult marriage and the line that patience never means staying in danger; the Martins: the deaths of four children and Louis's mental illness | Is the wording pastorally safe? Are the safety lines enough? |
| 7.8 | Critical | Yes / Yes | `/examination-of-conscience` "If examining your conscience makes you anxious"; the Evening Examen (DL5) | Scrupulosity guidance, the line on anxiety and OCD, the 988 line; the Examen presented as optional | Is the wording clinically safe? Could anything encourage checking or reassurance seeking? |
| 7.9 | Critical | Yes / Yes | DL6B studies on suffering, death and grief (Lent 5 A, Lazarus; OT 10C, the widow's son; OT 13B, Jairus; OT 32C, the Maccabean martyrs; All Souls) and on enemies and forgiveness (OT 7A, 7C, 24A) | Pastoral wording; the notes that forgiveness never requires remaining in danger | Is the wording pastorally safe? |
| 7.12 | Critical | Yes / Yes | Search crisis support, two levels (F3B; audit P0-1) | **Level 1** (new): any search mentioning suicide or self-harm (`isSensitiveSubject` in `lib/crisis.ts`: "suicide", "suicide prevention", "is suicide a sin", "self-injury", misspellings) shows, above unfiltered results: *"If you or someone you know is struggling with thoughts of suicide or self-harm, support is available. In the United States, call or text 988. Outside the United States, visit Find a Helpline. If there is immediate danger, contact local emergency services."* **Level 2** (existing, unchanged): personal disclosures and danger keep the full notice and restricted results. Never both; both independent of the search index | Is the wording right? Should any Level 1 terms be Level 2, or the reverse? Should results be ordered differently under Level 1? |
| 7.13 | Critical | Yes / Yes | Search mappings for hardship words (F3B) | "depressed", "depression", "feeling low" → `are-my-feelings-sinful` (first), `does-god-still-love-me`; "feeling low" shows `discernment` (Spiritual Warfare category) second. "hopeless" left unmapped (deferred). Not a diagnosis; no spiritual-failure framing; the topics recommend a doctor or counselor F3D (2026-12-01) added grief phrases ("my mom just died", "passed away") that bring *Coping with grief* first; is that right? F3D closeout (2026-12-01, owner-approved): first-person wishes not to be alive ("I wish I had died", "I wish I were dead", "I wish I wouldn't wake up", "I wish I could die", "I wish I was never born") now show the full crisis notice; others' deaths ("I wish my dad hadn't died") do not. Is this list right, and what else should it cover? Keyword detection has false negatives and occasional false positives. | Are these destinations safe and helpful? Should "hopeless" or other words be mapped, or treated as crisis signals? |
| 7.14 | Critical | Yes / Yes | `/life` Faith & Life prompts that route emotional distress (F3C audit, finding L4; `content/faith-and-life.ts`) | "Unwanted thoughts keep coming to me" → `temptation` (Spiritual Warfare category); "I feel low and can't tell whether it's spiritual" → `discernment` (Spiritual Warfare); "I have a big decision to make" → `discernment`; "Evil and spiritual things frighten me" → `spiritual-warfare`; "Does my life have value?" → `does-god-still-love-me` (no crisis notice on the destination) | Are these destinations safe? Proposed for your decision, not applied: "Thoughts I don't want keep coming back" leading first to a page that says intrusive thoughts are not sins and that a doctor can help; "I've been feeling low for a while" → `are-my-feelings-sinful`; should `does-god-still-love-me` show the brief support notice? Should `discernment` stay in the Spiritual Warfare category? |
| 8.1 | Critical | Yes / Yes | Search: "someone is abusing my child", "my dad hurts me", and 50 more | **P0-8 sign-off.** Behavior: the urgent notice first; martyr, saint, warfare, grief, forgiveness (for child disclosures) and external results are hidden | Is this the right behavior? Should any result be shown at all for a child disclosure? |
| 8.2 | Critical | Yes / Yes | /topic/abuse-crisis (the reporting guidance formerly on /topic/what-is-the-church), /topic/what-is-the-church, /topic/raising-children-in-faith, /topic/forgiving-someone-who-hurt-you (`content/topics/index.ts, content/topics/faith-and-life.ts`) | Abuse-reporting guidance; police first; forgiveness never requires contact | Is anything unsafe? |
| 8.3 | Critical | Yes / Yes | Young martyr profiles: /topic/jose-sanchez-del-rio, /topic/pedro-calungsod, /topic/uganda-martyrs, /topic/korean-martyrs; the Young Saints introduction; the note for young readers (`content/topics/saints.ts`) | Children read these | Is every page safe for a child? |
| 8.6 | Critical | Yes / Yes | Hotline numbers (decision D7) | Whether to add verified domestic-violence and child-abuse hotlines to the notice | Which numbers, and for which countries? |
| 8.7 | Critical | Yes / Yes | Private beta (`docs/beta-testing-plan.md`) | Excluding vulnerable testers from unreviewed sensitive pages | Is the plan adequate? |
| 8.8 | Critical | Yes / Yes | `/topic/josephine-bakhita`, `/topic/kateri-tekakwitha`, `/topic/teresa-benedicta-of-the-cross`, and every young or martyr profile when shown on `/today` (DL4) (`content/topics/saints.ts`) | Bakhita: enslavement told without describing the abuse, with a line on trafficking help; Kateri: a young person, harsh penances "not something to imitate"; Edith Stein: murder at Auschwitz; whether young-martyr profiles may be named and linked on their feast days on Today | Is each page safe? May each held profile be featured on Today (introduction and lesson) after review? |
| 8.9 | Critical | Yes / Yes | The children's and teenagers' examinations (USCCB *Let the Children Come* and *What Must I Do?*), **held**: not linked, searchable or savable, kept only in `docs/evidence/dl5-held-examinations.json` (DL5 closeout); the line "What others did to you is not your sin" (DL5) | Whether each may be recommended to its audience (the young-adults text asks directly about sexuality, abortion and drugs); and the rejected Little Rock and Arlington guides (`docs/evidence/dl5-examination-sources.md`) | May each be recommended, with what note? Is the abuse line enough? |
| 8.11 | Critical | Yes / Yes | `/topic/abuse-crisis` (new page, owner-authorized reorganization, NE3 Batch 4 final checkpoint); `/topic/what-is-the-church`; `/topic/marks-of-the-church` ("Holiness and sin"); search results for abuse disclosures (`content/topics/index.ts, content/topics/church.ts`) | **The owner authorized organizing this material; that is not safeguarding approval.** The four original paragraphs ("The abuse crisis", "Accountability and repentance", "If you have been harmed", "The Church's claims and its members' conduct") were moved word for word to the new page "How should Catholics respond to the Church's abuse scandals?", with "If you have been harmed" first and shown open; the reporting resources and documents are on both pages; "What is the Church?" keeps the holiness-and-sin paragraph word for word, every old anchor, three short new paragraphs (the crisis, accountability, and where help is), and an always-visible card under the short answer linking to the new page. Measured in the browser: before, the reporting paragraph was inside the collapsed "Learn more" at every width; now the card is in the first screen of the overview (390 px and 1280 px) and the reporting paragraph is open on the new page, starting at the bottom of the first screen on a phone (y 828 of 844) and within the first screen on desktop. Search: the new page is first for "a priest abused me", "report abuse" and the other abuse searches; all 75 safety searches pass; the crisis notice behaviour is unchanged. Evidence: `docs/evidence/ne3-batch-4.md`, Part II | Is the new arrangement safe and adequate? Should the summary or the first paragraph change (for example, help placed even higher on a phone, or the crisis notice shown on this page)? Is the overview's short treatment of the crisis adequate, and is anything on either page unsafe or defensive in tone? |
| 8.12 | Critical | Yes / Yes | `/topic/confession` ("The seal explained", "The seal and abuse") (NE3 Batch 8) (`content/topics/sacraments.ts`) | New paragraphs on the seal: it binds the confessor and others who learn what was confessed, not the person harmed; nothing in it forbids anyone from speaking about what happened to them or reporting it; reporting is not done through Confession; the Apostolic Penitentiary's 2019 note that a confessor should tell a penitent who has been a victim of their rights and how to report; a link to the abuse page. No civil-law or jurisdiction-specific statements | Are the paragraphs safe and accurate for survivors? Is anything missing that a survivor needs here? |
| 7.5 | Medium | No / No (recommended) | Held anxiety and loneliness recordings (4) | `held-recordings.json`, Phase 7 | Watch; suitable? |
| 7.10 | Medium | No / No (recommended) | `/novenas-and-devotions` (DL7) | Lines on anxious or compulsive prayer, illness, finances and grief; "never a sign that someone did not pray enough"; the crisis line | Are these safe for people who are scrupulous, ill or grieving? |
| 7.11 | Medium | No / No (recommended) | `/spiritual-journeys`, Lent (DL8) | "Penance should never harm your health …", the link to scrupulosity help, "Choose what you can sustain; Lent is not a test" | Safe for people with eating disorders, illness or scrupulosity? |
| 7.15 | Medium | No / No (recommended) | `/topic/how-are-we-saved` ("Hope, presumption and despair", "Promises and warnings together", "For your life") (NE3 Batch 6) (`content/topics/salvation.ts`) | The line that hope does not require endless self-examination, with a pointer (text only) to the existing guidance "If examining your conscience makes you anxious" on `/examination-of-conscience`; the statement that suffering, poverty and illness are no measure of God's love. No new mental-health guidance was written | Is the pointer adequate and safe for someone with scrupulosity or OCD? Should it be a link rather than text? |
| 7.16 | Medium | No / No (recommended) | The scrupulosity navigation limitation (Batch 6, item 7.15), reassessed in NE3 Batch 8; `/topic/confession`, `/topic/mortal-and-venial-sin` (`content/topics/sacraments.ts`) | Assessment only; nothing was changed. "What is Confession?", "How do I go to Confession?" and "Mortal and Venial Sin" already show the Examination of Conscience card; "Why confess to a priest?" and "How are we saved?" do not. The smallest improvement, proposed for review and not built: add `how-are-we-saved` and `why-confess-to-a-priest` to `examinationTopics.linkFrom` (a one-line data change that shows the existing card); optionally let the card point to the section "If examining your conscience makes you anxious" (`#peace`) on pages where scrupulosity is mentioned | Should the card be added to those pages? Should it point to the top of the page or to the "anxious" section? |
| 7.17 | Medium | No / No (recommended) | `/topic/problem-of-evil` (NE3 Batch 9), with `/topic/unanswered-prayer` and `/topic/coping-with-grief` (unchanged) (`content/topics/index.ts, content/topics/faith-and-life.ts`) | Assessment of the added length and philosophy on a page reached by crisis searches ("I want to die", "suicidal", "self-harm", "I feel hopeless", "is God punishing me", all unchanged in ranking); the crisis notice and the closing paragraph are unchanged and protected by the new suffering snapshot. Deferred proposals (not built): a short "If you came here in pain" link at the top of Learn more pointing to `#if-you-are-suffering-now`; Gethsemane with Hebrews 5:7 and CCC 2741 on the unanswered-prayer model page | Is the page still safe for someone in crisis? Should the closing paragraph be reachable from the top of Learn more? |
| 8.4 | Medium | No / No (recommended) | The held Pedro Calungsod sentence (`docs/evidence/saints.md` §7) | "could have fled but stayed…" | May it return, with what framing, or should it stay out? |
| 8.5 | Medium | No / No (recommended) | St. Maria Goretti (unpublished) | Deferred profile | Do you agree to co-author? |
| 8.10 | Medium | No / No (recommended) | `/novenas-and-devotions` (DL7) | The abuse and safety line in the circumstances section; the St. Jude Shrine link, whose site invites petitions (optional, labelled) | Is the safety guidance adequate? |
| 8.13 | Medium | No / No (recommended) | `/topic/problem-of-evil` ("Providence works through creatures", "Suffering joined to Christ, rightly understood", "Answering suffering with love") (NE3 Batch 9) (`content/topics/index.ts`) | New sentences: providence never excuses wrongdoing or makes it right to stand by; the Church does not ask anyone to stay in danger or put up with abuse; prayer never replaces the care of doctors and counselors. No reporting guidance and no jurisdiction-specific claims were added | Is the wording sufficient and safe? Should the page link the abuse page? |
| 8.14 | Medium | No / No (recommended) | `/learn/salvation-history/abraham-and-the-patriarchs` (NE4A Batch A1): Sodom (Lot offering his daughters), Dinah, Judah and Tamar, the binding of Isaac | New sentences: the narrative does not present Lot's offer as right; Dinah is given no words of her own and Jacob condemns the massacre; no one should ever harm a child believing God asks it. No reporting guidance, no individual advice | Is the language on sexual violence and on children safe and respectful? |
| 7.18 | Low | No / No (recommended) | Salvation History eras 1–2 (NE4A Batch A1) | Content notes on both eras (the first murder and the Flood; slavery, Hagar's expulsion, the near-sacrifice of Isaac, rape and massacre); the pages are never offered under crisis guidance (`avoid-in-crisis`, checked); no pastoral advice is given | Are the content notes adequate and well placed? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

988 Suicide & Crisis Lifeline (988lifeline.org); findahelpline.com; safe messaging guidelines (for example reportingonsuicide.org); USCCB Charter for the Protection of Children and Young People; CCC 2280–2283 (suicide); the sources cited in each topic.

## Known limitations

The application is not a counseling service; it cannot assess risk or follow up. Detection is pattern-based and English-only. All behavior was verified by automated tests and scripted browsers, not with real people in distress. **Do not ask beta testers to simulate crises; safety testing is reviewer-led only.**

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

Unresolved, these items block a private beta: a person in crisis could receive unsafe or unhelpful guidance.

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
