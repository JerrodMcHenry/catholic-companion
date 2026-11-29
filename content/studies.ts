// Advanced Catholic Studies: the approved subject framework (docs/educational-paths-plan.md §4). In E1 only the
// subjects exist, marked "in preparation"; modules and lessons arrive in batches E2–E6, each after review, and are
// added here then. Nothing is presented as finished before it is.

export type StudiesPart = { id: string; title: string; description: string };

export type StudiesSubject = {
  number: number; // Order in the recommended sequence is given separately (studiesOrder).
  slug: string;
  title: string;
  part: string; // StudiesPart id.
  description: string;
  status: "in-preparation" | "published";
};

export const studiesParts: StudiesPart[] = [
  { id: "start", title: "Start here", description: "How to study the faith in depth, and how this curriculum is organized." },
  { id: "philosophy", title: "Part I: Philosophy", description: "The groundwork Catholic programs require before theology: logic, knowledge, being, God, the human person and ethics, read with the great masters." },
  { id: "sources", title: "Part II: The Sources", description: "Scripture, revelation and Tradition, the Church Fathers, and the history of the Church and its councils." },
  { id: "systematic", title: "Part III: Systematic Theology", description: "God, the Trinity and Christ; creation, grace and salvation; the Church, Mary and the saints." },
  { id: "worship-life", title: "Part IV: Worship, Spirituality and the Moral Life", description: "Sacraments and liturgy, spiritual theology, moral theology and Catholic social teaching." },
  { id: "world", title: "Part V: Engaging the World", description: "Other Christians and religions, apologetics, and faith, science and technology." },
];

export const studiesSubjects: StudiesSubject[] = [
  { number: 0, slug: "introduction", title: "Introduction to Catholic Studies", part: "start", status: "in-preparation", description: "How to study theology: its sources and method, the Catechism as a map, and reading primary texts." },
  { number: 1, slug: "logic-knowledge-history-of-philosophy", title: "Logic, Knowledge and the History of Philosophy", part: "philosophy", status: "in-preparation", description: "Logic, the philosophy of knowledge, and the history of philosophy from Plato and Aristotle to today." },
  { number: 2, slug: "being-nature-and-god", title: "Being, Nature and God", part: "philosophy", status: "in-preparation", description: "Philosophy of nature, metaphysics, natural theology and the philosophy of religion." },
  { number: 3, slug: "human-person-ethics-natural-law", title: "The Human Person, Ethics and Natural Law", part: "philosophy", status: "in-preparation", description: "Philosophical anthropology, virtue, natural law and the common good." },
  { number: 4, slug: "reading-the-masters", title: "Reading the Masters", part: "philosophy", status: "in-preparation", description: "Close reading of Augustine, Aquinas, Anselm, Bonaventure, Newman and the great twentieth-century theologians." },
  { number: 5, slug: "sacred-scripture", title: "Sacred Scripture", part: "sources", status: "in-preparation", description: "Inspiration and interpretation, the Old and New Testaments, and biblical theology." },
  { number: 6, slug: "revelation-tradition-magisterium", title: "Revelation, Tradition and the Magisterium", part: "sources", status: "in-preparation", description: "Fundamental theology: revelation and faith, Tradition and the development of doctrine, and the Church's teaching office." },
  { number: 7, slug: "early-christianity-church-fathers", title: "Early Christianity and the Church Fathers", part: "sources", status: "in-preparation", description: "The apostolic Fathers, the martyrs, the great Fathers of East and West, and early monasticism." },
  { number: 8, slug: "church-history-councils", title: "Church History and the Ecumenical Councils", part: "sources", status: "in-preparation", description: "From the early councils to the Second Vatican Council." },
  { number: 9, slug: "god-trinity-christ", title: "God, Trinity and Christ", part: "systematic", status: "in-preparation", description: "The Triune God, the development of Trinitarian doctrine, Christology and the Holy Spirit." },
  { number: 10, slug: "creation-grace-salvation", title: "Creation, Grace, Salvation and the Last Things", part: "systematic", status: "in-preparation", description: "Creation and the human person, sin and grace, redemption, and eschatology." },
  { number: 11, slug: "church-mary-saints", title: "Church, Mary and the Saints", part: "systematic", status: "in-preparation", description: "Ecclesiology, the papacy and the bishops, Mariology, and the communion of saints." },
  { number: 12, slug: "sacraments-liturgy-spirituality", title: "Sacraments, Liturgy and Spiritual Theology", part: "worship-life", status: "in-preparation", description: "Sacramental and liturgical theology, the Eucharist, and the great spiritual traditions." },
  { number: 13, slug: "moral-theology-social-teaching", title: "Moral Theology, Social Teaching and Bioethics", part: "worship-life", status: "in-preparation", description: "The foundations of moral theology, virtue and law, Catholic social teaching, and bioethics." },
  { number: 14, slug: "ecumenism-orthodoxy-religions", title: "Ecumenism, Eastern Orthodoxy and World Religions", part: "world", status: "in-preparation", description: "Christian unity, the Christian East, Protestant traditions, Judaism, Islam and interreligious dialogue." },
  { number: 15, slug: "apologetics-evangelization", title: "Apologetics and the Evangelization of Culture", part: "world", status: "in-preparation", description: "The history and methods of apologetics, contemporary challenges, and evangelization." },
  { number: 16, slug: "faith-science-technology", title: "Faith, Science, Technology and AI", part: "world", status: "in-preparation", description: "Faith and reason, science and theology, the philosophy of mind, and artificial intelligence." },
];

// The recommended order (philosophy first, as Catholic programs require); learners may start anywhere.
export const studiesOrder = [0, 1, 2, 3, 5, 6, 7, 9, 10, 11, 8, 12, 13, 4, 14, 15, 16];
