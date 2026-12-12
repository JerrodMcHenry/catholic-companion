// Advanced Catholic Studies: the approved subject framework (docs/educational-paths-plan.md §4). A subject is
// "in preparation" until its modules and lessons are written (content/curriculum/), verified and approved; only
// then does it get pages. Nothing is presented as finished before it is. Batches: E2 = subjects 0–3; E3 = subjects 5–8; E4 = subjects 9–11; E5 = subjects 12–13; E6 = subjects 4 and 14–16.

import type { Level } from "./types";
import { introduction } from "./curriculum/introduction";
import { logicKnowledge } from "./curriculum/logic-knowledge";
import { beingNatureGod } from "./curriculum/being-nature-god";
import { humanPerson } from "./curriculum/human-person";
import { scripture } from "./curriculum/scripture";
import { revelation } from "./curriculum/revelation";
import { fathers } from "./curriculum/fathers";
import { churchHistory } from "./curriculum/church-history";
import { godTrinityChrist } from "./curriculum/god-trinity-christ";
import { creationGraceSalvation } from "./curriculum/creation-grace-salvation";
import { churchMarySaints } from "./curriculum/church-mary-saints";
import { sacramentsLiturgySpirituality } from "./curriculum/sacraments-liturgy-spirituality";
import { moralTheologySocialTeaching } from "./curriculum/moral-theology-social-teaching";
import { readingTheMasters } from "./curriculum/reading-the-masters";
import { ecumenismOrthodoxyReligions } from "./curriculum/ecumenism-orthodoxy-religions";
import { apologeticsEvangelization } from "./curriculum/apologetics-evangelization";
import { faithScienceTechnology } from "./curriculum/faith-science-technology";

export type StudiesPart = { id: string; title: string; description: string };

// How a resource is used in a lesson. Steps follow the approved progression: an accessible introduction ("start"),
// an academic explanation ("core"), the primary source ("primary"), then optional further study ("further").
// "book" and "course" are optional extras and may be paid; everything in start, core and primary must be free.
export type LessonRole = "start" | "core" | "primary" | "further" | "book" | "course";
export type LessonResource = {
  id: string; // Resource registry id.
  role: LessonRole;
  section?: string; // Exactly what to read, watch or hear: "Question 2, article 3"; "Book II, chapters 1–3".
  why?: string; // Why it is here, when the resource's own note does not say it for this lesson.
  alt?: boolean; // Another format of the step before it (a video instead of a reading): an alternative, not extra work.
  // How far this recommendation has been checked beyond the link itself (which every resource has: availability verified).
  // "sections": the cited section was read and found to support the lesson's objectives (scope in docs/evidence/studies.md).
  // Substantive review of a whole work, and qualified academic review, have not been done for any resource.
  reviewed?: "sections";
};

export type StudiesLesson = {
  slug: string; // Unique across the curriculum; URL /learn/studies/[subject]/[lesson].
  title: string;
  level: Level;
  intro: string; // What the lesson is about, in two to four sentences.
  why: string; // Why it matters.
  outcomes: string[]; // What the learner will understand.
  terms?: { term: string; meaning: string }[]; // Unfamiliar words, explained without losing precision.
  teaching?: string; // What is Church teaching here, and what is philosophical argument or open debate.
  contentNote?: string; // A short, factual notice when sources describe violence or other distressing matters.
  pastoralNote?: string; // A short pastoral word where a doctrine can cause fear or scrupulosity (approved wording; package 8).
  resources: LessonResource[];
  related?: string[]; // Existing topic slugs.
};

export type StudiesModule = { id: string; title: string; level: Level; description: string; lessons: StudiesLesson[] };

