# Phase 6B: Mary, Saints & Martyrs — plan

Status: **approved and Release 1 implemented (2026-11-29), pending the qualified reviews in §7.5.** Implementation record: `docs/evidence/saints.md`. Deviations from this plan are listed in §13.

Mission: help people meet men, women and children whose lives were transformed by Jesus Christ, and see that
holiness is possible at any age and in any circumstance. Young people get particular attention.

---

## 1. Existing content audit

### 1.1 The category today

`mary-and-the-saints` ("Mary and the Saints") is in the Discover pillar at `/category/mary-and-the-saints`. It has
7 topics, all with recordings:

| Topic | Question | Recordings | Notes |
|---|---|---|---|
| who-is-mary | Who is Mary? | 6 | Overview of Marian doctrine; mentions the Assumption |
| why-honor-mary | Do Catholics worship Mary? | 4 | Worship versus veneration (latria and dulia) |
| mother-of-god | Why is Mary called the Mother of God? | 1 | Ephesus, Theotokos |
| immaculate-conception | What is the Immaculate Conception? | 2 | Dogma of 1854 |
| what-is-a-saint | What is a saint? | 2 | 271 words. Covers holy ones, canonization (CCC 828) and the communion of saints (CCC 946–959). Does **not** explain Servant of God, Venerable, Blessed or Saint, the process, martyrdom, or Doctors. |
| praying-to-saints | Why do Catholics pray to saints? | 3 | Intercession, communion of saints |
| statues-and-images | Do Catholics worship statues? | 2 | Images and veneration |

### 1.2 Related content elsewhere (to reuse, not duplicate)

- **Prayer:** hail-mary, the-rosary (with the USCCB Rosary page and guided recordings), basic-catholic-prayers
  (Angelus).
- **Common Questions** (objections and debates): Mary and the saints, including perpetual virginity, intercession
  ("praying directly to God"), the Assumption and the Immaculate Conception.
- **History:** who-are-the-church-fathers, fathers-on-the-eucharist, early-church, council-of-nicaea.
  - These quote Ignatius of Antioch, Polycarp, Justin Martyr, Irenaeus, Augustine, Athanasius and others.
  - The Fathers appear only as **sources**, not as people with their own stories.
- **Church year:** liturgical-year (solemnities, feasts and memorials), plus a Catholic Central recording on popular
  feast days.
- **Faith & Life** and **Journey to Catholicism:** themes that saints can illustrate (vocation, grief, illness,
  forgiveness, loneliness, doubt, family), linked only through `related`.

### 1.3 Individual saints and martyrs

**No saint has a profile today.** Saints appear only inside other topics:
- **Quoted or cited as sources:** Augustine (14 topic files), Aquinas (8), Ignatius of Antioch (8), John Paul II (12,
  as Pope), Irenaeus (6), Perpetua (4), Justin Martyr (4), Francis de Sales (4), Athanasius (3), Polycarp (2), Jerome
  (2), Thérèse (2), Teresa of Ávila (2), John of the Cross (2).
- **Mentioned once:** Stephen, Ambrose, Gregory the Great, Francis of Assisi, Ignatius of Loyola, Teresa of Calcutta,
  Newman.
- **Not mentioned anywhere:** every young saint and martyr on the research list, and the martyrs of Japan, Korea,
  Vietnam, Uganda, Mexico and the 20th century.

### 1.4 Missing foundational teachings

| Teaching | Today | Gap |
|---|---|---|
| What a saint is | what-is-a-saint | Expand it |
| Universal call to holiness | One sentence in what-is-a-saint | Expand within what-is-a-saint (Lumen Gentium ch. 5; *Gaudete et Exsultate*) |
| Communion of saints | what-is-a-saint, praying-to-saints | Covered |
| Why Catholics honor saints; intercession | praying-to-saints, why-honor-mary | Covered |
| Worship versus veneration | why-honor-mary, statues-and-images | Covered |
| What martyrdom means; why the Church honors martyrs | None | **New topic** |
| Canonization process and titles (Servant of God, Venerable, Blessed, Saint) | One CCC 828 line | **New topic** |
| What a Doctor of the Church is | None | **New topic** |
| Marian apparitions and private revelation (Guadalupe, Lourdes, Fátima) | divine-revelation mentions private revelation | **New topic** (Batch 3) |

---

## 2. Proposed structure

### 2.1 The category

- **Keep the slug** `mary-and-the-saints`, so every URL, bookmark and back link survives.
- **Rename the title** to "Mary, Saints & Martyrs", and update the description.
- **No new navigation tab:** it stays in Discover, where it is now.

**On the category page, collections appear as sections, in this order:**

1. **Young Saints & Martyrs** (featured, first, in the highlighted card style used for Spiritual Warfare).
2. The Blessed Virgin Mary.
3. Understanding the Saints.
4. Christian Martyrs.
5. Doctors of the Church.
6. Saints Throughout History.
7. Modern Saints.

