// Lookups used by pages, plus checks that run whenever content is loaded.
// A broken reference throws here, so `next build` fails instead of shipping a dead link.

import { categories, pillars } from "./categories";
import { resources } from "./resources";
import { commonArguments, commonQuestions, comparisonTopics, massOrder, objectionHref, topics } from "./topics";
import { massGuideGroups } from "./topics/mass-moments";
export { objectionHref };
export type { CommonArgument } from "./topics";
export type { LifeGroup, LifeGuidance, LifeLink, LifeSeason } from "./faith-and-life";
import { traditions } from "./traditions";
import { lifeGroups, lifeGuidance, lifeSeasons } from "./faith-and-life";
import { journeySlugs } from "./journey";
import { foundationsSlugs, foundationsUnits, legacyStages } from "./learning";
import { lessonSequence, studiesOrder, studiesParts, studiesSubjects } from "./studies";
import { collectionSlugs, doctorsOfTheChurch, SAINTS_CATEGORY, saintCollections } from "./saints";
import { citationData, citeSegments } from "../lib/citations";
import { resourceLabel, statusAbbreviation, type Tradition } from "./types";
import { apologeticsSubjects, subjectHref } from "./apologetics";
import { categoryDestination } from "./navigation";

export { categories, collectionSlugs, commonArguments, commonQuestions, comparisonTopics, lifeGroups, lifeGuidance, lifeSeasons, pillars, resources, SAINTS_CATEGORY, saintCollections, topics, traditions };
export type * from "./types";
import { prayerCollections } from "./prayers";
import { eraHref, overview as shOverview, publishedEras, SH_HREF } from "./salvation-history";
import { bookHref, books as bibleBooks, groupOf, HOW_WE_GOT_HREF, overview as scriptureOverview, SCRIPTURE_HREF } from "./scripture";
import { explorerModes } from "./bible-explorer-modes";
import { churchModes } from "./church-explorer-modes";
import { JOURNEYS_HREF } from "./faith-journeys";
import { BELIEFS_HREF, beliefHref, beliefs, overview as beliefsOverview } from "./beliefs";
import { CHURCH_HISTORY_HREF, overview as chOverview, periodHref, periods } from "./church-history";
export { profileLine, resourceLabel, resourceTypeLabel, statusAbbreviation } from "./types";

const topicBySlug = new Map(topics.map((t) => [t.slug, t]));
const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
const resourceById = new Map(resources.map((r) => [r.id, r]));
const traditionBySlug = new Map(traditions.map((t) => [t.slug, t]));

export const getTopic = (slug: string) => topicBySlug.get(slug);
export const getCategory = (slug: string) => categoryBySlug.get(slug);
export const getLifeGroup = (id: string) => lifeGroups.find((g) => g.id === id);
export const getTradition = (slug: string) => traditionBySlug.get(slug);

export const topicsIn = (category: string) => topics.filter((t) => t.category === category);
export const debateTopics = topics.filter((t) => t.debate);

// The parts of the Mass in order, so a reader can follow the Mass step by step.
export const massSections = massOrder.map(({ section, slugs }) => ({ section, topics: slugs.map((s) => topicBySlug.get(s)!) }));
const massSteps = massSections.flatMap(({ topics }) => topics);
export function massNeighbors(slug: string) {
  const i = massSteps.findIndex((t) => t.slug === slug);
  return i < 0 ? undefined : { previous: massSteps[i - 1], next: massSteps[i + 1] };
}

// The guided Order on /mass (Phase 2, 2026-12-19): the same parts in the same order, grouped as the Order of Mass is.
export const massGuide = massGuideGroups.map((g) => ({
  ...g,
  parts: g.parts.map((p) => ({
    ...p,
    topics: massSections.find((s) => s.section === p.section)!.topics.filter((t) => !p.kinds || p.kinds.includes(t.atMass!.kind)),
  })),
}));

/** Where a part of the Mass falls (Phase 3, 2026-12-19), for the "At this moment" strip on its page: its group in the
 *  guided Order (and, in the Liturgy of the Eucharist, the part within it) and its number among the 41. */
