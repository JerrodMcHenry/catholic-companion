import type { StudiesSubject } from "../studies";

// Subject 13: Moral Theology, Social Teaching and Bioethics (batch E5). Builds on Subject 3 (natural law, virtue,
// the common good) and Subject 10 (grace). Sensitive lessons (bioethics, sexual ethics) carry pastoral notes and
// require pastoral and safeguarding review (packages 1 and 8). Distinguishes objective moral teaching from personal
// culpability, and binding principles from prudential judgments.
export const moralTheologySocialTeaching: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "How Catholic theology understands the moral life: human acts, conscience, sin and grace; the virtues and the New Law; the Church's social teaching from Rerum Novarum to today; and the ethics of human life and sexuality. These lessons explain the Church's teaching and its reasons. They are educational, not individual medical, legal or pastoral advice.",
  prerequisites:
    "Subject 3's lessons on natural law, virtue and the common good; Subject 10's lessons on grace. The foundational topics on conscience and sin give a gentler first overview.",
  modules: [
    {
      id: "moral-foundations",
      title: "Foundations: Veritatis Splendor and Conscience",
      level: "intermediate",
      description: "Human acts, conscience, sin and responsibility, and the principles of double effect and cooperation.",
      lessons: [
        {
          slug: "morality-of-human-acts",
          title: "Human Acts: Object, Intention and Circumstances",
          level: "intermediate",
          intro:
            "The Catechism teaches that the morality of a human act depends on three sources: the object chosen, the intention, and the circumstances. A good intention cannot make an act good if its object is disordered, “the end does not justify the means”. Aquinas analyzed the goodness of acts in the same terms. In Veritatis Splendor (1993) John Paul II rejected “teleological and proportionalist” theories that deny that some kinds of act can be judged evil by their object alone, and reaffirmed that there are “intrinsically evil” acts.",
          why: "These distinctions are the grammar of Catholic moral reasoning, and they are at the center of the debates in moral theology since the 1960s.",
          outcomes: [
            "The three sources of morality and how they combine (Catechism 1750–1756)",
            "Aquinas's account of the goodness of human acts",
            "What Veritatis Splendor teaches about intrinsically evil acts, and the proportionalist position it rejects",
          ],
          terms: [
            { term: "Object", meaning: "What the person deliberately chooses to do, considered morally (Catechism 1751)." },
            { term: "Intrinsically evil act", meaning: "An act that is wrong by its object, whatever the intention or circumstances (Veritatis Splendor 80)." },
            { term: "Proportionalism", meaning: "A family of theories that judge acts by weighing their goods and evils; Veritatis Splendor rejects them insofar as they deny intrinsically evil acts." },
          ],
          teaching:
            "Church teaching: Catechism 1749–1761; Veritatis Splendor 71–83, an encyclical, which rejects proportionalist theories insofar as they deny intrinsically evil acts. Discussion continues among moral theologians on how to describe the moral object in difficult cases.",
          resources: [
            { id: "st-ccc-moral-sources", role: "start", section: "Paragraphs 1750–1754", reviewed: "sections" },
            { id: "st-ccc-good-and-evil-acts", role: "core", section: "Paragraphs 1755–1756", reviewed: "sections" },
            { id: "veritatis-splendor", role: "core", section: "Paragraphs 71–83", reviewed: "sections" },
            { id: "st-summa-i-ii-q18", role: "primary", section: "Articles 2, 4 and 6", reviewed: "sections" },
            { id: "st-bible-romans-2", role: "primary", section: "Verses 14–16", reviewed: "sections" },
            { id: "bk-pinckaers-sources", role: "book" },
          ],
          related: ["how-catholics-decide-right-and-wrong", "what-is-sin"],
        },
        {
          slug: "conscience-and-its-formation",
          title: "Conscience and Its Formation",
          level: "intermediate",
          intro:
            "Vatican II described conscience as a person's “most secret core” and “sanctuary” (CCC 1776, quoting Gaudium et Spes 16), where one is alone with God, and where a law not of one's own making speaks. Newman called conscience “the aboriginal Vicar of Christ” and said he would toast conscience first and the Pope afterwards, meaning a conscience formed by truth, not private preference. Conscience must be followed, but it can err; the Church teaches that it must be formed, and that ignorance may or may not be culpable. Aquinas asked whether an erring conscience binds.",
          why: "Conscience is invoked on all sides of moral debates. Understanding its dignity and its need for formation guards against both legalism and relativism.",
          outcomes: [
            "What conscience is, and why one must follow a certain conscience (Gaudium et Spes 16; Catechism 1776–1782)",
            "The formation of conscience, and culpable and inculpable error (Catechism 1783–1794)",
            "Newman's and Aquinas's accounts, and Veritatis Splendor on conscience and truth",
          ],
          teaching:
            "Church teaching: Gaudium et Spes 16; Catechism 1776–1802; Veritatis Splendor 54–64. Newman's Letter is a classic theological text. The Church teaches both the dignity of conscience and its duty to seek the truth; it does not teach that a sincere conscience makes an act objectively right.",
          pastoralNote: "Forming your conscience is a lifelong and gentle work, not a source of constant self-examination. If moral decisions leave you persistently anxious, doubting or fearful of sin where there is none, you may be experiencing scrupulosity. It usually helps more to follow the guidance of one trusted confessor, and, where appropriate, a qualified counselor, than to keep re-examining yourself alone.",
          resources: [
            { id: "st-ccc-conscience", role: "start", section: "Paragraph 1776", reviewed: "sections" },
            { id: "gaudium-et-spes", role: "core", section: "Paragraph 16", reviewed: "sections" },
            { id: "st-ccc-conscience-formation", role: "core", section: "Paragraphs 1783–1785", reviewed: "sections" },
            { id: "st-ccc-erroneous-judgment", role: "core", section: "Paragraphs 1790–1794", reviewed: "sections" },
            { id: "st-newman-norfolk-5", role: "primary", reviewed: "sections" },
            { id: "st-summa-i-ii-q19", role: "primary", section: "Articles 5–6", reviewed: "sections" },
            { id: "veritatis-splendor", role: "further", section: "Paragraphs 54–64", reviewed: "sections" },
          ],
          related: ["conscience", "how-catholics-decide-right-and-wrong"],
        },
        {
          slug: "sin-responsibility-mercy",
          title: "Sin, Responsibility and Mercy",
          level: "intermediate",
          intro:
            "The Catechism distinguishes mortal sin, which requires grave matter, full knowledge and deliberate consent, from venial sin. It also teaches that responsibility for an act can be diminished or removed by ignorance, fear, habit, inordinate attachments and other psychological or social factors (1735). John Paul II rejected the theory that mortal sin consists only in a “fundamental option” against God, while affirming that God's mercy is greater than any sin. Judging the gravity of an act is not the same as judging a person's guilt, which belongs to God.",
          why: "The difference between the objective gravity of an act and the culpability of a person is essential for honest moral teaching and for pastoral care.",
          outcomes: [
            "The conditions for mortal sin and the difference from venial sin (Catechism 1854–1864)",
            "What diminishes responsibility (Catechism 1735), and why objective gravity differs from personal guilt",
            "The debate over the “fundamental option” and its resolution in Church teaching",
          ],
          teaching:
            "Church teaching: Catechism 1735, 1854–1864; Reconciliatio et Paenitentia 17; Veritatis Splendor 65–70. The Church never judges the state of an individual soul. Psychological illness can affect freedom and responsibility; it is not in itself a moral failure.",
          pastoralNote: "This lesson explains Church teaching; it is not a way to diagnose yourself or anyone else. God's mercy is offered to everyone, and mental illness, addiction or trauma can reduce responsibility in ways only God fully sees. If guilt or fear about sin is overwhelming you, speak with a priest you trust, and, where appropriate, a qualified counselor or doctor.",
          resources: [
            { id: "st-ccc-sin-gravity", role: "start", section: "Paragraphs 1854–1864", reviewed: "sections" },
            { id: "st-ccc-responsibility", role: "core", section: "Paragraph 1735", reviewed: "sections" },
            { id: "reconciliatio-et-paenitentia", role: "primary", section: "Paragraph 17", reviewed: "sections" },
            { id: "veritatis-splendor", role: "primary", section: "Paragraphs 65–70", reviewed: "sections" },
            { id: "st-summa-i-ii-q88", role: "primary", section: "Articles 1–2", reviewed: "sections" },
          ],
          related: ["what-is-sin", "mortal-and-venial-sin", "does-god-still-love-me"],
        },
        {
          slug: "double-effect-and-cooperation",
          title: "Double Effect and Cooperation with Evil",
          level: "advanced",
          intro:
            "Aquinas argued that killing in self-defense can be lawful because one act can have two effects, one intended and one not (Summa II-II, q. 64, a. 7). Later moralists formulated the “principle of double effect”: an act with a foreseen bad effect may be permitted if the act itself is not evil, the bad effect is not intended or used as a means, and there is a proportionate reason. Related principles distinguish formal cooperation in another's evil, which shares the intention, from material cooperation, which may be justified when remote and for grave reason. The CDF applied these principles in 2020 to certain vaccines.",
          why: "These principles are tools for hard cases in medicine, war and economic life, and they are widely discussed in secular ethics.",
          outcomes: [
            "Aquinas's text on self-defense and the later formulation of double effect",
            "Formal and material cooperation, and how the CDF applied them (2020)",
            "The main philosophical criticisms and defenses of double effect",
          ],
          teaching:
            "The principle of double effect and the distinctions in cooperation are developments of the moral theology tradition, used by the Magisterium (for example in the CDF note of 2020), but their precise formulation is a matter of theological discussion. The Stanford Encyclopedia entry is a philosophical, not Catholic, assessment.",
          resources: [
            { id: "st-summa-ii-ii-q64", role: "start", section: "Article 7", reviewed: "sections" },
            { id: "st-sep-double-effect", role: "core" },
            { id: "st-cdf-vaccines-2020", role: "primary", reviewed: "sections" },
            { id: "st-ccc-respect-for-life", role: "further", section: "Paragraphs 2263–2265 (legitimate defense)" },
          ],
          related: ["how-catholics-decide-right-and-wrong", "human-life-dignity"],
        },
      ],
    },
    {
      id: "virtues-and-law",
      title: "Virtues and Law in Aquinas",
      level: "intermediate",
      description: "The theological virtues, the infused moral virtues, and the New Law of the Gospel.",
      lessons: [
        {
          slug: "faith-hope-charity",
          title: "Faith, Hope and Charity",
          level: "intermediate",
          intro:
            "The theological virtues have God as their object and are given by grace (Catechism 1812). Paul names faith, hope and love as the three that remain. Aquinas called charity friendship with God and the “form” of all the virtues. Benedict XVI's Deus Caritas Est reflected on love, eros and agape; Spe Salvi on hope; and Lumen Fidei on faith.",
          why: "Christian morality is not only rules but the life of faith, hope and love; these virtues connect moral theology with grace and prayer.",
          outcomes: [
            "What the theological virtues are and how they differ from the human virtues (Catechism 1804–1829)",
            "Aquinas on hope, and on charity as friendship and the form of the virtues",
            "Benedict XVI's account of love in Deus Caritas Est",
          ],
          teaching: "Church teaching: Catechism 1812–1829. Aquinas's account of charity as form of the virtues is a theological explanation widely followed.",
          resources: [
            { id: "st-ccc-theological-virtues", role: "start", section: "Paragraphs 1812–1829", reviewed: "sections" },
            { id: "st-ti-theological-virtues", role: "start", alt: true },
            { id: "st-summa-ii-ii-q23", role: "core", section: "Articles 1 and 8", reviewed: "sections" },
            { id: "st-summa-ii-ii-q17", role: "primary", section: "Article 1", reviewed: "sections" },
            { id: "st-bible-1corinthians-13", role: "primary", section: "The whole chapter", reviewed: "sections" },
            { id: "st-deus-caritas-est", role: "primary", section: "Paragraphs 2–18", reviewed: "sections" },
          ],
          related: ["virtues", "what-is-faith"],
        },
        {
          slug: "infused-virtues",
          title: "Infused Virtues and the Christian Moral Life",
          level: "advanced",
          intro:
            "Aquinas held that besides the moral virtues acquired by practice there are moral virtues infused by God with grace, ordered to our supernatural end, and that the virtues are connected through prudence and charity. The Catechism presents the four cardinal virtues and teaches that the human virtues are purified and elevated by grace (1810). How acquired and infused virtues relate is debated among Thomists.",
          why: "This lesson connects the philosophical ethics of Subject 3 with the theology of grace: what changes in the moral life when it is lived in Christ.",
          outcomes: [
            "The cardinal virtues and their purification by grace (Catechism 1804–1811)",
            "Aquinas on infused moral virtues and the connection of the virtues",
            "The contemporary debate about acquired and infused virtue",
          ],
          teaching:
            "Church teaching: Catechism 1803–1811. The doctrine of infused moral virtues is common Thomist teaching; its relation to acquired virtue is an open theological question.",
          resources: [
            { id: "st-ccc-human-virtues", role: "start", section: "Paragraphs 1804–1811", reviewed: "sections" },
            { id: "st-summa-i-ii-q63", role: "core", section: "Articles 3–4", reviewed: "sections" },
            { id: "st-summa-i-ii-q65", role: "primary", section: "Article 2", reviewed: "sections" },
            { id: "aquinas-summa-i-ii-q61", role: "further" },
            { id: "st-bible-galatians-5", role: "primary", section: "Verses 13–26", reviewed: "sections" },
            { id: "bk-pieper-cardinal-virtues", role: "book" },
          ],
          related: ["virtues", "capital-sins"],
        },
        {
          slug: "new-law-of-the-gospel",
          title: "The New Law of the Gospel",
          level: "intermediate",
          intro:
            "Aquinas taught that the New Law is chiefly the grace of the Holy Spirit given through faith in Christ, and only secondarily written words. The Catechism calls it the perfection of the divine law, expressed above all in the Sermon on the Mount (1965–1974). Veritatis Splendor opens with the rich young man, presenting morality as following Christ. Pinckaers argued that moral theology should return to happiness, virtue and the New Law rather than obligation alone.",
          why: "The New Law shows the specifically Christian character of moral theology, beyond natural law.",
          outcomes: [
            "The New Law as the grace of the Spirit (Summa I-II, q. 106, a. 1)",
            "The Sermon on the Mount and the Catechism's account of the Law of the Gospel",
            "Veritatis Splendor's reading of the rich young man",
          ],
          teaching: "Church teaching: Catechism 1965–1986; Veritatis Splendor 6–27. Pinckaers's renewal of moral theology is an influential theological program.",
          resources: [
            { id: "st-ccc-new-law", role: "start", section: "Paragraphs 1965–1974", reviewed: "sections" },
            { id: "st-summa-i-ii-q106", role: "core", section: "Article 1", reviewed: "sections" },
            { id: "st-bible-matthew-5", role: "primary", section: "Matthew 5–7", reviewed: "sections" },
            { id: "veritatis-splendor", role: "primary", section: "Paragraphs 6–27" },
            { id: "st-summa-i-ii-q107", role: "further", section: "Article 1", reviewed: "sections" },
            { id: "bk-pinckaers-sources", role: "book" },
          ],
          related: ["ten-commandments", "what-did-jesus-teach"],
        },
      ],
    },
    {
      id: "catholic-social-teaching",
      title: "Catholic Social Teaching",
      level: "intermediate",
      description: "The development and principles of the Church's social doctrine, and its application to work, politics, peace, migration and creation, including liberation theology.",
      lessons: [
        {
          slug: "development-of-cst",
          title: "Catholic Social Teaching: From Rerum Novarum to Magnifica Humanitas",
          level: "intermediate",
          intro:
            "Leo XIII's Rerum Novarum (1891), on the condition of workers, began the modern tradition of social encyclicals. Pius XI's Quadragesimo Anno (1931) formulated subsidiarity; John XXIII's Pacem in Terris (1963) set out rights and duties; Paul VI's Populorum Progressio (1967) spoke of integral development; John Paul II wrote Laborem Exercens, Sollicitudo Rei Socialis and Centesimus Annus; Benedict XVI Caritas in Veritate; Francis Laudato Si' and Fratelli Tutti. Leo XIV's Magnifica Humanitas (2026) marked the 135th anniversary of Rerum Novarum by addressing artificial intelligence.",
          why: "Social teaching developed in response to new questions. Knowing its history shows both its continuity and how its principles are applied to new situations.",
          outcomes: [
            "The main social encyclicals and the question each answered",
            "How social teaching combines permanent principles with judgments about changing circumstances",
            "Where the Compendium of the Social Doctrine of the Church summarizes it",
          ],
          teaching:
            "Church teaching: the social encyclicals and the Compendium. The Compendium distinguishes permanent principles from their application; John Paul II wrote that the Church does not offer models of economic systems of her own (Centesimus Annus 43). Applying the principles to particular policies often involves prudential judgment on which Catholics may legitimately disagree.",
          resources: [
            { id: "compendium-social-doctrine", role: "start", section: "Paragraphs 160–163 (the permanent principles)", reviewed: "sections" },
            { id: "rerum-novarum", role: "core", section: "Paragraphs 1–3 and 45", reviewed: "sections" },
            { id: "centesimus-annus", role: "primary", section: "Paragraphs 42–43", reviewed: "sections" },
            { id: "st-magnifica-humanitas", role: "primary", section: "Paragraphs 1–4", reviewed: "sections" },
            { id: "st-populorum-progressio", role: "further", section: "Paragraph 14", reviewed: "sections" },
            { id: "st-caritas-in-veritate", role: "further" },
            { id: "bk-himes-cst-commentaries", role: "book" },
          ],
          related: ["what-is-catholic-social-teaching"],
        },
        {
          slug: "principles-of-cst",
          title: "Dignity, Common Good, Solidarity and Subsidiarity",
          level: "intermediate",
          intro:
            "The Compendium names the permanent principles of social doctrine: the dignity of the human person, the common good, subsidiarity and solidarity. Pius XI defined subsidiarity: it is wrong to take from individuals or lower communities what they can do themselves and give it to a larger one. John Paul II described solidarity not as vague compassion but as a firm, lasting commitment to the common good (Sollicitudo Rei Socialis 38). Subject 3 studied the common good philosophically; this lesson studies the Church's social principles.",
          why: "These principles are the shared vocabulary of Catholic social thought, and they are often quoted selectively from both political directions.",
          outcomes: [
            "The four permanent principles and how they belong together (Compendium 160–208)",
            "Subsidiarity in Quadragesimo Anno 79, and solidarity in Sollicitudo Rei Socialis 38",
            "Rights and responsibilities in Pacem in Terris",
          ],
          teaching:
            "Church teaching: the principles are binding as principles. How they are balanced in a particular policy is often a prudential judgment. Neither subsidiarity nor solidarity may be invoked alone against the other.",
          resources: [
            { id: "st-ccc-society", role: "start", section: "Paragraphs 1878–1885", reviewed: "sections" },
            { id: "compendium-social-doctrine", role: "core", section: "Paragraphs 160–208", reviewed: "sections" },
            { id: "st-quadragesimo-anno", role: "primary", section: "Paragraph 79", reviewed: "sections" },
            { id: "st-sollicitudo-rei-socialis", role: "primary", section: "Paragraphs 36–40", reviewed: "sections" },
            { id: "st-pacem-in-terris", role: "primary", section: "Paragraphs 8–38 (rights and duties)", reviewed: "sections" },
            { id: "st-ccc-common-good", role: "further", section: "Paragraphs 1905–1912", reviewed: "sections" },
            { id: "st-ccc-solidarity", role: "further", section: "Paragraphs 1939–1942", reviewed: "sections" },
            { id: "st-ti-hittinger-common-good", role: "further" },
            { id: "bk-himes-cst-commentaries", role: "book" },
          ],
          related: ["what-is-catholic-social-teaching", "human-life-dignity"],
        },
        {
          slug: "work-property-economy",
          title: "Work, Property and the Economy",
          level: "intermediate",
          intro:
            "Leo XIII defended private property and also a just wage sufficient to support a worker. The Catechism teaches the universal destination of goods: private property is legitimate but subordinate to the purpose that the earth's goods serve all (2402–2406). John Paul II taught the priority of labor over capital and, after the fall of communism, affirmed the market economy within a strong juridical framework while warning against a capitalism without ethical limits. Benedict XVI asked that the economy make room for gratuitousness and the “logic of gift”.",
          why: "Economic questions are where social teaching meets daily life, and where it is most often recruited for opposing policies.",
          outcomes: [
            "The dignity of work and the just wage (Rerum Novarum 45; Laborem Exercens)",
            "Private property and the universal destination of goods (Catechism 2402–2406)",
            "What Centesimus Annus says about the market, the state and business",
          ],
          teaching:
            "Church teaching: Catechism 2401–2463; Rerum Novarum; Laborem Exercens; Centesimus Annus 42–48; Caritas in Veritate. The Church proposes principles, not an economic model; Catholics legitimately disagree about policies such as taxation, regulation or minimum-wage laws, while being bound by the principles.",
          resources: [
            { id: "st-ccc-universal-destination", role: "start", section: "Paragraphs 2402–2406", reviewed: "sections" },
            { id: "laborem-exercens", role: "core", section: "Paragraphs 6 and 12–19", reviewed: "sections" },
            { id: "rerum-novarum", role: "primary", section: "Paragraph 45 (the just wage)", reviewed: "sections" },
            { id: "centesimus-annus", role: "primary", section: "Paragraphs 42–48", reviewed: "sections" },
            { id: "st-caritas-in-veritate", role: "primary", section: "Paragraphs 34–42", reviewed: "sections" },
            { id: "st-ccc-economic-activity", role: "further", section: "Paragraphs 2419–2425", reviewed: "sections" },
            { id: "bk-himes-cst-commentaries", role: "book" },
          ],
          related: ["what-is-catholic-social-teaching", "money-success-and-generosity"],
        },
        {
          slug: "politics-war-peace",
          title: "Political Authority, War and Peace",
          level: "intermediate",
          intro:
            "Gaudium et Spes grounds political community in the common good, and the Catechism sets out the duties of citizens and authorities. The Church's just-war criteria require that the damage inflicted by the aggressor be lasting, grave and certain, that other means be ineffective, that there be serious prospects of success, and that the use of arms not produce evils graver than the evil to be eliminated; the judgment belongs to those responsible for the common good (Catechism 2309). Pope Francis wrote that it is very difficult today to invoke these criteria, given modern weapons (Fratelli Tutti 258). The same principles of dignity and the common good underlie the Church's teaching on the death penalty. Aquinas held that public authority may put a dangerous offender to death for the good of the community (Summa II-II q. 64 a. 2), and the Catechism long allowed it in extreme cases; John Paul II judged that such cases are very rare, if they exist at all in practice (Evangelium Vitae 56). In 2018 Pope Francis approved a revision of Catechism 2267: the death penalty is “inadmissible because it is an attack on the inviolability and dignity of the person” (CCC 2267).",
          why: "War and political responsibility raise urgent moral questions, and Church teaching here combines firm principles with prudential judgments.",
          outcomes: [
            "The moral basis of political authority and civic duties (Gaudium et Spes 74; Catechism 2238–2246)",
            "The just-war criteria and who judges them (Catechism 2309)",
            "How recent popes have assessed war, and how to weigh different levels of teaching",
            "The current teaching on the death penalty (Catechism 2267, revised 2018), its development from Aquinas and Evangelium Vitae, and the dignity on which it rests",
          ],
          teaching:
            "Church teaching: Catechism 2302–2317; the just-war criteria are traditional and authoritative. Their application to a particular war is a prudential judgment (Catechism 2309). Fratelli Tutti 258 is papal teaching that expresses grave doubt about the use of the criteria today; theologians debate how it develops the tradition. On the death penalty: the current authoritative teaching is Catechism 2267 as revised in 2018 by Pope Francis (rescript of the CDF), which teaches that it is inadmissible and that the Church works for its abolition; Fratelli Tutti 263–270 and Dignitas Infinita 34 repeat it. The CDF presented the revision as an authentic development of doctrine, in continuity with Evangelium Vitae, explaining that earlier acceptance of the penalty belonged to a different understanding of penal sanctions and of the means available to protect society (Letter to the Bishops, 2018, 7–8). Aquinas’s argument and the earlier text of the Catechism are historical positions, now superseded as the Church’s teaching; how the revision relates to that earlier teaching is discussed by theologians. Legitimate defense, including the defense of society, is unaffected (Catechism 2263–2265).",
          resources: [
            { id: "st-ccc-peace", role: "start", section: "Paragraphs 2302–2317 (especially 2309)", reviewed: "sections" },
            { id: "gaudium-et-spes", role: "core", section: "Paragraphs 73–76 (political community) and 77–82 (peace)", reviewed: "sections" },
            { id: "st-ccc-political-community", role: "primary", section: "Paragraphs 2238–2246" },
            { id: "st-pacem-in-terris", role: "primary", section: "Paragraphs 109–119 (disarmament)" },
            { id: "st-fratelli-tutti", role: "primary", section: "Paragraphs 256–262 (war) and 263–270 (the death penalty)", reviewed: "sections" },
            { id: "st-ccc-respect-for-life", role: "primary", section: "Paragraph 2267 (revised 2018) and 2263–2266", reviewed: "sections" },
            { id: "st-cdf-2267-letter-2018", role: "primary", section: "Paragraphs 2–8", reviewed: "sections" },
            { id: "st-cdf-2267-rescript-2018", role: "further", reviewed: "sections" },
            { id: "evangelium-vitae", role: "further", section: "Paragraph 56", reviewed: "sections" },
            { id: "st-summa-ii-ii-q64", role: "further", section: "Article 2 (a historical position)", reviewed: "sections" },
            { id: "dignitas-infinita", role: "further", section: "Paragraph 34", reviewed: "sections" },
            { id: "compendium-social-doctrine", role: "further", section: "Paragraphs 494–520 (peace)" },
          ],
          related: ["what-is-catholic-social-teaching"],
        },
        {
          slug: "development-migration-creation",
          title: "Integral Development, Migration and Care for Creation",
          level: "intermediate",
          intro:
            "Paul VI taught that true development must be the development of every person and of the whole person (Populorum Progressio 14). The Catechism teaches that prosperous nations should welcome foreigners as far as they are able, and that immigrants must respect the laws and heritage of the country that receives them (2241). Pope Francis wrote that migration ought ideally to be unnecessary, but that until conditions improve, our response to migrants can be summarized in four words: welcome, protect, promote and integrate. Laudato Si' proposes an “integral ecology” connecting care for creation and care for the poor, while stating that the Church does not presume to settle scientific questions or replace politics.",
          why: "Migration and the environment are among the most debated issues today; the documents themselves distinguish principles from policy.",
          outcomes: [
            "Integral human development (Populorum Progressio 14)",
            "The balanced principles on migration (Catechism 2241; Fratelli Tutti 129–132)",
            "Integral ecology in Laudato Si', and the limits it sets on the Church's role",
          ],
          teaching:
            "Church teaching: Catechism 2241; Populorum Progressio; Laudato Si'; Fratelli Tutti. The principles are binding; concrete immigration levels, border policy and climate policy are prudential matters on which Catholics may disagree, while respecting the principles. Laudato Si' 188 explicitly leaves scientific and political questions open to debate.",
          resources: [
            { id: "st-ccc-political-community", role: "start", section: "Paragraph 2241", reviewed: "sections" },
            { id: "st-populorum-progressio", role: "core", section: "Paragraphs 14–21", reviewed: "sections" },
            { id: "st-fratelli-tutti", role: "primary", section: "Paragraphs 129–132", reviewed: "sections" },
            { id: "laudato-si", role: "primary", section: "Paragraphs 137–162 (integral ecology) and 188", reviewed: "sections" },
            { id: "st-caritas-in-veritate", role: "further" },
          ],
          related: ["what-is-catholic-social-teaching"],
        },
        {
          slug: "liberation-theology",
          title: "Liberation Theology and the Preferential Option for the Poor",
          level: "advanced",
          intro:
            "Liberation theology arose in Latin America in the late 1960s, most influentially in Gustavo Gutiérrez's A Theology of Liberation (1971), which reflected on faith from the experience of the poor and oppressed. In 1984 the CDF warned against forms of liberation theology that use concepts from Marxist thought “in an insufficiently critical manner”, while insisting that its warning must not be read as a disavowal of those committed to the “preferential option for the poor”. In 1986 a second instruction set out a positive account of Christian freedom and liberation, including the Church's “love of preference for the poor”. Popes since have taught the option for the poor as part of Catholic social doctrine, most recently Leo XIV in Dilexi Te (2025).",
          why: "Liberation theology raised lasting questions about poverty, injustice and the method of theology; the Church's response distinguishes what it accepted from what it rejected.",
          outcomes: [
            "The origins of liberation theology and its central concern for the poor, in Gutiérrez's own work",
            "What the 1984 instruction criticized, and what it explicitly did not condemn",
            "The 1986 instruction, the option for the poor in later teaching, and Dilexi Te",
          ],
          terms: [
            { term: "Preferential option for the poor", meaning: "A special form of primacy in the exercise of Christian charity toward the poor (Sollicitudo Rei Socialis 42)." },
          ],
          teaching:
            "Church teaching: Libertatis Nuntius (1984) and Libertatis Conscientia (1986), instructions of the CDF approved by the Pope; Sollicitudo Rei Socialis 42; Evangelii Gaudium 186–216; Dilexi Te. The instructions criticize the uncritical use of Marxist analysis, including class struggle as the key to history, not concern for the poor. Assessments of particular theologians vary; Gutiérrez's work should be read in his own words, alongside the instructions.",
          resources: [
            { id: "st-libertatis-nuntius", role: "start", section: "The introduction and sections VII–XI", reviewed: "sections" },
            { id: "st-libertatis-conscientia", role: "core", section: "The introduction and paragraphs 66–70 (love of preference for the poor)", reviewed: "sections" },
            { id: "st-sollicitudo-rei-socialis", role: "primary", section: "Paragraph 42", reviewed: "sections" },
            { id: "st-evangelii-gaudium", role: "primary", section: "Paragraphs 186–201", reviewed: "sections" },
            { id: "st-dilexi-te", role: "primary", section: "Paragraphs 1–3 and chapter 4", reviewed: "sections" },
            { id: "st-bible-luke-4", role: "primary", section: "Verses 16–21", reviewed: "sections" },
            { id: "st-bible-matthew-25", role: "primary", section: "Verses 31–46", reviewed: "sections" },
            { id: "bk-gutierrez-theology-liberation", role: "book" },
          ],
          related: ["what-is-catholic-social-teaching"],
        },
      ],
    },
    {
      id: "bioethics",
      title: "Bioethics: The Beginning and End of Life",
      level: "advanced",
      description: "The principles of Catholic bioethics, and the moral questions at the beginning and end of human life.",
      lessons: [
        {
          slug: "principles-of-bioethics",
          title: "Human Dignity and the Principles of Catholic Bioethics",
          level: "advanced",
          intro:
            "Catholic bioethics rests on the dignity of every human being from conception to natural death, a dignity the DDF's Dignitas Infinita (2024) calls “ontological”, belonging to a person by the very fact of existing. John Paul II taught in Evangelium Vitae that the direct and voluntary killing of an innocent human being is always gravely immoral. From these principles follow the Church's teaching on abortion, euthanasia and reproductive technology, applied in practice through documents such as the U.S. bishops' Ethical and Religious Directives.",
          why: "Bioethical questions affect patients, families and health-care workers; the Church's principles are often misrepresented as mere prohibitions.",
          outcomes: [
            "The dignity of the person as the foundation of bioethics (Dignitas Infinita; Dignitas Personae)",
            "The inviolability of innocent human life (Evangelium Vitae 57)",
            "How principles are applied in Catholic health care",
          ],
          teaching:
            "Church teaching: Evangelium Vitae 57 confirms, with papal authority, that the direct killing of an innocent human being is always gravely immoral. The Ethical and Religious Directives are particular law for Catholic health care in the United States. This lesson is educational, not medical advice; decisions about treatment should be made with medical professionals and, where helpful, a priest or ethicist.",
          resources: [
            { id: "dignitas-infinita", role: "start", section: "Paragraphs 1–9", reviewed: "sections" },
            { id: "evangelium-vitae", role: "core", section: "Paragraphs 52–57", reviewed: "sections" },
            { id: "st-dignitas-personae", role: "primary", section: "Paragraphs 1–10", reviewed: "sections" },
            { id: "st-usccb-erds", role: "further", section: "The general introduction and parts one and three", reviewed: "sections" },
            { id: "bk-ncbc-health-care-ethics", role: "book" },
          ],
          related: ["human-life-dignity"],
        },
        {
          slug: "beginning-of-life",
          title: "The Beginning of Life: Abortion and Reproductive Technology",
          level: "advanced",
          intro:
            "The Church teaches that human life must be respected and protected absolutely from the moment of conception (Catechism 2270), and that direct abortion is gravely immoral (Evangelium Vitae 62). It also teaches that a child is a gift and not a right, and judges that techniques separating procreation from the conjugal act, such as in vitro fertilization, are morally unacceptable (Donum Vitae; Dignitas Personae), while encouraging research into treating infertility. The Church offers healing and reconciliation to anyone affected by abortion.",
          why: "These are among the most contested moral questions of our time; the lesson sets out the Church's reasons precisely and with compassion.",
          outcomes: [
            "The teaching on the beginning of life and on abortion (Catechism 2270–2275; Evangelium Vitae 58–63)",
            "Why the Church judges certain reproductive technologies morally unacceptable (Donum Vitae; Catechism 2373–2379)",
            "The distinction between objective teaching and the Church's mercy toward those affected",
          ],
          teaching:
            "Church teaching: Evangelium Vitae 62 declares, with papal authority, that direct abortion is always a grave moral disorder. Donum Vitae and Dignitas Personae are instructions of the CDF. Questions such as the moral status of particular medical interventions in pregnancy are applied with the principle of double effect. The Church's pastoral concern for women and families is part of its teaching, not an exception to it.",
          contentNote: "This lesson discusses abortion and infertility, which may be painful for some readers.",
          pastoralNote: "If you have been affected by abortion, or are carrying grief over infertility or pregnancy loss, you are not alone, and the Church offers mercy and healing. Project Rachel, linked below, offers confidential help in the United States. For decisions about your own health or pregnancy, please speak with medical professionals.",
          resources: [
            { id: "st-ccc-respect-for-life", role: "start", section: "Paragraphs 2270–2275", reviewed: "sections" },
            { id: "evangelium-vitae", role: "core", section: "Paragraphs 58–63", reviewed: "sections" },
            { id: "st-donum-vitae", role: "primary", section: "Part I and Part II, B", reviewed: "sections" },
            { id: "st-dignitas-personae", role: "primary", section: "Part II (paragraphs 11–23)" },
            { id: "st-ccc-married-love", role: "further", section: "Paragraphs 2373–2379", reviewed: "sections" },
            { id: "usccb-abortion-healing", role: "further", why: "Confidential, compassionate help for anyone affected by abortion." },
            { id: "bk-ncbc-health-care-ethics", role: "book" },
          ],
          related: ["abortion", "human-life-dignity"],
        },
        {
          slug: "end-of-life",
          title: "The End of Life: Euthanasia, Palliative Care and Proportionate Means",
          level: "advanced",
          intro:
            "John Paul II confirmed that euthanasia, an action or omission that of itself and by intention causes death to eliminate suffering, is a grave violation of the law of God (Evangelium Vitae 65). The Church distinguishes euthanasia from forgoing “aggressive” or disproportionate treatment, which can be legitimate (Catechism 2278), and supports palliative care, including pain relief that may shorten life if death is not intended (Catechism 2279). The CDF has taught that food and water, even by artificial means, are in principle ordinary care. The Church does not despair of the salvation of those who die by suicide (Catechism 2282–2283).",
          why: "End-of-life decisions confront many families; precise distinctions protect both patients and conscience.",
          outcomes: [
            "What euthanasia is, and why the Church rejects it and assisted suicide",
            "Proportionate and disproportionate means, and the place of palliative care",
            "The Church's compassionate teaching about those who die by suicide",
          ],
          terms: [
            { term: "Proportionate means", meaning: "Treatment whose expected benefit is not outweighed by its burdens, risks or costs (Iura et Bona; Catechism 2278)." },
          ],
          teaching:
            "Church teaching: Evangelium Vitae 65, with papal authority; Catechism 2276–2283; Iura et Bona; Samaritanus Bonus; the CDF responses on nutrition and hydration (2007). Applying the distinction between proportionate and disproportionate means to a particular patient is a prudential judgment made with medical advice. This lesson is educational, not medical advice.",
          contentNote: "This lesson discusses death, euthanasia and suicide. If you are thinking about suicide, please reach out now: in the United States, call or text 988; elsewhere, visit findahelpline.com. In an emergency, contact local emergency services.",
          pastoralNote: "If you are caring for someone who is dying, or grieving a loss, including a death by suicide, the Church prays with you and does not despair of anyone's salvation. Decisions about care belong with the patient, the family and medical professionals; a priest or hospital chaplain can help you think them through.",
          resources: [
            { id: "st-ccc-respect-for-life", role: "start", section: "Paragraphs 2276–2283", reviewed: "sections" },
            { id: "evangelium-vitae", role: "core", section: "Paragraphs 64–67", reviewed: "sections" },
            { id: "st-iura-et-bona", role: "primary", section: "Part IV (due proportion in the use of remedies)", reviewed: "sections" },
            { id: "st-samaritanus-bonus", role: "primary", section: "Part V, sections 3–4 (nutrition and hydration; palliative care)", reviewed: "sections" },
            { id: "st-cdf-nutrition-hydration", role: "primary", reviewed: "sections" },
            { id: "st-usccb-erds", role: "further", section: "Part five (end-of-life care), including directive 58", reviewed: "sections" },
            { id: "bk-ncbc-health-care-ethics", role: "book" },
          ],
          related: ["human-life-dignity", "catholic-funerals-and-grief", "coping-with-grief"],
        },
      ],
    },
    {
      id: "sexual-ethics",
      title: "Sexual Ethics",
      level: "advanced",
      description: "Marriage, sexuality and the theology of the body, and contested questions in sexual ethics. These lessons require pastoral review.",
      lessons: [
        {
          slug: "marriage-and-sexuality",
          title: "Marriage, Sexuality and the Theology of the Body",
          level: "advanced",
          intro:
            "The Catechism teaches that sexuality affects every aspect of the person, and that chastity is the successful integration of sexuality within the person (2332, 2337). Paul VI taught the inseparable connection between the unitive and procreative meanings of the conjugal act, which grounds the Church's teaching on contraception and its acceptance of natural family planning. John Paul II's catecheses on the “theology of the body” return to Christ's appeal to “the beginning” to show the meaning of the body and of marriage. Karol Wojtyła had developed these ideas philosophically in Love and Responsibility.",
          why: "Sexual ethics is often presented as a list of prohibitions; the Church's teaching begins with the meaning of the body, love and marriage.",
          outcomes: [
            "Chastity as integration and the vocation to love (Catechism 2331–2347)",
            "The unitive and procreative meanings and the teaching of Humanae Vitae (12, 14, 16)",
            "The theology of the body and its roots in Genesis and Matthew 19",
          ],
          teaching:
            "Church teaching: Catechism 2331–2400; Humanae Vitae (1968), an encyclical; Familiaris Consortio. The theology of the body is papal catechesis, not a new dogma. The CDF's Donum Veritatis (1990) addresses how theologians should respond when they disagree with magisterial teaching.",
          resources: [
            { id: "st-ccc-sexuality", role: "start", section: "Paragraphs 2331–2336", reviewed: "sections" },
            { id: "st-ccc-chastity", role: "core", section: "Paragraphs 2337–2347", reviewed: "sections" },
            { id: "humanae-vitae", role: "primary", section: "Paragraphs 12, 14 and 16", reviewed: "sections" },
            { id: "st-jp2-tob-1979", role: "primary", reviewed: "sections" },
            { id: "st-bible-genesis-2", role: "primary", section: "Verses 18–25", reviewed: "sections" },
            { id: "familiaris-consortio", role: "further", section: "Paragraphs 11 and 32", reviewed: "sections" },
            { id: "st-ccc-married-love", role: "further", section: "Paragraphs 2360–2372", reviewed: "sections" },
            { id: "truth-and-meaning-of-human-sexuality", role: "further" },
            { id: "bk-wojtyla-love-responsibility", role: "book" },
          ],
          related: ["sexuality", "marriage-sacrament"],
        },
        {
          slug: "questions-in-sexual-ethics",
          title: "Contested Questions in Sexual Ethics",
          level: "advanced",
          intro:
            "Several questions are debated today. The Church teaches that homosexual acts cannot be approved, that homosexual persons must be accepted with respect, compassion and sensitivity, and that every sign of unjust discrimination is to be avoided (Catechism 2357–2359); the CDF condemned violent malice toward homosexual persons. In 2023 Fiducia Supplicans allowed non-liturgical blessings of couples in irregular situations while affirming the doctrine of marriage. On divorce and remarriage, Familiaris Consortio 84 and Amoris Laetitia chapter 8 both address pastoral discernment; Amoris Laetitia states that it can no longer simply be said that all in “irregular” situations are living in mortal sin, and its interpretation has been debated.",
          why: "These questions are where teaching, pastoral care and public debate meet most sharply. The lesson presents the texts precisely, without caricature.",
          outcomes: [
            "The Church's teaching on homosexuality and its insistence on respect and against unjust discrimination",
            "What Fiducia Supplicans permits and what it excludes",
            "Familiaris Consortio 84, Amoris Laetitia chapter 8, and the debate over its interpretation",
          ],
          teaching:
            "Church teaching: Catechism 2357–2359; the CDF letter of 1986; Familiaris Consortio 84; Amoris Laetitia chapter 8; Fiducia Supplicans. The interpretation of Amoris Laetitia chapter 8 and the reception of Fiducia Supplicans have been disputed among bishops and theologians. The distinction between objective teaching and personal culpability (Catechism 1735) applies throughout.",
          pastoralNote: "These questions touch people's lives and families deeply. Every person is loved by God and has a place in the Church. If you are struggling with questions about your own sexuality or relationships, speak with a priest or counselor you trust. If you have experienced sexual abuse, it is not your fault; please seek help and report it to civil authorities.",
          resources: [
            { id: "st-ccc-chastity", role: "start", section: "Paragraphs 2357–2359", reviewed: "sections" },
            { id: "st-cdf-homosexual-persons", role: "core", section: "Paragraphs 3 and 10–16", reviewed: "sections" },
            { id: "st-fiducia-supplicans", role: "primary", section: "Paragraphs 31–41", reviewed: "sections" },
            { id: "familiaris-consortio", role: "primary", section: "Paragraph 84", reviewed: "sections" },
            { id: "amoris-laetitia", role: "primary", section: "Chapter 8, especially paragraphs 296–306", reviewed: "sections" },
            { id: "st-ccc-offenses-marriage", role: "further", section: "Paragraphs 2380–2391" },
            { id: "st-donum-veritatis", role: "further", section: "Part IV (the Magisterium and theology)" },
          ],
          related: ["sexuality", "marriage-sacrament", "how-catholics-decide-right-and-wrong"],
        },
      ],
    },
  ],
};