Young Saints & Martyrs comes first because you asked for prominent placement. The foundational teaching sits right
after Mary, so a newcomer meets "What is a saint?" early.

### 2.2 Architecture: the simplest fit with what exists

The app already has two examples of this pattern:
- Spiritual Warfare's `warfareGroups` (titled sections that list topic slugs).
- Faith & Life's `lifeGroups`.

**Profiles are topics.**
- Each saint is an ordinary `Topic` in the `mary-and-the-saints` category, at `/topic/<slug>` (for example
  `/topic/st-carlo-acutis`).
- They automatically get search, Saved, `related` links, Watch & Learn, citations, the build-time checks, and the
  existing page layout.

**One new optional field on `Topic`:**

```ts
profile?: {
  status: "Saint" | "Blessed" | "Venerable" | "Servant of God";
  born?: string;            // "1991"; "c. 1654"; omitted if unknown
  died: string;             // "2006"; "c. 304"
  ageAtDeath?: string;      // "15"; "about 13 (traditional)"; omitted if unknown
  region: string;           // "Italy (born in London)"
  era: string;              // "Early Church", "Middle Ages", "Modern"
  vocation: string;         // "Student", "Catechist", "Priest", "Married layperson"
  martyr?: boolean;
  doctor?: boolean;         // Doctor of the Church
  feast?: string;           // "October 12"
  canonized?: string;       // "2025, by Pope Leo XIV"
  history?: string;         // One sentence separating documented history from tradition
};
```

The topic page shows these as a short fact panel at the top. This adds a few lines to the existing page; it is not a
new component library.

**Collections live in one new content file, `content/saints.ts`:**
- Each collection lists profile slugs, in the shape `{ id, title, intro, slugs }`.
- A profile can appear in several collections without duplicating content. For example, St. Thérèse appears in
  Young Saints (her vocation began at 15), Doctors and Modern Saints.
- The category page renders these sections for this one category, as Spiritual Warfare does.

**Build checks** (in `content/index.ts`, as for guides):
- Every collection slug must exist.
- Every profile needs status, died, region, era, vocation and history.
- Every profile must appear in at least one collection.
- A topic marked `doctor: true` must be on the list of 38 Doctors.

**Search:**
- Profiles are indexed like topics: name, `alsoKnownAs` (for example "Chiara Luce", "Little Flower"), keywords,
  summary.
- New search regression cases, for example "teen saint", "young martyr", "saint who used computers", "patron of
  students".

**Faith & Life and Journey links:** add `related` slugs only. No new mechanism.

**Ruled out:** a database, CMS, new dependency, paid API, interactive features (quizzes, saint-of-the-day widgets,
filters), and images in the first release (see §6).

### 2.3 Coverage accounting

- **Baseline:** the 198-topic curriculum is frozen in `docs/evidence/curriculum-baseline.json`. All multimedia
  percentages toward the 90% target use that list only.
- **Profiles** are reported separately: the number published, and how many have Watch & Learn recordings.
- **New foundational topics** (martyrdom, canonization, Doctors, apparitions) are reported as "added in 6B". They do
  not change the 198 baseline.
- **Scripts that count all topics** (`counts`, `cov.mjs`, `scripts/curriculum.mjs`) will read the baseline file or
  skip topics that have `profile`.

---

## 3. Profile content

Each profile follows the requested structure. It is written as a story, in short sections:

1. **Who they were:** the opening summary (2–3 sentences), plus the fact panel.
2. **Their story:** time, place and circumstances; their relationship with Christ; key events. Historically documented
   details and traditional accounts are labelled separately ("Early records tell us…", "A later tradition says…").
3. **Why the Church honors them:** the formal status and its date, and what the Church recognized.
4. **What we can learn today:** one or two concrete connections to school, friendships, technology, family, work,
   illness, grief, courage, forgiveness, doubt, purpose, service or prayer.
5. **In their own words:** only quotations authenticated against a primary source (§5.3); otherwise left out.
6. **Feast day and patronage:** patronage only where officially declared or long established.
7. **Scripture and Church teaching:** paraphrased Scripture (never NABRE wording), CCC links, and the canonization
   homily or document.
8. **Read more and Watch & Learn:** the existing resource registry and verification levels.
9. **Related topics:** links into the curriculum, Faith & Life and the Journey.

**Length:** 500–900 words for each profile, matching current topics. Written for adults and readable by teenagers.

---

## 4. Recommended initial release (Release 1): 24 profiles and 3 foundational topics

### 4.1 Foundational topics (Batch 0)