export function massPlace(slug: string) {
  const number = massSteps.findIndex((t) => t.slug === slug) + 1;
  if (!number) return undefined;
  const group = massGuide.find((g) => g.parts.some((p) => p.topics.some((t) => t.slug === slug)))!;
  const part = group.parts.find((p) => p.topics.some((t) => t.slug === slug))!;
  return { group: group.title, part: part.title, outside: Boolean(group.outside), number, total: massSteps.length };
}

// A tradition has its own page once it has an overview.
export const hasPage = (t: Tradition) => Boolean(t.overview);
export const subTraditions = (slug: string) => traditions.filter((t) => t.parent === slug);

// Debate topics with a perspective from this tradition or one of its denominations.
export function debatesFor(slug: string) {
  const family = new Set([slug, ...subTraditions(slug).map((t) => t.slug)]);
  return debateTopics.filter((t) => t.debate!.perspectives.some((p) => family.has(p.tradition)));
}

// Everything a reader can save, keyed "kind:id", with just what the Saved page displays.
// Saved items whose id is not found here (renamed or removed content) are simply skipped.
export type SavedItem = { title: string; href: string; label: string; description?: string; external?: boolean };

export function savableItems(): Record<string, SavedItem> {
  const items: Record<string, SavedItem> = {};
  for (const t of topics) {
    items[`topic:${t.slug}`] = {
      title: t.question,
      href: `/topic/${t.slug}`,
      label: categoryBySlug.get(t.category)!.title,
    };
  }
  for (const { subject, lesson } of lessonSequence) {
    items[`lesson:${lesson.slug}`] = {
      title: lesson.title,
      href: `/learn/studies/${subject.slug}/${lesson.slug}`,
      label: `Advanced Catholic Studies · ${subject.title}`,
      description: lesson.intro,
    };
  }
  for (const t of traditions.filter(hasPage)) {
    items[`tradition:${t.slug}`] = { title: t.name, href: `/apologetics/${t.slug}`, label: "Religious tradition" };
  }
  for (const c of prayerCollections) {
    items[`prayer:${c.slug}`] = { title: c.title, href: `/prayer/${c.slug}`, label: "Prayer Companion", description: c.short };
  }
  // App pages that can be bookmarked as a whole (the page only; never anything a person thinks or chooses there).
  items["page:spiritual-journeys"] = { title: "Seasonal Spiritual Journeys", href: "/spiritual-journeys", label: "Guide", description: "Prayers, Scripture, studies and devotions for each season of the Church's year." };
  items["page:novenas-and-devotions"] = { title: "Novenas and Devotions", href: "/novenas-and-devotions", label: "Guide", description: "Established Catholic novenas and devotions, with trusted complete prayers." };
  items["page:bible-study"] = { title: "Liturgical Bible Study", href: "/bible-study", label: "Guide", description: "Study the Sunday readings: read, understand, explore, reflect, pray and live." };
  items["page:examination-of-conscience"] = { title: "Examination of Conscience", href: "/examination-of-conscience", label: "Guide", description: "A daily Examen, preparing for Confession, and trusted examinations." };
  // NE4A A1: the Salvation History overview and each published era (future eras have no page and cannot be saved).
  items["page:salvation-history"] = { title: shOverview.title, href: SH_HREF, label: "Salvation History", description: shOverview.short };
  for (const era of publishedEras) {
    items[`page:salvation-history-${era.slug}`] = { title: `${era.title} (Salvation History)`, href: eraHref(era), label: `Salvation History · Era ${era.number}`, description: era.short };
  }
  // NE4B–NE4C: Sacred Scripture, each book's introduction, and How We Got the Bible.
  items["page:scripture"] = { title: "The Books of the Bible", href: SCRIPTURE_HREF, label: "Sacred Scripture", description: scriptureOverview.short };
  for (const m of explorerModes)
    items[`page:bible-explorer-${m.id}`] = { title: `${m.title} (Bible Explorer)`, href: m.href, label: "Bible Explorer", description: m.short };
  items["page:faith-journeys"] = { title: "Connected Faith Journeys", href: JOURNEYS_HREF, label: "Learn", description: "How everything in the Catholic faith fits together, belief by belief." };
  for (const m of churchModes)
    items[`page:church-explorer-${m.id}`] = { title: `${m.title} (Church History Explorer)`, href: m.href, label: "Church History Explorer", description: m.short };
  items["page:how-we-got-the-bible"] = { title: "How We Got the Bible", href: HOW_WE_GOT_HREF, label: "Sacred Scripture", description: "Inspiration, the canon, manuscripts, translations, and why Bibles differ." };
  for (const b of bibleBooks) {
    items[`page:scripture-${b.slug}`] = { title: `${b.name} (The Books of the Bible)`, href: bookHref(b), label: `Sacred Scripture · ${groupOf(b).title}`, description: b.short };
  }
  // NE4D–NE4E: Church History and its periods; Catholic Beliefs Through History and each belief.
  items["page:church-history"] = { title: chOverview.title, href: CHURCH_HISTORY_HREF, label: "Church History", description: chOverview.short };
  for (const p of periods) {
    items[`page:church-history-${p.slug}`] = { title: `${p.title} (Church History)`, href: periodHref(p), label: `Church History · ${p.dates}`, description: p.short };
  }
  items["page:beliefs-through-history"] = { title: beliefsOverview.title, href: BELIEFS_HREF, label: "Defend the Faith", description: beliefsOverview.short };
  for (const b of beliefs) {
    items[`page:beliefs-${b.slug}`] = { title: `${b.title} (Beliefs Through History)`, href: beliefHref(b), label: "Beliefs Through History", description: b.short };
  }
  // Defend the Faith (2026-12-14): each subject page.
  for (const s of apologeticsSubjects) {
    items[`page:defend-${s.slug}`] = { title: `${s.title} (Defend the Faith)`, href: subjectHref(s), label: "Defend the Faith", description: s.short };
  }
  for (const r of resources) {
    items[`resource:${r.id}`] = {
      title: r.title,
      href: r.url,
      label: resourceLabel(r),
      description: r.note,
      external: true,
    };
  }
  return items;
}

