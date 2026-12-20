import type { Metadata } from "next";
import { quoted } from "@/lib/quote";
import Link from "next/link";
import { CardLink, TopicList } from "@/components/cards";
import { MediaCards, ObjectionList, ObjectionsByTopic, firstSentence } from "@/components/apologetics";
import { Chooser } from "@/components/chooser";
import { DefendExperiences } from "@/components/defend-experiences";
import { Glyph, Hint } from "@/components/explorer-ui";
import { OpenOnHash } from "@/components/open-on-hash";
import { SearchHandoffForm } from "@/components/search-handoff-form";
import { Chips } from "@/components/topic-lists";
import { commonArguments, commonQuestions, comparisonTopics, debatesFor, debateTopics, getTopic, getTradition, hasPage, resourcesFor, topicsFor, topicsIn, traditions, type Topic } from "@/content";
import { apologeticsResources, apologeticsSubjects, evidenceStrands, featuredObjections, foundationsUnit, pathway, studiesLesson, subjectHref, type PathwayLink } from "@/content/apologetics";
import { studiesSubjects } from "@/content/studies";
import { BELIEFS_HREF, beliefHref, beliefs } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF } from "@/content/church-history";
import { JOURNEYS_HREF } from "@/content/faith-journeys";
import { bible } from "@/content/topics/refs";
import { bookHref, books } from "@/content/scripture";
import { artFor } from "@/content/art";
import { ArtCaption, ArtImage } from "@/components/art-image";
import { VerseLookup } from "@/components/verse-lookup";
import { HashLink } from "@/components/hash-link";
import { BIBLE_BOOKS } from "@/lib/bible-ref";

// Defend the Faith (2026-12-15; redesigned 2026-12-14; NE1 2026-12-11). Four experiences, one shown at a time, each
// with its own address: Find an Answer (#find, the default: the most-raised objections with their short answers, the
// twelve subjects, lookup by Bible verse, and every objection by subject), Compare Beliefs (#compare: each tradition
// side by side with Catholic teaching), Explore the Evidence (#evidence: Scripture, the early Church, history and
// reason, each with what it can and cannot show) and Study Apologetics (#study: the nine-step path and the trusted
// recordings). Search stays above all four. Every earlier anchor is kept inside its experience (#subjects, #arguments,
// #verses, #questions, #more, #objections-1 to -6, #traditions, #christians-title, #case, #history, #scripture,
// #reason, #pathway, #resources), and a link to any of them opens the right experience (components/defend-experiences).
// Counts are computed from the content: "objections" are the individual objections answered on topic pages; the
// curated list in content/topics/index.ts is labelled as common objections in everyday words. The question about abuse
// in the Church is answered like any other objection; help and reporting guidance is on that answer's page.
export const metadata: Metadata = {
  title: "Defend the Faith: Catholic Apologetics",
  description: "Know what you believe and why: answers to objections with Scripture, the early Church, history and reason, other traditions compared side by side, and a path for studying apologetics.",
};

const otherChristians = ["catholic-and-protestant-differences", "catholic-and-orthodox-differences"];
// Existing topics, grouped by the kind of evidence they explain; the topics themselves are unchanged.
const foundations = {
  scripture: ["sola-scriptura", "what-is-sacred-tradition", "catholic-bible-books", "inspiration-of-scripture", "trinity-in-scripture", "mass-in-scripture", "peter-the-rock", "how-to-read-the-bible"],
  earlyChurch: ["early-church", "fathers-on-the-eucharist", "council-of-nicaea"],
  history: ["did-jesus-exist", "was-jesus-crucified", "resurrection", "did-jesus-found-a-church", "great-schism", "protestant-reformation", "church-history-overview"],
  reason: ["what-is-truth", "does-god-exist", "problem-of-evil", "faith-and-science", "creation-and-evolution"],
};
const studies = ["apologetics-evangelization", "ecumenism-orthodoxy-religions", "faith-science-technology"].map((slug) => {
  const s = studiesSubjects.find((x) => x.slug === slug && x.status === "published");
  if (!s) throw new Error(`Content error: Defend the Faith links Advanced Studies subject "${slug}", which is not published`);
  return s;
});

// Line icons (24×24) for the subjects, reused from the rest of the site where one exists.
const icons: Record<string, React.ReactNode> = {
  "gods-existence": (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M2.5 12H5M19 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
    </>
  ),
  "jesus-christ": <path d="M12 3v18M7 8h10" />,
  trinity: (
    <>
      <circle cx="12" cy="7" r="3" />
      <circle cx="7" cy="16" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>
  ),
  "scripture-and-tradition": <path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6.5v13" />,
  "church-and-papacy": <path d="M12 2.5v4M10 4.5h4M5.5 21V11L12 6.5l6.5 4.5v10M3 21h18M10 21v-3.5a2 2 0 0 1 4 0V21" />,
  "eucharist-and-mass": <path d="M6.5 3h11c0 4.7-2.4 7.5-5.5 7.5S6.5 7.7 6.5 3zM12 10.5V18M8 21h8M9.5 18h5" />,
  "mary-and-the-saints": (
    <>
      <path d="M8 4.5c1-1 7-1 8 0M7 4.8c-.3.7.2 1.5 1.4 2M17 4.8c.3.7-.2 1.5-1.4 2" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6 21v-1.5a6 6 0 0 1 12 0V21" />
    </>
  ),
  "salvation-and-grace": <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />,
  sacraments: <path d="M12 3.5s-6 6.6-6 10.5a6 6 0 0 0 12 0c0-3.9-6-10.5-6-10.5z" />,
  "last-things": <path d="M5 21V10a7 7 0 0 1 14 0v11M3 21h18M12 8v6M9.5 10.5h5" />,
  "moral-teaching": <path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a2.5 2.5 0 0 0 5 0zM19 8l-2.5 6a2.5 2.5 0 0 0 5 0z" />,
  "faith-and-reason": <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
};
const lineIcon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function resolve(link: PathwayLink) {
  if (typeof link !== "string") return { ...link, kind: link.href.startsWith("/learn/studies") ? "Advanced Catholic Studies" : link.href.startsWith("/apologetics#") ? "On this page" : "Guide" };
  const [kind, value] = [link.slice(0, link.indexOf(":")), link.slice(link.indexOf(":") + 1)];
  if (kind === "topic") return { href: `/topic/${value}`, label: topicsFor([value])[0].title, kind: "Answer" };
  if (kind === "lesson") return { ...studiesLesson(value), kind: "Advanced Catholic Studies lesson" };
  if (kind === "unit") return { ...foundationsUnit(Number(value)), kind: "Catholic Foundations" };
  throw new Error(`Content error: pathway link "${link}"`);
}