| Slug (proposed) | Question | Main sources |
|---|---|---|
| what-is-a-saint (expand) | What is a saint? Adds the universal call to holiness | CCC 828, 946–962, 2013; Lumen Gentium 39–42; *Gaudete et Exsultate* 1–34 |
| canonization | How does someone become a saint? Covers Servant of God, Venerable, Blessed and Saint, and the process | Dicastery for the Causes of Saints; *Divinus Perfectionis Magister* (1983); *Maiorem hac dilectionem* (2017, offering of life); CCC 828 |
| martyrdom | What is a martyr, and why does the Church honor martyrs? | CCC 2473–2474; Lumen Gentium 42; *Acts of the Martyrs* (primary); Matthew 5:10–12, Acts 7 |
| doctors-of-the-church | What is a Doctor of the Church? | Dicastery definition (eminent teaching, holiness, papal declaration); the 38 Doctors, including Irenaeus (2022) and Newman (2025) |

The Young Saints collection opens with a short, age-appropriate introduction:
- Holiness is mostly lived in ordinary days.
- Most young saints were not martyrs.
- No one should stay in danger to prove their faith; children in danger should tell a trusted adult.

### 4.2 Release 1 profiles

Status key:
- **"Verified 2026-11-29"**: checked this session against current news or Church sources (recent changes).
- **"Established"**: long-standing canonizations from standard references. Each must be re-confirmed against the
  Dicastery or Vatican page before publication.

**Young Saints & Martyrs** (12 entries: 8 not martyrs, 4 martyrs):

| Profile | Status | Dates; age at death | Region | Vocation | Martyr | Feast | Also in | Why included |
|---|---|---|---|---|---|---|---|---|
| St. Carlo Acutis | Saint; canonized 7 Sep 2025, Leo XIV. Verified 2026-11-29 | 1991–2006; 15 | Italy (born London) | Student | No | Oct 12 | Modern | School, technology (Eucharistic miracles website), friendship, illness (leukemia) |
| St. Dominic Savio | Saint; canonized 1954, Pius XII. Established | 1842–1857; 14 | Italy (Piedmont) | Student at Don Bosco's Oratory | No | May 6 | History | School, friendships, peacemaking; a confessor-saint, not a martyr |
| Sts. Francisco and Jacinta Marto (one profile) | Saints; canonized 13 May 2017, Francis. Established | Francisco 1908–1919, 10; Jacinta 1910–1920, 9 | Portugal | Children (shepherds) | No | Feb 20 | Modern; Mary | Prayer, illness (the 1918–20 influenza pandemic), care for others. Fátima as approved private revelation |
| Bl. Chiara "Luce" Badano | **Blessed** (beatified 2010). Verified 2026-11-29: no canonization found | 1971–1990; 18 | Italy | Student; Focolare member | No | Oct 29 | Modern | Illness (bone cancer), friendship, sport, joy in suffering, without romanticizing it |
| St. Stanislaus Kostka | Saint; canonized 1726. Established | 1550–1568; 17 | Poland, Austria, Rome | Jesuit novice | No | Nov 13 | History | Family conflict, perseverance, discernment |
| St. José Sánchez del Río | Saint; canonized 2016, Francis. Established | 1913–1928; 14 | Mexico | Student | Yes | Feb 10 | Martyrs | Courage, fidelity. Told without violence (§7) |
| St. Pedro Calungsod | Saint; canonized 2012, Benedict XVI. Established | c. 1654–1672; about 17 | Philippines; Guam | Lay catechist | Yes | Apr 2 | Martyrs | Service, mission, a young lay catechist |
| Uganda Martyrs: St. Charles Lwanga, St. Kizito and Companions | Saints; canonized 1964, Paul VI. Established | 1885–1887; Kizito about 13–14 | Uganda | Royal pages and catechists | Yes | Jun 3 | Martyrs | Friendship, protecting the younger ones. Needs the §7 safeguarding approach |
| Korean Martyrs: St. Andrew Kim Tae-gŏn, St. Peter Yu Tae-chol and Companions | Saints; canonized 1984, John Paul II, in Seoul. Established | 1839–1867; Peter Yu 13; Andrew Kim 25 | Korea | Lay faithful; first Korean priest | Yes | Sep 20 | Martyrs | A Church founded and sustained by laypeople; family faith |
| St. Thérèse of Lisieux (youth journey) | Saint (1925); Doctor (1997). Established | 1873–1897; 24 | France | Carmelite nun (entered at 15) | No | Oct 1 | Doctors; Modern | Prayer, family, grief (her mother died when she was 4), "little way" |
| St. Pier Giorgio Frassati (youth journey) | Saint; canonized 7 Sep 2025, Leo XIV. Verified 2026-11-29 | 1901–1925; 24 | Italy | University student; layman | No | Jul 4 | Modern | Friendship, service of the poor, sport, purpose |
| St. Bernadette Soubirous (youth journey) | Saint; canonized 1933. Established | 1844–1879; 35 (visions at 14) | France | Visionary, then religious sister | No | Apr 16 | Mary; History | Poverty, illness, humility. Lourdes as approved private revelation |

**Christian Martyrs:** the four martyr entries above, plus:

