# Review Checklist (closeout, 2026-11-25)

All content in Catholic Companion was researched and written with AI assistance and checked against sources. **None of it has had independent theological, pastoral, or legal review.** This checklist gathers what remains before public release. Details are in `docs/content-log.md`, `docs/content-depth-inventory.md`, `docs/spiritual-warfare-research.md`, and `docs/permissions-inventory.md`.

## 0. Phase 8: how to use this checklist (2026-11-29)

**Use the packages first:** the practical work is in **`docs/review-packages.md`**, with ten reviewer packages of 5–10 items each, every item giving the page, the passage, the reason, the sources, the questions, the priority and the action required. Record each outcome there and here: name, qualification, date, outcome and corrections. **No item is complete; nothing has been reviewed by a qualified human.**

The sections below are kept as the detailed per-batch history. Where they overlap, the packages are authoritative.

| Package | Reviewer | Items | P0 items | Status |
|---|---|---|---|---|
| 1 | Catholic priest | 9 | 5 (+2 P0-beta) | Not started |
| 2 | Theologian or catechist | 10 | 8 | Not started |
| 3 | OCIA director | 5 | 4 | Not started |
| 4 | Liturgical specialist | 5 | 3 | Not started |
| 5 | Canon law specialist | 5 | 4 | Not started |
| 6 | Church historian (and Catholic–Jewish and other-tradition readers) | 7 | 5 (+1 P0-beta) | Not started |
| 7 | Mental-health professional | 5 | 3 (+1 P0-beta) | Not started |
| 8 | Safeguarding professional | 7 | 3 (+2 P0-beta) | Not started |
| 9 | Priest in authorized deliverance ministry | 5 | 2 | Not started |
| 10 | Copyright and permissions | 10 | 7 | Not started |

**Beta findings:** log here during the private beta, with severity S1–S4 (`docs/beta-testing-plan.md` §8). None yet.

## 1. Independent theological review (qualified theologian or priest)