const disclosure = "group rounded-2xl border border-line bg-card scroll-mt-6 open:lg:col-span-2";
const summaryRow = "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 hover:bg-tint sm:px-5";
const openChevron = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const h2 = "type-h2 scroll-mt-6 text-ink";
const lead = "mt-2 mb-5 max-w-3xl leading-relaxed text-ink-soft";
const textLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent";
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const objectionCount = (ts: Topic[]) => ts.reduce((n, t) => n + t.debate!.perspectives.reduce((k, p) => k + p.arguments.length, 0), 0);

// Compare Beliefs (2026-12-16): a Christian tradition compared on many questions shows them by theme. Each question's
// theme follows the Defend subject it is filed under (content/apologetics.ts), so nothing is assigned by hand; a theme
// with no questions is not shown, and religions and worldviews, compared on fewer and different questions, keep one list.
const THEMES: [string, string[]][] = [
  ["Scripture and authority", ["scripture-and-tradition"]],
  ["God and Jesus Christ", ["gods-existence", "jesus-christ", "trinity"]],
  ["Salvation and grace", ["salvation-and-grace"]],
  ["The Church", ["church-and-papacy"]],
  ["Sacraments and worship", ["eucharist-and-mass", "sacraments"]],
  ["Mary and the saints", ["mary-and-the-saints"]],
];
const OTHER_THEME = "Other theological differences";
function themeOf(slug: string) {
  const subject = apologeticsSubjects.find((s) => s.key.includes(slug)) ?? apologeticsSubjects.find((s) => s.more.includes(slug));
  return THEMES.find(([, subjects]) => subject && subjects.includes(subject.slug))?.[0] ?? OTHER_THEME;
}
function themesFor<T extends { q: Topic }>(t: { group: string }, questions: T[]): { theme: string | null; items: T[] }[] {
  if (t.group !== "christian" || questions.length < 8) return [{ theme: null, items: questions }];
  return [...THEMES.map(([theme]) => theme), OTHER_THEME]
    .map((theme) => ({ theme, items: questions.filter(({ q }) => themeOf(q.slug) === theme) }))
    .filter((g) => g.items.length > 0);
}

const EXPERIENCES = [
  { id: "find", title: "Find an Answer", purpose: "A Catholic response to a question or objection.", glyph: "search" },
  { id: "compare", title: "Compare Beliefs", purpose: "Other Christians, religions and worldviews, side by side.", glyph: "people" },
  { id: "evidence", title: "Explore the Evidence", purpose: "Scripture, the early Church, history and reason.", glyph: "scroll" },
  { id: "study", title: "Study Apologetics", purpose: "A path for going deeper, at your own pace.", glyph: "book" },
];