| Profile | Status | Dates | Region | Vocation | Feast | Notes |
|---|---|---|---|---|---|---|
| St. Stephen | Saint (pre-congregation). Established | d. c. 34–36 | Jerusalem | Deacon | Dec 26 | Documented in Acts 6–7; forgave his killers |
| St. Polycarp | Saint (pre-congregation). Established | c. 69–155/156 | Smyrna (Turkey) | Bishop | Feb 23 | *Martyrdom of Polycarp* (contemporary account) |
| Sts. Perpetua and Felicity | Saints (pre-congregation). Established | d. 203 | Carthage (Tunisia) | Young mother; enslaved woman | Mar 7 | The *Passion* includes Perpetua's own prison diary |
| Sts. Thomas More and John Fisher (one profile) | Saints; canonized 1935, Pius XI. Established | d. 1535 | England | Married lawyer and statesman; bishop | Jun 22 | Conscience. Comparative material applies (the English Reformation) |
| St. Paul Miki and Companions | Saints; canonized 1862, Pius IX. Established | d. 1597 | Japan | Jesuit seminarian; laymen; boys among them | Feb 6 | The 26 Martyrs of Nagasaki, including boys aged about 12–13 (to verify per person) |
| St. Maximilian Kolbe | Saint; canonized 1982 as a martyr, John Paul II. Established | 1894–1941 | Poland; Japan | Franciscan priest | Aug 14 | Gave his life for another prisoner. Holocaust context |

**Doctors of the Church** (Release 1):

| Profile | Doctor since | Feast | Why first |
|---|---|---|---|
| St. Augustine | 1298 | Aug 28 | Conversion, doubt, friendship. Already the most-cited saint in the app |
| St. Thomas Aquinas | 1567 | Jan 28 | Faith and reason. Most-cited theologian |
| St. Teresa of Ávila | 1970 (first woman Doctor, with Catherine) | Oct 15 | Prayer |
| St. Catherine of Siena | 1970 | Apr 29 | A laywoman (Dominican tertiary) who counselled popes |
| St. Thérèse | 1997 | Oct 1 | Cross-listed |

**Saints Throughout History** and **Modern Saints** (Release 1):

| Profile | Status | Dates | Collection | Notes |
|---|---|---|---|---|
| St. Francis of Assisi | Saint; canonized 1228. **Not a Doctor** | 1181/82–1226 | History | Poverty, creation, peace. Flag the common misattributions (§5.3) |
| St. Teresa of Calcutta | Saint; canonized 2016, Francis. **Not a Doctor** | 1910–1997 | Modern | Service, spiritual darkness. Strict rights on quotations and images (§6) |

Cross-listing fills History and Modern: Dominic Savio, Stanislaus, Bernadette and the Doctors in History; Carlo,
Frassati, Chiara, Francisco and Jacinta, Kolbe and Thérèse in Modern.

**Release 1 total:** 24 people across **22 profile pages**. Three profiles cover pairs (Francisco and Jacinta; More
and Fisher; Perpetua and Felicity), and two cover groups (the Uganda and Korean martyrs).

**Representation:**
- **Places:** Africa (Uganda, Tunisia), Asia (Korea, Japan, the Philippines), Europe, Latin America (Mexico), the
  Middle East (Jerusalem, Smyrna), Oceania (Guam).
- **Periods:** the 1st to the 21st century.
- **Girls and women:** Jacinta, Chiara, Bernadette, Thérèse, Perpetua, Felicity, Teresa of Ávila, Catherine, Teresa
  of Calcutta.
- **Vocations:** students, children, laypeople, married people, a catechist, religious, priests and bishops.

### 4.3 Later batches (research inventory; not in Release 1)

