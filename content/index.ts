// Lookups used by pages, plus checks that run whenever content is loaded.
// A broken reference throws here, so `next build` fails instead of shipping a dead link.

import { categories, pillars } from "./categories";
import { resources } from "./resources";
import { commonArguments, commonQuestions, comparisonTopics, massOrder, topics } from "./topics";
import { traditions } from "./traditions";
import { lifeGroups } from "./faith-and-life";
import { journeySlugs } from "./journey";
import { foundationsSlugs, foundationsUnits, legacyStages } from "./learning";
import { studiesOrder, studiesParts, studiesSubjects } from "./studies";
import { collectionSlugs, doctorsOfTheChurch, SAINTS_CATEGORY, saintCollections } from "./saints";
import { citationData, citeSegments } from "../lib/citations";
import { resourceLabel, statusAbbreviation, type Tradition } from "./types";

export { categories, collectionSlugs, commonArguments, commonQuestions, comparisonTopics, lifeGroups, pillars, resources, SAINTS_CATEGORY, saintCollections, topics, traditions };
export type * from "./types";
export { profileLine, resourceLabel, resourceTypeLabel, statusAbbreviation } from "./types";

const topicBySlug = new Map(topics.map((t) => [t.slug, t]));
const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
const resourceById = new Map(resources.map((r) => [r.id, r]));
const traditionBySlug = new Map(traditions.map((t) => [t.slug, t]));

export const getTopic = (slug: string) => topicBySlug.get(slug);
export const getCategory = (slug: string) => categoryBySlug.get(slug);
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
  for (const t of traditions.filter(hasPage)) {
    items[`tradition:${t.slug}`] = { title: t.name, href: `/apologetics/${t.slug}`, label: "Religious tradition" };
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
for (const g of lifeGroups) {
  check(g.prompts.length > 0, `Faith & Life group "${g.id}" is empty`);
  checkTopics(`Faith & Life group "${g.id}"`, g.prompts.map((p) => p.slug));
}
check(categoryBySlug.size === categories.length, "two categories share a slug");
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
