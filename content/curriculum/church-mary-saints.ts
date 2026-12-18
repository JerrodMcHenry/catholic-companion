import type { StudiesSubject } from "../studies";

// Subject 11: Church, Mary and the Saints (batch E4). Builds on Subject 6 (Magisterium and infallibility) and
// Subject 8 (Vatican I and II), which this subject does not repeat.
export const churchMarySaints: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "What the Church is, according to Vatican II and the tradition before it; the ministry of Peter and the college of bishops; Mary in the mystery of Christ and the Church; and the communion of saints. These are among the doctrines that most divide Catholics from other Christians, so each lesson sets out the Catholic teaching precisely and lets Orthodox, Anglican and Protestant sources speak for themselves.",
  prerequisites:
    "Subject 6's “Apostolic Succession and Infallibility”; Subject 8's lessons on the Vatican councils; Subject 9's lesson on the hypostatic union, for the title Mother of God.",
  modules: [
    {
      id: "ecclesiology",
      title: "The Mystery of the Church",
      level: "intermediate",
      description: "The Church as mystery, sacrament and Body of Christ; the People of God and communion; and the four marks.",
      lessons: [
        {
          slug: "the-church-as-mystery",
          title: "The Church as Mystery and Body of Christ",
          level: "intermediate",
          intro:
            "Vatican II began its teaching on the Church not with its structures but with its mystery: the Church is “in Christ like a sacrament,” a sign and instrument of union with God and of the unity of the human race. Pius XII had taught that the Church is the Mystical Body of Christ. Lumen Gentium 8 said that the one Church of Christ “subsists in” the Catholic Church, while elements of sanctification and truth are found outside its visible structure. The CDF later explained what that phrase means.",
          why: "Lumen Gentium is the Church's fullest account of itself. The meaning of “subsists in” is basic to Catholic ecumenism and is often misread in both directions.",
          outcomes: [
            "The Church as sacrament, mystery and Body of Christ (Lumen Gentium 1–8)",
            "What “subsists in” affirms and what it does not, according to the CDF (2007)",
            "How Mystici Corporis and Lumen Gentium relate",
          ],
          terms: [
            { term: "Subsistit in", meaning: "“Subsists in” (Lumen Gentium 8): the Church of Christ continues to exist fully in the Catholic Church, while elements of the Church exist elsewhere." },
          ],
          teaching:
            "Church teaching: Lumen Gentium chapter 1; the CDF's 2007 Responses give the authoritative interpretation of “subsists in”. Theologians have proposed various readings of the phrase; the Responses exclude readings that make the Catholic Church one Church among many equal ones. Dulles's “models” are a theological tool, not teaching.",
          resources: [
            { id: "st-b16-christ-church", role: "start", reviewed: "sections" },
            { id: "st-ti-blankenhorn-church", role: "start", alt: true },
            { id: "lumen-gentium", role: "core", section: "Chapter 1 (paragraphs 1–8)", reviewed: "sections" },
            { id: "st-cdf-responses-2007", role: "primary", section: "The second and third questions", reviewed: "sections" },
            { id: "st-mystici-corporis", role: "primary", section: "Paragraphs 12–22", reviewed: "sections" },
            { id: "st-ccc-church-origin", role: "further", section: "Paragraphs 751–780 (the Church's names, origin and mission)" },
            { id: "st-ce-church", role: "further", why: "The pre-conciliar scholastic account, for comparison with Lumen Gentium." },
            { id: "bk-dulles-models-church", role: "book" },
            { id: "st-nd-step-ecclesiology", role: "course", why: "Optional and paid: a guided six-week course built around Lumen Gentium. Everything needed for this lesson is free above." },
          ],
          related: ["what-is-the-church", "did-jesus-found-a-church"],
        },
        {
          slug: "people-of-god-and-communion",
          title: "People of God and Communion",
          level: "intermediate",
          intro:
            "Lumen Gentium's second chapter presents the Church as the new People of God, a priestly, prophetic and royal people, in which all the baptized share. It then describes the ways others are related to the Church: Catholics fully incorporated, other Christians joined in many ways, and non-Christians ordered toward it. Later documents developed the idea of communion, and the CDF taught that the universal Church is ontologically and temporally prior to each particular Church.",
          why: "This is the Council's account of the whole Church, laity and clergy, and the basis of what it says about other Christians and other religions.",
          outcomes: [
            "The People of God and the common priesthood of the baptized (Lumen Gentium 9–12)",
            "The degrees of belonging to and relation with the Church (Lumen Gentium 14–16)",
            "Communion as a key to ecclesiology, and the relation of the universal and particular Churches",
          ],
          teaching:
            "Church teaching: Lumen Gentium chapter 2; Communionis Notio (1992). How exactly the universal and particular Churches relate has been debated among theologians since; Communionis Notio 9 gives the authoritative teaching on priority.",
          resources: [
            { id: "st-b16-communion", role: "start", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Chapter 2 (paragraphs 9–17)", reviewed: "sections" },
            { id: "st-communionis-notio", role: "primary", section: "Paragraphs 1–9", reviewed: "sections" },
            { id: "st-ccc-church-body", role: "primary", section: "Paragraphs 781–786 (the People of God)" },
            { id: "bk-ratzinger-called-communion", role: "book" },
          ],
          related: ["what-is-the-church", "catholic-and-protestant-differences"],
        },
        {
          slug: "marks-of-the-church",
          title: "One, Holy, Catholic and Apostolic",
          level: "intermediate",
          intro:
            "The Creed confesses four marks of the Church. Ignatius of Antioch already speaks of “the Catholic Church”; Cyril of Jerusalem explained the name: extending over the whole world, teaching all doctrine, bringing the whole human race to godliness, and healing every kind of sin. Catholics, Orthodox and Protestants all confess the four marks, but locate them differently: the Augsburg Confession defined the Church as the assembly in which the Gospel is purely taught and the sacraments rightly administered; Orthodox doctrine holds that the one Church is indivisible, so that people may be in it or out of it but may not divide it; the Catholic Church holds that the Church of Christ subsists in it.",
          why: "Comparing how traditions read the same words of the Creed shows exactly where they differ.",
          outcomes: [
            "What each mark means in Catholic teaching (Catechism 811–870)",
            "The patristic sources of “catholic” in Ignatius and Cyril",
            "How Lutheran and Orthodox self-understandings compare with the Catholic one",
          ],
          teaching:
            "Church teaching: the Church is one, holy, catholic and apostolic, and these marks are fully realized in the Catholic Church, while elements of them exist elsewhere (Catechism 811–870). The Lutheran and Orthodox texts are presented in their own words and do not express Catholic teaching.",
          resources: [
            { id: "st-ccc-marks", role: "start", section: "Paragraphs 811–870", reviewed: "sections" },
            { id: "st-cyril-jerusalem-18", role: "core", section: "Sections 22–28", reviewed: "sections" },
            { id: "ignatius-smyrnaeans", role: "primary", section: "Chapter 8", reviewed: "sections" },
            { id: "st-augsburg-7", role: "primary", why: "The Lutheran definition of the Church, in its own words.", reviewed: "sections" },
            { id: "st-oca-church", role: "further", why: "The Orthodox understanding, in its own words.", reviewed: "sections" },
            { id: "bk-dulles-models-church", role: "book" },
          ],
          related: ["what-is-the-church", "what-does-catholic-mean", "catholic-and-orthodox-differences"],
        },
      ],
    },
    {
      id: "papacy-collegiality",
      title: "Peter, the Pope and the Bishops",
      level: "advanced",
      description: "Peter in the New Testament and the early Church, the primacy and its interpretation in ecumenical dialogue, and collegiality and synodality.",
      lessons: [
        {
          slug: "peter-and-the-early-church",
          title: "Peter in Scripture and the Early Church",
          level: "intermediate",
          intro:
            "In Matthew 16 Jesus calls Simon the rock on which he will build his Church and gives him the keys; in John 21 he charges him to feed his sheep. Irenaeus lists the bishops of Rome from Linus and says every Church must agree with the Roman Church because of its “preeminent authority.” Leo the Great preached that Peter continues to govern in his successors. Historians and theologians, Catholic and not, debate how far these texts imply a continuing papal office and how the Roman church was led in the first century.",
          why: "Claims about the papacy rest on these texts. Reading them with Catholic, Orthodox and ecumenical scholarship shows what is agreed and what is disputed.",
          outcomes: [
            "The Petrine texts of the New Testament and their main interpretations",
            "What Irenaeus and Leo the Great claim for the Roman Church",
            "The historical debate about Peter's successors and early Roman leadership",
          ],
          teaching:
            "Defined dogma (Vatican I): Christ gave Peter a primacy of jurisdiction, and the Roman Pontiff is Peter's successor in it. How the New Testament and early sources support this is a matter of exegesis and history, on which scholars differ; the ecumenical Lutheran–Catholic study by Brown, Donfried and Reumann shows both agreement and disagreement. The Orthodox Churches accept a primacy of honor for Rome but not universal jurisdiction.",
          resources: [
            { id: "st-b16-peter-rock", role: "start", reviewed: "sections" },
            { id: "st-b16-peter-apostle", role: "start", alt: true, reviewed: "sections" },
            { id: "st-bible-matthew-16", role: "core", section: "Verses 13–19", reviewed: "sections" },
            { id: "st-bible-john-21", role: "primary", section: "Verses 15–19", reviewed: "sections" },
            { id: "irenaeus-against-heresies-3-3", role: "primary", section: "Sections 1–3", reviewed: "sections" },
            { id: "st-leo-sermon-3", role: "primary", reviewed: "sections" },
            { id: "oca-qa-pope-unity", role: "further", why: "The Orthodox position, in its own words." },
            { id: "st-ce-pope", role: "further" },
            { id: "bk-brown-peter-nt", role: "book" },
          ],
          related: ["peter-the-rock", "what-is-the-pope", "did-jesus-found-a-church"],
        },
        {
          slug: "primacy-in-dialogue",
          title: "The Primacy Today: Interpretation and Dialogue",
          level: "advanced",
          intro:
            "Subject 6 studied infallibility and Subject 8 the history of Vatican I; this lesson studies how the primacy is understood and might be exercised. In Ut Unum Sint (1995) John Paul II asked other Christians to help him “find a way of exercising the primacy” open to a new situation, while renouncing nothing essential. The CDF reflected on what is essential (1998). The Catholic–Orthodox Ravenna document (2007) described conciliarity and primacy at the local, regional and universal levels of the Church; the Moscow Patriarchate replied with its own position (2013). In 2024 the Dicastery for Promoting Christian Unity published a study of the responses and dialogues.",
          why: "The papacy is the most serious obstacle to unity with the Orthodox and many Protestants, and the Catholic Church has formally invited a fresh discussion of how it is exercised.",
          outcomes: [
            "John Paul II's invitation in Ut Unum Sint 95–96, and what he held essential",
            "The CDF's 1998 considerations on the primacy",
            "The main positions in the Catholic–Orthodox dialogue, and the 2024 study's proposals",
          ],
          teaching:
            "Defined dogma: the primacy and infallibility as defined at Vatican I (Pastor Aeternus). Church teaching: the primacy serves the unity of the college and the Church (Lumen Gentium 22; Catechism 882). How it may be exercised differently is under study: Ravenna is an agreed dialogue statement, the Moscow text an Orthodox response, and the 2024 document a study text, not magisterial teaching.",
          resources: [
            { id: "ut-unum-sint", role: "start", section: "Paragraphs 88–96", reviewed: "sections" },
            { id: "st-cdf-primacy-1998", role: "core", reviewed: "sections" },
            { id: "vatican-i-pastor-aeternus", role: "primary", section: "Session 4, chapter 3 (the primacy)" },
            { id: "ravenna-document", role: "primary", why: "The agreed Catholic–Orthodox statement on primacy and conciliarity." },
            { id: "mospat-primacy-2013", role: "further", why: "The Moscow Patriarchate's response, in its own words." },
            { id: "st-bishop-of-rome-2024", role: "further", section: "The introduction and the concluding proposal, “Towards an Exercise of Primacy in the 21st Century”", reviewed: "sections" },
            { id: "first-without-equals", role: "further" },
            { id: "bk-ratzinger-called-communion", role: "book" },
          ],
          related: ["what-is-the-pope", "papal-infallibility", "catholic-and-orthodox-differences", "peter-the-rock"],
        },
        {
          slug: "collegiality-and-synodality",
          title: "Bishops, Collegiality and Synodality",
          level: "advanced",
          intro:
            "Jesus formed the apostles as a college, a stable group, with Peter at its head (CCC 880). Vatican II taught that the bishops, as successors of the apostles, form a college with the Pope, which has supreme authority in the Church but never without its head; a Preliminary Note of Explanation clarified this. Ignatius of Antioch already urged Christians to do nothing without the bishop. Later documents treated episcopal conferences (1998) and synodality, the Church “walking together” (2018).",
          why: "Collegiality was one of the Council's main themes, and synodality is a central question in the Church today.",
          outcomes: [
            "The college of bishops and its relation to the Pope (Lumen Gentium 18–27 and the Preliminary Note)",
            "The theological and juridical status of episcopal conferences (Apostolos Suos)",
            "What the ITC means by synodality, and how it relates to collegiality and primacy",
          ],
          teaching:
            "Church teaching: the episcopal college, together with its head and never without it, has supreme and full power (Lumen Gentium 22 with the Preliminary Note; Catechism 880–887). Episcopal conferences exercise collegial spirit but teach authoritatively only under conditions set out in Apostolos Suos. The ITC's study on synodality is theological, not magisterial.",
          resources: [
            { id: "st-ccc-magisterium-888", role: "start", section: "Paragraphs 880–887", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Chapter 3 (paragraphs 18–27) and the Preliminary Note of Explanation", reviewed: "sections" },
            { id: "ignatius-smyrnaeans", role: "primary", section: "Chapter 8", reviewed: "sections" },
            { id: "st-apostolos-suos", role: "primary", section: "Parts I–III", reviewed: "sections" },
            { id: "st-itc-synodality", role: "further", reviewed: "sections" },
            { id: "bk-ratzinger-called-communion", role: "book" },
          ],
          related: ["bishops-priests-deacons", "apostolic-succession", "what-is-the-magisterium"],
        },
      ],
    },
    {
      id: "mariology",
      title: "Mary: Dogmas, Devotion and Private Revelation",
      level: "intermediate",
      description: "The four Marian dogmas, Mary in the mystery of Christ and the Church, and how the Church judges apparitions.",
      lessons: [
        {
          slug: "mother-of-god-ever-virgin",
          title: "Mother of God and Ever-Virgin",
          level: "intermediate",
          intro:
            "Ephesus confessed Mary as Mother of God, because the one she bore is the Word himself: a statement about Christ before it is about Mary. The Church also teaches Mary's virginal conception of Jesus and her perpetual virginity. The Gospels speak of Jesus' “brothers”; Helvidius held they were Mary's later children; Jerome argued that they were cousins; and the Greek tradition held that they were Joseph's sons by a first marriage.",
          why: "These are the oldest Marian doctrines, and the debate over the “brothers of the Lord” is a classic case of Scripture, tradition and history meeting.",
          outcomes: [
            "Why “Mother of God” is a Christological title",
            "The Church's teaching on the virginal conception and perpetual virginity",
            "The three main interpretations of the “brothers of the Lord”",
          ],
          teaching:
            "Defined dogma: Mary is Mother of God (Ephesus); the virginal conception of Jesus (Catechism 496–498); Mary's perpetual virginity (Catechism 499–501; Lumen Gentium 57). Who the “brothers” were is a question of interpretation: the Church excludes that they were Mary's children, but has not decided between the cousin and step-brother views.",
          resources: [
            { id: "st-ccc-mary-virgin", role: "start", section: "Paragraphs 484–507", reviewed: "sections" },
            { id: "st-ti-mary", role: "start", alt: true },
            { id: "lumen-gentium", role: "core", section: "Chapter 8, paragraphs 52–59", reviewed: "sections" },
            { id: "st-npnf-ephesus", role: "primary", section: "Cyril's second letter to Nestorius (“Mother of God”)", reviewed: "sections" },
            { id: "st-bible-luke-1-26", role: "primary", section: "Verses 26–38", reviewed: "sections" },
            { id: "st-bible-mark-6", role: "primary", section: "Verse 3", reviewed: "sections" },
            { id: "jerome-against-helvidius", role: "primary", section: "The whole treatise (short), with its introduction" },
            { id: "st-ce-brethren-of-the-lord", role: "further", reviewed: "sections" },
            { id: "st-damascene-exposition-4", role: "further", section: "Chapter 14", reviewed: "sections" },
            { id: "bk-brown-mary-nt", role: "book" },
          ],
          related: ["mother-of-god", "who-is-mary", "perpetual-virginity"],
        },
        {
          slug: "immaculate-conception-and-assumption",
          title: "The Immaculate Conception and the Assumption",
          level: "intermediate",
          intro:
            "In 1854 Pius IX defined that Mary was preserved from all stain of original sin from the first moment of her conception; in 1950 Pius XII defined that, having completed the course of her earthly life, she was assumed body and soul into heavenly glory. The first doctrine was long disputed: Aquinas did not accept it as later defined, while Duns Scotus argued that Christ redeemed Mary by preserving her. The Assumption definition leaves open whether Mary died. Orthodox teaching honors Mary as sinless by her own choice but does not accept the Immaculate Conception, since it does not hold that human beings inherit the guilt of the first sin; Anglicans and Catholics have discussed both dogmas together.",
          why: "Both were solemnly defined by popes, and their history shows how doctrine develops through theological debate.",
          outcomes: [
            "What each dogma defines, word by word, and what it leaves open",
            "Aquinas's objection and Scotus's “preservative redemption”",
            "The Orthodox and Anglican responses, in their own words",
          ],
          terms: [
            { term: "Preservative redemption", meaning: "Scotus's argument that Christ redeemed Mary more perfectly by preserving her from sin than by freeing her from it." },
            { term: "Dormition", meaning: "“Falling asleep”: the Eastern feast of Mary's death and passing into glory." },
          ],
          teaching:
            "Defined dogmas: the Immaculate Conception (Ineffabilis Deus, 1854) and the Assumption (Munificentissimus Deus, 1950; Catechism 490–493, 966). Whether Mary died before her Assumption is left open. Aquinas's and Scotus's positions belong to the history of theology. The ARCIC statement is an agreed statement of the commission, not an official teaching of either Church.",
          resources: [
            { id: "st-ccc-mary-church", role: "start", section: "Paragraph 966", reviewed: "sections" },
            { id: "st-ccc-mary-virgin", role: "start", section: "Paragraphs 490–493", alt: true, reviewed: "sections" },
            { id: "st-b16-scotus", role: "core", reviewed: "sections" },
            { id: "ineffabilis-deus", role: "primary", section: "The definition", reviewed: "sections" },
            { id: "munificentissimus-deus", role: "primary", section: "Paragraphs 44–45 (the definition)", reviewed: "sections" },
            { id: "aquinas-summa-iii-q27", role: "primary", section: "Articles 1–2", reviewed: "sections" },
            { id: "st-ti-benson-immaculate", role: "further" },
            { id: "oca-qa-sinlessness-of-mary", role: "further", why: "The Orthodox position, in its own words." },
            { id: "st-arcic-mary", role: "further", section: "Paragraphs 52–63", reviewed: "sections" },
            { id: "shoemaker-dormition", role: "further", why: "A free, open-access scholarly study of the earliest traditions of Mary's Dormition and Assumption." },
            { id: "ce-immaculate-conception", role: "further" },
          ],
          related: ["immaculate-conception", "who-is-mary", "why-honor-mary", "assumption"],
        },
        {
          slug: "mary-in-the-church",
          title: "Mary in the Mystery of Christ and the Church",
          level: "intermediate",
          intro:
            "The Council placed its teaching on Mary at the end of Lumen Gentium, within the mystery of the Church: Mary is a type and mother of the Church, and her role “in no way obscures or diminishes” Christ's unique mediation. John Paul II spoke of her “maternal mediation.” In 2025 the Dicastery for the Doctrine of the Faith judged the title “Co-redemptrix” always inappropriate for Mary's cooperation, and explained how “Mediatrix” may and may not be used.",
          why: "Marian devotion is a point of controversy with Protestants and of debate among Catholics; the documents set out where its limits lie.",
          outcomes: [
            "Mary as type and mother of the Church (Lumen Gentium 60–65)",
            "How Mary's cooperation relates to Christ's unique mediation",
            "What the 2025 doctrinal note says about Marian titles",
          ],
          teaching:
            "Church teaching: Lumen Gentium 60–69; Catechism 963–975; Redemptoris Mater. The 2025 note Mater Populi Fidelis, approved by the Pope, judges “Co-redemptrix” always inappropriate and explains the proper sense of “Mediatrix.” Marian devotions are encouraged within these limits; private devotions and titles are not dogma.",
          resources: [
            { id: "st-ccc-mary-church", role: "start", section: "Paragraphs 963–975", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Chapter 8, paragraphs 60–69", reviewed: "sections" },
            { id: "st-redemptoris-mater", role: "primary", section: "Part III (paragraphs 38–41)", reviewed: "sections" },
            { id: "st-mater-populi-fidelis", role: "primary", section: "Paragraphs 17–22 (Co-redemptrix) and the section on Mediatrix", reviewed: "sections" },
            { id: "st-arcic-mary", role: "further", section: "Paragraphs 64–75 (Mary in the life of the Church)" },
            { id: "bk-brown-mary-nt", role: "book" },
          ],
          related: ["why-honor-mary", "who-is-mary", "the-rosary"],
        },
        {
          slug: "private-revelation",
          title: "Private Revelation and Apparitions",
          level: "intermediate",
          intro:
            "Public revelation was completed in Christ; private revelations, however approved, add nothing to it and need not be believed with Catholic faith. Cardinal Ratzinger's commentary on Fatima explains why, citing the classic teaching of Benedict XIV. Benedict XVI wrote that an approved private revelation's value lies in helping people live the Gospel more fully. In 2024 new norms changed how alleged apparitions are judged: the usual conclusion is now a “nihil obstat” permitting devotion, not a declaration that a phenomenon is supernatural.",
          why: "Apparitions such as Lourdes and Fatima play a large part in Catholic life; this lesson explains their theological status.",
          outcomes: [
            "The difference between public and private revelation (Catechism 65–67)",
            "What Church approval of a private revelation does and does not mean",
            "How the 2024 norms changed the Church's procedure",
          ],
          teaching:
            "Church teaching: public revelation is complete in Christ; private revelations do not belong to the deposit of faith and need not be believed (Catechism 66–67; Verbum Domini 14). The 2024 norms are current Church law for discernment. Belief in a particular apparition is a matter of personal judgment, even when the Church has permitted its devotion.",
          resources: [
            { id: "st-ccc-private-revelation", role: "start", section: "Paragraphs 65–67" },
            { id: "st-cdf-fatima-2000", role: "core", section: "The theological commentary: “Public Revelation and private revelations – their theological status”", reviewed: "sections" },
            { id: "verbum-domini", role: "primary", section: "Paragraph 14", reviewed: "sections" },
            { id: "st-ddf-norms-2024", role: "primary", section: "The presentation and the six possible conclusions", reviewed: "sections" },
            { id: "st-ccc-revelation", role: "further", section: "From paragraph 50, continuing through the following pages to 67" },
          ],
          related: ["divine-revelation", "francisco-and-jacinta-marto", "bernadette-soubirous"],
        },
      ],
    },
    {
      id: "communion-of-saints",
      title: "The Communion of Saints",
      level: "foundational",
      description: "The communion of the Church in heaven, in purification and on earth; veneration and images; and how saints are recognized.",
      lessons: [
        {
          slug: "the-communion-of-saints",
          title: "The Communion of Saints",
          level: "foundational",
          intro:
            "The Creed's “communion of saints” means both a sharing in holy things and a communion of holy people: the Church on earth, those being purified, and the saints in heaven, united in Christ. Catholics ask the saints to pray for them, as they ask one another. The Augsburg Confession taught that the saints should be remembered and imitated but not invoked, because Christ is the one mediator. Catholic teaching holds that the saints' intercession depends entirely on Christ's.",
          why: "Prayer to the saints is one of the most visible differences between Catholics and many Protestants.",
          outcomes: [
            "The two meanings of “communion of saints” (Catechism 946–962)",
            "Why the Church teaches that the saints intercede and that we may pray for the dead",
            "The Lutheran objection and the Catholic reply, in each side's own words",
          ],
          teaching:
            "Church teaching: the communion of the three states of the Church, the intercession of the saints and prayer for the dead (Lumen Gentium 49–50; Trent, session 25; Catechism 954–958). The Lutheran confession is presented in its own words and does not express Catholic teaching.",
          resources: [
            { id: "st-ccc-communion-saints", role: "start", section: "Paragraphs 946–962", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Chapter 7 (paragraphs 48–51)", reviewed: "sections" },
            { id: "st-bible-hebrews-12", role: "primary", section: "Verses 1–2", reviewed: "sections" },
            { id: "trent-session-25", role: "primary", section: "The decree on the invocation of saints", reviewed: "sections" },
            { id: "st-augsburg-21", role: "primary", why: "The Lutheran position, in its own words.", reviewed: "sections" },
            { id: "st-ce-communion-of-saints", role: "further" },
          ],
          related: ["praying-to-saints", "what-is-a-saint", "praying-directly-to-god"],
        },
        {
          slug: "veneration-and-images",
          title: "Veneration and Images",
          level: "intermediate",
          intro:
            "The Second Council of Nicaea (787) ended the first Iconoclast crisis by distinguishing the honorable reverence given to images from the true worship (latria) due to God alone, and teaching that honor given to the image passes to the one it represents. John of Damascus had argued that because the invisible God became visible in Christ, he may be depicted. Aquinas later distinguished latria, given to God, from dulia, given to the saints, and hyperdulia, given to Mary.",
          why: "Images and statues are often misunderstood as idolatry; the conciliar distinctions show what Catholics and Orthodox actually do.",
          outcomes: [
            "Nicaea II's decree and its distinction between veneration and worship",
            "John of Damascus's Christological defense of images",
            "Latria, dulia and hyperdulia in Aquinas",
          ],
          terms: [
            { term: "Latria", meaning: "Adoration, the worship due to God alone." },
            { term: "Dulia", meaning: "The honor given to the saints; “hyperdulia” is the special honor given to Mary." },
          ],
          teaching:
            "Defined dogma: the veneration of images is legitimate, and the honor passes to the prototype (Nicaea II; Trent, session 25; Catechism 2129–2132). The terms dulia and hyperdulia come from scholastic theology.",
          resources: [
            { id: "st-ccc-images", role: "start", section: "Paragraphs 2129–2132" },
            { id: "st-npnf-nicaea-ii", role: "core", section: "The decree of the council (session 7)", reviewed: "sections" },
            { id: "st-damascene-exposition-4", role: "primary", section: "Chapter 16, “Concerning Images”", reviewed: "sections" },
            { id: "st-summa-iii-q25", role: "primary", section: "Article 3", reviewed: "sections" },
            { id: "st-summa-ii-ii-q103", role: "primary", section: "Articles 3–4", reviewed: "sections" },
            { id: "st-ce-images", role: "further" },
          ],
          related: ["statues-and-images", "praying-to-saints"],
        },
        {
          slug: "saints-and-canonization",
          title: "Holiness and Canonization",
          level: "intermediate",
          intro:
            "Vatican II taught that all the baptized are called to holiness; Pope Francis wrote of “the saints next door.” Canonization is the Church's recognition that a person is in heaven and may be publicly venerated. The present procedure, set out in 1983, investigates the person's life, writings and reputation, and normally requires miracles. Whether canonizations are infallible has long been discussed: most theologians hold that they are, and the Congregation for the Doctrine of the Faith counts them among truths to be held definitively (1998), though the Church has not solemnly defined it.",
          why: "Saints are among the most visible features of Catholic life; this lesson explains what the Church claims, and does not claim, in recognizing them.",
          outcomes: [
            "The universal call to holiness (Lumen Gentium 39–42)",
            "How causes of saints are investigated under the 1983 constitution",
            "The theological debate about the infallibility of canonizations",
          ],
          teaching:
            "Church teaching: the universal call to holiness (Lumen Gentium chapter 5). Canonization procedure is Church law (Divinus Perfectionis Magister, 1983). The Congregation for the Doctrine of the Faith's 1998 commentary on the Profession of Faith counts canonizations among truths to be held definitively, as dogmatic facts, not as divinely revealed dogmas; their infallibility is the common view of theologians but has not been solemnly defined.",
          resources: [
            { id: "gaudete-et-exsultate", role: "start", section: "Paragraphs 6–9", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Chapter 5 (paragraphs 39–42)", reviewed: "sections" },
            { id: "divinus-perfectionis-magister", role: "primary", section: "The introduction and Part I (the bishops' inquiry)", reviewed: "sections" },
            { id: "st-ce-canonization", role: "further", section: "The sections on the history and on papal infallibility", reviewed: "sections" },
          ],
          related: ["canonization", "what-is-a-saint", "doctors-of-the-church"],
        },
      ],
    },
  ],
};