| Batch | Profiles | Gate |
|---|---|---|
| 2: Martyrs and Fathers | St. Peter and St. Paul (reusing peter-the-rock); St. Ignatius of Antioch; St. Justin Martyr; St. Lawrence; St. Andrew Dũng-Lạc and Companions; Bl. Miguel Pro (**Blessed**: no canonization found, verified 2026-11-29); St. Teresa Benedicta of the Cross; St. Óscar Romero; St. Peter To Rot (canonized 19 Oct 2025) | Comparative and political-context review (Romero, Stein, Reformation-era) |
| 2: Young (tradition-heavy) | St. Agnes; St. Tarcisius; St. Pancras; St. Eulalia of Mérida | Each needs a clear "what tradition tells" frame (§7.2) |
| 2: Young (needs safeguarding sign-off first) | **St. Maria Goretti** | Written with a safeguarding professional and a priest before publication (§7.3) |
| 3: Doctors and history | Sts. Jerome, Ambrose, Gregory the Great, Athanasius, John Chrysostom, Anthony of Padua (Doctor, 1946), John of the Cross, Francis de Sales, John Henry Newman (Doctor, 1 Nov 2025; verified); St. Benedict, St. Ignatius of Loyola, St. John Bosco (none of them Doctors) | Theologian review |
| 3: Modern | St. Pio of Pietrelcina; St. John Paul II; Sts. Louis and Zélie Martin (married couple; canonized 2015); St. Kateri Tekakwitha (1656–1680, 24; canonized 2012) | Indigenous and colonial history review for Kateri |
| 3: Mary | Marian apparitions topic (Guadalupe, Lourdes, Fátima) | Theologian (CCC 67; 2024 DDF norms on supernatural phenomena) |
| Later: further young candidates (status to verify) | Bl. Imelda Lambertini (11; Eucharistic tradition); Ven. Antonietta Meo (6; illness); St. Nunzio Sulprizio (19; worker, illness); St. Aloysius Gonzaga (23); Bl. Marcel Callo (23; young worker); Bl. Isidore Bakanja (Congo; martyr) | Each verified first. **Not recommended without specialist review:** Bl. Laura Vicuña (offered her life amid her mother's abusive situation), Bl. Karolina Kózka and Bl. Albertina Berkenbrock (assault-related martyrdoms). They conflict directly with §7's "never stay in danger" principle unless handled by safeguarding professionals. |

---

## 5. Sources

### 5.1 By tier

1. **Vatican:**
   - Canonization homilies and decrees on vatican.va. Examples: Carlo and Pier Giorgio (2025); José (2016);
     Francisco and Jacinta (2017); Pedro Calungsod (2012); Kolbe (1982); the Korean martyrs (1984, Seoul); the
     Ugandan martyrs (1964); Teresa of Calcutta (2016).
   - Apostolic letters: *Divini amoris scientia* (Thérèse, 1997); the 2000 letter naming More patron of statesmen.
   - Benedict XVI's general audiences (2007–2011) on the Fathers and Doctors: one per saint, covering Ignatius,
     Justin, Augustine, Jerome, Ambrose, Gregory, Athanasius, Chrysostom, Aquinas, Catherine, Teresa, John of the
     Cross, Francis de Sales, Thérèse and others. These are an excellent authoritative, accessible source.
   - The Dicastery for the Causes of Saints (causesanti.va) for status and process.
2. **USCCB:** liturgical calendar (U.S. feast days and memorials); saints resources where they exist.
3. **Dioceses, shrines and religious orders:**
   - Salesians (Dominic Savio); Jesuits (Stanislaus, Paul Miki); Carmelites (Thérèse, Teresa, John of the Cross).
   - Dominicans (Aquinas, Catherine); Franciscans (Francis, Anthony; the Conventual Franciscans for Kolbe).
   - The Sanctuary of Fátima; the Sanctuary of Lourdes; the Archdiocese of Cebu (Calungsod).
   - The Namugongo Martyrs Shrine; the Catholic Bishops' Conference of Korea.
   - The official Acutis and Frassati causes and associations; the Fondazione Chiara Badano.
4. **Primary writings (public-domain translations, linked; never rehosted):**
   - *Martyrdom of Polycarp*; *Passion of Perpetua and Felicity*; Ignatius's seven letters; Justin's *Apologies*
     (Ante-Nicene Fathers translations).
   - Augustine's *Confessions*; Aquinas's *Summa* (English Dominican translation, 1920); Teresa's *Life* (Lewis);
     Catherine's *Dialogue* (Thorold).
   - Thérèse's *Story of a Soul* (Taylor, 1912; the ICS Clarke translation is copyrighted); More's prison letters;
     Don Bosco's *Life of Dominic Savio* (1859).
5. **Reputable historians and publishers:**
   - Franciscan Media (Saint of the Day); Catholic Answers; Ignatius Press and other authorized biographers.
   - Scholarly works for historicity questions (Agnes, Tarcisius, Lawrence).
   - The 1913 *Catholic Encyclopedia* is public domain but dated; use it only with a note.

### 5.2 Documented history versus tradition

Each profile's `history` line and its "Their story" section say which is which. For example:
- **St. Lawrence:** his martyrdom in 258 is documented. The gridiron is an early tradition (Ambrose); many historians
  think he was beheaded under Valerian's edict.
- **St. Agnes:** her martyrdom in Rome around 304 and her youth are attested by Ambrose and Pope Damasus. Later
  details, such as specific miracles, are legendary.
- **St. Tarcisius:** known from Pope Damasus's 4th-century epitaph. His age ("a boy") and the Eucharist story come
  from a later tradition and a 19th-century novel. Present him with care.
- **Sts. Pancras and Eulalia:** their martyrdoms are attested early. Their ages and narrative details come from later
  *Passiones* and Prudentius's poem.
- **Apparitions (Guadalupe, Lourdes, Fátima):** approved private revelations, which Catholics are not required to
  believe (CCC 67). Say so every time.
- **Ages:** estimated where the birth year is uncertain (Calungsod "about 17", Kizito "about 13–14").
- **Don Bosco's *Life of Dominic Savio*:** a 19th-century work by his teacher; edifying in style.

### 5.3 Quotations

- **Rule:** a quotation appears only if it is traced to a primary source (a writing, letter or contemporary account)
  and cited. Words reported by others are labelled "reported".
  - **Authenticated:** Ignatius, *Letter to the Romans* 4; Polycarp's "Eighty-six years I have served him"
    (*Martyrdom of Polycarp* 9); Augustine, *Confessions* 1.1; Thérèse, *Story of a Soul*.
  - **Documented:** Frassati's "Verso l'alto" (written on a photograph).
  - **Reported by witnesses:** Kolbe's offer.
- **Never use these common misattributions:**
  - "Preach the Gospel at all times; when necessary use words" (not found in Francis's writings).
  - The "Peace Prayer" ("Make me an instrument of your peace"; first published in 1912).
  - Many internet quotations of Teresa of Calcutta and Teresa of Ávila.
  - Popular Carlo Acutis sayings, unless traced to the cause's documents or to his mother's published testimony,
    labelled "reported".
- **Copyright:** modern writings (Kolbe, Stein, Romero, Teresa of Calcutta, John Paul II, the Fátima memoirs) are
  copyrighted. Use short quotations with citation only, under the contemporary-quotation policy in P0-3 of the release
  readiness record.

---

## 6. Artwork and photographs

**Recommendation for Release 1: no images.** It ships text-first, using the existing typography and card design. This
avoids rights risk and page weight, and needs no new image handling.

**Facts that shape a later decision:**

| Material | Rights position | Requirement before use |
|---|---|---|
| Paintings and icons by artists who died long ago (Fra Angelico, Zurbarán, Giotto) | The work is public domain, but photographs of it may carry rights outside the U.S. Wikimedia Commons marks faithful reproductions "PD-Art". | Check each file page's licence and source; record it in the permissions inventory. Only Commons files marked PD-Art or PD-old. |
| Modern devotional art (holy cards, contemporary icons) | Usually copyrighted | Written permission |
| 20th–21st-century photographs (Carlo Acutis, Frassati, Badano, Kolbe, Romero, Teresa of Calcutta, the Marto children) | Copyrighted. Families, associations and photographers often hold rights. The Missionaries of Charity strictly control Mother Teresa's name and images. | Written permission from the rights holder; otherwise none |
| Shrine and diocesan photographs | Copyright of the shrine or photographer | Written permission |

If images are approved later:
- Use the built-in Next.js image handling; no new dependency.
- Write alt text for every image.
- Limit each profile to one image.
- Add a column to the permissions inventory.

---

## 7. Safeguarding and pastoral requirements

### 7.1 Rules for every young saint and martyr profile

- Use age-appropriate language. **Never describe violence graphically:** no torture, no methods of execution, no
  injuries. Say "was killed for his faith" or "gave his life", not how.
- **Never romanticize death or suffering.** Emphasize love, courage, forgiveness, friendship, human dignity and
  fidelity to Christ.
- **Every young martyr profile** carries a short note in a support-line style. Its substance:
  - God never wants a child to stay where they are being hurt.
  - Telling a trusted adult is right and good.
  - The saints' courage was about loving Christ, not about enduring abuse.
- The Young Saints introduction says most young saints were not martyrs. **Ordinary holiness leads the collection:**
  school, friends, family, prayer, technology, illness, service.
- **Illness profiles** (Carlo, Chiara, Francisco and Jacinta, Bernadette): present suffering honestly, without
  suggesting illness is sent as a reward or that children should seek it.
- **Grief:** link to existing grief topics with their support lines.
- **Search safety:** add regression cases so that queries like "child martyr" or "saint who was abused" behave
  safely.
  - The existing crisis notice must still trigger for real disclosures.
  - The open safety blocker (P0-8) must be fixed first and not made worse.

### 7.2 Tradition-heavy young martyrs (Agnes, Tarcisius, Pancras, Eulalia)

- Use a "what early Christians remembered" frame. Give historical claims only where attested.
- Leave out legendary violent details entirely.
- Leave out the brothel episode in Agnes's legend.

### 7.3 St. Maria Goretti: particular care (Batch 2, gated)

- **Written with**, and signed off by, a safeguarding professional and a priest before publication.
- **Centre her story** on her faith, family, and **her forgiveness of Alessandro Serenelli**, and his later
  conversion.
- **State plainly:**
  - A survivor's dignity, purity and holiness never depend on resisting an assault, or on how anyone responded.
  - The sin belongs to the attacker alone.
  - Survivors are never at fault.
- Use no "purity" framing that implies otherwise. Use no descriptions of the attack.
- Link to the abuse support guidance and reporting information in the existing crisis notice.
- **Uganda Martyrs:** the king's sexual demands on the pages are part of the history. Apply the same principles:
  describe it only as "they refused to take part in wrongdoing the king demanded". The young pages were protecting
  each other.

### 7.4 Other sensitivities

| Topic | Approach |
|---|---|
| Holocaust (Kolbe, Teresa Benedicta of the Cross) | Respect Jewish memory. Edith Stein was killed as a Jew; use the Church's own statements (John Paul II's 1998 homily). Review by someone experienced in Catholic–Jewish relations. |
| Reformation-era martyrs (More, Fisher; English martyrs) | Comparative-material standard: fair to Protestants; no polemic. |
| Persecution contexts (Japan, Korea, Vietnam, Mexico, El Salvador, Uganda) | Describe governments and events historically, never whole peoples. Political context for Romero and the Cristeros needs a historian's review. |
| Apparitions | Private revelation; not required belief. |
| Miracles | Say only what the Church recognized (the approved miracle for beatification or canonization, as stated in the decree). Invent nothing. |

### 7.5 Reviews required

| Reviewer | Scope |
|---|---|
| Safeguarding professional | All young martyr profiles, Goretti, the Uganda Martyrs, the Young Saints introduction and safety note, search cases |
| Priest or pastoral reviewer | Illness, suffering and grief profiles; Goretti; martyrdom topic |
| Theologian or catechist | Foundational topics (canonization, martyrdom, Doctors); Doctors' profiles; apparitions |
| Church historian | Tradition-heavy martyrs; More and Fisher; Romero; the Cristeros; Japan, Korea and Vietnam |
| Catholic–Jewish relations | Teresa Benedicta of the Cross; Kolbe |
| Permissions | Any image; quotations from modern copyrighted works |

---

## 8. Multimedia availability (survey; nothing added)

Found by YouTube search listing only. **None verified yet**; each needs the usual Level 1 metadata check, and Level 2
review where the subject is sensitive.

| Profile | Candidates from established publishers | Notes |
|---|---|---|
| Carlo Acutis | EWTN documentary "I Am With You" (58:01); Ascension (5:44); FOCUS (10:32) | Good |
| Pier Giorgio Frassati | Ascension animated short (2:54; made when he was Blessed); FOCUS (9:39) | Good. The Ascension title says "Bl."; the note must give his current status |
| José Sánchez del Río | Diocese of Trenton, "Young Saints" series (6:25) | **Safeguarding review** for violence before use. The Trenton series may cover other young saints too: research it |
| Pedro Calungsod | Rome Reports (2:03) | News report from his canonization |
| Korean martyrs | Rome Reports (2:41) | |
| Maximilian Kolbe | EWTN News (5:59); Marian Fathers / EWTN "Living Divine Mercy" (27:48) | Holocaust review |
| Thérèse | Ascension, "little way" (9:38); Marian Fathers | Good |
| Canonization topic | Ascension, Fr. Mike (already in the registry on what-is-a-saint); EWTN News (6:42) | Reuse plus one |
| Mary | Ascension, "What Catholics Actually Believe About Mary" with Fr. Gregory Pine (14:09; new) | For who-is-mary |
| Maria Goretti | EWTN (9:54) | **Held by default** (§7.3) |
| Chiara Badano; Dominic Savio; Francisco and Jacinta; Uganda Martyrs; Perpetua and Felicity; Kateri | Mostly anonymous channels | **Gaps.** Research the Salesian, Focolare, Fátima Shrine and Namugongo Shrine channels before accepting a gap |
| Doctors | Benedict XVI's audiences (text); Word on Fire and Thomistic Institute (Aquinas, Augustine) | Many existing registry recordings can be reused |

**Expected profile coverage at Release 1:** about 60–70% of profiles with at least one recording. This is reported
separately, never in the 198-topic figure.

---

## 9. Proposed file changes (after approval)

| File | Change |
|---|---|
| `content/types.ts` | Optional `profile` field on `Topic` (§2.2) |
| `content/saints.ts` (new) | Collections: `{ id, title, intro, slugs }[]` |
| `content/topics/saints.ts` (new) | Profile topics, so the existing Mary file stays small; exported through `content/topics/index.ts` |
| `content/topics/mary-and-saints.ts` | Expand what-is-a-saint; add canonization, martyrdom, doctors-of-the-church |
| `content/categories.ts` | Title "Mary, Saints & Martyrs"; new description; same slug |
| `content/index.ts` | Profile and collection validation (§2.2) |
| `app/category/[slug]/page.tsx` | Render collection sections for `mary-and-the-saints`, with the featured Young Saints card (the Spiritual Warfare pattern) |
| `app/topic/[slug]/page.tsx` | Fact panel when `topic.profile` exists |
| `content/resources.ts` | New recordings and reading after verification |
| `content/topics/*` (Faith & Life, Journey, prayer, history) | `related` links only |
| Search and safety regression suites; `scripts/curriculum.mjs`; coverage scripts | New cases; baseline-aware counting |
| Docs | Permissions inventory (sources, quotations); evidence; review checklist; release readiness; content log |

No changes to URLs, navigation, the search engine, citations machinery or dependencies.

---

## 10. Implementation batches

| Batch | Contents | Output | Approval gate |
|---|---|---|---|
| **0** | Architecture (field, collections file, validation, category sections, fact panel); category rename; 3 new foundational topics and the expanded what-is-a-saint | No profiles yet | Owner review of the structure on screen |
| **1A** | Young Saints & Martyrs: 12 entries (11 profile pages) | Featured collection live | Safeguarding sign-off on martyr profiles before public release |
| **1B** | Martyrs (6 more) and Doctors (4 more), plus Francis and Teresa of Calcutta | Release 1 complete (22 pages) | Theologian and historian spot-checks |
| **2** | Martyrs and Fathers; tradition-heavy young martyrs; Goretti (gated) | | §7 reviews |
| **3** | Further Doctors, history and modern saints; Marian apparitions | | Theologian |

Each batch:
- Runs the full regression (topics, links, citations, search, safety, axe, held-recordings test).
- Updates the evidence docs.
- Stops for approval.

---

## 11. Impact on size and search

| Measure | Today | After Release 1 (estimate) |
|---|---|---|
| Static pages | 236 | ~261 (+22 profiles, +3 topics) |
| Topics in content (all) | 198 | ~223. The **baseline stays at 198** |
| Topic page HTML | ~65–130 KB each | Similar per profile |
| Search payload (`/search`) | ~1.23 MB raw, ~330 KB gzip, 1,045 entries | +~30–60 KB raw (+3–5%) |
| Client JavaScript | Unchanged | Unchanged (server-rendered; no new client code beyond the existing card components) |
| Build time | ~2 s page generation | Negligible change |

**Search risks:**
- Saint names could outrank doctrinal topics for short queries (for example "Mary", "Augustine", "Rosary").
- Mitigations:
  - Profiles get normal topic weight, but not the doctrinal topics' keywords.
  - The existing 303 regression cases must still pass.
  - New cases check, for example, that "Mary" still returns who-is-mary first and "saints" returns what-is-a-saint
    first.

---

## 12. Open decisions for the owner

1. **Category title:** "Mary, Saints & Martyrs" (recommended), with the slug kept.
2. **Release 1 scope:** 22 profile pages and 3 foundational topics (recommended), or start with Batch 1A only.
3. **Goretti:** gated to Batch 2 with safeguarding co-authorship (recommended), or included in 1A after review.
4. **Images:** none in Release 1 (recommended).
5. **Profiles of Blesseds** (Chiara Badano, and later Miguel Pro): include them, clearly labelled "Blessed"
   (recommended), or limit the collections to canonized saints.
6. **Combined profiles** (Francisco and Jacinta; More and Fisher; Perpetua and Felicity; the martyr groups):
   recommended, or separate pages.

---

## 13. Implementation notes and deviations (Release 1, 2026-11-29)

1. **Counts:** the plan's headline "22 profile pages covering 24 people" was an arithmetic error. Its own approved tables list **24 pages**: 12 Young, 6 more martyrs, 4 more Doctors, Francis and Teresa of Calcutta. Those pages give **29 named people** their own section or page. All 24 were built; nothing was added beyond the tables.
2. **Profile field:** a single `lived` field replaces `born` and `died`, and `doctor` holds the year. Added fields:
   - `honored`: how the Church recognized them;
   - `lessons`: shown openly, not under "Learn more";
   - `words`: authenticated quotations only;
   - `people`: a section and anchor for each person in a shared profile;
   - `young`: membership of Young Saints & Martyrs, which build validation checks.
3. **Fact panel position:** it is placed after the short answer, not at the very top, so the answer stays above the fold on phones. The young-reader note sits between them on young martyrs' pages.
4. **Feast days follow the Dicastery** where it differs from §4.2:
   - José: February 10, the day of his death; the Dicastery lists November 20. Both are stated.
   - Stanislaus: August 15; the Jesuits keep November 13.
   - Francisco and Jacinta: April 4 and February 20.
   - Dominic Savio: May 6, with March 9 noted.
5. **Search:**
   - Each person in a shared profile, and each collection, has a search entry.
   - One existing topic gained an alternative name (*papal infallibility*: "Infallible papal teaching") to keep an existing regression passing.
   - One existing expectation was updated, because a dedicated topic now answers it: "canonization" now expects the canonization topic instead of what-is-a-saint.
   - No search engine code changed.
6. **Size:** search data grew by about 12%, not the estimated 3–5%. Profile texts run 500–900 words, as planned, and 68 new sources and recordings are indexed. The estimate was too low.
7. **Multimedia:**
   - Profile coverage is 50%, not the expected 60–70%.
   - Every recording whose subject is a martyrdom is held for qualified review rather than published at Level 1, under the stricter rule for death and suffering and the young-martyr safeguarding rules.
8. **Safeguarding edits made on review:** listed in `docs/evidence/saints.md` §5 (Kizito, Pedro Calungsod, Chiara Badano, Teresa of Ávila's childhood).
9. **Focused checks:** the Phase 6B regression suite runs with the other regression suites (877 checks). Profile and collection rules are also enforced by build validation in `content/index.ts`, so a broken rule fails `next build`. No new unit-test file was added: `npm test` cannot load the content modules without the loader the regression suites use.