- [ ] Scripture paraphrases (2026-11-25 permissions pass): every former NABRE quotation is now an explanation in our own words; check that each accurately represents its passage.
- [ ] Holy Orders: who may be ordained (Ordinatio Sacerdotalis), the common versus ministerial priesthood, and the character.
- [ ] Original sin: "contracted, not committed," the justice objection, and the line between doctrine and open questions about human origins.
- [ ] Inerrancy: the presentation of the two readings of Dei Verbum 11, and Providentissimus Deus.
- [ ] Sexuality: principles, chastity, and pastoral tone; same-sex attraction wording (CCC 2357–2359).
- [ ] Problem of evil and the homepage answer on suffering.
- [ ] Salvation history: the distinction between explicit New Testament typology and patristic readings.
- [ ] The eight homepage answers ("Life's Greatest Questions"), including the new "What is truth?" answer, condensed from the `what-is-truth` topic (visual refinement, 2026-11-25).
- [ ] Batch 1 source verification (2026-11-26, `docs/evidence/batch-1.md`): the five attributed explanations (Barron on contingency, the argument from desire, suffering in Scripture, and the Resurrection; Sheen on Christ's cry of abandonment) and the corrected CCC 312 sentence in `problem-of-evil`.
- [ ] Batch 1 follow-up (2026-11-26, `docs/evidence/batch-2.md`): the rebuilt `who-is-jesus` (true God and true man, the Son and the Father, Barron on Jesus speaking in the person of God, Sheen on the stable, the four reasons for the Incarnation, CCC 521 and 1701); Sheen on freedom and dignity and Schmitz on purpose in `why-did-god-create-us`; Sheen on the refusal to love in `hell`; Schmitz on knowledge and causality in `problem-of-evil`.
- [ ] Batch 2 source verification (2026-11-26, `docs/evidence/batch-2.md`): Heschmeyer on 2 Timothy 3 and the Bereans (`sola-scriptura`); Akin on Isaiah 22 and the "explicit versus inferred" paragraph (`peter-the-rock`); the Acts 15 wording (Peter speaks, James proposes the decision); Akin and the primary texts on Athanasius and Jerome (`catholic-bible-books`); the expanded `what-is-sacred-tradition`, including its summary of the Protestant position.
- [ ] Batch 3 source verification (2026-11-26, `docs/evidence/batch-3.md`): the new Assumption paragraph (how Scripture, Munificentissimus Deus, and the early record are presented); the Queen of Heaven paragraph (queen mother typology; Staples on Jeremiah 7:18); the two early explanations of Jesus' "brothers"; the medieval Immaculate Conception debate (Aquinas, Scotus); Horn on "Mother of God."
- [ ] Batch 4 source verification (2026-11-26, `docs/evidence/batch-4.md`): eternal security (the summary of Calvinist, Baptist, Lutheran, and Methodist positions; Hebrews and John 15; Trent on assurance); Akin on James 2 and Trent canon 9; Pitre's Passover and manna argument; the history of the word "transubstantiation"; Hahn on Calvary as sacrifice; Broussard on John 3:5; Staples on Confession; Sheen and Schmitz on purgatory; Akin on indulgences; Sheen on marriage.
- [ ] Batch 5 (2026-11-26, `docs/evidence/batch-5.md`): the reconciliation table of all 41 objections; new passages from Staples (Ten Commandments, Rosary), Broussard (Mark), Akin (Orthodoxy), Newman (development), Barron and Lemaître (science); the revised Assumption history (Shoemaker); the Batch 4 follow-up wording on consent, the Last Supper and Calvary, and contrition.
- [ ] Batch 6 (2026-11-26, `docs/evidence/batch-6.md`): the Ripperger passages (labeled as one theologian's summary and pastoral counsel), Aquinas on the devil's role in sin and on divination, Ignatius on desolation, the virtue-list caveat in capital sins, and the doctrine/opinion labels across all ten Spiritual Warfare topics.
- [ ] Batch 7 (2026-11-26, `docs/evidence/batch-7.md`): Confession guidance on forgotten versus knowingly withheld sins; the first-time visitor paragraph; the Schmitz, de Sales, Thérèse, and Augustine passages; Lent, Advent, fasting, holy-day, and OCIA norms (U.S. framing); the ten Level 1 practical videos (priest or catechist to watch the Sunday-obligation and adoration videos); whether OCIA rite details match the ritual book.
- [ ] Batch 8 (2026-11-26, `docs/evidence/batch-8.md`): the release blockers in §15, in order; the crisis-referral sentences in problem-of-evil and how-to-pray (and the owner decision on a visible crisis notice); the Nicaea primary-source rewrite; the "out of step with modern society" paragraph; the 69 topics flagged for qualified review in §2; the permissions checklist in `docs/permissions-inventory.md`; the Faith & Life plan before any implementation.
- [ ] Crisis guidance (2026-11-26): wording of the search notice and the topic support line (`components/crisis-notice.tsx`), reviewed by a pastor and by someone with clinical training; the detection list in `lib/crisis.ts` (too narrow or too broad?); which topics carry the support line (now problem-of-evil, catholic-funerals-and-grief, how-to-pray).
- [ ] Faith & Life Phase 1 (2026-11-26): the 33 prompt-to-topic links on `/life` (does each topic meaningfully answer its prompt?); the expanded crisis detection list and the quiet help line on every search; usability of the mobile labels "Life" and "Practice"; screen-reader check of the new tabs.
- [ ] Faith & Life Phase 2 (2026-11-26, `docs/evidence/faith-and-life-phase-2.md`): qualified pastoral review of all eight new topics (coping-with-grief, are-my-feelings-sinful, trusting-god-when-anxious, forgiving-someone-who-hurt-you, money-worries-and-job-loss, money-success-and-generosity, coping-with-loneliness, does-god-still-love-me) and of the new paragraphs in heaven and what-happens-when-we-die; clinical review of trusting-god-when-anxious, coping-with-loneliness, and are-my-feelings-sinful; safeguarding review of forgiving-someone-who-hurt-you (abuse and domestic-violence guidance, hotline number); review of the U.S.-only practical resources for international readers.
- [ ] Journey to Catholicism proposal (2026-11-26, `docs/journey-to-catholicism-plan.md`): catechist and OCIA director review of the stage order, essential topics, OCIA section, and discussion questions; priest or theologian review of the proposed J1 topic and paragraph additions; OCIA ritual verification; usability sessions with curious non-Catholics, Protestants, people considering conversion, and current OCIA participants.
- [ ] Faith & Life Phase 4 (2026-11-26): two prompts re-pointed; prompt count corrected to 40; all twelve topics still require qualified pastoral review; clinical and safeguarding reviews as listed for Phases 2–3.
- [ ] Faith & Life Phase 3 (2026-11-26, `docs/evidence/faith-and-life-phase-3.md`): qualified pastoral review of thanking-god-for-blessings, unanswered-prayer, raising-children-in-faith, and discovering-your-vocation; safeguarding review of raising-children-in-faith (abuse reporting, discipline language); review of the revised grief sentence on the destiny of particular persons and the new Schmitz passages in forgiving-someone-who-hurt-you; pastoral review of all twelve Faith & Life topics read together before public release.
- [ ] Watch & Learn: supplementary videos are recommended on source and relevance only (`docs/evidence/multimedia.md`); a person should watch at least the homepage-question videos before public release.
- [ ] Life's Greatest Questions (multimedia Phase 1, 2026-11-27): watch all 25 homepage recordings in full and record Level 2 reviews (`docs/evidence/multimedia.md`, item 21). Then watch the held candidates for "Why is there suffering?" and "What happens when I die?" and give them pastoral sign-off before they are shown. A theologian should check the "How are we saved?" selection.
- [ ] Foundational beliefs (multimedia Phase 2, 2026-11-27):
  - A theologian should review the `catholics-and-muslims` recording (EWTN with Prof. Gabriel Reynolds) for fair presentation of Islam, and the `original-sin` and `creation-and-evolution` recordings for the line between doctrine and open scientific questions.
  - A theologian should check the Broussard reading of 1 John 4:6 in `ca-know-gods-truth-without-church`.
  - Before public release, a person should watch the Level 1 recordings on Journey essential topics (`docs/evidence/multimedia.md`, item 22).
- [ ] Becoming Catholic and OCIA (multimedia Phase 3, 2026-11-27; `docs/evidence/multimedia.md`, item 23):
  - **OCIA director or catechist:** the Catholic Central "How to Become Catholic" series, the scrutinies video and the Easter Vigil videos, against the current OCIA ritual and diocesan practice.
  - **Canonist:** the sponsor video, and whether any recording suits `married-before-ocia`.
  - **Priest:** "Why Non-Catholics Can't Receive Communion".
  - **Pastoral reviewer:** the five personal testimonies.
  - **Hold:** the held returning-penitent Confession video must be watched before use.
- [ ] Apologetics and religious traditions (multimedia Phase 4, 2026-11-27; `docs/evidence/multimedia.md`, item 24):
  - **Theologian:** review the Islam, Judaism, Latter-day Saint and Jehovah's Witness tradition-page recordings for fair representation, checking the Judaism selection against "The Gifts and Calling of God Are Irrevocable".
  - **Theologian:** review the Nicaea segment (Trent Horn), whose factual slips are noted.
  - **Pastoral reviewer:** review the Barron–O'Connor dialogue, which discusses suffering.
  - **Safeguarding specialist:** decide whether any recording belongs on the abuse objection.
  - **Open gaps:** find a non-polemical recording for "Catholics aren't Christians".
- [ ] Phase 4 corrections and Mass and sacraments (multimedia Phase 5, 2026-11-28; `docs/evidence/multimedia.md`, item 25):
  - **Held recordings (28):** review each against its stated condition (pastoral sign-off for suffering, death and hell; rights for the Sheen episode; substantive content review for comparative items) before any returns.
  - **Older recordings:** decide on the older comparative Level 1 recordings and the Spiritual Warfare recordings listed in the evidence record.
  - **Priest or liturgical specialist:** the Brisbane (Australia) and Fr. Fessio (older-rite comparisons) Mass recordings; the Grand Rapids and Spanish printable guides.
  - **Chapter links:** watch the Arlington "Mass Explained" video and record start and end times for each moment before any chapter link is added.
  - **Priest:** the Catholic Central Reconciliation, Anointing and Marriage episodes, and the Communion recordings.
  - **Canonist:** the Marriage episode.
- [ ] Phase 5 completion (2026-11-28):
  - **Liturgical specialist:** review the VEYM "Wonders of the Mass" episodes now on 10 Mass moments.
  - **Quiet prayer before Mass:** verify the Ascension chapter (2:29–3:57) for `mass-quiet-prayer`.
  - **Held recordings (39):** review each against its condition; 11 were added by the retroactive audit (debates, rebuttals, comparative recordings, demons, comparative testimonies).
  - **Tests:** approve updating the two resource-search expected targets that point to held recordings.
- [ ] Phase 6 (2026-11-29):
  - **Liturgical specialist:** the Church-year recordings (Catholic Central, the Diocese of Wichita, Formed,
    Ascension, Bishop Barron, the Marian Fathers), against U.S. norms.
  - **Priest:** the guided examination of conscience; the Divine Mercy and Rosary guided prayers.
  - **Historian or theologian:** the history overviews. Breaking In The Habit's and Catholic Central's overviews
    simplify; Bishop Barron's Council of Trent talk dates from 2013.
  - **Comparative material:** confirm the two Level 2 reviews (Luther myths; Eastern Orthodoxy with Fr. Deacon
    Dozier).
  - **Sensitive gaps:** decide whether reviewed recordings should be sought for human-life-dignity, abortion,
    sexuality, returning-after-mortal-sin and funerals and grief.
- [ ] The new truth topic: the philosophical arguments against relativism, and the distinction between philosophy and revealed doctrine.
- [ ] Spiritual Warfare: temptation versus consent; whether demons can read thoughts (presented as Aquinas's opinion); the angelic hierarchies (presented as tradition); how the terms oppression, obsession, and infestation are framed; scapular and medal promises; exorcism and the 1985 letter.
- [ ] Mass as sacrifice, transubstantiation, the necessity of Baptism, canon 915, and grave matter and culpability (carried forward from earlier phases).

## 2. Pastoral review (experienced priest, OCIA director, or counselor)

- [ ] Batch 4 Confession guidance: the new lines on calm examination of conscience, contrition as an act of the will rather than a feeling (Schmitz), and reassurance for nervous penitents; check that they help scrupulous and returning penitents without minimizing contrition.
- [ ] Church scandals section: harm acknowledged first, reporting routes (U.S. and elsewhere).
- [ ] Abuse section after Batch 5: the Vos estis references now cite the 2023 definitive version; links and the bishop-abuse reporting number (1-800-276-1562) were confirmed live on 2026-11-26; the quoted USCCB line could not be re-checked (bot check). Confirm with a canon lawyer or diocesan safe-environment office before release.
- [ ] Family opposition to conversion (`telling-family`).
- [ ] Doubt and spiritual dryness; ongoing struggle with sin; scrupulosity guidance.
- [ ] Intrusive thoughts and OCD guidance (`temptation`); mental-illness safeguards (`exorcism-and-deliverance`).
- [ ] Occult practices: guidance for people who took part.
- [ ] Spiritual Warfare after Batch 6: the new desolation-versus-depression note in discernment; the self-knowledge tie-back in temptation; the "no daily checklist" guidance in daily spiritual life; and the decision whether any withheld recording (Ripperger interview; Lampert; Rossetti) is suitable after a qualified person watches it.
- [ ] Funerals and grief, including the 988 crisis line and the CCC 2283 wording on suicide.
- [ ] Anointing of the Sick: guidance for families.
- [ ] Annulment and previously married OCIA participants.

## 3. Historical verification

- [ ] Claims resting on the Catholic Encyclopedia (1907–1912): Theophilus as the earliest surviving use of "Trinity," Corpus Christi (1264), Benediction, and the Miraculous Medal.
- [ ] Traditional dates: 1 Clement (~96), Ignatius (~110), Didache (late first century).
- [ ] Batch 3 historical claims resting on the Catholic Encyclopedia (secondary): Epiphanius on Mary's end, the dating of the apocryphal Transitus texts and the early feast, and the medieval opponents and defenders of the Immaculate Conception (Bernard, Bonaventure, Scotus).
- [ ] Batch 2 patristic notes: Irenaeus, Against Heresies 3.3.2 ("preeminent authority," a disputed Latin phrase) and Ignatius, Romans (greeting), both presented as debated; Jerome's preface to Judith (its claim about Nicaea cannot be checked, because the council's acts are lost).
- [ ] Pending items from earlier phases, such as the Testimonium Flavianum and printed-Missal rubrics.

## 4. Multimedia review

- [ ] The human-review queue in `docs/content-log.md` (21 candidates), including Fr. Ripperger's conferences and interviews, his books (Dominion; Deliverance Prayers), the Pitre and Kreeft lectures, the Adoration podcast (unverified statistics), and the Shamoun clip.
- [ ] Earlier queue: the 16 videos and podcasts from the Batch 15 inventory that have not been watched.

## 5. Copyright and permissions

- [ ] Confirm the app is free and non-commercial (the ICEL condition).
- [ ] Confirm that ICEL's online policy is current.
- [ ] Contact LEV about short Vatican quotations.
- [ ] Spot-check that no verbatim NABRE text remains.
- [ ] Review the policies for other traditions' sources.
- [ ] Fulton Sheen books (*The Seven Last Words*, 1933; *The Moral Universe*, 1936; *A Declaration of Dependence*, 1941): the app quotes short passages and links the Internet Archive scans. Claremont School of Theology marks the first two public domain, and a Princeton copy of the third carries a "public domain according to HathiTrust" note. Those are the libraries' judgments, not a confirmed legal finding; renewal records and the Sheen estate's position have not been checked.
- [ ] Sheen recordings: the *Life Is Worth Living* episode on the Vision Video channel (`video-sheen-pain-and-suffering`). The distributor's reputation does not confirm its rights to the series; confirm or remove before release.
- [ ] Short quotations of living authors' articles and transcripts (Barron, Schmitz, Heschmeyer, Akin): each is brief, attributed, and linked; confirm this is acceptable to the publishers (Word on Fire, Aleteia, Catholic Answers) if the app is distributed widely.

## 5a. Journey to Catholicism & OCIA Companion (added 2026-11-26)

See `docs/evidence/journey-to-catholicism.md`. None of these reviews has occurred.

- [ ] **Catechist:** the eight-stage learning sequence, the 40 essential topics, and the "Go deeper" lists; that the path does not let apologetics overshadow Christ, prayer, worship, and moral life.
- [ ] **OCIA director:** the conversion experience at `/start`: the three starting points, the OCIA companion groups, the eight discussion questions, the statement that the app supplements parish formation, and terminology (catechumen, candidate, elect, neophyte, reception into full communion).
- [ ] **Priest or theologian:** the new foundational topic `what-did-jesus-teach` (Kingdom, Beatitudes, miracles, the founding of the Church, the link between Christ's teaching, identity, and saving mission).
- [ ] **Canonist or experienced pastor:** the sponsors and godparents paragraph (`how-to-become-catholic`) and the children-of-catechetical-age sentences (`what-is-ocia`); check against diocesan practice and the 1993 Ecumenical Directory n. 98 (noted by the verifier, not cited).
- [ ] **Ritual verification:** OCIA stages and terms against the current approved OCIA ritual book, including the adapted rite for children of catechetical age.
- [ ] **Usability:** sessions with curious non-Catholics, Protestants considering the Church, and current OCIA participants, on a phone and a desktop.

## 5b. Find a Parish release readiness (added 2026-11-27)

See `docs/find-a-parish-plan.md` (Part A). None of these has been done.

- [ ] Decide the place-search approach (`docs/release-readiness.md`, "Geocoding compliance"); production currently offers location search only.
- [ ] Choose a host:
  - check it can serve about 11,140 static files and about 0.25 MB per search of transfer;
  - set caching (immutable for `/parishes/<version>/`, short for `manifest.json`);
  - record its access-log retention in the privacy text.
- [ ] Add `npm run parishes:build` (or `--input` with the saved extract) before `next build` in deployment; schedule a monthly refresh.
- [ ] Legal review: ODbL (derivative database, notices, share-alike), OpenFreeMap and Nominatim terms.
- [ ] Privacy review: confirm the "About this information" text matches the final host and geocoder.
- [ ] Real devices over HTTPS: the location prompt, permission denied, and map gestures on iOS and Android.
- [ ] Assistive technology: VoiceOver, TalkBack and NVDA through search, results, directions and the map.
- [ ] Accuracy spot-checks with local diocesan directories, and upstream OpenStreetMap corrections where found (for example St. Brigid, San Francisco).
- [ ] Decide whether to sponsor OpenFreeMap or self-host tiles before high traffic.
- [ ] Choose a free host whose free plan cannot bill (confirm its behavior at free limits; GitHub Pages has no billing, but its bandwidth limit is a soft 100 GB a month).
- [ ] Optional: add a scheduled GitHub Actions refresh that publishes each dataset as a Release asset and stops on failure (A14, finding 5); needs approval as new infrastructure.
- [ ] Optional: send the Mass Times Trust inquiry (`docs/drafts/mass-times-trust-inquiry.md`).

## 5c. Mary, Saints & Martyrs (Phase 6B, added 2026-11-29)

- [ ] Safeguarding professional: the four young martyr profiles (José Sánchez del Río, Pedro Calungsod, the Uganda Martyrs, the Korean Martyrs), the note for young readers, the Young Saints introduction, the martyrdom topic, and the Phase 6B search safety cases. Look first at the sentence on Pedro Calungsod staying with the priest (`docs/evidence/saints.md` §5).
- [ ] Priest or pastoral reviewer: the illness and death profiles (Carlo Acutis, Chiara Badano, Francisco and Jacinta, Bernadette, Thérèse, Frassati), and the martyrdom topic.
- [ ] Theologian or catechist: What is a saint? (expanded), canonization, martyrdom, Doctors of the Church; the five Doctors' profiles; Fátima and Lourdes presented as approved private revelation.
- [ ] Church historian: the Cristero conflict, the English Reformation, Japan, Korea, Uganda, the Mariana Islands, Polycarp, and Perpetua and Felicity.
- [ ] Catholic–Jewish relations: the Maximilian Kolbe profile, including its note on the 1930s publications.
- [ ] Permissions: the papal quotations (LEV), and Teresa of Calcutta's name and words.
- [ ] Held martyrdom recordings: decide on each after Level 2 or content review (`docs/evidence/multimedia.md`, Phase 6B).
- [ ] St. Maria Goretti stays unpublished until written with a safeguarding professional and a priest.
- [ ] Owner check on mobile: the category page, a young martyr page, and a shared profile opened from search (for example "Kizito").

## 5d. Phase 7: Faith & Life and Spiritual Warfare (added 2026-11-29)

- [ ] Safeguarding: sign off P0-8 (`docs/evidence/phase-7-faith-life-warfare.md` §6), including the child-safety keywords and the "my dad hurts me" result, where a grief page still appears second.
- [ ] Pastoral: the held grief, unanswered-prayer, homepage death and suffering candidates (`held-recordings.json`, "Phase 7").
- [ ] Clinical and pastoral: the held anxiety and loneliness candidates. None may present mental illness as spiritual failure or discourage treatment.
- [ ] A priest experienced in deliverance ministry: the held devil, occult and exorcism candidates.
- [ ] Optional: a catechist watches the 18 Phase 7 Level 1 recordings and promotes any to Level 2.
- [ ] Maintenance: decide whether to apply the lockfile-only `typescript-eslint` 8.74.0 update (development-only advisory).
- [ ] Phase 8: decide whether the search page's 7.5-second readiness on 3G needs work.

## 5e. The OCIA Companion (added 2026-12-15)

`/start`, `content/ocia-companion.ts`, `components/ocia-journey.tsx`; guarded by `npm run check:ocia`. Automated checks
confirm structure, links and wording only: they do not establish theological accuracy, pastoral suitability or usability.

- [ ] **Ritual verification (open limitation):** the current approved U.S. ritual book, the *Order of Christian Initiation
  of Adults*, was not available and has not been consulted, and usccb.org was not fetched. The milestone names, the rites
  listed for each, the statement that the catechumenate has four periods with the celebration of the sacraments as the
  step between the third and fourth, the Rite of Welcoming and the Call to Continuing Conversion ("according to
  catechetical guides"), the optional Rite of Sending, the penitential rite for baptized candidates and the minor
  exorcisms all follow the app's existing OCIA pages and the Catechism. None is verified against the ritual text.
- [ ] **OCIA director or catechist:** the five milestones and their taglines; the baptismal-background selector and what
  it shows for each background; "Which sacraments will I receive?", including baptized Catholics who have already
  received First Communion and Orthodox and other Eastern Christians (CCEO canon 35); the fifteen practical questions.
- [ ] **Canonist (2026-12-15 wording):** for baptized candidates and baptized Catholics, Confirmation is described as
  received only if not already validly received (CCC 1304: given only once) and First Communion only if the Eucharist
  has not been received; Orthodox and other Eastern Christians as usually received by a profession of faith alone and
  normally belonging to the corresponding Eastern Catholic Church (CCEO canon 35). Checked against the Catechism and the
  app's existing pages (`already-baptized`, `who-can-receive-communion`), not against the ritual book or the National
  Statutes, which were not consulted for this wording.
- [ ] **Priest or canonist:** Communion during OCIA and the limited exceptions (canon 844); Confession by background
  (no Confession before Baptism; baptized candidates prepared before reception); cohabitation and previous marriage
  answers (both send the person to the parish).
- [ ] **Pastoral and clinical:** "When You Are Struggling Spiritually", "Worth remembering" and "Telling struggles
  apart": that psychological symptoms are not presented as evidence of demonic activity, that treatment is never
  discouraged, that the minor exorcisms and Scrutinies are distinguished from solemn exorcism, and that the tone is hope
  rather than fear.
- [ ] **Recordings:** the seven OCIA recordings added on 2026-12-15 (`content/resources-ocia-media.ts`) are
  "supplementary" until someone watches them.
- [ ] **Usability:** sessions on a phone and a desktop with someone who has never attended Mass, a current OCIA
  participant, a Protestant considering the Church, and someone newly received.

## 6. Personal usability testing

- [ ] The homepage on a phone: opening message, search, the eight question cards (open, close with ×, Escape, or tapping the card again), and the three Explore the Faith cards.
- [ ] Navigation (2026-11-26): Home, Discover, Live the Faith, and Spiritual Warfare on a phone and a desktop; Search and Saved in the header. See `docs/navigation-architecture.md`.
- [ ] Journey to Catholicism (`/start`): each of the three starting points, a stage's "Go deeper", the OCIA companion, and old links (`/start#becoming`, `/start#new-catholic`).
- [ ] Common journeys: a curious newcomer; a skeptic; a person considering becoming Catholic; finding Confession; someone struggling with temptation; someone frightened by a spiritual experience.
- [ ] Bookmarks: save, view, and remove a topic, and confirm it survives a page reload.
- [ ] Light and dark mode, on a small phone and on a desktop.
- [ ] Readability (2026-11-27, `docs/design-system.md`): read one long topic for 20–30 minutes on a phone and a desktop; try browser zoom and the phone's large-text setting; ideally include an older reader and someone with reduced vision.
- [ ] Search with your own phrasing; note any query that does not find what you expected.