// The subjects each resource belongs to, derived from the pages that cite it: the category of
// every topic that lists it (resources, Church documents, or a debate's sources), and
// "Other traditions" for tradition pages. Used by the Resources directory; nothing to maintain.
export function resourceSubjects(): Map<string, string[]> {
  const subjects = new Map<string, Set<string>>();
  const add = (ids: string[] = [], subject: string) => {
    for (const id of ids) subjects.set(id, (subjects.get(id) ?? new Set()).add(subject));
  };
  for (const t of topics) {
    const subject = categoryBySlug.get(t.category)!.title;
    add(t.resources, subject);
    add(t.teaching.documents, subject);
    for (const p of t.debate?.perspectives ?? []) add(p.sources, subject);
  }
  for (const t of traditions) {
    add(t.sources, "Other traditions");
    add(t.resources, "Other traditions");
  }
  for (const { lesson } of lessonSequence) add(lesson.resources.map((r) => r.id), "Advanced Catholic Studies");
  return new Map([...subjects].map(([id, s]) => [id, [...s].sort()]));
}

// Only call with ids that validation has already checked.
export const topicsFor = (slugs: string[] = []) => slugs.map((s) => topicBySlug.get(s)!);
export const resourcesFor = (ids: string[] = []) => ids.map((id) => resourceById.get(id)!);
// The printable Mass responses, shown on the Mass guide, the Mass category, and the Journey and OCIA companion.
export const MASS_RESPONSES_GUIDE = "guide-mass-responses-grd";

// Paragraph-level citations (see lib/citations.ts), built from every Catechism and Scripture reference in the app.
const citations = citationData(
  { catechism: topics.flatMap((t) => t.teaching.catechism ?? []), scripture: topics.flatMap((t) => t.teaching.scripture ?? []) },
  (id) => {
    const r = resourceById.get(id);
    return r && { label: `${r.presenter ?? r.source.split(",")[0]}, “${r.title}”`, url: r.url };
  },
);
export const cite = (text: string) => citeSegments(text, citations);