export type StudiesSubject = {
  number: number; // Order in the recommended sequence is given separately (studiesOrder).
  slug: string;
  title: string;
  part: string; // StudiesPart id.
  description: string;
  status: "in-preparation" | "published";
  overview?: string; // Published subjects: what the subject covers and how to approach it.
  prerequisites?: string; // Published subjects: what helps to have read first. Never a requirement.
  modules?: StudiesModule[];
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
  { number: 0, slug: "introduction", title: "Introduction to Catholic Studies", part: "start", status: "published", description: "How to study theology: its sources and method, the Catechism as a map, and reading primary texts.", ...introduction },
  { number: 1, slug: "logic-knowledge-history-of-philosophy", title: "Logic, Knowledge and the History of Philosophy", part: "philosophy", status: "published", description: "Logic, the philosophy of knowledge, and the history of philosophy from Plato and Aristotle to today.", ...logicKnowledge },
  { number: 2, slug: "being-nature-and-god", title: "Being, Nature and God", part: "philosophy", status: "published", description: "Philosophy of nature, metaphysics, natural theology and the philosophy of religion.", ...beingNatureGod },
  { number: 3, slug: "human-person-ethics-natural-law", title: "The Human Person, Ethics and Natural Law", part: "philosophy", status: "published", description: "Philosophical anthropology, virtue, natural law and the common good.", ...humanPerson },
  { number: 4, slug: "reading-the-masters", title: "Reading the Masters", part: "philosophy", status: "published", description: "Close reading of Augustine, Aquinas, Anselm, Bonaventure, Newman and the great twentieth-century theologians.", ...readingTheMasters },
  { number: 5, slug: "sacred-scripture", title: "Sacred Scripture", part: "sources", status: "published", description: "Inspiration and interpretation, the Old and New Testaments, and biblical theology.", ...scripture },
  { number: 6, slug: "revelation-tradition-magisterium", title: "Revelation, Tradition and the Magisterium", part: "sources", status: "published", description: "Fundamental theology: revelation and faith, Tradition and the development of doctrine, and the Church's teaching office.", ...revelation },
  { number: 7, slug: "early-christianity-church-fathers", title: "Early Christianity and the Church Fathers", part: "sources", status: "published", description: "The apostolic Fathers, the martyrs, the great Fathers of East and West, and early monasticism.", ...fathers },
  { number: 8, slug: "church-history-councils", title: "Church History and the Ecumenical Councils", part: "sources", status: "published", description: "From the early councils to the Second Vatican Council.", ...churchHistory },
  { number: 9, slug: "god-trinity-christ", title: "God, Trinity and Christ", part: "systematic", status: "published", description: "The Triune God, the development of Trinitarian doctrine, Christology and the Holy Spirit.", ...godTrinityChrist },
  { number: 10, slug: "creation-grace-salvation", title: "Creation, Grace, Salvation and the Last Things", part: "systematic", status: "published", description: "Creation and the human person, sin and grace, redemption, and eschatology.", ...creationGraceSalvation },
  { number: 11, slug: "church-mary-saints", title: "Church, Mary and the Saints", part: "systematic", status: "published", description: "Ecclesiology, the papacy and the bishops, Mariology, and the communion of saints.", ...churchMarySaints },
  { number: 12, slug: "sacraments-liturgy-spirituality", title: "Sacraments, Liturgy and Spiritual Theology", part: "worship-life", status: "published", description: "Sacramental and liturgical theology, the Eucharist, and the great spiritual traditions.", ...sacramentsLiturgySpirituality },
  { number: 13, slug: "moral-theology-social-teaching", title: "Moral Theology, Social Teaching and Bioethics", part: "worship-life", status: "published", description: "The foundations of moral theology, virtue and law, Catholic social teaching, and bioethics.", ...moralTheologySocialTeaching },
  { number: 14, slug: "ecumenism-orthodoxy-religions", title: "Ecumenism, Eastern Orthodoxy and World Religions", part: "world", status: "published", description: "Christian unity, the Christian East, Protestant traditions, Judaism, Islam and interreligious dialogue.", ...ecumenismOrthodoxyReligions },
  { number: 15, slug: "apologetics-evangelization", title: "Apologetics and the Evangelization of Culture", part: "world", status: "published", description: "The history and methods of apologetics, contemporary challenges, and evangelization.", ...apologeticsEvangelization },
  { number: 16, slug: "faith-science-technology", title: "Faith, Science, Technology and AI", part: "world", status: "published", description: "Faith and reason, science and theology, the philosophy of mind, and artificial intelligence.", ...faithScienceTechnology },
];

// The recommended order (philosophy first, as Catholic programs require); learners may start anywhere.
export const studiesOrder = [0, 1, 2, 3, 5, 6, 7, 9, 10, 11, 8, 12, 13, 4, 14, 15, 16];

// Lessons in reading order across the whole curriculum (subjects in the recommended order), for previous and next links.
export const publishedSubjects = studiesOrder.map((n) => studiesSubjects.find((x) => x.number === n)!).filter((x) => x.status === "published");
export const lessonSequence = publishedSubjects.flatMap((subject) =>
  (subject.modules ?? []).flatMap((module) => module.lessons.map((lesson) => ({ subject, module, lesson }))),
);
export const findLesson = (slug: string) => lessonSequence.find((l) => l.lesson.slug === slug);

// NE3 Batch 0: "Go deeper" on a topic page. The lessons that already name the topic among their related topics, most
// relevant first: lessons whose title shares the topic's own words ("The Real Presence and Transubstantiation" for "The
// Real Presence"), then lessons that list the topic first (their main subject), then the more introductory level, then
// the curriculum's reading order. At most `limit`, so a topic page points to a few good next steps, not every lesson.
const levelOrder: Record<Level, number> = { foundational: 0, intermediate: 1, advanced: 2, scholarly: 3 };
const STOP = new Set(["the", "and", "for", "what", "who", "why", "how", "does", "did", "are", "its", "his", "her", "with", "from", "into", "about", "catholic", "catholics", "church", "god", "jesus"]);
const words = (text: string) =>
  new Set(text.toLowerCase().replace(/['’]s\b/g, "").split(/[^a-z]+/).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/s$/, "")));
export function lessonsForTopic(topicSlug: string, limit = 4, topicWords: string[] = []) {
  const own = words([topicSlug.replace(/-/g, " "), ...topicWords].join(" "));
  return lessonSequence
    .map((entry, order) => {
      const shared = [...words(`${entry.lesson.slug.replace(/-/g, " ")} ${entry.lesson.title}`)].filter((w) => own.has(w)).length;
      return { ...entry, order, shared, position: (entry.lesson.related ?? []).indexOf(topicSlug) };
    })
    .filter((x) => x.position !== -1)
    .sort((a, b) => b.shared - a.shared || a.position - b.position || levelOrder[a.lesson.level] - levelOrder[b.lesson.level] || a.order - b.order)
    .slice(0, limit);
}
