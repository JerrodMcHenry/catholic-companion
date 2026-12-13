import type { StudiesSubject } from "../studies";

// Subject 12: Sacraments, Liturgy and Spiritual Theology (batch E5). Builds on Subject 10 (grace) and Subject 11
// (the Church). Distinguishes doctrine, canon law, liturgical law, local practice and theological interpretation,
// and treats the Eastern Catholic Churches as Catholic, not as exceptions to the Latin Church.
export const sacramentsLiturgySpirituality: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "How Christ acts in the Church's sacraments and liturgy, and how the Christian life grows toward holiness. The subject moves from the theology of the sacraments and the Eucharist, through the history and theology of the liturgy in the Latin and Eastern Catholic Churches, to the great schools of spirituality, contemplation and discernment.",
  prerequisites:
    "Subject 10's lessons on grace; Subject 11's lessons on the Church. The foundational topics on the sacraments and the Mass give a simpler first overview.",
  modules: [
    {
      id: "sacramental-theology",
      title: "Sacramental Theology",
      level: "intermediate",
      description: "What a sacrament is and how it works, and the seven sacraments in Catholic, Orthodox and Protestant perspective.",
      lessons: [
        {
          slug: "signs-of-grace",
          title: "Signs That Give Grace: The Theology of the Sacraments",
          level: "intermediate",
          intro:
            "Augustine described a sacrament as a word joined to an element: water becomes Baptism when the word is added. Aquinas defined a sacrament as a sign of a sacred reality that makes people holy. The Council of Florence spoke of matter, form and a minister intending to do what the Church does; Trent taught that the sacraments confer grace by the act performed (ex opere operato), and that Baptism, Confirmation and Holy Orders imprint a permanent character. The Catechism stresses that it is Christ who acts in them, and that their fruit depends also on the recipient's disposition.",
          why: "Every later lesson on the sacraments depends on these terms. They also mark the main differences between Catholic, Orthodox and Protestant understandings of grace and the Church.",
          outcomes: [
            "What a sacrament is: an efficacious sign instituted by Christ (Catechism 1131), made of matter and form",
            "Ex opere operato, the minister's intention, and the disposition of the recipient",
            "Sacramental character, and how Lutheran and Orthodox views compare",
          ],
          terms: [
            { term: "Ex opere operato", meaning: "“By the very fact of the action's being performed”: the sacrament acts by Christ's power, not by the holiness of the minister (Catechism 1128)." },
            { term: "Matter and form", meaning: "The sign (water, oil, bread and wine, an action) and the words that determine its meaning." },
            { term: "Character", meaning: "The permanent spiritual seal given by Baptism, Confirmation and Holy Orders, which cannot be repeated (Catechism 1121)." },
          ],
          teaching:
            "Defined teaching: there are seven sacraments, all instituted by Christ, which confer grace by the act performed; the minister must intend at least to do what the Church does; three sacraments imprint a character (Trent, session 7, canons 1, 8, 9 and 11). The analysis in terms of matter and form comes from scholastic theology, adopted by Florence. The Orthodox speak of “mysteries” and do not use the scholastic categories; the Lutheran confessions understand sacraments chiefly as signs that awaken faith.",
          resources: [
            { id: "st-ccc-sacraments-brief", role: "start", section: "Paragraphs 1131–1134", reviewed: "sections" },
            { id: "st-ti-sacraments", role: "start", alt: true },
            { id: "st-ccc-sacraments-salvation", role: "core", section: "Paragraphs 1127–1129", reviewed: "sections" },
            { id: "st-ccc-sacramental-character", role: "core", section: "Paragraph 1121", reviewed: "sections" },
            { id: "st-augustine-tractate-john-80", role: "primary", section: "Section 3", reviewed: "sections" },
            { id: "st-summa-iii-q60", role: "primary", section: "Articles 1–4", reviewed: "sections" },
            { id: "st-trent-7", role: "primary", section: "Canons on the sacraments in general (1–13)", reviewed: "sections" },
            { id: "florence-decree-copts", role: "primary", section: "The bull of union with the Armenians (Session 8): matter, form and minister", reviewed: "sections" },
            { id: "st-summa-iii-q62", role: "further", section: "Articles 1 and 4 (how the sacraments cause grace)", reviewed: "sections" },
            { id: "st-summa-iii-q64", role: "further", section: "Articles 5 and 8 (the minister and his intention)", reviewed: "sections" },
            { id: "st-summa-iii-q63", role: "further", section: "Articles 1 and 5 (character)", reviewed: "sections" },
            { id: "st-ti-matter-form", role: "further" },
            { id: "st-oca-sacraments", role: "further", why: "The Orthodox understanding of the “mysteries”, in its own words.", reviewed: "sections" },
            { id: "st-augsburg-13", role: "further", why: "The Lutheran understanding, in its own words.", reviewed: "sections" },
            { id: "st-nd-step-sacramental-theology", role: "course", why: "Optional and paid: a guided seven-week course. Everything needed for this module is free above." },
          ],
          related: ["what-is-a-sacrament", "seven-sacraments"],
        },
        {
          slug: "christian-initiation",
          title: "Christian Initiation: Baptism, Confirmation and Chrismation",
          level: "intermediate",
          intro:
            "Justin Martyr described Baptism and the Eucharist around the year 155, and the early Church celebrated Baptism, anointing and first Communion together. In the West, Confirmation came to be separated and reserved to the bishop; the Eastern Churches, Catholic and Orthodox, kept the unity of initiation, so that infants receive Baptism, Chrismation and Communion together. The Catechism presents both practices as legitimate. Christians differ about infant Baptism: Catholics, Orthodox, Lutherans and many others baptize infants, while Baptists and other traditions baptize only believers.",
          why: "Initiation shows clearly that Latin practice is not the whole of Catholic practice, and it raises the question of grace and faith in infants.",
          outcomes: [
            "What Baptism does and why the Church holds it necessary, including baptism of blood and desire (Catechism 1257–1260)",
            "The Eastern and Latin practices of Confirmation (Catechism 1290–1292)",
            "The arguments for infant Baptism and the believers'-baptism objection",
          ],
          teaching:
            "Defined teaching: Baptism is necessary for salvation for those to whom the Gospel has been proclaimed, though God is not bound by his sacraments (Catechism 1257); Baptism and Confirmation imprint a character (Trent, session 7). Church teaching: the Eastern and Latin practices of initiation are both legitimate (Catechism 1290–1292). The age of Confirmation in the Latin Church is a matter of canon law and episcopal conferences. Believers' baptism is the position of Baptist and some other Protestant traditions.",
          resources: [
            { id: "st-ccc-baptism", role: "start", section: "Paragraph 1213", reviewed: "sections" },
            { id: "st-ccc-confirmation-traditions", role: "core", section: "Paragraphs 1290–1292", reviewed: "sections" },
            { id: "st-ccc-baptism-necessity", role: "core", section: "Paragraphs 1257–1261", reviewed: "sections" },
            { id: "justin-first-apology", role: "primary", section: "Chapters 61 and 65–66", reviewed: "sections" },
            { id: "cyril-mystagogic-3", role: "primary", why: "A fourth-century bishop explains the post-baptismal anointing to the newly baptized." },
            { id: "st-summa-iii-q66", role: "primary", section: "Article 1 (what Baptism is)", reviewed: "sections" },
            { id: "st-summa-iii-q72", role: "primary", section: "Article 1", reviewed: "sections" },
            { id: "st-ccc-infant-baptism", role: "further", section: "Paragraphs 1250–1252", reviewed: "sections" },
            { id: "pastoralis-actio", role: "further" },
            { id: "baptist-faith-message", role: "further", why: "The believers'-baptism position in its own words (article VII)." },
            { id: "canon-law-sacraments", role: "further", section: "Canons 849–878 (Baptism)" },
          ],
          related: ["baptism", "infant-baptism", "confirmation"],
        },
        {
          slug: "penance-and-anointing",
          title: "Penance and the Anointing of the Sick",
          level: "intermediate",
          intro:
            "Sin damages communion with God and with the Church, so reconciliation has both dimensions (Catechism 1440). The Church holds that Christ gave the apostles power to forgive sins. Trent described the penitent's contrition, confession and satisfaction as the 'matter' of the sacrament; the Catechism distinguishes perfect contrition, which arises from love of God, from imperfect contrition. The Anointing of the Sick, based on James 5, is for anyone in danger of death from sickness or old age, not only the dying. The Lutheran confessions retained private absolution without requiring every sin to be named.",
          why: "These sacraments are central to Catholic pastoral life and often misunderstood, both by Catholics and by others.",
          outcomes: [
            "The theology of Penance: contrition, confession, satisfaction and absolution",
            "Who may receive the Anointing of the Sick, and its effects",
            "What the Church requires and what it leaves to pastoral prudence, and the Lutheran comparison",
          ],
          teaching:
            "Defined teaching: Trent, session 14. Church law: serious sins must be confessed at least once a year (Catechism 1457; canon 989); the seal of confession is inviolable (canon 983). Pastoral practice, such as how often to confess, is not defined. Scrupulosity is treated pastorally; anyone troubled by repeated anxious confession should speak with a confessor they trust.",
          resources: [
            { id: "st-ccc-penance", role: "start", section: "Paragraph 1440", reviewed: "sections" },
            { id: "st-ccc-penance-acts", role: "core", section: "Paragraphs 1450–1460", reviewed: "sections" },
            { id: "st-ccc-anointing", role: "core", section: "Paragraphs 1514–1516", reviewed: "sections" },
            { id: "st-bible-john-20", role: "primary", section: "Verses 21–23", reviewed: "sections" },
            { id: "st-bible-james-5", role: "primary", section: "Verses 13–16", reviewed: "sections" },
            { id: "st-trent-14", role: "primary", section: "Chapters 3–4 on Penance, and the doctrine on Extreme Unction", reviewed: "sections" },
            { id: "reconciliatio-et-paenitentia", role: "further", section: "Paragraphs 28–34 (the sacrament of Penance)" },
            { id: "sacram-unctionem-infirmorum", role: "further" },
            { id: "apostolic-penitentiary-seal", role: "further" },
            { id: "st-augsburg-11", role: "further", why: "The Lutheran position, in its own words.", reviewed: "sections" },
            { id: "canon-law-penance", role: "further" },
          ],
          related: ["confession", "why-confess-to-a-priest", "anointing-of-the-sick"],
        },
        {
          slug: "orders-and-matrimony",
          title: "Holy Orders and Matrimony",
          level: "intermediate",
          intro:
            "Two sacraments are directed to the service of others. Holy Orders configures bishops, priests and deacons to Christ for the Church. The Latin Church ordinarily ordains celibate men to the priesthood, while the Eastern Churches have long ordained married men as deacons and priests, choosing bishops from among celibates (Catechism 1580). The Church teaches that it has no authority to ordain women to the priesthood. Matrimony is a covenant between a baptized man and woman, indissoluble once ratified and consummated. In the Latin Church the spouses are the ministers; in the Eastern liturgies the priest's blessing is required (Catechism 1623).",
          why: "Both sacraments are points of current debate, and both show differences between the Latin and Eastern Churches that are legitimate.",
          outcomes: [
            "The three degrees of Orders, and what is doctrine and what is discipline (celibacy)",
            "The teaching of Ordinatio Sacerdotalis and its stated authority",
            "Marriage as covenant and sacrament, its indissolubility, and the Latin and Eastern understandings of its minister",
          ],
          teaching:
            "Defined teaching: Orders and Matrimony are sacraments (Trent, sessions 23–24). Ordinatio Sacerdotalis (1994) declares that the Church has no authority to confer priestly ordination on women, a judgment that all the faithful are to hold definitively. Priestly celibacy in the Latin Church is a discipline, not doctrine (Catechism 1579–1580). The indissolubility of ratified and consummated marriage is Church teaching (Catechism 1640).",
          resources: [
            { id: "st-ccc-orders-recipient", role: "start", section: "Paragraphs 1577–1580", reviewed: "sections" },
            { id: "st-ccc-matrimony", role: "core", section: "Paragraph 1601", reviewed: "sections" },
            { id: "st-ccc-matrimony-celebration", role: "core", section: "Paragraphs 1621–1624", reviewed: "sections" },
            { id: "st-ccc-matrimony-bond", role: "core", section: "Paragraphs 1638–1642", reviewed: "sections" },
            { id: "ordinatio-sacerdotalis", role: "primary", section: "Paragraph 4" },
            { id: "st-trent-23", role: "primary", section: "Canons 1–8", reviewed: "sections" },
            { id: "st-trent-24", role: "primary", section: "Canons 1–12", reviewed: "sections" },
            { id: "st-bible-matthew-19", role: "primary", section: "Verses 3–12", reviewed: "sections" },
            { id: "st-bible-ephesians-5", role: "primary", section: "Verses 21–33", reviewed: "sections" },
            { id: "lumen-gentium", role: "further", section: "Paragraphs 28–29 (priests and deacons)" },
            { id: "canon-law-orders-marriage", role: "further" },
          ],
          related: ["bishops-priests-deacons", "marriage-sacrament"],
        },
      ],
    },
    {
      id: "eucharist",
      title: "The Eucharist",
      level: "advanced",
      description: "The Real Presence and transubstantiation; the Eucharist as sacrifice and communion.",
      lessons: [
        {
          slug: "real-presence",
          title: "The Real Presence and Transubstantiation",
          level: "advanced",
          intro:
            "John's Gospel records Jesus' teaching that his flesh is true food, and Ignatius of Antioch already called the Eucharist the flesh of Christ. Trent defined that Christ is present “truly, really, and substantially” and called the change of the whole substance of bread and wine “transubstantiation”, a term Aquinas had explained with the distinction between substance and accidents. Paul VI reaffirmed the doctrine against new interpretations. Luther affirmed the real presence but rejected transubstantiation; the Westminster Confession rejects transubstantiation and teaches that believers receive Christ spiritually; Baptist confessions describe the Supper as a symbolic memorial.",
          why: "The Eucharist is at the center of Catholic worship, and its theology draws together Scripture, the Fathers, metaphysics and ecumenism.",
          outcomes: [
            "What Trent defined, and what “substance” and “accidents” mean in Aquinas's account",
            "The witness of John 6, 1 Corinthians 11 and the early Fathers",
            "How Lutheran, Reformed and Baptist views differ from the Catholic position",
          ],
          terms: [
            { term: "Transubstantiation", meaning: "The change of the whole substance of bread and wine into the Body and Blood of Christ, while the appearances remain (Trent, session 13, chapter 4)." },
          ],
          teaching:
            "Defined dogma: the real, true and substantial presence of Christ, body, blood, soul and divinity, and the conversion fittingly called transubstantiation (Trent, session 13, chapter 4 and canons 1–2; Catechism 1374–1376). Aquinas's metaphysical account is the classic theological explanation; Paul VI taught that the Church's dogmatic formulas are not tied to one theological school (Mysterium Fidei 24).",
          resources: [
            { id: "st-ccc-eucharist-sacrifice-presence", role: "start", section: "Paragraphs 1373–1381", reviewed: "sections" },
            { id: "st-ti-transubstantiation", role: "start", alt: true },
            { id: "mysterium-fidei", role: "core", section: "Paragraphs 39–56 (Christ present through transubstantiation)", reviewed: "sections" },
            { id: "st-bible-john-6", role: "primary", section: "Verses 22–69", reviewed: "sections" },
            { id: "st-bible-1corinthians-11", role: "primary", section: "Verses 17–34", reviewed: "sections" },
            { id: "ignatius-smyrnaeans", role: "primary", section: "Chapter 7" },
            { id: "st-trent-13", role: "primary", section: "Chapter 4 and canons 1–4", reviewed: "sections" },
            { id: "st-summa-iii-q75", role: "primary", section: "Articles 2–5", reviewed: "sections" },
            { id: "st-summa-iii-q76", role: "further", section: "Article 1", reviewed: "sections" },
            { id: "luther-babylonian-captivity", role: "further", why: "Luther's own objections to transubstantiation." },
            { id: "westminster-confession", role: "further", section: "Chapter 29, sections 6–7", why: "The Reformed position, in its own words.", reviewed: "sections" },
            { id: "baptist-faith-message", role: "further", section: "Article VII", why: "The Baptist memorial view, in its own words.", reviewed: "sections" },
            { id: "bk-vonier-eucharist", role: "book" },
          ],
          related: ["real-presence", "what-is-the-eucharist", "fathers-on-the-eucharist"],
        },
        {
          slug: "eucharistic-sacrifice",
          title: "The Eucharist as Sacrifice and Communion",
          level: "advanced",
          intro:
            "The Didache already called the Sunday Eucharist a “sacrifice”, and Justin described the weekly assembly. The Catechism teaches that the Eucharist is a sacrifice because it re-presents the sacrifice of the Cross, is its memorial, and applies its fruit: the victim is one and the same, only the manner of offering differs. John Paul II taught that the Church lives from the Eucharist (Ecclesia de Eucharistia 1). The Augsburg Confession retained the Mass but discontinued private Masses and rejected the opinion that the Mass takes away the sins of the living and the dead by the outward act.",
          why: "The sacrificial character of the Mass divided Catholics and Protestants at the Reformation, and it shapes how Catholics understand the Church as communion.",
          outcomes: [
            "In what sense the Mass is a sacrifice, and why it adds nothing to the Cross (Catechism 1366–1367)",
            "The early witnesses: the Didache and Justin",
            "The Eucharist as the source of the Church's communion, and the Lutheran objection",
          ],
          teaching:
            "Defined teaching: the Mass is a true sacrifice, the same as that of the Cross in a different manner of offering (Trent, session 22; Catechism 1366–1367). Ecclesia de Eucharistia and Sacramentum Caritatis are papal teaching on the Eucharist and the Church. Communion discipline is a matter of canon law (canons 912–923).",
          resources: [
            { id: "st-ccc-eucharist-sacrifice-presence", role: "start", section: "Paragraphs 1356–1372", reviewed: "sections" },
            { id: "ecclesia-de-eucharistia", role: "core", section: "Chapter 1 (paragraphs 11–20)", reviewed: "sections" },
            { id: "trent-session-22", role: "primary", section: "Chapters 1–2 and canons 1–3" },
            { id: "didache", role: "primary", section: "Chapters 9–10 and 14", reviewed: "sections" },
            { id: "justin-first-apology", role: "primary", section: "Chapter 67", reviewed: "sections" },
            { id: "st-summa-iii-q83", role: "primary", section: "Article 1", reviewed: "sections" },
            { id: "sacramentum-caritatis", role: "further" },
            { id: "st-augsburg-24", role: "further", why: "The Lutheran position on the Mass, in its own words.", reviewed: "sections" },
            { id: "canon-law-eucharist", role: "further", section: "Canons 897–958" },
            { id: "bk-vonier-eucharist", role: "book" },
          ],
          related: ["mass-as-sacrifice", "what-happens-at-mass", "who-can-receive-communion", "mass-in-scripture", "fathers-on-the-eucharist"],
        },
      ],
    },
    {
      id: "liturgical-theology",
      title: "Liturgical Theology and History",
      level: "intermediate",
      description: "What the liturgy is; how Christian worship developed; the Eastern Catholic traditions; and the sanctification of time.",
      lessons: [
        {
          slug: "what-liturgy-is",
          title: "What Liturgy Is: From Mediator Dei to Sacrosanctum Concilium",
          level: "intermediate",
          intro:
            "Pius XII's Mediator Dei (1947) taught that the liturgy is the public worship of Christ and his Church. Vatican II's Sacrosanctum Concilium called the liturgy “the summit toward which the activity of the Church is directed” and “the font from which all her power flows” (CCC 1074, quoting Sacrosanctum Concilium 10), described Christ's presence in the minister, the Eucharist, the sacraments, the word and the assembly, and asked that the faithful take part fully, consciously, and actively. Pope Francis's Desiderio Desideravi (2022) returned to the theology of the liturgy and the need for liturgical formation.",
          why: "The meaning of “active participation” and the interpretation of the Council's reform remain debated; this lesson starts from the texts themselves.",
          outcomes: [
            "The liturgy as the work of Christ and the Church (Sacrosanctum Concilium 7, 10; Catechism 1066–1075)",
            "What the Council meant by full, conscious and active participation",
            "The continuity between Mediator Dei, Sacrosanctum Concilium and Desiderio Desideravi",
          ],
          teaching:
            "Church teaching: Sacrosanctum Concilium is a constitution of an ecumenical council. How the reform was carried out, and how to weigh its results, is debated among theologians and liturgists; Ratzinger's The Spirit of the Liturgy represents one influential position. The detailed rules of the Roman Rite belong to liturgical law (the General Instruction of the Roman Missal).",
          resources: [
            { id: "st-ccc-liturgy-trinity", role: "start", section: "Paragraphs 1066–1075" },
            { id: "sacrosanctum-concilium", role: "core", section: "Paragraphs 5–14", reviewed: "sections" },
            { id: "st-mediator-dei", role: "primary", section: "Paragraphs 20–23", reviewed: "sections" },
            { id: "st-desiderio-desideravi", role: "primary", section: "Paragraphs 31–48 (liturgical formation)", reviewed: "sections" },
            { id: "girm", role: "further", why: "The liturgical law for celebrating Mass in the Roman Rite." },
            { id: "bk-ratzinger-spirit-liturgy", role: "book" },
            { id: "bk-schmemann-life-world", role: "book" },
          ],
          related: ["what-happens-at-mass", "why-go-to-mass-on-sunday"],
        },
        {
          slug: "development-of-the-liturgy",
          title: "How the Liturgy Developed: From the Upper Room to the Roman Missal Today",
          level: "intermediate",
          intro:
            "The first Christians devoted themselves to the apostles' teaching, the breaking of the bread and the prayers (Acts 2:42). Justin described the Sunday assembly around 155. The Roman Rite developed over centuries; after Trent, Pius V's Missal (1570) was made obligatory, except for rites at least 200 years old. The reformed Roman Missal of Paul VI followed Vatican II (1970). Benedict XVI's Summorum Pontificum (2007) called the 1962 Missal an “extraordinary expression” of the Roman Rite; Francis's Traditionis Custodes (2021) declared the reformed books to be the only expression of the Roman Rite's lex orandi (its rule of prayer) and gave the diocesan bishop exclusive competence to authorize the older Missal. As verified on 28 November 2026, Traditionis Custodes remains in force.",
          why: "Liturgical history explains why the Church has many rites, and why questions about the older Roman Missal are a matter of law and pastoral judgment, not of doctrine.",
          outcomes: [
            "The biblical and early Christian roots of the Eucharistic liturgy",
            "The main stages of the Roman Rite: Pius V, Paul VI, Summorum Pontificum and Traditionis Custodes",
            "The difference between doctrine, liturgical law and legitimate diversity of rites (Sacrosanctum Concilium 37)",
          ],
          teaching:
            "Liturgical law: the current law on the 1962 Missal is Traditionis Custodes (2021), which superseded Summorum Pontificum; laws on the liturgy can change, and readers should check the current legislation. Church teaching: the liturgy contains unchangeable elements of divine institution and changeable elements (Sacrosanctum Concilium 21), and the Church does not impose rigid uniformity in matters that do not affect the faith (Sacrosanctum Concilium 37). Judgments about the merits of the two forms are matters of debate, not doctrine.",
          resources: [
            { id: "st-bible-acts-2-42", role: "start", section: "Verses 42–47", reviewed: "sections" },
            { id: "justin-first-apology", role: "core", section: "Chapters 65–67", reviewed: "sections" },
            { id: "didache", role: "primary", section: "Chapters 9–10 and 14", reviewed: "sections" },
            { id: "sacrosanctum-concilium", role: "primary", section: "Paragraphs 21–40 (the reform), especially 36–37", reviewed: "sections" },
            { id: "st-quo-primum", role: "primary", why: "Pius V's bull imposing the Roman Missal of 1570, with its exception for rites at least 200 years old.", reviewed: "sections" },
            { id: "st-summorum-pontificum", role: "primary", section: "Article 1", reviewed: "sections" },
            { id: "st-traditionis-custodes", role: "primary", section: "Articles 1–3", reviewed: "sections" },
            { id: "st-traditionis-custodes-letter", role: "further", reviewed: "sections" },
            { id: "girm", role: "further" },
            { id: "bk-ratzinger-spirit-liturgy", role: "book" },
          ],
          related: ["what-happens-at-mass", "mass-in-scripture", "church-history-overview", "fathers-on-the-eucharist"],
        },
        {
          slug: "eastern-catholic-liturgies",
          title: "The Eastern Catholic Liturgical Traditions",
          level: "intermediate",
          intro:
            "The Catholic Church is a communion of Churches. Besides the Latin Church there are Eastern Catholic Churches of the Byzantine, Alexandrian, Syriac, Armenian, Maronite and Chaldean traditions (Catechism 1203), each with its own liturgy, discipline and spiritual heritage. Vatican II taught that these Churches are “of equal dignity” and must preserve their own rites, and John Paul II urged the whole Church to know the Christian East. A 1996 instruction from the Congregation for the Eastern Churches insisted on their right and duty to preserve their heritage, and on fidelity to their own traditions where foreign influences had entered.",
          why: "Many Catholics know only the Latin Church. Understanding the Eastern Catholic traditions corrects the mistake of identifying the Latin Church with the whole Catholic Church.",
          outcomes: [
            "The liturgical families of the Catholic Church and what a Church sui iuris is",
            "Vatican II's teaching on the equal dignity of the Eastern Churches and the duty to preserve their heritage",
            "The 1996 instruction and the problem of Latinization",
          ],
          terms: [
            { term: "Church sui iuris", meaning: "A Church “of its own right”: a community of the faithful with its own hierarchy, liturgy and law, in communion with the Bishop of Rome." },
            { term: "Latinization", meaning: "The adoption by Eastern Catholics of Latin practices foreign to their own tradition, which the Church now asks them to correct." },
          ],
          teaching:
            "Church teaching: the Eastern Catholic Churches are equal in dignity to the Latin Church and should preserve their own liturgical traditions (Orientalium Ecclesiarum 3, 6; Catechism 1200–1206). Their liturgical law is the Code of Canons of the Eastern Churches, not the Latin Code. The ecumenical questions they raise, including Orthodox objections to “uniatism”, are treated in Subject 14. No authorized free copy of an Eastern Catholic catechism could be confirmed for this lesson.",
          resources: [
            { id: "st-ccc-liturgical-traditions", role: "start", section: "Paragraphs 1200–1206", reviewed: "sections" },
            { id: "orientalium-ecclesiarum", role: "core", section: "Paragraphs 2–6", reviewed: "sections" },
            { id: "orientale-lumen", role: "primary", section: "Paragraphs 5–11", reviewed: "sections" },
            { id: "st-instruction-eastern-liturgy", role: "primary", section: "Paragraphs 10 and 13–19 (the duty to protect the Eastern heritage; the eminence of the liturgy)", reviewed: "sections" },
            { id: "st-cnewa-eastern-churches", role: "further", why: "A standard survey of each Eastern Catholic Church, by a former official of the Pontifical Council for Promoting Christian Unity." },
            { id: "bk-schmemann-life-world", role: "book" },
          ],
          related: ["catholic-and-orthodox-differences", "what-does-catholic-mean"],
        },
        {
          slug: "liturgical-year-and-hours",
          title: "Sanctifying Time: The Liturgical Year and the Liturgy of the Hours",
          level: "intermediate",
          intro:
            "The Church celebrates the mystery of Christ through the year, with Sunday as the foundation and Easter as the center (Sacrosanctum Concilium 102). It also sanctifies the day through the Liturgy of the Hours, the public prayer of the Church, rooted in the Psalms' praise of God seven times a day. Vatican II asked that the Hours be prayed by the clergy and encouraged the laity to take part. The Eastern Churches have their own calendars and offices.",
          why: "The liturgical year and the Hours shape Catholic prayer and give a framework for the spiritual life studied later in this subject.",
          outcomes: [
            "The theology of Sunday and the liturgical year (Sacrosanctum Concilium 102–111; Catechism 1163–1173)",
            "The Liturgy of the Hours as the prayer of Christ and his Church (Sacrosanctum Concilium 83–101; Catechism 1174–1178)",
            "How the calendar is governed by liturgical law, and how Eastern calendars differ",
          ],
          teaching:
            "Church teaching: Sacrosanctum Concilium chapters 4–5. The calendar and its rules are liturgical law (General Norms for the Liturgical Year and the Calendar); holy days of obligation are partly set by episcopal conferences. Popular devotions are encouraged in harmony with the liturgy (Directory on Popular Piety).",
          resources: [
            { id: "st-ccc-liturgical-year", role: "start", section: "Paragraphs 1163–1178" },
            { id: "sacrosanctum-concilium", role: "core", section: "Chapters 4–5 (paragraphs 83–111)", reviewed: "sections" },
            { id: "st-bible-psalms-119", role: "primary", section: "Verse 164", reviewed: "sections" },
            { id: "universal-norms-liturgical-year", role: "primary" },
            { id: "directory-popular-piety", role: "further" },
            { id: "usccb-liturgical-year", role: "further" },
          ],
          related: ["liturgical-year", "holy-days-of-obligation", "advent", "lent"],
        },
      ],
    },
    {
      id: "spiritual-theology",
      title: "Spiritual Theology: The Carmelite, Ignatian and Other Traditions",
      level: "intermediate",
      description: "Growth in holiness and prayer; the Benedictine, Franciscan, Dominican, Carmelite and Ignatian traditions; and the states of life.",
      lessons: [
        {
          slug: "growth-in-holiness",
          title: "Holiness, Prayer and Growth in the Spiritual Life",
          level: "intermediate",
          intro:
            "All the baptized are called to the fullness of Christian life and the perfection of charity (Catechism 2013). Aquinas distinguished three degrees of charity, in beginners, the proficient and the perfect, which later writers linked to purgative, illuminative and unitive ways. Francis de Sales insisted that devotion suits every vocation, the soldier, the worker and the married person as much as the monk. Holiness passes by way of the Cross and requires ascesis, but the Catechism notes that extraordinary mystical graces are given only to some (2014).",
          why: "Spiritual theology studies how grace actually transforms a life. It connects the theology of grace (Subject 10) with prayer and practice.",
          outcomes: [
            "The universal call to holiness and the place of ascesis (Catechism 2012–2016)",
            "Aquinas's three degrees of charity and the classic “three ways”",
            "Why holiness is possible in every state of life, and why extraordinary experiences are not required",
          ],
          teaching:
            "Church teaching: the universal call to holiness (Lumen Gentium 39–42; Catechism 2013). The “three ways” are a traditional framework of spiritual theology, not dogma. Ascetical practices should be moderate and undertaken with guidance; they are never a substitute for medical or psychological care.",
          pastoralNote: "Spiritual growth is gradual and rarely dramatic, and holiness does not depend on unusual experiences. Fasting and other penances should be moderate and suited to your health and state of life; if you have a history of disordered eating, or a medical condition, follow medical advice. A spiritual director or confessor can help you discern what is right for you.",
          resources: [
            { id: "st-ccc-holiness", role: "start", section: "Paragraphs 2012–2016", reviewed: "sections" },
            { id: "st-devout-life", role: "core", section: "Part I, chapters 1–4", reviewed: "sections" },
            { id: "st-summa-ii-ii-q24", role: "primary", section: "Article 9 (the three degrees of charity)", reviewed: "sections" },
            { id: "lumen-gentium", role: "primary", section: "Chapter 5 (paragraphs 39–42)", reviewed: "sections" },
            { id: "aquinas-summa-ii-ii-q83", role: "further", why: "Aquinas on prayer." },
            { id: "augustine-letter-130-proba", role: "further", why: "Augustine's letter on how to pray." },
            { id: "bk-garrigou-three-ages", role: "book" },
            { id: "st-nd-step-on-prayer", role: "course", why: "Optional and paid: a guided six-week course on prayer in the Catholic tradition. Everything needed for this lesson is free above." },
          ],
          related: ["what-is-prayer", "daily-spiritual-life", "fasting-and-abstinence"],
        },
        {
          slug: "benedictine-franciscan-dominican",
          title: "Benedictine, Franciscan and Dominican Spirituality",
          level: "intermediate",
          intro:
            "Benedict's Rule organizes a life of prayer, obedience and stability in community around the “Work of God”, the liturgical office. Francis of Assisi embraced radical poverty and fraternity, and Bonaventure gave Franciscan spirituality its theological form. Dominic founded an Order of Preachers; its motto, drawn from Aquinas, is to contemplate and hand on to others the fruits of contemplation. Catherine of Siena, a Dominican tertiary and Doctor of the Church, taught discretion and love for the Church.",
          why: "These schools show that one Gospel produces different, complementary ways of holiness, each still alive in the Church.",
          outcomes: [
            "The Benedictine life of liturgical prayer, obedience and stability in the Rule",
            "Franciscan poverty and fraternity, and Bonaventure's synthesis",
            "Dominican preaching and contemplation, and Catherine of Siena",
          ],
          teaching:
            "These are approved spiritual traditions within the Church, not alternative doctrines. Their emphases differ legitimately; none is required of all the faithful.",
          resources: [
            { id: "st-b16-benedict", role: "start", reviewed: "sections" },
            { id: "b16-audience-francis", role: "start", alt: true },
            { id: "benedict-rule", role: "core", section: "The Prologue, and chapters 4 (end), 19 and 73", reviewed: "sections" },
            { id: "st-b16-bonaventure", role: "primary", reviewed: "sections" },
            { id: "st-b16-dominic", role: "primary", reviewed: "sections" },
            { id: "st-summa-ii-ii-q188", role: "primary", section: "Article 6", reviewed: "sections" },
            { id: "catherine-dialogue", role: "primary", section: "“A Treatise of Discretion”", reviewed: "sections" },
            { id: "b16-audience-catherine", role: "further" },
          ],
          related: ["francis-of-assisi", "catherine-of-siena", "thomas-aquinas"],
        },
        {
          slug: "carmelite-spirituality",
          title: "Carmelite Spirituality: Teresa, John of the Cross and Thérèse",
          level: "intermediate",
          intro:
            "Teresa of Ávila described the soul as an interior castle whose gate is prayer, with seven dwelling places leading to union with God. John of the Cross described the “dark night” in which God purifies the senses and the spirit, leading beginners toward contemplation. Thérèse of Lisieux, a Doctor of the Church, taught a “little way” of trust and love open to everyone. All three are Doctors of the Church; none teaches that visions or extraordinary experiences are the goal.",
          why: "The Carmelites are the Church's classic teachers of prayer; their writings remain the reference point for mystical theology.",
          outcomes: [
            "Teresa's “interior castle” and her definition of mental prayer as friendship with God (Catechism 2709)",
            "John of the Cross on the dark night, and why it is a purification rather than a punishment",
            "Thérèse's “little way” of trust and love",
          ],
          teaching:
            "All three are Doctors of the Church; their teaching is approved but is spiritual theology, not dogma. The “dark night” of John of the Cross is a spiritual concept and should not be confused with depression, which calls for appropriate care.",
          pastoralNote: "The “dark night” described by John of the Cross is a stage of prayer, not a diagnosis. Persistent sadness, hopelessness or loss of interest may be signs of depression, which is not a spiritual failure and deserves medical or psychological help alongside spiritual support.",
          resources: [
            { id: "b16-audience-teresa", role: "start", reviewed: "sections" },
            { id: "st-ccc-contemplation", role: "core", section: "Paragraphs 2709–2719", reviewed: "sections" },
            { id: "st-interior-castle", role: "primary", section: "The First Mansions, chapter 1; the Seventh Mansions", reviewed: "sections" },
            { id: "john-cross-dark-night", role: "primary", section: "Book I, the night of sense (beginning with the first stanza and chapter 8)", reviewed: "sections" },
            { id: "therese-story-of-a-soul", role: "primary", section: "Chapters 9–10 (Manuscripts B and C)" },
            { id: "st-b16-john-of-the-cross", role: "further", reviewed: "sections" },
            { id: "b16-audience-therese", role: "further", reviewed: "sections" },
            { id: "teresa-way-of-perfection", role: "further" },
          ],
          related: ["teresa-of-avila", "therese-of-lisieux", "how-to-pray"],
        },
        {
          slug: "ignatian-spirituality",
          title: "Ignatian Spirituality and the Spiritual Exercises",
          level: "intermediate",
          intro:
            "Ignatius of Loyola's Spiritual Exercises are a structured retreat in four “weeks”, beginning with the “Principle and Foundation”: we are created to praise, reverence and serve God. They include methods of prayer, the daily examen, contemplation of Christ's life and the “Contemplation to Gain Love”. They also include notes on scruples. Their rules for the discernment of spirits teach how to recognize consolation and desolation and how to act in each. The Exercises are meant to be given by an experienced guide.",
          why: "The Exercises have shaped Catholic spirituality and pastoral practice since the sixteenth century, and their rules for discernment are widely used.",
          outcomes: [
            "The structure of the Exercises and the Principle and Foundation",
            "The examen and Ignatian contemplation of the Gospels",
            "The rules for discernment and the role of the director",
          ],
          teaching:
            "The Exercises are an approved spiritual method, not doctrine. They assume a guide; the rules for discernment presuppose a person of good faith seeking God and are not a technique for resolving psychological difficulties.",
          resources: [
            { id: "gallagher-discernment-handouts", role: "start" },
            { id: "ignatius-spiritual-exercises", role: "core", section: "The Principle and Foundation; the rules for discernment of spirits (First and Second Weeks)", reviewed: "sections" },
            { id: "st-bible-1john-4", role: "primary", section: "Verses 1–6", reviewed: "sections" },
            { id: "st-ccc-guides-for-prayer", role: "further", section: "Paragraph 2690 (spiritual direction)", reviewed: "sections" },
          ],
          related: ["discernment", "discovering-your-vocation"],
        },
        {
          slug: "states-of-life",
          title: "States of Life: Laity, Marriage and Consecrated Life",
          level: "intermediate",
          intro:
            "Vatican II taught that the laity, by Baptism, share in Christ's priestly, prophetic and royal office, and have a “secular character”: they seek the Kingdom by ordering temporal affairs according to God. Marriage and family life are a path to holiness; John Paul II called the family a “domestic church” and marriage a source of sanctification. Consecrated life, by the evangelical counsels of poverty, chastity and obedience, is a gift to the Church; Vatican II asked religious institutes to renew themselves by returning to their sources and the spirit of their founders.",
          why: "Spiritual theology is incomplete without the concrete forms of life in which people seek holiness. This lesson completes the coverage of laity and religious life promised in E4.",
          outcomes: [
            "The vocation and secular character of the laity (Lumen Gentium 31; Christifideles Laici 15)",
            "Marriage and family as a path to holiness (Familiaris Consortio)",
            "Consecrated life and the evangelical counsels, and the renewal of religious life after Vatican II",
          ],
          teaching:
            "Church teaching: Lumen Gentium chapters 4 and 6; Apostolicam Actuositatem; Perfectae Caritatis; Christifideles Laici; Vita Consecrata; Familiaris Consortio. The particular forms of consecrated life are regulated by canon law. The Church teaches that consecrated life has an “objective superiority” as a sign of the Church's holiness (Vita Consecrata 32; Trent, session 24, canon 10), and also that every state of life is called to the same perfection of charity, so that each person's path to holiness is the vocation God gives them.",
          resources: [
            { id: "st-devout-life", role: "start", section: "Part I, chapter 3 (devotion in every vocation)", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Chapter 4 (paragraphs 30–38) and chapter 6 (43–47)", reviewed: "sections" },
            { id: "st-christifideles-laici", role: "primary", section: "Paragraphs 14–17", reviewed: "sections" },
            { id: "familiaris-consortio", role: "primary", section: "Paragraphs 49–64 (the family in the Church's life)", reviewed: "sections" },
            { id: "st-perfectae-caritatis", role: "primary", section: "Paragraphs 1–2", reviewed: "sections" },
            { id: "st-vita-consecrata", role: "primary", section: "Paragraphs 1, 14–22 and 32", reviewed: "sections" },
            { id: "st-apostolicam-actuositatem", role: "further", section: "Paragraphs 2–7", reviewed: "sections" },
            { id: "st-trent-24", role: "further", section: "Canon 10", reviewed: "sections" },
          ],
          related: ["discovering-your-vocation", "marriage-sacrament", "raising-children-in-faith"],
        },
      ],
    },
    {
      id: "mysticism-discernment",
      title: "Mysticism and Discernment",
      level: "advanced",
      description: "Contemplation and mystical theology, discernment and spiritual direction, and prayer in the Christian East.",
      lessons: [
        {
          slug: "contemplation-and-mysticism",
          title: "Contemplation and Mystical Theology",
          level: "advanced",
          intro:
            "Christian mysticism means union with God in Christ, which the Catechism calls “mystical” because it participates in the mysteries of Christ through the sacraments (2014). Dionysius the Areopagite taught that God is beyond every name and is approached through a “divine darkness”, the source of apophatic theology. Aquinas asked whether contemplation belongs only to the intellect or also to the affections. The Church has warned against confusing techniques that produce feelings of calm with Christian contemplation, which is a gift of grace.",
          why: "Mystical theology is often misunderstood as the pursuit of unusual experiences. The tradition presents it as the flowering of ordinary Christian life in love and prayer.",
          outcomes: [
            "What the Catechism means by mystical union and contemplative prayer (2014, 2709–2719)",
            "Dionysius's apophatic “divine darkness”, and Aquinas's question on the contemplative life",
            "The CDF's guidance on Christian meditation and non-Christian methods",
          ],
          terms: [
            { term: "Apophatic theology", meaning: "Speaking of God by denying what he is not, since God exceeds every concept." },
          ],
          teaching:
            "Church teaching: Catechism 2014 and 2709–2719; Orationis Formas (1989). Extraordinary mystical phenomena are not required for holiness and are subject to discernment (Catechism 2014; the 2024 norms studied in Subject 11). Theological accounts of contemplation, Thomist, Carmelite or Dionysian, are theological interpretation.",
          resources: [
            { id: "st-ccc-holiness", role: "start", section: "Paragraph 2014", reviewed: "sections" },
            { id: "st-ccc-contemplation", role: "core", section: "Paragraphs 2709–2719", reviewed: "sections" },
            { id: "st-dionysius-mystical-theology", role: "primary", section: "The Mystic Theology, chapter 1", reviewed: "sections" },
            { id: "st-summa-ii-ii-q180", role: "primary", section: "Article 1", reviewed: "sections" },
            { id: "st-orationis-formas", role: "primary", section: "Paragraphs 1–2 and 26–28", reviewed: "sections" },
            { id: "st-bible-luke-10", role: "further", section: "Verses 38–42", reviewed: "sections" },
            { id: "bk-garrigou-three-ages", role: "book" },
          ],
          related: ["what-is-prayer", "how-to-pray"],
        },
        {
          slug: "discernment-and-direction",
          title: "Discernment of Spirits and Spiritual Direction",
          level: "advanced",
          intro:
            "Scripture urges Christians to test the spirits. John Cassian's Abba Moses called discretion the mother of all virtues, and Ignatius's rules distinguish the movements of consolation and desolation. The Catechism describes spiritual direction as a gift of the Holy Spirit for the common good of prayer (2690). Healthy spiritual direction respects the directee's freedom and conscience; it is not therapy, and it must never involve manipulation, secrecy imposed for control, or abuse of any kind.",
          why: "Discernment is a practical skill for every Christian, and spiritual direction, rightly practiced, is one of the Church's great pastoral gifts. Safeguards matter because direction involves trust.",
          outcomes: [
            "The tradition of discretion and discernment from the desert to Ignatius",
            "What spiritual direction is and what it is not (Catechism 2690)",
            "The signs of healthy direction, and where to seek help if trust has been abused",
          ],
          teaching:
            "Church teaching: Catechism 2690. The rules for discernment are approved spiritual teaching. Spiritual direction is not a sacrament and does not replace professional help for mental health; abuse of any kind in a spiritual relationship should be reported to civil authorities and to the Church.",
          contentNote: "This lesson mentions abuse in spiritual relationships. If you have experienced abuse by a priest, religious or lay minister, you can report it to civil authorities and to the diocese. In the United States, misconduct by a bishop can also be reported through the Catholic Bishop Abuse Reporting Service (linked below). In an emergency, contact local emergency services.",
          resources: [
            { id: "st-ccc-guides-for-prayer", role: "start", section: "Paragraph 2690", reviewed: "sections" },
            { id: "gallagher-discernment-handouts", role: "start", alt: true },
            { id: "ignatius-spiritual-exercises", role: "core", section: "The rules for discernment of spirits", reviewed: "sections" },
            { id: "st-cassian-conference-2", role: "primary", section: "Chapters 1–4 (discretion)", reviewed: "sections" },
            { id: "st-bible-1john-4", role: "primary", section: "Verses 1–6", reviewed: "sections" },
            { id: "catherine-dialogue", role: "further", section: "“A Treatise of Discretion”", reviewed: "sections" },
            { id: "catholic-bishop-abuse-reporting", role: "further", why: "For reporting abuse by a bishop in the United States; report any abuse of a minor to civil authorities first." },
          ],
          related: ["discernment", "discovering-your-vocation"],
        },
        {
          slug: "prayer-in-the-christian-east",
          title: "Prayer and Deification in the Christian East",
          level: "advanced",
          intro:
            "Eastern Christianity, Catholic and Orthodox, understands the spiritual life as divinization: sharing by grace in God's life. John Paul II wrote that the East has particularly expressed this vision, and pointed to monasticism as a model of baptismal life. The Jesus Prayer, “Lord Jesus Christ, Son of God, have mercy on me a sinner,” is central to Eastern prayer of the heart; Orthodox teachers warn that its hesychast methods require a spiritual guide. The Eastern theology of the divine energies (Gregory Palamas) is treated in Subject 14.",
          why: "Eastern spirituality is part of the Catholic Church's own heritage, through the Eastern Catholic Churches, and a meeting point with Orthodoxy.",
          outcomes: [
            "Divinization as the goal of the Christian life in the Eastern tradition (Orientale Lumen 6, 9)",
            "The Jesus Prayer and prayer of the heart, and the need for guidance",
            "How Eastern and Western spiritual traditions complement each other",
          ],
          teaching:
            "Church teaching: Orientale Lumen presents the Eastern spiritual tradition as a treasure of the whole Church. The Jesus Prayer is an approved form of prayer (Catechism 2667–2668). Particular hesychast methods are spiritual practice and require guidance; the theology of the energies is studied in Subject 14 (E6).",
          resources: [
            { id: "orientale-lumen", role: "start", section: "Paragraphs 5–11", reviewed: "sections" },
            { id: "st-oca-jesus-prayer", role: "core", why: "The Jesus Prayer in the words of an Orthodox teacher, including the warning about methods.", reviewed: "sections" },
            { id: "st-cassian-conference-2", role: "primary", section: "Chapters 1–4", reviewed: "sections" },
            { id: "st-dionysius-mystical-theology", role: "further", section: "The Mystic Theology, chapter 1", reviewed: "sections" },
            { id: "bk-schmemann-life-world", role: "book" },
          ],
          related: ["catholic-and-orthodox-differences", "how-to-pray"],
        },
      ],
    },
  ],
};