function check(ok: boolean, message: string) {
  if (!ok) throw new Error(`Content error: ${message}`);
}

const checkResources = (where: string, ids: string[] = [], type?: string) => {
  for (const id of ids) {
    check(resourceById.has(id), `${where} has unknown resource "${id}"`);
    if (type) check(resourceById.get(id)!.type === type, `${where} lists "${id}", which is not a ${type}`);
  }
};

const checkTopics = (where: string, slugs: string[] = [], self?: string) => {
  for (const slug of slugs) check(topicBySlug.has(slug) && slug !== self, `${where} has bad topic "${slug}"`);
};

check(topicBySlug.size === topics.length, "two topics share a slug");
// Faith & Life lists existing topics; every group must lead somewhere real.
checkTopics("Journey to Catholicism", journeySlugs);
// Educational Paths: Foundations uses existing topics only; each topic is essential in at most one unit; the old
// /start stage anchors all point somewhere real; the Advanced Studies framework is consistent.
checkTopics("Foundations of the Catholic Faith", foundationsSlugs);
for (const u of foundationsUnits) check(u.essential.length > 0, `Foundations unit "${u.id}" has no essential topics`);
check(new Set(foundationsUnits.flatMap((u) => u.essential)).size === foundationsUnits.flatMap((u) => u.essential).length, "a topic is essential in two Foundations units");
check(foundationsUnits.every((u, i) => u.id === `unit-${i + 1}`), "Foundations units must be numbered unit-1, unit-2, … in order");
check(legacyStages.length === 8 && legacyStages.every((st, i) => st.id === `stage-${i + 1}`), "all eight legacy /start stage anchors must be kept");
for (const st of legacyStages) {
  const unit = st.href.match(/^\/learn\/foundations#(unit-\d+)$/)?.[1];
  check(!unit || foundationsUnits.some((u) => u.id === unit), `legacy ${st.id} points to a missing unit`);
}
check(new Set(studiesSubjects.map((x) => x.slug)).size === studiesSubjects.length, "two Advanced Studies subjects share a slug");
check(studiesSubjects.every((x) => studiesParts.some((p) => p.id === x.part)), "an Advanced Studies subject has an unknown part");
check([...studiesOrder].sort((a, b) => a - b).join() === studiesSubjects.map((x) => x.number).sort((a, b) => a - b).join(), "studiesOrder must list every subject once");
// Advanced Catholic Studies lessons: a subject has pages only when published; every lesson has one free starting
// resource and a complete free path (start plus core or primary); start, core and primary are never paid; every
// reference resolves; every study resource is used and records its verification date.
const freeAccess = (id: string) => [undefined, "registration", "audit"].includes(resourceById.get(id)?.access);
for (const x of studiesSubjects) {
  check(x.status === "published" ? (x.modules?.length ?? 0) > 0 && Boolean(x.overview) : !x.modules, `subject "${x.slug}" must have modules exactly when published`);
  check(new Set((x.modules ?? []).map((m) => m.id)).size === (x.modules ?? []).length, `subject "${x.slug}" has two modules with one id`);
  for (const m of x.modules ?? []) check(m.lessons.length > 0, `module "${m.id}" has no lessons`);
}
check(new Set(lessonSequence.map((l) => l.lesson.slug)).size === lessonSequence.length, "two lessons share a slug");
for (const { lesson: l } of lessonSequence) {
  const where = `lesson "${l.slug}"`;
  checkTopics(where, l.related);
  check(l.outcomes.length >= 2 && Boolean(l.intro && l.why), `${where} needs an introduction, why it matters and outcomes`);
  check(new Set(l.resources.map((r) => r.id)).size === l.resources.length, `${where} lists a resource twice`);
  for (const r of l.resources) check(resourceById.has(r.id), `${where} has unknown resource "${r.id}"`);
  check(l.resources.filter((r) => r.role === "start" && !r.alt).length === 1, `${where} needs exactly one starting resource`);
  check(l.resources.some((r) => r.role === "core" || r.role === "primary"), `${where} has no core or primary resource`);
  for (const r of l.resources.filter((r) => ["start", "core", "primary"].includes(r.role))) check(freeAccess(r.id), `${where}: "${r.id}" is in the free path but is not free`);
  for (const r of l.resources) check(!r.alt || l.resources.indexOf(r) > 0, `${where}: an alternative must follow the resource it replaces`);
}
const usedInLessons = new Set(lessonSequence.flatMap((l) => l.lesson.resources.map((r) => r.id)));
for (const r of resources.filter((r) => r.id.startsWith("st-") || r.id.startsWith("bk-"))) {
  check(usedInLessons.has(r.id), `study resource "${r.id}" is not used by any lesson`);
  check(/^\d{4}-\d{2}-\d{2}$/.test(r.verified ?? ""), `study resource "${r.id}" has no verification date`);
  check(r.type !== "book" || Boolean(r.worldcat || r.freeEdition), `book "${r.id}" needs a WorldCat link or a legitimate free edition`);
  check(!r.price || Boolean(r.priceVerified), `"${r.id}" shows a price without the date it was verified`);
}
for (const g of lifeGroups) {
  check(g.prompts.length > 0, `Faith & Life group "${g.id}" is empty`);
  checkTopics(`Faith & Life group "${g.id}"`, g.prompts.map((p) => p.slug));
}
check(categoryBySlug.size === categories.length, "two categories share a slug");
// NE1: every category belongs to exactly one primary destination, and only real categories are mapped.
for (const c of categories) check(c.slug in categoryDestination, `category "${c.slug}" has no primary destination (content/navigation.ts)`);
for (const slug of Object.keys(categoryDestination)) check(categoryBySlug.has(slug), `content/navigation.ts maps unknown category "${slug}"`);
check(resourceById.size === resources.length, "two resources share an id");
check(traditionBySlug.size === traditions.length, "two traditions share a slug");

for (const r of resources) check(r.url.startsWith("https://"), `resource "${r.id}" needs an https URL`);
for (const r of resources) if (r.type === "guide") check(Boolean(r.format && r.pages), `guide "${r.id}" needs its format and page count`);
check(resourceById.get(MASS_RESPONSES_GUIDE)?.type === "guide", "the Mass responses guide is missing");

for (const t of topics) {
  const where = `topic "${t.slug}"`;
  check(categoryBySlug.has(t.category), `${where} has unknown category "${t.category}"`);
  checkTopics(where, t.related, t.slug);
  checkResources(where, t.resources);
  checkResources(where, t.guides, "guide");
  checkResources(where, t.teaching.documents, "document");
  const cccLinks = (t.teaching.catechism ?? []).map((c) => c.url);
  check(new Set(cccLinks).size === cccLinks.length, `${where} links the same Catechism page twice; combine them`);
  if (t.debate) {
    check(t.debate.perspectives.length > 0, `${where} has a debate with no perspectives`);
    for (const p of t.debate.perspectives) {
      const tradition = traditionBySlug.get(p.tradition);
      check(Boolean(tradition), `${where} has unknown tradition "${p.tradition}"`);
      check(hasPage(tradition!), `${where} cites "${p.tradition}", which has no page yet`);
      check(p.arguments.length > 0, `${where} has a perspective with no arguments`);
      checkResources(`${where} (${p.tradition})`, p.sources, "source");
    }
    for (const f of t.debate.fathers ?? []) check(f.url.startsWith("https://"), `${where} has a non-https link`);
  }
}

for (const t of traditions) {
  const where = `tradition "${t.slug}"`;
  if (t.parent) check(traditionBySlug.has(t.parent), `${where} has unknown parent "${t.parent}"`);
  checkResources(where, t.sources, "source");
  checkResources(where, t.resources);
  checkTopics(where, t.related);
}

checkTopics("question lists", [...commonQuestions, ...commonArguments.flatMap((g) => g.items.map((i) => i.slug))]);
checkTopics("comparison list", comparisonTopics);

const massSlugs = massOrder.flatMap((s) => s.slugs);
check(new Set(massSlugs).size === massSlugs.length, "a Mass part appears twice in massOrder");
for (const slug of massSlugs) check(topicBySlug.get(slug)?.category === "mass", `massOrder has bad Mass topic "${slug}"`);
for (const slug of massSlugs) check(Boolean(topicBySlug.get(slug)?.atMass), `Mass part "${slug}" has no atMass entry`);
check(topics.filter((t) => t.atMass).length === massSlugs.length, "an atMass entry belongs to a topic that is not a Mass part");
const guideSlugs = massGuide.flatMap((g) => g.parts.flatMap((p) => p.topics.map((t) => t.slug)));
check(guideSlugs.join() === massSlugs.join(), "the guided Order on /mass does not hold every Mass part once, in order");

// Mary, Saints & Martyrs: every collection leads somewhere real, every topic in the category (including the
// original Marian topics) is in at least one collection, and every profile carries a verified title.
const pageAnchors = new Set(["watch", "watch-title", "teaching", "deeper", "related", "follow", "people", "lessons", "words", "steps"]);
const young = new Set(collectionSlugs(saintCollections.find((c) => c.id === "young-saints")!));
const inCollections = new Set(saintCollections.flatMap(collectionSlugs));
check(new Set(saintCollections.map((c) => c.id)).size === saintCollections.length, "two saint collections share an id");
for (const c of saintCollections) {
  const slugs = collectionSlugs(c);
  check(new Set(slugs).size === slugs.length, `saint collection "${c.id}" lists a topic twice`);
  for (const slug of slugs) check(topicBySlug.get(slug)?.category === SAINTS_CATEGORY, `saint collection "${c.id}" has bad topic "${slug}"`);
}
for (const t of topics) {
  if (t.category === SAINTS_CATEGORY) check(inCollections.has(t.slug), `topic "${t.slug}" is in no Mary, Saints & Martyrs collection`);
  const p = t.profile;
  if (!p) continue;
  const where = `profile "${t.slug}"`;
  check(t.category === SAINTS_CATEGORY, `${where} is not in Mary, Saints & Martyrs`);
  check(Boolean(p.lived && p.region && p.era && p.vocation && p.feast && p.honored && p.history && p.lessons.length), `${where} is missing a required fact`);
  check(Boolean(p.young) === young.has(t.slug), `${where}: young must match membership of Young Saints & Martyrs`);
  check(!p.ageAtDeath || Boolean(p.young), `${where} gives an age at death but is not a young saint`);
  // The title shown must match the verified status: "St." or "Sts." for saints, "Bl." for blesseds.
  const abbr = statusAbbreviation[p.status];
  const titled = /^(Sts?\.|Bl\.|Ven\.)\s/.exec(t.title)?.[1];
  if (titled) check(titled.replace("Sts.", "St.") === abbr, `${where}: title "${t.title}" does not match status ${p.status}`);
  check(t.question.includes(t.title.replace(/^The /, "")), `${where}: the question should name the profile ("${t.title}")`);
  if (p.doctor) check(doctorsOfTheChurch.some((d) => t.title.includes(d)), `${where} is marked a Doctor of the Church but is not on the list of 38`);
  else check(!doctorsOfTheChurch.some((d) => t.title.endsWith(d)), `${where} is a Doctor of the Church; give the year`);
  check(p.history.length > 40, `${where} needs a sentence separating history from tradition`);
  for (const person of p.people ?? []) {
    check(person.name.startsWith(`${abbr} `), `${where}: "${person.name}" does not carry the title ${abbr}`);
    check(!pageAnchors.has(person.id) && /^[a-z0-9-]+$/.test(person.id), `${where}: bad person anchor "${person.id}"`);
    check(person.story.join(" ").split(/\s+/).length >= 60, `${where}: "${person.name}" needs a real biographical section`);
  }
  const ids = (p.people ?? []).map((x) => x.id);
  check(new Set(ids).size === ids.length, `${where} has two people with the same anchor`);
}
// One person, one page: no name is the subject of two profiles.
const profileNames = topics.flatMap((t) => (t.profile?.people ?? []).map((x) => x.name).concat(t.profile && !t.profile.people ? [t.title] : []));
check(new Set(profileNames).size === profileNames.length, "a saint has two profiles");
