// Turns the content registries into search entries. Nothing here is maintained by hand:
// add a topic, tradition, or resource and it becomes searchable automatically.

import { WEIGHT, type SearchEntry } from "@/lib/search";
import {
  categories,
  commonArguments,
  getCategory,
  getTradition,
  hasPage,
  lifeGroups,
  pillars,
  resources,
  resourceLabel,
  resourcesFor,
  resourceTypeLabel,
  SAINTS_CATEGORY,
  saintCollections,
  topics,
  topicsIn,
  traditions,
} from "./index";
import { ociaGroups } from "./journey";
import { prayerCollections, prayerHref, prayers } from "./prayers";
import { foundationsUnits } from "./learning";
import { lessonSequence, publishedSubjects, studiesSubjects } from "./studies";
import { eraHref, eraSearchTerms, eras, overview as shOverview, publishedEras, SH_HREF } from "./salvation-history";
import { bookHref, books as bibleBooks, groupOf, HOW_WE_GOT_HREF, SCRIPTURE_HREF } from "./scripture";
import { explorerModes } from "./bible-explorer-modes";
import { churchModes } from "./church-explorer-modes";
import { JOURNEYS_HREF, journeys } from "./faith-journeys";
import { BELIEFS_HREF, beliefHref, beliefs } from "./beliefs";
import { apologeticsSubjects, subjectHref } from "./apologetics";
import { CHURCH_HISTORY_HREF, periodHref, periodSearchTerms, periods } from "./church-history";
import type { Topic } from "./types";

// The first sentence, for a result's description. A full stop after an abbreviation or an initial ("St.", "Sts.",
// "Fr.", "cf.", "C. S. Lewis") does not end it (2026-12-16: "…became a student of St." was cut there).
const firstSentence = (text = "") => {
  const end = /[.?!](?=\s|$)/g;
  for (let m = end.exec(text); m; m = end.exec(text)) {
    if (m[0] === "." && /(?:\b(?:Sts?|Bl|Ven|Fr|Dr|Mt|Mk|Lk|Jn|ch|cf|vol|nos?|art|e\.g|i\.e|vs|ca|c)|\b[A-Z])$/.test(text.slice(Math.max(0, m.index - 4), m.index))) continue;
    return text.slice(0, m.index + 1).trim();
  }
  return text.trim();
};

// "309–314, 324" → "309 310 311 312 313 314 324", so a search for "311" finds it.
function expandParagraphs(paragraphs: string) {
  return paragraphs
    .split(",")
    .flatMap((part) => {
      const [from, to = from] = part.split("–").map((n) => Number(n.trim()));
      return Array.from({ length: to - from + 1 }, (_, i) => from + i);
    })
    .join(" ");
}

// Saint profiles: their facts as everyday search words ("young", "teenager", "martyr", "Doctor of the Church").
function profileWords(t: Topic) {
  const p = t.profile;
  if (!p) return "";
  return [
    p.status === "Saint" ? "saint" : p.status,
    p.region,
    p.era,
    p.vocation,
    p.feast,
    p.martyr ? "martyr martyrs martyrdom" : "",
    p.doctor ? "Doctor of the Church" : "",
    p.young ? "young saint saints teens teenagers youth young people" : "", // never "kids" or "children": see content/saints.ts
    p.patronage ?? "",
  ].join(" ");
}

const groupLabel = { christian: "Christian tradition", religion: "Religion", worldview: "Worldview" };

/** NE2: other names a prayer is searched by (each is matched exactly as an alternative name). */
const prayerAliases: Record<string, string[]> = {
  "our-father": ["Lord's Prayer", "Pater Noster", "Our Father prayer", "Padre Nuestro"],
  "hail-mary": ["Ave Maria", "Hail Mary prayer"],
  "glory-be": ["Glory Be to the Father", "Gloria Patri", "Glory Be prayer"],
  "apostles-creed": ["Apostles' Creed", "Apostles Creed"],
  "sign-of-the-cross": ["Sign of the Cross prayer"],
  "act-of-contrition": ["Act of Contrition", "Act of Contrition prayer"],
  memorare: ["Memorare prayer"],
  "st-michael": ["St Michael prayer", "Saint Michael prayer", "St. Michael prayer", "Prayer to St Michael"],
  "angel-of-god": ["Guardian Angel prayer", "Angel of God", "Angel of God prayer"],
  "hail-holy-queen": ["Hail Holy Queen", "Salve Regina"],
  angelus: ["Angelus", "Angelus prayer"],
  "morning-offering": ["Morning Offering", "Morning Offering prayer"],
  "eternal-rest": ["Eternal Rest", "Eternal rest grant unto them"],
  "come-holy-spirit": ["Come Holy Spirit", "Come Holy Spirit prayer"],
  "anima-christi": ["Anima Christi", "Soul of Christ"],
  "grace-before-meals": ["Grace before Meals", "Bless us O Lord"],
};

