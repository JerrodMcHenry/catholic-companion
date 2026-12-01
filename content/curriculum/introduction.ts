import type { StudiesSubject } from "../studies";

// Subject 0: Introduction to Catholic Studies (batch E2). Resources: content/resources-studies.ts and the shared registry.
export const introduction: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "Before studying any one subject, it helps to know what philosophy and theology are, how they relate, how Church teaching is weighed, and how to read the great texts. This short subject prepares the ground for everything that follows.",
  prerequisites: "None. Foundations of the Catholic Faith is a helpful first step if the basics are new to you.",
  modules: [
    {
      id: "faith-seeking-understanding",
      title: "Faith Seeking Understanding",
      level: "foundational",
      description: "What philosophy is, what theology is, and why the Catholic tradition holds that faith and reason belong together.",
      lessons: [
        {
          slug: "what-is-philosophy",
          title: "What Is Philosophy?",
          level: "foundational",
          intro:
            "Philosophy is the disciplined search for wisdom by natural reason: what things are, how we know, what is good, and what is ultimately real. For Plato and Aristotle it begins in wonder. The Christian tradition sees it as a road on which reason can travel far toward God, though not the whole way.",
          why: "Theology constantly uses philosophical ideas such as nature, person, cause and substance. The Church has repeatedly said that faith needs sound philosophy, which is why Catholic programs teach philosophy first.",
          outcomes: [
            "How philosophy (reason working from experience) differs from theology (reason working from revelation)",
            "The main branches: logic, theory of knowledge, metaphysics, philosophy of nature, and ethics",
            "Why the Church values philosophy while declining to canonize any single school",
          ],
          terms: [
            { term: "Philosophy", meaning: "From the Greek for “love of wisdom”: knowledge of things through their deepest causes, reached by reason." },
            { term: "Metaphysics", meaning: "The study of being as such: what it is to exist, and the first causes of all that is." },
            { term: "Epistemology", meaning: "The theory of knowledge: what knowing is and how we can be sure of anything." },
          ],
          teaching:
            "Church teaching: human reason can know truths about God and the moral law (Vatican I, Dei Filius, chapter 2; Catechism 36). The Church also states that she does not have a philosophy of her own (Fides et Ratio 49), while commending St. Thomas Aquinas as a model (Fides et Ratio 43–44). Which philosophy is best is therefore a matter of argument, not doctrine.",
          resources: [
            { id: "fides-et-ratio", role: "start", section: "Introduction and chapter I (paragraphs 1–15); later, chapter V (paragraphs 49–63) on the Church and philosophy", why: "St. John Paul II’s encyclical on why the human search for truth and the Christian faith need each other." },
            { id: "st-ce-philosophy", role: "core", section: "The opening sections on the definition and divisions of philosophy, and on philosophy and theology" },
            { id: "st-icc-philosophy-101", role: "core", alt: true, section: "Lessons 1–2", why: "A guided video course, if you prefer to listen to a teacher." },
            { id: "st-plato-apology", role: "primary", section: "The whole dialogue (about an hour); note Socrates’ claim that the unexamined life is not worth living" },
            { id: "st-aristotle-metaphysics-1", role: "primary", section: "Parts 1–2: wisdom as knowledge of first causes, and philosophy beginning in wonder" },
            { id: "st-hop-plato-socrates", role: "further", why: "Listen: how Plato presents Socrates’ method of questioning." },
            { id: "bk-pieper-leisure", role: "book", section: "The whole essay (short)" },
            { id: "bk-copleston-history", role: "book", section: "Volume 1, introductory chapter" },
          ],
          related: ["what-is-truth", "faith-and-science"],
        },
        {
          slug: "what-is-theology",
          title: "What Is Theology?",
          level: "foundational",
          intro:
            "St. Anselm described theology as “faith seeking understanding”: reason at work on what God has revealed. St. Thomas Aquinas asks whether this “sacred doctrine” is a science in the classical sense, and answers that it is, because it reasons from principles known by God and received through faith.",
          why: "Knowing what theology is, and where its authority comes from, prevents two opposite mistakes: treating it as mere opinion, or treating every theologian’s view as Church teaching.",
          outcomes: [
            "Anselm’s formula “faith seeking understanding” and what it implies",
            "Why Aquinas calls sacred doctrine a science, and how it uses philosophy (Summa I, q. 1)",
            "The marks of Catholic theology today: Scripture, Tradition, the Magisterium, the sense of the faithful, and reason",
          ],
          terms: [
            { term: "Sacred doctrine (sacra doctrina)", meaning: "Aquinas’s term for the teaching that comes from divine revelation, including theology." },
            { term: "Science (scientia)", meaning: "In the classical sense, certain knowledge reached through causes and principles, not only the natural sciences." },
            { term: "Magisterium", meaning: "The teaching office of the Pope and the bishops in communion with him." },
          ],
          teaching:
            "Donum Veritatis is an instruction of the Congregation (now Dicastery) for the Doctrine of the Faith. The International Theological Commission’s Theology Today is a study document published with the Dicastery’s approval, not magisterial teaching.",
          resources: [
            { id: "st-ti-science-theology", role: "start" },
            { id: "st-itc-theology-today", role: "core", section: "Chapter 1 (paragraphs 4–19) and the opening of Chapter 3 (from paragraph 59)" },
            { id: "st-donum-veritatis", role: "core", section: "Parts I–II (paragraphs 2–12): truth as God’s gift, and the vocation of the theologian" },
            { id: "st-summa-i-q1", role: "primary", section: "Articles 1, 2, 5 and 8" },
            { id: "st-anselm-proslogion", role: "primary", section: "Preface and chapter 1" },
            { id: "st-sep-anselm", role: "further", section: "Section 2.1: “Faith Seeking Understanding”" },
          ],
          related: ["divine-revelation", "what-is-the-magisterium", "what-is-sacred-tradition"],
        },
        {
          slug: "faith-and-reason",
          title: "Faith and Reason",
          level: "intermediate",
          intro:
            "Can a person believe and also think rigorously? The Catholic answer is yes: faith and reason are, in St. John Paul II’s image, “two wings” by which the mind rises to truth. Aquinas distinguished truths reason can reach on its own, such as God’s existence, from mysteries like the Trinity that reason cannot prove but can show are not contrary to reason.",
          why: "This lesson explains the shape of the whole curriculum: why philosophy comes first, and how it serves theology without being swallowed by it.",
          outcomes: [
            "The difference between the “preambles of faith” and the articles of faith",
            "What the First Vatican Council taught about reason, faith and their harmony",
            "The main alternatives: fideism, rationalism, and modern positions",
          ],
          terms: [
            { term: "Preambles of faith", meaning: "Truths that reason can establish and faith presupposes, such as that God exists." },
            { term: "Fideism", meaning: "The view that religious belief rests on faith alone and owes nothing to reason. The Church rejects it." },
            { term: "Rationalism", meaning: "The view that reason alone is the measure of all truth, leaving no room for revelation. The Church rejects it too." },
          ],
          teaching:
            "Defined teaching: God can be known with certainty from created things by the natural light of reason (Vatican I, Dei Filius, chapter 2 and canon 2.1; Catechism 36). Faith and reason can never truly contradict each other (Dei Filius, chapter 4). Whether a particular argument for God succeeds is a philosophical question.",
          resources: [
            { id: "video-aquinas101-faith-reason", role: "start" },
            { id: "fides-et-ratio", role: "core", section: "Chapters II–IV (paragraphs 16–48)", reviewed: "sections" },
            { id: "st-iep-faith-reason", role: "core", section: "The sections “St. Augustine”, “St. Anselm” and “St. Thomas Aquinas”, then the modern period" },
            { id: "vatican-i-dei-filius", role: "primary", section: "Session 3, the Dogmatic Constitution on the Catholic Faith (Dei Filius): the chapters “On revelation”, “On faith” and “On faith and reason”, with their canons. (The same page also contains Session 4.)", reviewed: "sections" },
            { id: "st-aquinas-contra-gentiles", role: "primary", section: "Book I, chapters 3–8 (in this abridged translation: “That the Truths which we confess concerning God fall under two modes” to “Of the Relation of Human Reason to the first Truth of Faith”)", reviewed: "sections" },
            { id: "st-augustine-faith-unseen", role: "further", section: "The whole treatise (short)" },
            { id: "st-regensburg", role: "further" },
            { id: "st-sep-faith", role: "further", section: "Section 4: Faith and reason: the epistemology of faith" },
          ],
          related: ["what-is-faith", "faith-and-science", "does-god-exist"],
        },
      ],
    },
    {
      id: "catechism-and-teaching",
      title: "The Catechism and the Weight of Church Teaching",
      level: "foundational",
      description: "How to use the Catechism as a map, and how to tell defined dogma from other teaching and from theological opinion.",
      lessons: [
        {
          slug: "how-the-catechism-works",
          title: "How the Catechism Works",
          level: "foundational",
          intro:
            "The Catechism of the Catholic Church (1992) presents the whole faith in four parts: what the Church believes (the Creed), how she celebrates it (the sacraments), how she lives it (life in Christ), and how she prays. Its cross-references and footnotes lead back to Scripture, the councils, the Fathers and the saints.",
          why: "Every later subject touches the Catechism. Knowing its structure turns it from a reference book into a map of the whole of theology.",
          outcomes: [
            "The four parts of the Catechism and why they are in that order",
            "How to use its cross-references, footnotes and index",
            "What authority the Catechism has, according to the document that promulgated it",
          ],
          resources: [
            { id: "fidei-depositum", role: "start", section: "Sections 3–4: the structure of the Catechism and its doctrinal value" },
            { id: "st-ccc-prologue", role: "core", section: "Paragraphs 11–25: the aims, structure and use of the Catechism" },
            { id: "video-ti-bible-and-catechism", role: "core", alt: true },
            { id: "bk-ratzinger-intro-catechism", role: "book" },
          ],
          related: ["what-is-the-creed", "what-do-catholics-believe"],
        },
        {
          slug: "levels-of-church-teaching",
          title: "Dogma, Doctrine and Theological Opinion",
          level: "intermediate",
          intro:
            "Not everything a Catholic hears is taught with the same authority. The Church distinguishes truths revealed by God and defined as such (dogmas), truths taught definitively, authoritative teaching that calls for religious assent, and questions left open to theological discussion.",
          why: "Advanced study constantly meets views that differ. Weighing each correctly is essential to academic honesty and to fidelity: neither dismissing teaching as “just opinion” nor raising opinion to dogma.",
          outcomes: [
            "The three paragraphs of the Profession of Faith and the assent each calls for",
            "How the Magisterium teaches infallibly, and what “ordinary” teaching means (Lumen Gentium 25)",
            "How theologians may legitimately question, and the limits of dissent (Donum Veritatis)",
          ],
          terms: [
            { term: "Dogma", meaning: "A truth revealed by God that the Church proposes as such, to be believed with divine and Catholic faith." },
            { term: "Religious submission of intellect and will", meaning: "The assent owed to authoritative teaching that is not proposed definitively." },
          ],
          teaching:
            "These distinctions are themselves Church teaching (Lumen Gentium 25; the Congregation’s 1998 Doctrinal Commentary; Code of Canon Law, canons 750–752). Applying them to particular statements sometimes requires care, and theologians can disagree about edge cases.",
          resources: [
            { id: "professio-fidei", role: "start", section: "The Doctrinal Commentary, paragraphs 5–11 (with the examples in paragraph 11)" },
            { id: "lumen-gentium", role: "core", section: "Paragraph 25" },
            { id: "st-donum-veritatis", role: "core", section: "Part IV (paragraphs 21–41): the Magisterium and theology" },
            { id: "st-ce-dogma", role: "further", why: "A detailed older account; note its 1913 date." },
          ],
          related: ["what-is-dogma", "what-is-the-magisterium", "papal-infallibility"],
        },
      ],
    },
    {
      id: "reading-primary-sources",
      title: "Reading Primary Sources",
      level: "foundational",
      description: "How to read a scholastic text, starting with an article of the Summa Theologiae.",
      lessons: [
        {
          slug: "how-to-read-the-summa",
          title: "How to Read the Summa Theologiae",
          level: "foundational",
          intro:
            "Most of this curriculum sends you to St. Thomas. His Summa is built from short “articles”, each a disputed question: objections, a counter-authority (“on the contrary”), his own answer (“I answer that”), and replies to each objection. Once you can read one article, you can read them all.",
          why: "The article form trains the habit of stating the opposing view fairly and strongly before answering it. It is also the key to reading every other scholastic text.",
          outcomes: [
            "The parts of a scholastic article and what each does",
            "Why the objections are not Aquinas’s own view, and where his view is found",
            "How the Summa as a whole is organized",
          ],
          resources: [
            { id: "st-ti-read-summa", role: "start" },
            { id: "aquinas-summa-i-q2", role: "core", section: "Article 3, read slowly as a practice text: objections, “on the contrary”, the answer, the replies", why: "The most famous article of the Summa, and short." },
            { id: "st-ti-why-read-aquinas", role: "further" },
            { id: "st-hop-aquinas", role: "further", why: "Listen: an overview of Aquinas’s life and thought by a historian of philosophy." },
            { id: "st-ce-scholasticism", role: "further", section: "The sections on scholastic method" },
            { id: "bk-adler-how-to-read", role: "book", section: "Part Two: analytical reading" },
            { id: "bk-feser-aquinas", role: "book", section: "Chapter 1" },
          ],
        },
      ],
    },
    {
      id: "tools-for-study",
      title: "Tools for Study",
      level: "foundational",
      description: "The free reference works, text collections and libraries used throughout this curriculum.",
      lessons: [
        {
          slug: "tools-for-study",
          title: "Reference Works, Texts and Libraries",
          level: "foundational",
          intro:
            "Serious study rests on good tools. A handful of free, reputable collections supply nearly every text this curriculum recommends, and public libraries supply the rest, including books they do not own, through interlibrary loan.",
          why: "Knowing which sources are scholarly and trustworthy saves time and protects against unreliable material online.",
          outcomes: [
            "Which reference works are scholarly, and how they differ in level",
            "Where to find the free texts of Aquinas, the Fathers and other classics",
            "How to borrow almost any book through a library",
          ],
          teaching:
            "The Stanford and Internet encyclopedias are secular academic works. Entries on Catholic thinkers are often excellent, but they are not written to present Church teaching. The 1913 Catholic Encyclopedia is Catholic but dated.",
          resources: [
            { id: "st-tool-sep", role: "start" },
            { id: "st-tool-iep", role: "core" },
            { id: "st-tool-new-advent", role: "core" },
            { id: "st-tool-ccel", role: "core" },
            { id: "st-tool-worldcat", role: "core", why: "Search for any book recommended here; your library can usually borrow what it does not own." },
            { id: "st-tool-hopwag", role: "further", why: "For listening: the history of philosophy, one episode at a time." },
            { id: "st-tool-corpus-thomisticum", role: "further", why: "For anyone learning Latin: the original texts of St. Thomas." },
          ],
        },
      ],
    },
  ],
};
