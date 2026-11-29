import type { StudiesSubject } from "../studies";

// Subject 6: Revelation, Tradition and the Magisterium (batch E3). Fundamental theology.
export const revelation: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "Fundamental theology: what revelation is and how faith responds to it; how Scripture and Tradition hand on revelation; how doctrine develops without changing; and how the Church's teaching office serves the word of God.",
  prerequisites: "Subject 0, especially “Faith and Reason” and “Dogma, Doctrine and Theological Opinion”; Subject 5's first module.",
  modules: [
    {
      id: "revelation-and-faith",
      title: "Revelation and Faith",
      level: "intermediate",
      description: "God's self-revelation in history, completed in Christ, and the act of faith.",
      lessons: [
        {
          slug: "what-is-revelation",
          title: "What Is Revelation?",
          level: "intermediate",
          intro:
            "Revelation is God's free self-disclosure: not only information about God, but God making himself and his plan known through deeds and words, culminating in Christ. Vatican I stressed that revelation adds truths reason cannot reach; Vatican II presented it as personal communication, an invitation to friendship with God.",
          why: "Every theological claim rests on an account of revelation. The differences between Vatican I and Vatican II on this point show how doctrine can deepen without contradiction.",
          outcomes: [
            "How Dei Verbum describes revelation: deeds and words, culminating in Christ",
            "How Vatican I's teaching on revelation complements Vatican II's",
            "Why public revelation is complete in Christ, and what private revelation is",
          ],
          terms: [
            { term: "Public revelation", meaning: "The revelation given to the whole Church, completed in Christ and handed on by the apostles." },
            { term: "Private revelation", meaning: "Approved apparitions or messages, which can help faith but add nothing to public revelation and need not be believed (Catechism 67)." },
          ],
          teaching:
            "Church teaching: Dei Verbum 2–6; Vatican I, Dei Filius chapter 2; Catechism 50–73. No new public revelation is to be expected before Christ's return (Dei Verbum 4; Catechism 66). Theological models of revelation are a matter of theological discussion.",
          resources: [
            { id: "st-ccc-revelation", role: "start", section: "Paragraphs 50–67", reviewed: "sections" },
            { id: "dei-verbum", role: "core", section: "Chapter I (paragraphs 2–6)", reviewed: "sections" },
            { id: "vatican-i-dei-filius", role: "primary", section: "Session 3, the chapter “On revelation” and its canons" },
            { id: "st-bible-hebrews-1", role: "primary", section: "Verses 1–4" },
            { id: "st-ce-revelation", role: "further" },
            { id: "bk-dulles-models-revelation", role: "book" },
          ],
          related: ["divine-revelation"],
        },
        {
          slug: "the-act-of-faith",
          title: "The Act of Faith",
          level: "intermediate",
          intro:
            "Faith is both a gift of grace and a free, reasonable act: believing God who reveals, because of his authority. Aquinas analyses it as an act of the intellect moved by the will under grace. Vatican I taught that faith is in accord with reason and supported by signs such as miracles and prophecy.",
          why: "This lesson completes the account of revelation from the human side, and it prepares for the theology of grace.",
          outcomes: [
            "Faith as a gift, a free act, and a reasonable one",
            "Aquinas's analysis of belief as assent moved by the will",
            "What the Church calls the “motives of credibility”",
          ],
          terms: [{ term: "Motives of credibility", meaning: "Signs, such as miracles and the Church's holiness, that show it is reasonable to believe, without compelling belief." }],
          teaching: "Church teaching: Dei Filius chapter 3; Dei Verbum 5; Catechism 142–165.",
          resources: [
            { id: "st-ti-necessary-believe", role: "start" },
            { id: "st-ccc-faith", role: "core", section: "Paragraphs 142–165", reviewed: "sections" },
            { id: "vatican-i-dei-filius", role: "primary", section: "Session 3, the chapter “On faith” and its canons", reviewed: "sections" },
            { id: "lumen-fidei", role: "further", section: "Chapter 2 (paragraphs 23–36): faith and reason" },
          ],
          related: ["what-is-faith"],
        },
      ],
    },
    {
      id: "tradition-and-development",
      title: "Tradition and the Development of Doctrine",
      level: "intermediate",
      description: "How revelation is handed on, and how the Church's understanding of it grows.",
      lessons: [
        {
          slug: "scripture-and-tradition",
          title: "Scripture and Tradition",
          level: "intermediate",
          intro:
            "Catholic teaching holds that revelation is handed on in two ways that flow from one source: Sacred Scripture and Sacred Tradition, the living transmission of the apostles' teaching in the Church. Irenaeus appealed to the public succession of bishops against the Gnostics. The Reformers taught that Scripture alone is the final authority; the Orthodox share the Catholic emphasis on Tradition.",
          why: "Scripture and Tradition is one of the deepest divides among Christians, and the Catholic position is often misunderstood.",
          outcomes: [
            "What Dei Verbum teaches about Scripture, Tradition and the Magisterium",
            "How Irenaeus and Tertullian used apostolic tradition against heresy",
            "How Protestant and Orthodox positions compare with the Catholic one",
          ],
          teaching:
            "Church teaching: Dei Verbum 7–10; Catechism 74–95. Scripture and Tradition form one sacred deposit; the Magisterium is not above the word of God but serves it (Dei Verbum 10). How the two relate in detail (for example, whether Tradition contains truths not in Scripture) has been debated by Catholic theologians.",
          resources: [
            { id: "st-b16-tradition", role: "start", reviewed: "sections" },
            { id: "dei-verbum", role: "core", section: "Chapter II (paragraphs 7–10)", reviewed: "sections" },
            { id: "st-ccc-tradition", role: "core", alt: true, section: "Paragraphs 74–95" },
            { id: "irenaeus-against-heresies-3-3", role: "primary", reviewed: "sections" },
            { id: "tertullian-prescription", role: "primary", section: "Chapters 20–21 and 32" },
            { id: "st-b16-apostolic-tradition", role: "further" },
            { id: "oca-holy-tradition", role: "further", why: "An Orthodox account of Tradition, for comparison." },
            { id: "st-ce-tradition", role: "further", why: "A classic Catholic account (1912); dated in places." },
            { id: "bk-congar-tradition", role: "book" },
          ],
          related: ["what-is-sacred-tradition", "sola-scriptura", "apostolic-succession"],
        },
        {
          slug: "development-of-doctrine",
          title: "The Development of Doctrine",
          level: "advanced",
          intro:
            "How can doctrine grow if revelation is complete? St. Vincent of Lérins (434) wrote that doctrine should grow as a body grows, keeping its identity. St. John Henry Newman's Essay (1845) proposed tests for telling true development from corruption. Vatican I taught that dogmas keep the same meaning, and the Church has rejected the Modernist view that dogmas evolve with changing experience.",
          why: "Development explains how the Church can define doctrines centuries after the apostles, and how it distinguishes legitimate growth from change.",
          outcomes: [
            "Vincent of Lérins's rule and his image of organic growth",
            "Newman's notes of genuine development",
            "Why the Church rejected the Modernist account, and what Mysterium Ecclesiae says about historically conditioned formulas",
          ],
          teaching:
            "Church teaching: the understanding of revelation grows (Dei Verbum 8), but dogmas keep the same meaning (Vatican I, Dei Filius chapter 4; Mysterium Ecclesiae 5). Newman's theory is highly regarded but is a theological theory, not defined doctrine.",
          resources: [
            { id: "video-barron-development-of-doctrine", role: "start" },
            { id: "st-ti-newman-development", role: "start", alt: true, why: "A full university lecture, if you prefer more depth." },
            { id: "st-newman-development-5", role: "core", reviewed: "sections" },
            { id: "vincent-commonitorium", role: "primary", section: "Chapters 2 and 23", reviewed: "sections" },
            { id: "dei-verbum", role: "primary", section: "Paragraph 8" },
            { id: "st-mysterium-ecclesiae", role: "further", section: "Section 5: the notion of the Church's infallibility not to be falsified", reviewed: "sections" },
            { id: "st-pascendi", role: "further", why: "The encyclical against Modernism (1907), read for its account of the views it rejected." },
            { id: "newman-essay-development", role: "book", why: "Free online: the whole Essay." },
          ],
          related: ["what-is-dogma"],
        },
      ],
    },
    {
      id: "magisterium",
      title: "The Magisterium",
      level: "intermediate",
      description: "Apostolic succession, infallibility, and the sense of the faithful.",
      lessons: [
        {
          slug: "magisterium-and-infallibility",
          title: "Apostolic Succession and Infallibility",
          level: "intermediate",
          intro:
            "The Church teaches that Christ entrusted the apostles with teaching authority, handed on to the bishops, and that the Church cannot err in defining matters of faith and morals. Vatican I (1870) defined the conditions under which the Pope teaches infallibly; Vatican II set this within the teaching of the whole college of bishops.",
          why: "Infallibility is among the most misunderstood Catholic doctrines; its precise limits matter as much as its affirmation.",
          outcomes: [
            "The earliest witnesses to the bishops' role (1 Clement, Ignatius)",
            "The exact conditions of papal infallibility in Pastor Aeternus chapter 4",
            "How Lumen Gentium 25 relates papal, conciliar and ordinary teaching",
          ],
          terms: [{ term: "Ex cathedra", meaning: "“From the chair”: the Pope speaking as pastor and teacher of all Christians, defining a doctrine of faith or morals to be held by the whole Church." }],
          teaching:
            "Defined teaching: Vatican I, Pastor Aeternus chapter 4; Lumen Gentium 25; Catechism 888–892. Which past papal statements meet the conditions for infallibility is debated by theologians in some cases.",
          resources: [
            { id: "st-ccc-magisterium-888", role: "start", section: "Paragraphs 880–892" },
            { id: "lumen-gentium", role: "core", section: "Paragraphs 18–25", reviewed: "sections" },
            { id: "vatican-i-pastor-aeternus", role: "primary", section: "Session 4, chapter 4: “On the infallible teaching authority of the Roman pontiff”", reviewed: "sections" },
            { id: "clement-1-corinthians", role: "primary", section: "Chapters 42–44" },
            { id: "ignatius-smyrnaeans", role: "primary", section: "Chapter 8" },
            { id: "st-newman-norfolk-9", role: "further", reviewed: "sections" },
            { id: "bk-sullivan-magisterium", role: "book" },
          ],
          related: ["papal-infallibility", "what-is-the-magisterium", "apostolic-succession"],
        },
        {
          slug: "sensus-fidei",
          title: "The Sense of the Faithful",
          level: "advanced",
          intro:
            "The whole people of God, anointed by the Holy Spirit, cannot err in matters of belief when they show universal agreement in faith (Lumen Gentium 12). Newman showed how, during the Arian crisis, the faithful held to orthodoxy when many bishops wavered. The International Theological Commission explains what the sense of the faith is and how it differs from public opinion.",
          why: "The sense of the faithful is the theological basis for the laity's role in the Church's teaching, and it is often confused with majority opinion.",
          outcomes: [
            "What Lumen Gentium 12 teaches about the sense of the faith",
            "Newman's argument from the Arian crisis",
            "How the ITC distinguishes the sense of the faith from public opinion",
          ],
          teaching:
            "Church teaching: Lumen Gentium 12; Catechism 91–93. The ITC document is a study, not magisterial teaching. Newman's historical claims about the Arian period are debated by historians.",
          resources: [
            { id: "lumen-gentium", role: "start", section: "Paragraph 12", reviewed: "sections" },
            { id: "st-itc-sensus-fidei", role: "core", section: "Chapter 4 (from paragraph 87): how to discern the authentic sense of the faith, including how it differs from “public opinion”", reviewed: "sections" },
            { id: "st-newman-consulting", role: "primary", reviewed: "sections" },
            { id: "st-ccc-magisterium-85", role: "further", section: "Paragraphs 91–93" },
          ],
        },
      ],
    },
    {
      id: "theological-method",
      title: "Theological Method",
      level: "advanced",
      description: "How theology works with its sources, and the place of reason, history and the Church.",
      lessons: [
        {
          slug: "theological-method",
          title: "Theological Method and Its Sources",
          level: "advanced",
          intro:
            "Theology reasons from revelation, received in Scripture and Tradition and taught by the Church, using philosophy and history. Aquinas explains that theology argues from authority and uses reason to clarify. The International Theological Commission's Theology Today sets out criteria that make theology Catholic, and Fides et Ratio describes how philosophy serves it.",
          why: "This lesson draws together Subjects 0, 5 and 6 and prepares for systematic theology.",
          outcomes: [
            "How Aquinas understands argument in theology",
            "The ITC's criteria for Catholic theology",
            "How philosophy and historical scholarship serve theology",
          ],
          teaching: "The criteria in Theology Today are a study by the International Theological Commission, not magisterial teaching. Different theological methods (Thomist, ressourcement, transcendental, historical) are legitimate within the Church.",
          resources: [
            { id: "st-itc-theology-today", role: "start", section: "Chapter 2 (paragraphs 20–58): Scripture, Tradition, the sense of the faith, the Magisterium and the communion of theologians", reviewed: "sections" },
            { id: "fides-et-ratio", role: "core", section: "Chapter VI (paragraphs 64–79): the interaction of philosophy and theology", reviewed: "sections" },
            { id: "st-summa-i-q1", role: "primary", section: "Article 8: whether sacred doctrine is a matter of argument", reviewed: "sections" },
            { id: "st-iep-lonergan", role: "further", why: "Lonergan's influential account of theological method." },
          ],
        },
      ],
    },
  ],
};