/** F3B: targeted search corrections, as [entry, phrases, weight]. See the comment where they are applied. */
export const searchCorrections: [href: string, phrases: string[], weight: number][] = [
  ["/prayer", ["Pray", "Praying"], WEIGHT.alias],
  ["/today", ["Saint of the Day"], WEIGHT.alias],
  ["/category/mary-and-the-saints", ["Saint of the Day profiles"], WEIGHT.alias],
  ["/topic/does-god-exist", ["Is God real?"], WEIGHT.alias],
  ["/topic/are-my-feelings-sinful", ["depressed depression feeling depressed feeling low low mood"], WEIGHT.keyword],
  ["/topic/does-god-still-love-me", ["depressed depression"], WEIGHT.keyword],
  // F3D Checkpoint 5: a death in the family should reach the grief page first (it ranked below forgiveness), the
  // church's furnishings the church-building page, and the plain question its page. Grief wording awaits clinical review (7.13).
  ["/topic/coping-with-grief", ["died just died passed away mom died dad died mother died father died husband died wife died son died daughter died"], WEIGHT.context],
  ["/topic/inside-a-catholic-church", ["tabernacle sanctuary lamp ambo baptismal font confessional"], WEIGHT.alias],
  ["/topic/why-become-catholic", ["why should I become Catholic"], WEIGHT.alias],
  // F3D closeout: questions about praying to Mary first reach the explanation, then the Marian prayers.
  ["/topic/why-honor-mary", ["why do Catholics pray to Mary; praying to Mary; pray to Mary"], WEIGHT.alias],
  // Defend (2026-12-15): questions people ask in conversation reach the answer page; statements reach the objection.
  ["/topic/peter-the-rock", ["where does Jesus establish the papacy; where did Jesus make Peter pope; where is the pope in the Bible"], WEIGHT.alias],
  // The Holy Mass, Phase 3 (2026-12-19): the Spanish participation guide (Ordinario de la Misa) for the ways people ask
  // for it in English. Finding a Mass celebrated in Spanish stays with the parish pages, which rank first for that.
  ["https://diocesefwsb.org/wp-content/uploads/2021/11/Ordinario-de-la-Misa-8.5x11.pdf", ["Mass in Spanish; Spanish Mass; Misa en español"], WEIGHT.keyword],
  // Final stabilization (2026-12-19): everyday names that found nothing, or not the page that teaches them. "10" is
  // matched as written; humility is taught with the virtues and against pride; the Catholic and Protestant Bibles are
  // compared on the canon page.
  ["/topic/ten-commandments", ["10 Commandments"], WEIGHT.alias],
  ["/topic/virtues", ["humility"], WEIGHT.keyword],
  ["/topic/capital-sins", ["humility", "pride and humility"], WEIGHT.keyword],
  ["/topic/catholic-bible-books", ["Catholic Bible", "Protestant Bible", "Catholic vs Protestant Bible"], WEIGHT.alias],
  // Spanish names of a few essentials, so a Spanish search finds the (English) page. "Misa" is weighted as context, not as a name,
  // so the Spanish participation guide stays first for it and /mass follows.
  ["/mass", ["Misa"], WEIGHT.context],
  ["/prayer/rosary", ["Rosario", "Santo Rosario"], WEIGHT.alias],
  ["/topic/baptism", ["Bautismo"], WEIGHT.alias],
  ["/topic/who-is-mary", ["Virgen María"], WEIGHT.alias],
];