/** At the end of each experience: the other three, so nobody has to scroll back up to change. */
function OtherWays({ current }: { current: string }) {
  return (
    <nav aria-label="Other ways to use Defend the Faith" className="mt-12 border-t border-line pt-5">
      <p className="font-semibold text-ink">Other ways to use Defend the Faith</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-3">
        {EXPERIENCES.filter((x) => x.id !== current).map((x) => (
          <li key={x.id}>
            <HashLink href={`#${x.id}`} className="flex h-full min-h-11 items-start gap-2.5 rounded-xl border border-line bg-card px-3 py-2 hover:border-gold hover:bg-tint">
              <Glyph name={x.glyph} className="mt-0.5 size-5 text-accent" />
              <span>
                <span className="block font-semibold text-accent">{x.title}</span>
                <span className="block text-[0.9375rem] leading-snug text-ink-soft">{x.purpose}</span>
              </span>
            </HashLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function DefendPage() {
  const hero = artFor("page", "apologetics");
  const traditionPages = traditions.filter((t) => !t.parent && hasPage(t));
  const curated = commonArguments.flatMap((g) => g.items);
  const shown = new Set([...curated.map((i) => i.slug), ...commonQuestions, ...comparisonTopics, ...Object.values(foundations).flat(), "who-are-the-church-fathers", "apostolic-succession"]);
  // Everything else with objections and responses stays on the page, after the main lists.
  const more = [...debateTopics, ...topicsIn("objections")].filter((t, i, all) => !shown.has(t.slug) && all.indexOf(t) === i);

  // The individual objections answered on topic pages, by subject (a page can belong to two subjects).
  const subjectTopics = (slugs: string[]) => slugs.map((s) => getTopic(s)!).filter((t) => t.debate);
  const bySubject = apologeticsSubjects.map((s) => ({ s, topics: subjectTopics([...s.key, ...s.more]) }));
  const inSubject = new Set(bySubject.flatMap((x) => x.topics.map((t) => t.slug)));
  const unassigned = debateTopics.filter((t) => !inSubject.has(t.slug));
  const total = objectionCount(debateTopics);
  const deeper = debateTopics.flatMap((t) => t.debate!.perspectives.flatMap((p) => p.arguments)).filter((a) => a.reply).length;

  // The most-raised objections, with the first sentence of the Catholic response and the answer's key Scripture.
  const featured = featuredObjections.map(([slug, id]) => {
    const t = getTopic(slug)!;
    const a = t.debate?.perspectives.flatMap((p) => p.arguments).find((x) => x.id === id);
    if (!a) throw new Error(`Content error: featured objection ${slug}#${id} does not exist`);
    const key = [...(t.teaching.scripture ?? [])].sort((x, y) => Number(Boolean(y.note)) - Number(Boolean(x.note)))[0];
    // The everyday wording from the curated list where there is one ("The Eucharist is only a symbol."), else the objection.
    const everyday = curated.find((i) => i.slug === slug && i.objection === id)?.claim;
    return { href: `/topic/${slug}#objection-${id}`, claim: (everyday ?? a.claim).replace(/[.]$/, ""), short: firstSentence(a.response, 90), scripture: key?.passage };
  });

  // Every verse an objection names, in Bible order, grouped by book, with the objections that turn on it.
  const byVerse = new Map<string, { href: string; claim: string }[]>();
  for (const t of debateTopics)
    for (const p of t.debate!.perspectives)
      for (const a of p.arguments) for (const v of a.verses ?? []) byVerse.set(v, [...(byVerse.get(v) ?? []), { href: `/topic/${t.slug}#objection-${a.id}`, claim: a.claim }]);
  const parse = (v: string) => {
    const m = v.match(/^(.+) (\d+):(\d+)/);
    const book = m ? books.findIndex((b) => b.name === m[1]) : -1;
    if (!m || book < 0) throw new Error(`Content error: objection verse "${v}" is not a reference to a book of the Bible`);
    return { book, order: book * 1e6 + Number(m[2]) * 1e3 + Number(m[3]) };
  };
  const verseRows = [...byVerse].sort((a, b) => parse(a[0]).order - parse(b[0]).order);
  const verseBooks = [...new Set(verseRows.map(([v]) => parse(v).book))].map((b) => ({ book: books[b], rows: verseRows.filter(([v]) => parse(v).book === b) }));
  const firstBook = [...verseBooks].sort((a, b) => b.rows.length - a.rows.length)[0];

  // Compare Beliefs: each tradition with a page, and the questions on which it is set beside Catholic teaching.
  const denominations = traditions.filter((t) => t.parent === "protestantism");
  const groupLabel: Record<string, string> = { christian: "Christian", religion: "Religion", worldview: "Worldview" };
  const compare = traditionPages.map((t) => {
    const family = [t.slug, ...(t.slug === "protestantism" ? denominations.map((d) => d.slug) : [])];
    const questions = debatesFor(t.slug).map((q) => ({ q, views: q.debate!.perspectives.filter((p) => family.includes(p.tradition)) }));
    return { t, questions };
  });

  const find = (
    <>
      {/* The parts of Find an Answer (2026-12-16): ordinary links to the sections below. */}
      <nav aria-label="In Find an Answer" className="mt-6">
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {[
            ["#subjects", "Answers by subject"],
            ["#common", "Objections people raise most"],
            ["#verses", "Look up a Bible verse"],
            ["#arguments", `Every objection (${total})`],
          ].map(([href, label]) => (
            <li key={href}>
              <HashLink href={href} className={`inline-flex min-h-11 items-center ${textLink}`}>
                {label}
              </HashLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Quick reference: one subject at a time, each with its objections, short answers, Scripture and history. */}
      <section id="subjects" aria-labelledby="subjects-title" className="mt-6 scroll-mt-6">
        <h2 id="subjects-title" className={h2}>
          Answers by subject
        </h2>
        <p className={lead}>Choose a subject for its objections, quick answers, key Scripture, the early Church&rsquo;s witness and further study.</p>
        <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {bySubject.map(({ s, topics }) => {
            const n = objectionCount(topics);
            const art = artFor("subject", s.slug);
            return (
              <li key={s.slug}>
                <Link href={subjectHref(s)} className="group flex h-full min-h-11 items-center gap-3 rounded-2xl border border-line bg-card p-2.5 pr-3.5 transition-colors hover:border-gold hover:bg-tint">
                  {art ? (
                    <ArtImage art={art} decorative crop="square" sizes="4rem" className="size-16! shrink-0 rounded-xl" />
                  ) : (
                    <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                      <svg {...lineIcon} className="size-7">
                        {icons[s.slug]}
                      </svg>
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg leading-snug font-semibold text-ink group-hover:text-accent">{s.title}</span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft">{s.short}</span>
                    {n > 0 && (
                      <span className="mt-0.5 block text-[0.9375rem] font-medium text-gold-ink">
                        {plural(n, "objection")} answered on {plural(topics.length, "page")}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="common" aria-labelledby="common-title" className="mt-12 scroll-mt-6">
        <h2 id="common-title" className={h2}>
          Objections people raise most
        </h2>
        <p className={lead}>The heart of each Catholic response, with its key Scripture; open one for the full answer and the replies to further objections.</p>
        {/* Natural heights (2026-12-16): cards flow in columns, so a short answer leaves no empty space. */}
        <ul className="gap-3 md:columns-2 lg:columns-3">
          {featured.map((f) => (
            <li key={f.href} className="mb-3 break-inside-avoid">
              <Link href={f.href} className="group block rounded-2xl border border-line bg-card px-4 py-3.5 transition-colors hover:border-gold hover:bg-tint">
                <span className="block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Objection</span>
                <span className="mt-0.5 block leading-snug font-semibold text-ink group-hover:text-accent">{quoted(f.claim)}</span>
                <span className="mt-2 block text-base leading-snug text-ink">
                  <span className="font-semibold text-accent">In short: </span>
                  {f.short}
                </span>
                {f.scripture && <span className="mt-1.5 block text-[0.9375rem] text-ink-soft">Key Scripture: {f.scripture}</span>}
                <span className="mt-2 inline-flex items-center gap-1 font-semibold text-accent">
                  Read the full answer <Glyph name="next" className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* By Bible verse (2026-12-15; 2026-12-16 any of the 73 books, by chapter and verse): the verses an objection
          turns on, each leading to that objection. A reference typed into the search above finds them too. */}
      <section id="verses" aria-labelledby="verses-title" className="mt-12 scroll-mt-6">
        <h2 id="verses-title" className={h2}>
          Look up a Bible verse
        </h2>
        <p className={lead}>
          {plural(verseRows.length, "verse")} that people often quote in these conversations, from {plural(verseBooks.length, "book")}, each with the objection it is used for. Choose any book of the
          Bible, and a chapter or verse if you like. This is an index of objections, not a commentary on every verse.
        </p>
        <VerseLookup
          rows={verseRows.map(([verse, items]) => ({ verse, items }))}
          bookHrefs={BIBLE_BOOKS.map((b) => bookHref(books.find((x) => x.name === b.name)!))}
          initialBook={BIBLE_BOOKS.findIndex((b) => b.name === firstBook.book.name)}
        />
        <p className="mt-3 text-base text-ink-soft">Or search a reference above, such as Matthew 16:18, John 6 or 1 Corinthians 11.</p>
      </section>

      {/* Browse all objections: every individual objection by subject, and the common objections in everyday words. */}
      <section id="arguments" aria-labelledby="arguments-title" className="mt-12 scroll-mt-6">
        <h2 id="arguments-title" className={h2}>
          Browse every objection
        </h2>
        <p className={lead}>
          The complete list: {plural(total, "objection")} are answered on {plural(debateTopics.length, "topic page")}, each with the Catholic response; {deeper} of them go a round further, with a reply
          to the response and a note on where the disagreement stands. Open a subject to see them all.
        </p>
        <div className="grid items-start gap-3 lg:grid-cols-2">
          {[...bySubject.filter((x) => x.topics.length), ...(unassigned.length ? [{ s: { slug: "other", title: "Other questions" }, topics: unassigned }] : [])].map(({ s, topics }) => (
            <details key={s.slug} id={`all-${s.slug}`} className={disclosure}>
              <summary className={summaryRow}>
                <span className="font-semibold text-ink">
                  {s.title} <span className="font-normal text-ink-soft">({plural(objectionCount(topics), "objection")})</span>
                </span>
                {openChevron}
              </summary>
              <div className="border-t border-line px-4 pt-4 pb-4 sm:px-5">
                <ObjectionsByTopic topics={topics} />
              </div>
            </details>
          ))}
        </div>
        <p className="mt-3 max-w-3xl text-base text-ink-soft">A page that belongs to two subjects is listed under both.</p>

        <h3 className="type-h3 mt-10 text-ink">Common objections, in everyday words</h3>
        <p className="mt-1 mb-4 max-w-3xl leading-relaxed text-ink-soft">
          A shorter, curated list: {plural(curated.length, "objection")} as people usually put them, gathered by theme, each leading to its answer. Most are objections from the complete list above,
          in the words you are likely to hear.
        </p>
        <div className="grid items-start gap-3 lg:grid-cols-2">
          {commonArguments.map((g, gi) => (
            <details key={g.group} id={`objections-${gi + 1}`} className={disclosure}>
              <summary className={summaryRow}>
                <span className="font-semibold text-ink">
                  {g.group} <span className="font-normal text-ink-soft">({g.items.length})</span>
                </span>
                {openChevron}
              </summary>
              <div className="border-t border-line px-4 pb-2 sm:px-5">
                <ObjectionList items={g.items} />
              </div>
            </details>
          ))}
          <details id="questions" className={disclosure}>
            <summary className={summaryRow}>
              <span className="font-semibold text-ink">
                Questions people often ask <span className="font-normal text-ink-soft">({commonQuestions.length})</span>
              </span>
              {openChevron}
            </summary>
            <div className="border-t border-line px-4 pt-3 pb-4 sm:px-5">
              <TopicList topics={topicsFor(commonQuestions)} />
            </div>
          </details>
          {more.length > 0 && (
            <details id="more" className={disclosure}>
              <summary className={summaryRow}>
                <span className="font-semibold text-ink">
                  More answers to objections <span className="font-normal text-ink-soft">({more.length})</span>
                </span>
                {openChevron}
              </summary>
              <div className="border-t border-line px-4 pt-3 pb-4 sm:px-5">
                <Chips slugs={more.map((t) => t.slug)} />
              </div>
            </details>
          )}
        </div>
      </section>
      <OtherWays current="find" />
    </>
  );

  const compareView = (
    <>
      <section id="traditions" aria-labelledby="traditions-title" className="mt-8 scroll-mt-6">
        <h2 id="traditions-title" className={h2}>
          Other traditions and religions
        </h2>
        <p className={lead}>
          What other churches, religions and worldviews believe, in their own words and from their own sources, set beside Catholic teaching. Members of one tradition do not all believe the same
          things, and each page says where they differ.
        </p>
        <Hint className="mb-3">Choose a tradition to compare it with Catholic teaching, question by question.</Hint>
        <Chooser
          label="Traditions to compare"
          variant="tiles"
          initial="protestantism"
          items={compare.map(({ t, questions }) => ({
            id: t.slug,
            tab: (
              <>
                <Glyph name={t.group === "christian" ? "cross" : t.group === "religion" ? "temple" : "creation"} className="mt-0.5 size-5" />
                <span className="min-w-0">
                  <span className="block leading-snug font-semibold">{t.name}</span>
                  <span className="block text-[0.875rem] leading-snug">
                    {t.classification?.label ?? groupLabel[t.group]}
                    {questions.length ? ` · ${plural(questions.length, "question")}` : ""}
                  </span>
                </span>
              </>
            ),
            panel: (
              <article className="mt-4 rounded-2xl border border-line bg-card px-4 py-4 sm:px-6 sm:py-5">
                <h3 data-panel-title tabIndex={-1} className="type-h3 text-ink focus:outline-none">
                  Catholics and {t.name}
                </h3>
                {t.classification && <p className="mt-2 max-w-3xl rounded-lg bg-tint px-3.5 py-2.5 text-base leading-relaxed text-ink">{t.classification.note}</p>}
                <p className="mt-2 max-w-3xl leading-relaxed text-ink">{t.overview![0]}</p>
                {t.slug === "protestantism" && (
                  <p className="mt-2 text-base leading-relaxed text-ink-soft">
                    Also covers{" "}
                    {denominations
                      .filter((d) => !hasPage(d))
                      .map((d) => d.name)
                      .join(", ")}
                    . With pages of their own:{" "}
                    {denominations.filter(hasPage).map((d, i) => (
                      <span key={d.slug}>
                        {i > 0 && ", "}
                        <Link href={`/apologetics/${d.slug}`} className={textLink}>
                          {d.name}
                        </Link>
                      </span>
                    ))}
                    .
                  </p>
                )}
                {t.differences && t.differences.length > 0 && (
                  <>
                    <h4 className="mt-4 font-semibold text-gold-ink">Where Catholics and {t.name} differ</h4>
                    <ul className="mt-1 list-disc space-y-1 pl-5 leading-snug text-ink marker:text-gold-ink">
                      {t.differences.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </>
                )}
                {questions.length > 0 && (
                  <>
                    <h4 className="mt-5 font-semibold text-gold-ink">Side by side, question by question</h4>
                    <p className="mt-1 text-base text-ink-soft">Open a question to see Catholic teaching and their position in their own words, then the objections and the Catholic responses.</p>
                    {themesFor(t, questions).map(({ theme, items }) => (
                      <div key={theme ?? "all"} className="mt-3">
                        {theme && <h5 className="mb-1.5 text-[0.8125rem] font-semibold tracking-wide text-ink-soft uppercase">{theme}</h5>}
                        <div className="grid gap-2 lg:grid-cols-2">
                          {items.map(({ q, views }) => (
                            <details key={q.slug} className="group rounded-xl border border-line bg-page open:lg:col-span-2">
                              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 hover:bg-tint">
                                <span className="leading-snug font-medium text-ink">{q.question}</span>
                                {openChevron}
                              </summary>
                              <div className="grid gap-3 border-t border-line px-3.5 py-3 md:grid-cols-2">
                                <div className="rounded-lg bg-tint px-3.5 py-3">
                                  <p className="text-[0.8125rem] font-semibold tracking-wide text-accent uppercase">Catholic teaching</p>
                                  <p className="mt-1 leading-relaxed text-ink">{q.debate!.catholicPosition.summary}</p>
                                </div>
                                <div className="space-y-3 rounded-lg border border-line px-3.5 py-3">
                                  {views.map((p) => (
                                    <div key={p.tradition}>
                                      <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">{getTradition(p.tradition)!.name}: their position</p>
                                      <p className="mt-1 leading-relaxed text-ink">{p.position}</p>
                                      {p.variations && (
                                        <p className="mt-2 text-base leading-relaxed text-ink-soft">
                                          <span className="font-semibold text-ink">Views within {getTradition(p.tradition)!.name}: </span>
                                          {p.variations}
                                        </p>
                                      )}
                                    </div>
                                  ))}
                                </div>
                                <p className="md:col-span-2">
                                  <Link href={`/topic/${q.slug}#objections`} className={`inline-flex min-h-11 items-center ${textLink}`}>
                                    {plural(
                                      views.reduce((n, p) => n + p.arguments.length, 0),
                                      "objection",
                                    )}{" "}
                                    and the Catholic responses
                                  </Link>
                                </p>
                              </div>
                            </details>
                          ))}
                        </div>
                      </div>
                    ))}
                  </>
                )}
                <p className="mt-4">
                  <Link href={`/apologetics/${t.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-accent px-4 font-semibold text-accent hover:bg-tint">
                    Everything on {t.name} <Glyph name="next" className="size-4" />
                  </Link>
                </p>
              </article>
            ),
          }))}
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 id="christians-title" className="type-h3 mb-3 scroll-mt-6 text-ink">
              Catholics and other Christians
            </h3>
            <Chips slugs={otherChristians} />
          </div>
          <div>
            <h3 className="type-h3 mb-3 text-ink">Other religions and worldviews</h3>
            <Chips slugs={comparisonTopics.filter((s) => !otherChristians.includes(s))} />
          </div>
        </div>
      </section>
      <OtherWays current="compare" />
    </>
  );

  // Explore the Evidence: the four kinds of evidence, each with what it asks and what it cannot show alone.
  const strandLinks: Record<string, { cards: { href: string; title: string; description: string; eyebrow: string }[]; chips?: string[]; more?: { href: string; label: string }[] }> = {
    scripture: {
      cards: [
        { href: "/learn/bible/connections", eyebrow: "Bible Explorer", title: "Biblical Connections", description: "Follow the Eucharist, the papacy, Mary and more from the Old Testament to the New, each link marked for what it is." },
        { href: "/learn/scripture/how-we-got-the-bible", eyebrow: "Learn", title: "How We Got the Bible", description: "Inspiration, the canon, manuscripts and translations." },
      ],
      chips: foundations.scripture,
    },
    "early-church": {
      cards: [
        { href: "/topic/who-are-the-church-fathers", eyebrow: "The early Church", title: "Church Fathers", description: "The first Christian writers after the apostles, and what they show about the early Church's faith." },
        { href: "/topic/apostolic-succession", eyebrow: "The Church", title: "Apostolic Succession", description: "How the apostles handed on their office, and the early evidence for it." },
      ],
      chips: foundations.earlyChurch,
    },
    history: {
      cards: [
        { href: "/learn/church-explorer", eyebrow: "Learn", title: "Church History Explorer", description: "The apostles and their successors, all 267 popes, the 21 councils and the saints." },
        { href: CHURCH_HISTORY_HREF, eyebrow: "Learn", title: "The History of Christ's Church", description: "Two thousand years, period by period, with the difficult chapters told honestly." },
      ],
      chips: foundations.history,
      more: [{ href: "/category/history", label: "Church History" }],
    },
    reason: {
      cards: [{ href: "/learn/studies/being-nature-and-god", eyebrow: "Advanced Catholic Studies", title: "Being, Nature and God", description: "The philosophy behind the arguments for God." }],
      chips: foundations.reason,
      more: [{ href: "/category/faith-and-reason", label: "Faith and Reason" }],
    },
  };
  const evidence = (
    <>
      <section id="case" aria-labelledby="case-title" className="mt-8 scroll-mt-6">
        <h2 id="case-title" className={h2}>
          How the evidence fits together
        </h2>
        <p className={lead}>
          Catholic answers draw on four kinds of evidence. Each asks a different question and each has limits. Together they make a cumulative case, which faith receives; none of them alone proves
          every Catholic conclusion.
        </p>
        {/* The four strands at a glance (2026-12-16), each leading to its panel below, adding up to one cumulative case. */}
        <ol aria-label="The four strands of evidence" className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {evidenceStrands.map((st, i) => {
            const art = artFor("evidence", st.id);
            return (
              <li key={st.id} className="relative">
                <HashLink href={`#${st.id === "scripture" || st.id === "reason" ? st.id : `strand-${st.id}`}`} className="group flex h-full items-center gap-2.5 rounded-xl border border-line bg-card p-2 pr-3 hover:border-gold hover:bg-tint">
                  {art && <ArtImage art={art} decorative crop="square" sizes="3.5rem" className="size-14! shrink-0 rounded-lg" />}
                  <span className="min-w-0">
                    <span className="block text-[0.75rem] font-semibold tracking-wide text-gold-ink uppercase">Strand {i + 1}</span>
                    <span className="block leading-tight font-semibold text-ink group-hover:text-accent">{st.title}</span>
                  </span>
                </HashLink>
              </li>
            );
          })}
        </ol>
        <p className="-mt-2 mb-6 flex items-center gap-2 text-base font-medium text-accent">
          <Glyph name="link" className="size-5" /> Together: a cumulative case, which faith receives.
        </p>
        {/* Catholic Beliefs Through History reads all four strands for one belief at a time, so it leads (#history). */}
        <div id="history" className="scroll-mt-6 rounded-2xl border border-line bg-card">
          <Link href={BELIEFS_HREF} className="flex items-start gap-3 rounded-t-2xl px-4 py-4 transition-colors hover:bg-tint sm:px-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-tint text-accent">
              <Glyph name="link" className="size-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">All four strands, one belief at a time</span>
              <span className="block text-lg leading-snug font-semibold text-ink">Catholic Beliefs Through History</span>
              <span className="mt-0.5 block text-base leading-snug text-ink-soft">
                Where Catholic beliefs and practices come from: in Scripture, in the earliest evidence, how they developed, and what is not found at first.
              </span>
            </span>
            <Glyph name="next" className="mt-1 size-5 text-gold-ink" />
          </Link>
          <ul className="flex flex-wrap gap-2 border-t border-line px-4 py-3 sm:px-5">
            {beliefs.map((b) => (
              <li key={b.slug}>
                <Link href={beliefHref(b)} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3.5 text-base font-medium text-accent hover:border-gold">
                  {b.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ol className="mt-6 grid items-start gap-4 md:grid-cols-2">
          {evidenceStrands.map((s, i) => {
            const l = strandLinks[s.id];
            const art = artFor("evidence", s.id);
            return (
              <li key={s.id} id={s.id === "scripture" || s.id === "reason" ? s.id : `strand-${s.id}`} className="flex scroll-mt-6 flex-col rounded-2xl border border-t-4 border-line border-t-gold bg-card px-4 py-4 sm:px-5">
                <p className="flex items-center gap-3">
                  {art ? (
                    <ArtImage art={art} crop="square" sizes="4rem" className="size-16! shrink-0 rounded-xl border border-line" />
                  ) : (
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-tint text-accent">
                      <Glyph name={s.glyph} className="size-5" />
                    </span>
                  )}
                  <span>
                    <span className="block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Strand {i + 1}</span>
                    <span className="block text-lg leading-tight font-semibold text-ink">{s.title}</span>
                  </span>
                </p>
                <p className="mt-2 leading-snug text-ink">
                  <span className="font-semibold">It asks: </span>
                  {s.asks}
                </p>
                <p className="mt-1.5 text-base leading-snug text-ink-soft">
                  <span className="font-semibold text-ink">Its limit: </span>
                  {s.limit}
                </p>
                <ul className="mt-3 space-y-2">
                  {l.cards.map((c) => (
                    <li key={c.href}>
                      <CardLink href={c.href} eyebrow={c.eyebrow} title={c.title} description={c.description} />
                    </li>
                  ))}
                </ul>
                {l.chips && (
                  <div className="mt-3">
                    <Chips slugs={l.chips} more={l.more} />
                  </div>
                )}
                {art && (
                  <figure className="mt-3 border-t border-line pt-2">
                    <ArtCaption art={art} caption="short" className="mt-0!" />
                  </figure>
                )}
              </li>
            );
          })}
        </ol>

        {/* Where the strands meet: one belief followed through all of them, and the structured study behind them. */}
        <div className="mt-4 rounded-2xl border border-line bg-tint px-4 py-4 sm:px-6">
          <p className="flex items-center gap-2 font-semibold text-accent">
            <Glyph name="link" className="size-5" /> Where the strands meet
          </p>
          <p className="mt-1 max-w-3xl leading-relaxed text-ink">
            The strongest Catholic answers show how the strands support one another: a passage of Scripture, read as the first Christians read it, handed on by the Church through history and shown to
            be reasonable.
          </p>
          <ul className="mt-3 grid gap-2 md:grid-cols-2">
            <li>
              <CardLink href={JOURNEYS_HREF} eyebrow="Learn" title="Connected Faith Journeys" description="Follow one belief from Scripture through the early Church and history to Church teaching and prayer." />
            </li>
            <li>
              <CardLink href={`/learn/studies/${studies[0].slug}`} eyebrow="Advanced Catholic Studies" title={studies[0].title} description={studies[0].description} />
            </li>
          </ul>
        </div>
        <p className="mt-4 max-w-3xl text-base text-ink-soft">
          Each answer page has its own map of the case, saying what each piece of evidence does and does not show; see, for example,{" "}
          <Link href="/topic/real-presence" className={textLink}>
            the Real Presence
          </Link>
          .
        </p>
      </section>
      <OtherWays current="evidence" />
    </>
  );

  const study = (
    <>
      {/* Become a Better Catholic Apologist: a suggested order through existing material; no tests or requirements. */}
      <section id="pathway" aria-labelledby="pathway-title" className="mt-8 scroll-mt-6">
        <h2 id="pathway-title" className={h2}>
          Become a better Catholic apologist
        </h2>
        <p className={lead}>
          {pathway.length} steps, from first principles to advanced study, through what is already here. Go at your own pace and in any order; there are no tests, assignments or requirements.
        </p>
        {/* The path (2026-12-16): every step in sight, in order, from first principles to advanced theology; each opens
            to show where it leads (native disclosures, so it works without JavaScript). */}
        <ol className="relative space-y-2 before:absolute before:top-5 before:bottom-5 before:left-[1.1875rem] before:w-0.5 before:bg-line">
          {pathway.map((step, i) => (
            <li key={step.title} id={`step-${i + 1}`} className="relative scroll-mt-6">
              <details open={i === 0} className="group">
                <summary className="flex cursor-pointer list-none items-start gap-3 rounded-2xl py-1.5 pr-2 hover:bg-tint">
                  <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 border-accent bg-card font-semibold text-accent group-open:bg-accent group-open:text-on-accent">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 pt-1.5">
                    <span className="block leading-snug font-semibold text-ink">{step.title}</span>
                    <span className="mt-0.5 block text-base leading-snug text-ink-soft">{step.description}</span>
                  </span>
                  {openChevron}
                </summary>
                <ul className="mt-1 mb-2 ml-13 divide-y divide-line rounded-2xl border border-line bg-card px-4">
                  {step.links.map(resolve).map((l) => {
                    const inner = (
                      <>
                        <span className="flex-1">
                          <span className="block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">{l.kind}</span>
                          <span className="block leading-snug font-medium text-accent group-hover/l:underline">{l.label}</span>
                        </span>
                        <Glyph name="next" className="size-5 text-gold-ink" />
                      </>
                    );
                    const cls = "group/l flex min-h-12 items-center gap-3 py-2";
                    return (
                      <li key={l.href}>
                        {l.href.startsWith("/apologetics#") ? (
                          <a href={l.href.slice("/apologetics".length)} className={cls}>
                            {inner}
                          </a>
                        ) : (
                          <Link href={l.href} className={cls}>
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </details>
            </li>
          ))}
        </ol>
        <p className="mt-3 max-w-3xl text-base text-ink-soft">Step 1 begins with first principles; step {pathway.length} reaches advanced philosophy and theology.</p>
      </section>

      {/* Advanced Catholic Studies (2026-12-16): the structured, university-level study behind the path, in sight here. */}
      <section aria-labelledby="advanced-title" className="mt-10 rounded-2xl border border-line bg-tint px-4 py-4 sm:px-6">
        <h2 id="advanced-title" className="type-h3 text-ink">
          Advanced Catholic Studies
        </h2>
        <p className="mt-1 mb-3 max-w-3xl leading-relaxed text-ink-soft">Free, self-paced subjects in philosophy and theology, built on primary sources. These take apologetics furthest.</p>
        <ul className="grid gap-2 md:grid-cols-3">
          {studies.map((x) => (
            <li key={x.slug}>
              <CardLink href={`/learn/studies/${x.slug}`} eyebrow="Advanced Catholic Studies" title={x.title} description={x.description} />
            </li>
          ))}
        </ul>
        <p className="mt-3">
          <Link href="/learn/studies" className={`inline-flex min-h-11 items-center ${textLink}`}>
            All Advanced Catholic Studies subjects
          </Link>
        </p>
      </section>

      {/* Trusted apologetics resources, by what each does best. Registry recordings only, with their review labels. */}
      <section id="resources" aria-labelledby="resources-title" className="mt-12 scroll-mt-6">
        <h2 id="resources-title" className={h2}>
          Trusted apologetics resources
        </h2>
        <p className={lead}>Chosen for accuracy, clarity and charity. Each recording says how much of it has been reviewed; every link opens the publisher&rsquo;s own page.</p>
        <div className="space-y-8">
          {apologeticsResources.map((g) => (
            <div key={g.title}>
              <h3 className="type-h3 text-ink">{g.title}</h3>
              <p className="mt-0.5 mb-3 text-base text-ink-soft">{g.description}</p>
              <MediaCards resources={resourcesFor(g.ids)} />
            </div>
          ))}
        </div>
        <h3 className="type-h3 mt-10 mb-3 text-ink">More trusted resources</h3>
        <ul className="grid gap-3 md:grid-cols-2">
          <li>
            <CardLink href="/resources" title="Trusted Catholic Resources" description="Scripture, Church documents, the Church Fathers, books, articles, and videos, each linked to the original." />
          </li>
        </ul>
      </section>
      <OtherWays current="study" />
    </>
  );

  const content: Record<string, React.ReactNode> = { find, compare: compareView, evidence, study };
  return (
    <div className="mx-auto max-w-5xl">
      <OpenOnHash />
      {/* A compact header (2026-12-16): the promise and its foundation in Scripture, beside Christ among the teachers in
          the Temple, so that search and the four ways in are reached without scrolling. */}
      {/* Compact header (2026-12-16): the art floats beside the title, so on a phone the words use the full width below it
          and the search stays near the top. */}
      <header className="@container flow-root">
        {hero && (
          <figure className="float-right mb-2 ml-4">
            <div className="sm:flex sm:items-end sm:gap-3">
              <ArtCaption art={hero} caption="short" className="hidden w-36 text-right lg:block" />
              <ArtImage art={hero} priority sizes="(min-width: 40rem) 8rem, 4.5rem" crop="square" className="w-18! rounded-xl border border-line sm:h-36! sm:w-auto! sm:aspect-auto!" />
            </div>
            <ArtCaption art={hero} caption="none" className="text-right text-[0.75rem] lg:hidden" />
          </figure>
        )}
        <div className="max-w-3xl">
          {/* Beside the work while its longest word fits there, below it when not (as on /start; 2026-12-19). */}
          <h1 className="type-h1 flow-root text-ink [overflow-wrap:break-word] @max-[14rem]:clear-right @min-[14rem]:min-w-min">Defend the Faith</h1>
          <p className="mt-2 text-ink sm:text-lg">
            Know what you believe. Understand why you believe it. Be prepared to explain and defend the Catholic faith with truth, charity and confidence.
          </p>
          <p className="mt-2 text-base leading-relaxed text-ink-soft">
            Saint Peter asks Christians to be ready to give the reason for their hope, with gentleness and respect (
            <a href={bible("1peter/3")} target="_blank" rel="noopener noreferrer" className={textLink}>
              1 Peter 3:15–16
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            ). Each answer here explains what the Church teaches and shows the Scripture, early Christian writings and history behind it, so you can weigh the evidence yourself.
          </p>
        </div>
      </header>
      <div className="max-w-3xl">
        {/* The site's own search: objections as people put them, subjects, traditions and Scripture references all reach
            their answers (lib/search.ts). The words are handed over in memory, never put in the address. */}
        <SearchHandoffForm prefetch={false} from={{ href: "/apologetics", label: "Defend the Faith" }} role="search" aria-label="Search answers to objections" className="relative mt-4">
          <label htmlFor="defend-search" className="mb-1.5 block font-semibold text-ink">
            Search an objection, subject, tradition or verse
          </label>
          <div className="relative">
            <svg {...lineIcon} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-soft">
              <circle cx="11" cy="11" r="7" />
              <path d="m20.5 20.5-4.5-4.5" />
            </svg>
            <input
              id="defend-search"
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              aria-describedby="defend-search-hint"
              placeholder="“Catholics worship Mary”"
              className="min-h-14 w-full rounded-2xl border border-line bg-card pr-16 pl-12 text-lg text-ink shadow-sm transition-colors placeholder:text-ink-soft hover:border-gold focus:border-accent focus:outline-none sm:pr-28"
            />
            <button
              type="submit"
              className="absolute top-1/2 right-2 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-xl bg-accent font-semibold text-on-accent transition-colors hover:bg-accent-strong sm:px-5"
            >
              <svg {...lineIcon} strokeWidth={2.2} className="size-5 sm:hidden">
                <circle cx="11" cy="11" r="7" />
                <path d="m20.5 20.5-4.5-4.5" />
              </svg>
              <span className="sr-only sm:not-sr-only">Search</span>
            </button>
          </div>
          <p id="defend-search-hint" className="mt-1.5 text-base text-ink-soft">
            For example: faith alone, John 6, Matthew 16:18, the papacy, Islam, the Resurrection.
          </p>
        </SearchHandoffForm>
      </div>

      <DefendExperiences experiences={EXPERIENCES.map((x) => ({ ...x, content: content[x.id] }))} />
    </div>
  );
}