export function searchEntries(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  // The common arguments a topic answers, so searching an objection finds its answer.
  const claimsFor = new Map<string, string[]>();
  for (const { claim, slug } of commonArguments.flatMap((g) => g.items)) claimsFor.set(slug, [...(claimsFor.get(slug) ?? []), claim]);
  // Faith & Life prompts ("Someone I love has died") are everyday wording for the topic they open.
  const promptsFor = new Map<string, string[]>();
  for (const { prompt, slug } of lifeGroups.flatMap((g) => g.prompts)) promptsFor.set(slug, [...(promptsFor.get(slug) ?? []), prompt]);

  for (const t of topics) {
    const perspectives = t.debate?.perspectives ?? [];
    const traditionNames = perspectives.map((p) => {
      const tradition = getTradition(p.tradition)!;
      return [tradition.name, ...(tradition.keywords ?? [])].join(" ");
    });
    entries.push({
      kind: "topic",
      title: t.question,
      href: `/topic/${t.slug}`,
      label: getCategory(t.category)!.title,
      description: firstSentence(t.summary),
      refs: (t.teaching.scripture ?? []).map((s) => s.passage),
      fields: [
        [t.question, WEIGHT.title],
        [t.title, WEIGHT.title],
        [(t.alsoKnownAs ?? []).join(" "), WEIGHT.alias],
        [t.keywords.join(" "), WEIGHT.keyword],
        [(claimsFor.get(t.slug) ?? []).join(" "), WEIGHT.keyword],
        [(promptsFor.get(t.slug) ?? []).join(" "), WEIGHT.keyword],
        [t.debate ? `${getCategory(t.category)!.title} common questions objections apologetics` : getCategory(t.category)!.title, WEIGHT.context],
        [traditionNames.join(" "), WEIGHT.context],
        [(t.teaching.scripture ?? []).map((s) => s.passage).join(" "), WEIGHT.context],
        [`Catechism CCC ${(t.teaching.catechism ?? []).map((c) => expandParagraphs(c.paragraphs)).join(" ")}`, WEIGHT.context],
        [profileWords(t), WEIGHT.context],
        [t.summary, WEIGHT.summary],
        [resourcesFor(t.teaching.documents).map((r) => r.title).join(" "), WEIGHT.summary],
        [
          [
            ...(t.explanation ?? []),
            ...(t.profile ? [...t.profile.lessons, ...(t.profile.people ?? []).flatMap((x) => x.story)] : []),
            ...perspectives.flatMap((p) => [p.position, ...p.arguments.flatMap((a) => [a.claim, a.response])]),
          ]
            .join(" ")
            .replace(/\[cite:[a-z0-9-]+\]/g, ""), // Citation markers are links, not searchable words.
          WEIGHT.detail,
        ],
      ],
    });
  }

  // Defend (2026-12-15): each objection is its own result, leading straight to it on its topic page, where it opens.
  // Found by its own wording, the everyday ways people put it ("Call no man father") and the Bible verses it turns on
  // ("Matthew 23:9"), each a field of its own so an exact match ranks first (WEIGHT.phrasing, WEIGHT.reference). Listed under "Objections answered", apart
  // from teaching pages. Never shown under crisis guidance: an argument is not help.
  for (const t of topics) {
    for (const p of t.debate?.perspectives ?? []) {
      for (const a of p.arguments) {
        entries.push({
          kind: "objection",
          title: a.claim,
          href: `/topic/${t.slug}#objection-${a.id}`,
          label: `${getTradition(p.tradition)!.name} · answered in “${t.question}”`,
          description: `Catholic response: ${firstSentence(a.response)}`,
          safety: "avoid-in-crisis",
          parent: `/topic/${t.slug}`,
          refs: a.verses,
          fields: [
            [a.claim, WEIGHT.phrasing],
            ...(a.ask ?? []).map((q): [string, number] => [q, WEIGHT.phrasing]),
            ...(a.verses ?? []).map((v): [string, number] => [v, WEIGHT.reference]),
            [t.question, WEIGHT.context],
            [[a.response, a.reply?.objection, a.reply?.response, a.standing].filter(Boolean).join(" "), WEIGHT.detail],
          ],
        });
      }
    }
  }

  // Each person in a shared profile is found by name and leads to their own section of the page,
  // so "Kizito" or "Jacinta" opens the Uganda Martyrs or Fátima page at that person's story.
  for (const t of topics) {
    for (const person of t.profile?.people ?? []) {
      entries.push({
        kind: "topic",
        title: person.name,
        href: `/topic/${t.slug}#${person.id}`,
        label: `${getCategory(t.category)!.title} · ${t.title}`,
        description: firstSentence(person.story[0]),
        fields: [
          [person.name, WEIGHT.title],
          [person.name.replace(/^(Sts?|Bl|Ven)\. /, ""), WEIGHT.alias], // "Jacinta Marto" matches exactly.
          ...(person.alsoKnownAs ?? []).map((a): [string, number] => [a, WEIGHT.alias]),
          [`${t.title} ${person.facts}`, WEIGHT.context],
          [profileWords(t), WEIGHT.context],
          // The section text itself is indexed once, on the profile; here only its first sentence (the description).
        ],
      });
    }
  }

  // Mary, Saints & Martyrs collections: "young saints" or "modern saints" opens that section of the category page.
  // A collection's title is matched as a keyword and its own search phrases as alternative names, so a topic with
  // the same name ("Doctors of the Church", "Who is Mary?") stays first.
  for (const c of saintCollections) {
    entries.push({
      kind: "category",
      title: c.title,
      href: `/category/${SAINTS_CATEGORY}#${c.id}`,
      label: `${getCategory(SAINTS_CATEGORY)!.title} · Collection`,
      description: c.tagline ?? firstSentence(c.intro),
      fields: [
        [c.title, WEIGHT.keyword],
        [(c.search ?? []).join("; "), WEIGHT.alias],
        // The intro is not indexed: it speaks of someone hurting you, and danger searches must not land here.
      ],
    });
  }

  for (const t of traditions) {
    const parent = t.parent ? getTradition(t.parent) : undefined;
    const target = hasPage(t) ? t : parent && hasPage(parent) ? parent : undefined;
    if (!target) continue; // No page to send anyone to yet.
    entries.push({
      kind: "tradition",
      title: t.name,
      href: `/apologetics/${target.slug}`,
      label: parent ? `${parent.name} tradition` : groupLabel[t.group],
      description: hasPage(t) ? firstSentence(t.overview![0]) : `Covered on the ${parent!.name} page for now.`,
      fields: [
        [t.name, WEIGHT.title],
        [(t.keywords ?? []).join(" "), WEIGHT.alias],
        [parent?.name ?? "", WEIGHT.context],
        [[...(t.overview ?? []), ...(t.differences ?? [])].join(" "), WEIGHT.detail],
      ],
    });
  }

  // Find a Parish: "near me" intent leads to the finder; "how do I find a parish" still reaches its topic by title.
  entries.push({
    kind: "category",
    title: "Find a Parish",
    href: "/find-a-parish",
    label: "Tool",
    description: "Find a Catholic church near you, with a map and directions.",
    fields: [
      ["Find a Parish", WEIGHT.title],
      ["parish near me; Catholic church near me; churches near me; Mass near me; nearest Catholic church; local parish; find a church; find a Catholic church; church finder; parish finder; Catholic church map", WEIGHT.alias],
      ["map directions nearby location city postal code ZIP", WEIGHT.summary],
    ],
  });

  // Prayer Companion (DL3): the hub and each collection. A collection is found by its own name, its keywords and the
  // titles of the prayers it contains. NE2 (owner-approved): each traditional prayer is also its own entry, opening at
  // its text (below).
  entries.push({
    kind: "category",
    title: "Pray",
    href: "/prayer",
    label: "Prayer",
    description: "Begin praying now: prayers for every part of the day, the Rosary, novenas and devotions, and every season of life.",
    fields: [
      ["Pray Prayer Companion", WEIGHT.title],
      ["Catholic prayers; prayers; prayer book; how to pray; Catholic prayer; daily prayer; prayer guide; pray now; start praying", WEIGHT.alias],
      [prayerCollections.map((c) => c.title).join(" "), WEIGHT.summary],
    ],
  });
  for (const c of prayerCollections) {
    const titles = [...new Set(c.sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === "prayers" ? b.ids.map((id) => prayers[id].title) : b.kind === "rosary-steps" ? b.steps.flatMap((x) => (x.prayers ?? []).map((id) => prayers[id].title)) : []))))];
    entries.push({
      kind: "category",
      title: c.title,
      href: `/prayer/${c.slug}`,
      label: "Prayer Companion",
      description: c.short,
      fields: [
        [c.title, WEIGHT.title],
        [c.keywords.join("; "), WEIGHT.alias],
        [titles.join("; "), WEIGHT.keyword],
        [c.short, WEIGHT.summary],
      ],
      ...(c.slug === "seasons-of-life" ? { safety: "grief" as const } : {}),
      ...(c.slug === "spiritual-protection" ? { safety: "avoid-in-crisis" as const } : {}),
    });
  }

  // NE2 (owner-approved): searching a prayer's exact name opens the prayer's text; a question about its meaning, history
  // or purpose ("what does the Our Father mean", "why do Catholics pray to Mary") still reaches the teaching first, because
  // these entries carry only the prayer's names (the `exact` preference applies to an exact name alone).
  // Traditional texts only: the plain-language prayers written for Catholic Companion stay within their collections,
  // with their pastoral framing. In a crisis search these entries are never shown (avoid-in-crisis): crisis results
  // are unchanged.
  for (const p of Object.values(prayers)) {
    if (p.source === "original") continue;
    const names = [p.title, p.title.replace(/\s*\(.*\)$/, ""), ...(/\(([^)]*)\)$/.exec(p.title)?.[1] ? [/\(([^)]*)\)$/.exec(p.title)![1]] : []), ...(prayerAliases[p.id] ?? [])];
    entries.push({
      kind: "category",
      title: p.title,
      href: prayerHref(p.id),
      label: "Prayer",
      description: p.when ?? "The text of the prayer, with its source.",
      exact: 5,
      safety: "avoid-in-crisis",
      fields: [
        [p.title, WEIGHT.title],
        // Each name its own field, so an exact name is an exact match.
        ...[...new Set(names.slice(1))].map((n): [string, number] => [n, WEIGHT.alias]),
        ["prayer text words", WEIGHT.context],
      ],
    });
  }

  // The Daily Catholic Companion (formerly Today with Christ) and the Liturgical Calendar (DL2): one entry each, never one per date.
  entries.push({
    kind: "category",
    title: "Daily Catholic Companion",
    href: "/today",
    label: "Daily",
    description: "Today's celebration, saint and Mass readings, with prayer for the morning, the day and the evening.",
    fields: [
      ["Daily Catholic Companion", WEIGHT.title],
      ["Today with Christ; today; daily Mass readings; today's Mass readings; today's readings; readings for today; daily readings; today's Gospel; Gospel of the day; daily Gospel; daily Gospel reflection; morning prayer; evening prayer; night prayer; Catholic daily prayer; daily prayer; pray today; daily devotion; Sunday readings; this Sunday's readings; saint of the day; today's saint; saint for today; feast day today", WEIGHT.alias],
      ["morning with God walking with God evening with God Bible study liturgical season saint of the day", WEIGHT.summary],
    ],
  });
  entries.push({
    kind: "category",
    title: "Seasonal Spiritual Journeys",
    href: "/spiritual-journeys",
    label: "Guide",
    description: "Prayers, Scripture, Bible studies and devotions for each season of the Church's year.",
    fields: [
      ["Seasonal Spiritual Journeys", WEIGHT.title],
      ["spiritual journey; spiritual journeys; seasonal journey; seasonal spiritual journey; Advent journey; Christmas journey; Ordinary Time journey; Lent journey; Lenten journey; Holy Week journey; Triduum journey; Easter journey; Pentecost journey; living the liturgical seasons; living the liturgical year; how to live Advent; how to live Lent; Advent ideas; Lent ideas; what to do for Lent; how to celebrate Easter; Christmas season; Easter season", WEIGHT.alias],
      ["prayer Scripture Bible study devotions season Church year Incarnation Resurrection Holy Spirit", WEIGHT.summary],
    ],
  });
  entries.push({
    kind: "category",
    title: "Novenas and Devotions",
    href: "/novenas-and-devotions",
    label: "Guide",
    description: "Established Catholic novenas and devotions, explained simply, with trusted complete prayers.",
    fields: [
      ["Novenas and Devotions", WEIGHT.title],
      ["novena; novenas; Catholic novena; how to pray a novena; nine days of prayer; devotions; Catholic devotions; traditional devotions; popular piety; Holy Spirit novena; Pentecost novena; Divine Mercy novena; novena of chaplets; Sacred Heart novena; Christmas novena; Sacred Heart of Jesus; First Fridays; First Saturdays; Immaculate Heart of Mary; Seven Sorrows of Mary; Our Lady of Sorrows; Precious Blood; holy souls; praying for the dead; Eucharistic Adoration; patron saint for", WEIGHT.alias],
      ["prayer for family work healing grief guidance mercy hope litany consecration St. Joseph novena St. Jude novena St. Thérèse novena St. Monica novena", WEIGHT.summary],
    ],
  });
  entries.push({
    kind: "category",
    title: "Liturgical Bible Study",
    href: "/bible-study",
    label: "Guide",
    description: "Study each Sunday's readings with the Church: Years A, B and C, with commentary, questions and prayer.",
    fields: [
      ["Liturgical Bible Study", WEIGHT.title],
      ["Bible study; Catholic Bible study; Sunday Bible study; Sunday Gospel study; Sunday readings study; liturgical Bible study; lectionary Bible study; Sunday Mass preparation; prepare for Sunday Mass; prepare for Mass readings; Advent Bible study; Christmas Bible study; Lent Bible study; Easter Bible study; Ordinary Time Bible study; Bible study Year A; Bible study Year B; Bible study Year C; Year A readings; Year B readings; Year C readings; family Bible study; small group Bible study; parish Bible study; OCIA Bible study; Scott Hahn Sunday reflections; Bishop Barron Sunday sermon; Catena Aurea", WEIGHT.alias],
      ["read understand explore reflect pray live Lectio Divina Sunday Gospel Church Fathers Catechism", WEIGHT.summary],
    ],
  });
  // NE4A A1: the Salvation History journey: the overview and each published era (future eras have no page).
  entries.push({
    kind: "category",
    title: shOverview.title,
    href: SH_HREF,
    label: "Guide",
    description: shOverview.short,
    fields: [
      ["Salvation History", WEIGHT.title],
      ["salvation history; story of salvation; the story of the Bible; Bible story; Bible timeline; timeline of the Bible; overview of the Bible; the big picture of the Bible; how the Bible fits together; Old Testament story; history of Israel; covenants in the Bible; biblical covenants", WEIGHT.alias],
      [eras.map((e) => e.title).join("; "), WEIGHT.context],
      [shOverview.intro.join(" "), WEIGHT.detail],
    ],
  });
  for (const era of publishedEras) {
    entries.push({
      kind: "category",
      title: era.title,
      href: eraHref(era),
      label: `Salvation History · Era ${era.number}`,
      description: era.description,
      fields: [
        [era.title, WEIGHT.keyword],
        [eraSearchTerms[era.number] ?? "", WEIGHT.keyword],
        [`${era.told}; ${era.people.map((p) => p.name).join("; ")}`, WEIGHT.context],
        [era.sections.map((s) => s.title).join("; "), WEIGHT.context],
        [era.description, WEIGHT.summary],
      ],
    });
  }
  // NE4B–NE4C: Sacred Scripture. The overview, How We Got the Bible, and one entry per book. A book's names are indexed
  // at keyword weight, as era titles are, so doctrinal questions still open their topics first.
  entries.push({
    kind: "category",
    title: "The Books of the Bible",
    href: SCRIPTURE_HREF,
    label: "Sacred Scripture",
    description: "Introductions to all 73 books of the Catholic Bible: who wrote them, when and why, and how the Church reads them.",
    fields: [
      ["Books of the Bible", WEIGHT.title],
      ["books of the Bible; list of the books of the Bible; 73 books; Old Testament books; New Testament books; introduction to the Bible; Bible introduction; who wrote the Bible; Sacred Scripture; Pentateuch; historical books; wisdom books; prophets; Gospels; letters of Paul; epistles; Catholic letters", WEIGHT.alias],
    ],
  });
  entries.push({
    kind: "category",
    title: "How We Got the Bible",
    href: HOW_WE_GOT_HREF,
    label: "Sacred Scripture",
    description: "Inspiration, oral tradition, the canon, the Church Fathers, manuscripts, translations, and why Catholic, Protestant and Orthodox Bibles differ.",
    fields: [
      ["How We Got the Bible", WEIGHT.title],
      ["how we got the Bible; history of the Bible; how the Bible was written; how was the Bible formed; who wrote the Bible; who decided what books are in the Bible; canon of Scripture; Bible canon; formation of the canon; Bible manuscripts; Dead Sea Scrolls; Codex Sinaiticus; Codex Vaticanus; textual criticism; Masoretic text; Vulgate; Douay-Rheims; King James Bible; Bible translations history; Orthodox Bible; Ethiopian Bible; Protestant Bible; Luther's Bible", WEIGHT.alias],
    ],
  });
  // The Bible Explorer: one entry per mode, found by what each mode is for.
  const explorerAliases: Record<string, string> = {
    story: "Bible Explorer; interactive Bible; Bible timeline; timeline of the Bible; story of the Bible; overview of the Bible; salvation history timeline",
    books: "books of the Bible chart; Bible bookshelf; Bible book overview; sections of the Bible",
    people: "people in the Bible; Bible characters; biblical figures; who's who in the Bible; Bible people",
    covenants: "covenants in the Bible; biblical covenants; Noahic covenant; Abrahamic covenant; Mosaic covenant; Davidic covenant; new covenant",
    connections: "Old Testament and New Testament; Old Testament in the New; Old Testament foreshadowing; Bible connections",
  };
  for (const m of explorerModes) {
    entries.push({
      kind: "category",
      title: `${m.title} (Bible Explorer)`,
      href: m.href,
      label: "Bible Explorer",
      description: m.short,
      fields: [
        [m.title, WEIGHT.keyword],
        [explorerAliases[m.id], WEIGHT.alias],
      ],
    });
  }
  // Connected Faith Journeys: the page, found by what it answers and by the beliefs it follows.
  entries.push({
    kind: "category",
    title: "Connected Faith Journeys",
    href: JOURNEYS_HREF,
    label: "Learn",
    description: "How does everything in the Catholic faith fit together? Follow a belief from Scripture to everyday life.",
    fields: [
      ["Connected Faith Journeys", WEIGHT.keyword],
      [`how does the Catholic faith fit together; faith journeys; belief journeys; from Scripture to everyday life; ${journeys.map((j) => `${j.title} journey`).join("; ")}`, WEIGHT.alias],
    ],
  });
  // The Church History Explorer: one entry per mode.
  const churchAliases: Record<string, string> = {
    story: "Church History Explorer; Church history timeline; timeline of Church history; history of the Catholic Church; story of the Church; Christian history",
    apostles: "what happened to the apostles; the twelve apostles; deaths of the apostles; apostolic succession; first bishops; early bishops",
    popes: "list of popes; all the popes; popes in order; line of popes; succession of popes; antipopes; current pope; Pope Leo XIV",
    councils: "ecumenical councils; list of councils; the 21 councils; Church councils; councils of the Church",
    people: "saints and martyrs; Church Fathers list; Doctors of the Church; famous saints; people in Church history",
    beliefs: "history of Catholic beliefs; where Catholic beliefs come from; when was it defined",
  };
  for (const m of churchModes) {
    entries.push({
      kind: "category",
      title: `${m.title} (Church History Explorer)`,
      href: m.href,
      label: "Church History Explorer",
      description: m.short,
      fields: [
        [m.title, WEIGHT.keyword],
        [churchAliases[m.id], WEIGHT.alias],
      ],
    });
  }
  for (const b of bibleBooks) {
    const names = [b.name, ...(b.alsoCalled ?? []).map((n) => n.replace(/ \(in the [^)]*\)$/, ""))];
    entries.push({
      kind: "category",
      title: b.name,
      href: bookHref(b),
      label: `Book of the Bible · ${groupOf(b).title}`,
      description: b.short,
      refs: [b.name], // The whole book: listed after the passages for a reference such as "John 6" (lib/search.ts).
      fields: [
        [b.name, WEIGHT.keyword],
        // Other names ("Second Chronicles", "Qoheleth", "Apocalypse") at context weight, so "second" or a shared word
        // does not lift a book above the pages that answer a question.
        [names.slice(1).join("; "), WEIGHT.context],
        [`Book of ${b.name}; ${b.name} book of the Bible; who wrote ${b.name}; introduction to ${b.name}`, WEIGHT.keyword],
        [b.short, WEIGHT.summary],
      ],
    });
  }
  // NE4D: Church History. Each period's title, dates, people and section titles; events and names at context weight, so
  // a question ("Is purgatory in the Bible?") still opens its topic first.
  entries.push({
    kind: "category",
    title: "The History of Christ's Church",
    href: CHURCH_HISTORY_HREF,
    label: "Church History",
    description: "Two thousand years of the Church's history, from the apostles to today, told from the evidence.",
    fields: [
      ["Church History", WEIGHT.title],
      ["history of the Catholic Church; Church history; history of Christianity; timeline of Church history; apostolic continuity; apostolic succession history; did the Catholic Church change; dark chapters of Church history", WEIGHT.alias],
    ],
  });
  for (const p of periods) {
    entries.push({
      kind: "category",
      title: p.title,
      href: periodHref(p),
      label: `Church History · ${p.dates}`,
      description: p.short,
      fields: [
        [p.title, WEIGHT.keyword],
        [periodSearchTerms[p.slug] ?? "", WEIGHT.keyword],
        [`${p.figures.map((f) => f.name).join("; ")}; ${p.sections.map((s) => s.title).join("; ")}`, WEIGHT.context],
        [p.short, WEIGHT.summary],
      ],
    });
  }
  // NE4E: Catholic Beliefs Through History.
  entries.push({
    kind: "category",
    title: "Catholic Beliefs Through History",
    href: BELIEFS_HREF,
    label: "Defend the Faith",
    description: "Where Catholic beliefs and practices come from: Scripture, the earliest evidence, development and today's teaching.",
    fields: [
      ["Beliefs Through History", WEIGHT.title],
      ["Catholic beliefs through history; development of doctrine; history of Catholic doctrine; did the early Church believe; Catholic inventions; when did Catholics start; early Christian beliefs; were Catholic beliefs added later", WEIGHT.alias],
    ],
  });
  for (const b of beliefs) {
    entries.push({
      kind: "category",
      title: b.title,
      href: beliefHref(b),
      label: "Beliefs Through History",
      description: b.short,
      fields: [
        [`${b.title} through history; history of ${b.title}`, WEIGHT.keyword],
        [b.question, WEIGHT.context],
        [b.short, WEIGHT.summary],
      ],
    });
  }
  // Defend the Faith (2026-12-14): each subject page. Keyword weight only, so a topic that answers the question itself
  // still comes first; the subject page is found by "defend…" and "apologetics…" searches.
  for (const s of apologeticsSubjects) {
    entries.push({
      kind: "category",
      title: s.title,
      href: subjectHref(s),
      label: "Defend the Faith",
      description: s.short,
      fields: [
        [`defend ${s.title}; defending ${s.title}; apologetics ${s.title}; objections to ${s.title}; ${s.title} apologetics`, WEIGHT.keyword],
        [s.short, WEIGHT.summary],
      ],
    });
  }
  entries.push({
    kind: "category",
    title: "Examination of Conscience",
    href: "/examination-of-conscience",
    label: "Guide",
    description: "A short daily Examen, how to prepare for Confession, and trusted examinations for every stage of life.",
    fields: [
      ["Examination of Conscience", WEIGHT.title],
      ["examination of conscience; examen; daily examen; Ignatian examen; examination of conscience for confession; preparing for confession; prepare for confession; how to prepare for confession; first confession; returning to confession; going back to confession; confession after many years; examination of conscience for adults; examination of conscience for married couples; examination of conscience for parents; examination of conscience for single people; examination of conscience PDF; printable examination of conscience; Ten Commandments examination; scrupulosity; scrupulous; examining my conscience makes me anxious", WEIGHT.alias],
      ["examen gratitude review the day contrition sorrow penance Act of Contrition mortal sin venial sin temptation intrusive thoughts confessor OCIA", WEIGHT.summary],
    ],
  });
  entries.push({
    kind: "category",
    title: "Liturgical Calendar",
    href: "/liturgical-calendar",
    label: "Tool",
    description: "Each day's celebration, colour, readings, holy days and days of penance in the U.S.",
    fields: [
      ["Liturgical Calendar", WEIGHT.title],
      ["Catholic calendar; church calendar; liturgical year calendar; feast days; feast day calendar; saints' feast days; what feast is today; liturgical colors; liturgical colour of the day; Lectionary cycle; Year A B C; holy days calendar; Mass readings calendar", WEIGHT.alias],
      ["Advent Christmas Lent Easter Ordinary Time solemnity feast memorial", WEIGHT.summary],
    ],
  });

  // Journey to Catholicism: broad "where do I start" and conversion wording leads here; a specific question
  // ("What is OCIA?") still reaches its own topic first, because topics match it by title.
  entries.push({
    kind: "category",
    title: "The OCIA Companion",
    href: "/start",
    label: "Guide",
    description: "Becoming Catholic: the journey and its rites, the faith, spiritual growth, the Mass and the sacraments, daily prayer and life after OCIA.",
    fields: [
      ["The OCIA Companion Journey to Catholicism", WEIGHT.title],
      [
        "where to start learning about Catholicism; where do I begin; interested in Catholicism; curious about Catholicism; considering becoming Catholic; thinking about converting; converting to Catholicism; Catholic conversion; convert to Catholicism; Protestant interested in Catholicism; learn about the Catholic faith; Catholicism for beginners; OCIA study guide; RCIA study guide; what to learn before OCIA; OCIA companion",
        WEIGHT.alias,
      ],
      [`${ociaGroups.map((g) => g.title).join(" ")} becoming Catholic OCIA sponsors godparents after you're received`, WEIGHT.summary],
    ],
  });

  // The OCIA Companion's areas (2026-12-15), so a search for one lands on it.
  for (const [title, href, description, aliases] of [
    ["The stages and rites of OCIA", "/start#your-journey", "Inquiry, the catechumenate, Lent, the sacraments and mystagogy, for your situation.", "OCIA periods; OCIA rites; rite of acceptance; rite of election; catechumenate; inquiry; precatechumenate; purification and enlightenment; mystagogy; elect; neophyte"],
    ["Spiritual growth in OCIA", "/start#growth", "Temptation, old habits, doubt, dryness, discouragement and perseverance, for people becoming Catholic.", "spiritual growth; struggling in OCIA; doubts during OCIA; spiritual dryness; feeling unworthy; spiritual warfare OCIA; perseverance"],
    ["The Scrutinies", "/start#growth-scrutinies", "The three rites for the elect on the Third, Fourth and Fifth Sundays of Lent.", "scrutinies; scrutiny; first scrutiny; third Sunday of Lent; woman at the well; man born blind; Lazarus"],
    ["Minor exorcisms in Christian initiation", "/start#growth-minor-exorcisms", "Prayers over catechumens, and how they differ from a solemn exorcism.", "minor exorcism; minor exorcisms; exorcism in baptism; exorcisms catechumens; prayer of exorcism OCIA"],
    ["Mass and sacramental preparation for OCIA", "/start#mass-and-sacraments", "Which sacraments you will receive, your first Masses, Communion and Confession.", "which sacraments will I receive; preparing for the sacraments; OCIA Confession; first Communion adult"],
    ["A simple daily rhythm of prayer", "/start#daily-life", "Morning, Scripture, evening and Sunday: an optional rhythm for beginners.", "daily rhythm; daily prayer routine; prayer routine for beginners; precepts of the Church; Church obligations"],
    ["Life after OCIA", "/start#after-ocia", "Mystagogy, and growing as a new Catholic for the rest of your life.", "after OCIA; new Catholic; newly received; neophyte; mystagogy; after the Easter Vigil"],
    ["Questions people ask in OCIA", "/start#questions", "Communion during OCIA, living together, previous marriage, doubts, missing a session, choosing a sponsor.", "OCIA questions; missed an OCIA meeting; not ready to become Catholic; living with partner OCIA; disagree with Church teaching; choose a sponsor"],
  ] as const) {
    entries.push({ kind: "category", title, href, label: "The OCIA Companion", description, fields: [[title, WEIGHT.title], [aliases, WEIGHT.alias]] });
  }

  // NE1: the OCIA companion itself, so "OCIA companion" or "OCIA sessions" opens it rather than the top of /start.
  entries.push({
    kind: "category",
    title: "Understanding the Faith: OCIA subjects",
    href: "/start#ocia",
    label: "The OCIA Companion",
    description: "Review and prepare between your OCIA sessions: seven learning areas in the order many parishes follow.",
    fields: [
      ["Understanding the Faith: OCIA subjects", WEIGHT.title],
      ["OCIA sessions; OCIA classes; RCIA classes; OCIA learning; OCIA topics; OCIA review; preparing for OCIA", WEIGHT.alias],
    ],
  });

  // Learn the Faith (/learn; "Educational Paths" before F3B): the hub, Foundations and its units, and Advanced Catholic Studies. Unit and subject
  // names are matched as keywords, so a topic or category with the same name stays first.
  entries.push({
    kind: "category",
    title: "Learn the Faith",
    href: "/learn",
    label: "Learn",
    description: "Learn the Catholic faith step by step, from the basics to university-level study. Free, self-paced, no tests.",
    fields: [
      ["Learn the Faith", WEIGHT.title],
      ["Educational Paths; Discover the Faith; Discover; Catholic education; study the Catholic faith; free Catholic courses; Catholic curriculum; learning path; self-paced Catholic study; what Catholics believe and why", WEIGHT.alias],
    ],
  });
  entries.push({
    kind: "category",
    title: "Foundations of the Catholic Faith",
    href: "/learn/foundations",
    label: "Learn",
    description: "A guided sequence through the essentials of the Catholic faith, for anyone, in ten units.",
    fields: [
      ["Foundations of the Catholic Faith", WEIGHT.title],
      ["Catholicism 101; Catholic basics; basics of Catholicism; learn the faith step by step; beginner's guide to the Catholic faith; Catholic faith course", WEIGHT.alias],
      [foundationsUnits.map((u) => u.title).join(" "), WEIGHT.context],
    ],
  });
  foundationsUnits.forEach((u, i) => {
    entries.push({
      kind: "category",
      title: `Foundations ${i + 1}: ${u.title}`,
      href: `/learn/foundations#${u.id}`,
      label: "Foundations of the Catholic Faith",
      description: u.description,
      fields: [
        [`Foundations unit ${i + 1} ${u.title}`, WEIGHT.keyword],
        [u.description, WEIGHT.summary],
      ],
    });
  });
  entries.push({
    kind: "category",
    title: "Advanced Catholic Studies",
    href: "/learn/studies",
    label: "Learn",
    description: "A free, self-paced curriculum in Catholic philosophy and theology, from college to graduate level.",
    fields: [
      ["Advanced Catholic Studies", WEIGHT.title],
      ["study theology; Catholic theology course; Catholic philosophy course; theology curriculum; theology reading list; graduate theology", WEIGHT.alias],
      [studiesSubjects.map((x) => x.title).join("; "), WEIGHT.keyword],
    ],
  });

  entries.push({
    kind: "category",
    title: "Faith Through Every Season of Life",
    href: "/life",
    label: "Live the Faith",
    description: "Hope and guidance for what you are going through, from grief to work, family, and purpose.",
    fields: [
      ["Faith Through Every Season of Life", WEIGHT.title],
      ["Faith & Life; what's on your heart", WEIGHT.alias],
      [lifeGroups.map((g) => g.title).join(" "), WEIGHT.alias],
      ["hope guidance hardship blessings life struggles", WEIGHT.summary],
    ],
  });

  // NE1: the two destinations without an entry of their own elsewhere (Learn, Pray and Faith & Life have one above).
  entries.push({
    kind: "category",
    title: "Defend the Faith",
    href: "/apologetics",
    label: "Section",
    description: "Common questions and objections, answered from Scripture, history, reason and Church teaching.",
    fields: [
      ["Defend the Faith", WEIGHT.title],
      ["apologetics; Catholic apologetics; defend the Catholic faith; objections to Catholicism; answers to Protestant objections; Protestant objections; biblical foundations; historical foundations", WEIGHT.alias],
    ],
  });
  entries.push({
    kind: "category",
    title: "Live the Faith",
    href: "/live",
    label: "Section",
    description: "Every season of life, the moral life and virtue, spiritual warfare, Mass, Confession and your parish.",
    fields: [
      ["Live the Faith", WEIGHT.title],
      ["living the Catholic faith; Catholic living; everyday Catholic life; Catholic daily life; parish life", WEIGHT.alias],
    ],
  });

  // Sacred Art (2026-12-15): the record of every painting, icon and photograph in the app.
  entries.push({
    kind: "category",
    title: "Sacred Art",
    href: "/sacred-art",
    label: "Section",
    description: "The paintings, icons and photographs shown throughout the app: what each shows, who made it and where it is.",
    fields: [
      ["Sacred Art", WEIGHT.title],
      ["Catholic art; Christian art; religious paintings; icons; Fra Angelico; Caravaggio; Rembrandt; Giotto; image credits", WEIGHT.alias],
    ],
  });

  for (const p of pillars.filter((p) => p.id !== "life")) { // Faith & Life has its own entry above.
    // Each section leads to the destination that now holds it (NE1; see docs/navigation-architecture.md).
    const href =
      p.id === "apologetics" ? "/apologetics"
      : p.id === "resources" ? "/resources"
      : p.id === "spiritual-warfare" ? "/category/spiritual-warfare"
      : p.id === "becoming" ? "/start"
      : p.id === "live" ? "/live"
      : p.id === "mass" ? "/mass"
      : "/learn";
    entries.push({
      kind: "category",
      title: p.subtitle ? `${p.title}: ${p.subtitle}` : p.title,
      href,
      label: "Section",
      description: p.description,
      fields: [
        [p.title, WEIGHT.title],
        [p.subtitle ?? "", WEIGHT.alias],
        [p.description, WEIGHT.summary],
      ],
    });
  }

  // Empty categories are left out until they have topics.
  // The Mass category is The Holy Mass (/mass, 2026-12-19), a destination of its own; it is found by the names people
  // give it and its guide.
  for (const c of categories.filter((c) => c.pillar !== "apologetics" && topicsIn(c.slug).length > 0)) {
    const mass = c.slug === "mass";
    entries.push({
      kind: "category",
      title: mass ? "The Holy Mass" : c.title,
      href: mass ? "/mass" : `/category/${c.slug}`,
      label: mass ? "Section" : "Category",
      description: mass ? "Understand the Mass, prepare your heart, and participate more fully in the sacred liturgy." : c.description,
      // Phase 3 (2026-12-19): "Mass" and "The Mass" name the destination itself; the page titled "The Mass" (what
      // happens at Mass) follows it. A small exact-name preference, not a pinned result.
      ...(mass ? { exact: 5 } : {}),
      fields: [
        [mass ? "The Holy Mass" : c.title, WEIGHT.title],
        ...(mass
          ? ["Mass", "Holy Mass", "Catholic Mass", "Order of Mass", "Order of the Mass", "Follow the Mass", "Mass guide", "guide to the Mass", "parts of the Mass"]
              .map((a): [string, number] => [a, WEIGHT.alias])
              // Below the pages that answer these exactly, so each stays first and The Holy Mass follows it.
              .concat([["First time at Mass; Mass responses; Mass postures; what to say and do at Mass", WEIGHT.keyword]])
          : []),
        [c.description, WEIGHT.summary],
      ],
    });
  }

  // Advanced Catholic Studies: published subjects and their lessons. Titles are matched as keywords, so an existing
  // topic with the same name stays first; academic material is never listed under crisis guidance.
  for (const x of publishedSubjects) {
    entries.push({
      kind: "category",
      title: x.title,
      href: `/learn/studies/${x.slug}`,
      label: "Advanced Catholic Studies",
      description: x.description,
      fields: [
        [x.title, WEIGHT.keyword],
        [x.description, WEIGHT.summary],
        [(x.modules ?? []).map((m) => m.title).join("; "), WEIGHT.context],
      ],
      safety: "avoid-in-crisis",
    });
  }
  for (const { subject, module, lesson } of lessonSequence) {
    entries.push({
      kind: "lesson",
      title: lesson.title,
      href: `/learn/studies/${subject.slug}/${lesson.slug}`,
      label: `${subject.title} · ${module.title}`,
      description: lesson.intro,
      fields: [
        [lesson.title, WEIGHT.keyword],
        [(lesson.terms ?? []).map((t) => t.term).join("; "), WEIGHT.context],
        [`${module.title} ${subject.title}`, WEIGHT.context],
        [lesson.intro, WEIGHT.summary],
      ],
      safety: "avoid-in-crisis",
    });
  }

  // Study resources (content/resources-studies.ts) are indexed by title only (approved decision 3), which keeps the
  // search data small; everything else is indexed by title, author, publisher, format and note.
  for (const r of resources) {
    const study = r.id.startsWith("st-") || r.id.startsWith("bk-");
    entries.push({
      kind: "resource",
      title: r.title,
      href: r.url,
      external: true,
      ...(r.lang ? { lang: r.lang } : {}),
      label: resourceLabel(r),
      description: study ? undefined : r.note,
      fields: study
        ? [[r.title, WEIGHT.resourceTitle]]
        : [
            [r.title, WEIGHT.resourceTitle],
            [r.source, WEIGHT.keyword],
            [r.presenter ?? "", WEIGHT.keyword],
            [resourceTypeLabel[r.type], WEIGHT.context],
            [r.note ?? "", WEIGHT.summary],
          ],
    });
  }

  // F3B search corrections (data only; lib/search.ts is unchanged). Each phrase is added to one entry as its own
  // alternative name, so an exact search earns the existing phrase bonus. Evidence: docs/evidence/f3a-usability-audit.md.
  // The hardship words point to the Faith & Life topic that names depression as a health matter (not weak faith or
  // anything spiritual) and recommends a doctor or counselor; they are provisional until clinical review (P0-1, 7.x).
  for (const [href, aliases, weight] of searchCorrections) {
    const entry = entries.find((e) => e.href === href);
    if (!entry) throw new Error(`search correction for missing entry ${href}`);
    for (const a of aliases) entry.fields.push([a, weight]);
  }

  // Drop empty fields so the index carries only text that can match.
  // Crisis behavior (lib/crisis.ts): martyr and saint pages, the saints collections and spiritual warfare are never
  // listed under crisis guidance; grief pages are held back for abuse searches; pages with abuse-reporting guidance first.
  const avoid = new Set([
    ...topics.filter((t) => t.profile || t.slug === "martyrdom" || t.category === "spiritual-warfare").map((t) => `/topic/${t.slug}`),
    `/category/${SAINTS_CATEGORY}`,
    "/category/spiritual-warfare",
    "/examination-of-conscience", // A guide to examining sins is never offered under crisis guidance.
    "/novenas-and-devotions", // Devotions are not crisis help: the crisis guidance comes first.
    "/spiritual-journeys", // Nor are seasonal journeys.
    // Nor is the Salvation History journey: its eras tell of violence and judgment (NE4A A1).
    SH_HREF,
    ...publishedEras.map(eraHref),
    // Nor are the books of the Bible, for the same reason (NE4B).
    ...bibleBooks.map(bookHref),
    // Nor are Church History and Beliefs Through History: they tell of persecution, martyrdom, war and abuse (NE4D–NE4E).
    CHURCH_HISTORY_HREF,
    ...periods.map(periodHref),
    BELIEFS_HREF,
    ...beliefs.map(beliefHref),
    // Nor are the Defend subject pages: they gather arguments, not help (2026-12-14).
    ...apologeticsSubjects.map(subjectHref),
  ]);
  const grief = new Set(["coping-with-grief", "catholic-funerals-and-grief", "what-happens-when-we-die"].map((s) => `/topic/${s}`));
  const abuseHelp = new Set(["abuse-crisis", "what-is-the-church", "raising-children-in-faith"].map((s) => `/topic/${s}`));
  const safetyOf = (href: string): SearchEntry["safety"] => {
    const base = href.split("#")[0];
    if (avoid.has(base)) return "avoid-in-crisis";
    if (grief.has(base)) return "grief";
    if (abuseHelp.has(base)) return "abuse-help";
    if (base === "/topic/forgiving-someone-who-hurt-you") return "partner-abuse";
    return undefined;
  };
  return entries.map((e) => {
    const safety = safetyOf(e.href); // Set only where needed, to keep the search data small.
    return { ...e, ...(safety && { safety }), fields: e.fields.filter(([text]) => text.trim()) };
  });
}
