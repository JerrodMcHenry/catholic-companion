import type { Metadata } from "next";
import Link from "next/link";
import { CardLink, GuideCard, SectionTitle, TopicList } from "@/components/cards";
import { ObjectionList, RecordingRows } from "@/components/apologetics";
import { OpenOnHash } from "@/components/open-on-hash";
import { SearchHandoffForm } from "@/components/search-handoff-form";
import { Chips } from "@/components/topic-lists";
import { commonArguments, commonQuestions, comparisonTopics, debatesFor, debateTopics, hasPage, resourcesFor, topicsFor, topicsIn, traditions } from "@/content";
import { apologeticsResources, apologeticsSubjects, foundationsUnit, pathway, studiesLesson, subjectHref, type PathwayLink } from "@/content/apologetics";
import { studiesSubjects } from "@/content/studies";
import { BELIEFS_HREF, beliefHref, beliefs } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF } from "@/content/church-history";
import { bible } from "@/content/topics/refs";
import { books } from "@/content/scripture";

// Defend the Faith (redesigned 2026-12-14; NE1 2026-12-11; "Common Questions & Objections" before). A reference and
// preparation center at three connected depths: quick reference (search, the subjects and their quick answers),
// preparation (the topic pages, the traditions, Build Your Case) and advanced study (the pathway into Advanced Catholic
// Studies). The route and internal ids stay "apologetics"; the anchors #arguments, #questions, #traditions,
// #christians-title, #scripture, #history, #reason, #more and #resources are kept, and #objections-1 to -6 now name
// the objection groups, which open when linked. Every objection is one or two steps away: open its group, or choose
// its subject. The question about abuse in the Church is answered like any other objection, in its group and its
// subject; the help and reporting guidance is on that answer's page (2026-12-14: no standalone callouts here).
export const metadata: Metadata = {
  title: "Defend the Faith: Catholic Apologetics",
  description: "Know what you believe and why: answers to common objections, with Scripture, the early Church, history and reason, other traditions compared, and a path for preparing.",
};

const otherChristians = ["catholic-and-protestant-differences", "catholic-and-orthodox-differences"];
// Existing topics, grouped by the kind of evidence they explain; the topics themselves are unchanged.
const foundations = {
  scripture: ["sola-scriptura", "what-is-sacred-tradition", "catholic-bible-books", "inspiration-of-scripture", "trinity-in-scripture", "mass-in-scripture", "peter-the-rock", "how-to-read-the-bible"],
  history: ["did-jesus-exist", "was-jesus-crucified", "resurrection", "early-church", "fathers-on-the-eucharist", "council-of-nicaea", "did-jesus-found-a-church", "great-schism", "protestant-reformation", "church-history-overview"],
  reason: ["what-is-truth", "does-god-exist", "problem-of-evil", "faith-and-science", "creation-and-evolution"],
};
const MENU: [string, string][] = [["subjects", "Subjects"], ["traditions", "Other traditions"], ["case", "Build your case"], ["pathway", "Become an apologist"], ["arguments", "All objections"], ["resources", "Resources"]];
const studies = ["apologetics-evangelization", "ecumenism-orthodoxy-religions", "faith-science-technology"].map((slug) => {
  const s = studiesSubjects.find((x) => x.slug === slug && x.status === "published");
  if (!s) throw new Error(`Content error: Defend the Faith links Advanced Studies subject "${slug}", which is not published`);
  return s;
});

// Line icons (24×24), reused from the rest of the site where one exists.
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
  tradition: <path d="M3.5 4.5h11v8H8l-4.5 3.5zM14.5 8.5h6v8.5L17 14.5h-5V12.5" />,
  history: <path d="M4 20c3-6 5-9 8-9s5 3 8 9M12 11V4M9 6.5h6M4 20h16" />,
};
const lineIcon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function resolve(link: PathwayLink) {
  if (typeof link !== "string") return link;
  const [kind, value] = [link.slice(0, link.indexOf(":")), link.slice(link.indexOf(":") + 1)];
  if (kind === "topic") return { href: `/topic/${value}`, label: topicsFor([value])[0].title };
  if (kind === "lesson") return studiesLesson(value);
  if (kind === "unit") return foundationsUnit(Number(value));
  throw new Error(`Content error: pathway link "${link}"`);
}

const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3.5 font-medium text-accent hover:border-gold";
const disclosure = "group rounded-2xl border border-line bg-card scroll-mt-6";
const summaryRow = "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 hover:bg-tint sm:px-5";
const openChevron = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function DefendPage() {
  const traditionPages = traditions.filter((t) => !t.parent && hasPage(t));
  const allObjections = commonArguments.flatMap((g) => g.items);
  const shown = new Set([...allObjections.map((i) => i.slug), ...commonQuestions, ...comparisonTopics, ...Object.values(foundations).flat(), "who-are-the-church-fathers", "apostolic-succession"]);
  // Everything else with objections and responses stays on the page, after the main lists.
  const more = [...debateTopics, ...topicsIn("objections")].filter((t, i, all) => !shown.has(t.slug) && all.indexOf(t) === i);
  const subjectCount = (slugs: string[]) => allObjections.filter((i) => slugs.includes(i.slug)).length;
  const compared = (slug: string) => debatesFor(slug).length;
  const protestantism = traditionPages.find((t) => t.slug === "protestantism")!;
  // Every verse an objection names, in Bible order (book, chapter, verse), with the objections that turn on it.
  const byVerse = new Map<string, { href: string; claim: string }[]>();
  for (const t of debateTopics)
    for (const p of t.debate!.perspectives)
      for (const a of p.arguments) for (const v of a.verses ?? []) byVerse.set(v, [...(byVerse.get(v) ?? []), { href: `/topic/${t.slug}#objection-${a.id}`, claim: a.claim }]);
  const order = (v: string) => {
    const m = v.match(/^(.+) (\d+):(\d+)/);
    const book = m ? books.findIndex((b) => b.name === m[1]) : -1;
    if (!m || book < 0) throw new Error(`Content error: objection verse "${v}" is not a reference to a book of the Bible`);
    return book * 1e6 + Number(m[2]) * 1e3 + Number(m[3]);
  };
  const verseRows = [...byVerse].sort((a, b) => order(a[0]) - order(b[0]));
  const denominations = traditions.filter((t) => t.parent === "protestantism");
  return (
    <div className="mx-auto max-w-5xl">
      <OpenOnHash />
      <div className="max-w-3xl">
        <h1 className="type-h1 text-ink">Defend the Faith</h1>
        <p className="type-lead mt-4 text-ink">
          Know what you believe. Understand why you believe it. Be prepared to explain and defend the Catholic faith with
          truth, charity and confidence.
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Saint Peter asks Christians to be ready to give the reason for their hope, with gentleness and respect (
          <a href={bible("1peter/3")} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent">
            1 Peter 3:15–16
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          ). Each answer here explains what the Church teaches and shows the Scripture, early Christian writings and history
          behind it, so you can weigh the evidence yourself.
        </p>

        {/* The site's own search: objections as people put them, subjects, traditions and Scripture references all reach
            their answers (lib/search.ts). The words are handed over in memory, never put in the address. */}
        <SearchHandoffForm prefetch={false} role="search" aria-label="Search answers to objections" className="relative mt-5">
          <label htmlFor="defend-search" className="mb-2 block font-semibold text-ink">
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
          <p id="defend-search-hint" className="mt-2 text-base text-ink-soft">
            For example: faith alone, John 6, Matthew 16:18, the papacy, Islam, the Resurrection.
          </p>
        </SearchHandoffForm>

        <nav aria-label="On this page" className="mt-6">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {MENU.map(([id, label]) => (
              <li key={id} className="shrink-0">
                <a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium whitespace-nowrap text-accent hover:border-gold">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Quick reference: one subject at a time, each with its objections, short answers, Scripture and history. */}
      <section id="subjects" aria-labelledby="subjects-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="subjects-title">What do you want to defend?</SectionTitle>
        <p className="-mt-2 mb-4 max-w-3xl leading-relaxed text-ink-soft">Choose a subject for its objections, quick answers, key Scripture, the early Church&rsquo;s witness and further study.</p>
        <div className="@container">
          <ul className="grid gap-3 @min-[34rem]:grid-cols-2 @min-[52rem]:grid-cols-3">
            {apologeticsSubjects.map((s) => {
              const n = subjectCount([...s.key, ...s.more]);
              return (
                <li key={s.slug}>
                  <Link href={subjectHref(s)} className="flex h-full min-h-11 items-start gap-3 rounded-2xl border border-line bg-card px-4 py-3 transition-colors hover:border-gold hover:bg-tint">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-tint text-accent">
                      <svg {...lineIcon} className="size-6">{icons[s.slug]}</svg>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg leading-snug font-semibold text-ink">{s.title}</span>
                      <span className="mt-0.5 block text-base leading-snug text-ink-soft">{s.short}</span>
                      {n > 0 && <span className="mt-1 block text-[0.9375rem] font-medium text-gold-ink">{n} {n === 1 ? "objection" : "objections"} answered</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Comparative apologetics: every tradition page, grouped as before (#traditions, #christians-title kept). */}
      <section id="traditions" aria-labelledby="traditions-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="traditions-title">Other traditions and religions</SectionTitle>
        <p className="-mt-2 mb-4 max-w-3xl leading-relaxed text-ink-soft">
          What other churches, religions and worldviews believe, in their own words and from their own sources; where Catholics
          agree and differ; their objections to Catholic teaching and the Catholic responses. Members of one tradition do not all
          believe the same things, and each page says where they differ.
        </p>
        <h3 id="christians-title" className="type-h3 mb-3 scroll-mt-6 text-ink">Catholics and other Christians</h3>
        <div className="@container">
          <ul className="grid items-start gap-3 @min-[34rem]:grid-cols-2 @min-[52rem]:grid-cols-3">
            <li className="@min-[34rem]:col-span-2 @min-[52rem]:col-span-3">
              <GuideCard
                compact
                href={`/apologetics/${protestantism.slug}`}
                title={protestantism.name}
                description={`${compared(protestantism.slug)} questions compared. Also covers ${denominations.filter((d) => !hasPage(d)).map((d) => d.name).join(", ")}.`}
                icon={icons.tradition}
                links={[
                  ...denominations.filter(hasPage).map((d) => ({ href: `/apologetics/${d.slug}`, label: d.name })),
                  ...topicsFor(otherChristians).map((t) => ({ href: `/topic/${t.slug}`, label: t.title })),
                ]}
              />
            </li>
            {traditionPages.filter((t) => t.group === "christian" && t.slug !== "protestantism").map((t) => (
              <li key={t.slug}>
                <GuideCard compact href={`/apologetics/${t.slug}`} title={t.name} description={compared(t.slug) ? `${compared(t.slug)} ${compared(t.slug) === 1 ? "question" : "questions"} compared` : undefined} icon={icons.tradition} />
              </li>
            ))}
          </ul>
        </div>
        <h3 className="type-h3 mt-8 mb-3 text-ink">Other religions and worldviews</h3>
        <div className="@container">
          <ul className="grid items-start gap-3 @min-[34rem]:grid-cols-2 @min-[52rem]:grid-cols-4">
            {traditionPages.filter((t) => t.group !== "christian").map((t) => (
              <li key={t.slug}>
                <GuideCard compact href={`/apologetics/${t.slug}`} title={t.name} description={compared(t.slug) ? `${compared(t.slug)} ${compared(t.slug) === 1 ? "question" : "questions"} compared` : undefined} icon={icons.tradition} />
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <Chips slugs={comparisonTopics.filter((s) => !otherChristians.includes(s))} />
        </div>
      </section>

      {/* Build Your Case: the evidence-based material. #history, #scripture and #reason are kept from before. */}
      <section id="case" aria-labelledby="case-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="case-title">Build your case</SectionTitle>
        <p className="-mt-2 mb-4 max-w-3xl leading-relaxed text-ink-soft">The evidence behind the answers: Scripture in context, the earliest Christians, history and reason.</p>
        <div id="history" className="scroll-mt-6">
          <GuideCard
            compact
            feature
            href={BELIEFS_HREF}
            title="Catholic Beliefs Through History"
            description="Where Catholic beliefs and practices come from: in Scripture, in the earliest evidence, how they developed, and what is not found at first."
            icon={icons.history}
            links={beliefs.map((b) => ({ href: beliefHref(b), label: b.title }))}
          />
          <div className="@container mt-3">
            <ul className="grid gap-3 @min-[34rem]:grid-cols-2 @min-[52rem]:grid-cols-3">
              <li>
                <CardLink href="/learn/church-explorer" eyebrow="Learn" title="Church History Explorer" description="The apostles and their successors, all 267 popes, the 21 councils and the saints: explore the history behind the answers." />
              </li>
              <li>
                <CardLink href={CHURCH_HISTORY_HREF} eyebrow="Learn" title="The History of Christ's Church" description="Two thousand years, period by period, with the evidence for apostolic continuity and the difficult chapters told honestly." />
              </li>
              <li>
                <CardLink href="/topic/who-are-the-church-fathers" eyebrow="The early Church" title="Church Fathers" description="The first Christian writers after the apostles, and what they show about the early Church's faith." />
              </li>
              <li>
                <CardLink href="/topic/apostolic-succession" eyebrow="The Church" title="Apostolic Succession" description="How the apostles handed on their office, and the early evidence for it." />
              </li>
            </ul>
          </div>
          <h3 className="type-h3 mt-6 mb-3 text-ink">Historical foundations</h3>
          <Chips slugs={foundations.history} more={[{ href: "/category/history", label: "Church History" }]} />
        </div>
        <div className="mt-8 grid gap-8 @container md:grid-cols-2">
          <div id="scripture" className="scroll-mt-6">
            <h3 className="type-h3 mb-3 text-ink">Biblical foundations</h3>
            <div className="mb-3">
              <CardLink href="/learn/scripture/how-we-got-the-bible" eyebrow="Learn" title="How We Got the Bible" description="Inspiration, the canon, manuscripts and translations." />
            </div>
            <div className="mb-3">
              <CardLink href="/learn/bible/connections" eyebrow="Bible Explorer" title="Biblical Connections" description="Follow the Eucharist, the papacy, Mary and more from the Old Testament to the New, with each link marked for what it is." />
            </div>
            <Chips slugs={foundations.scripture} />
          </div>
          <div id="reason" className="scroll-mt-6">
            <h3 className="type-h3 mb-3 text-ink">Faith, philosophy and reason</h3>
            <div className="mb-3">
              <CardLink href="/learn/studies/being-nature-and-god" eyebrow="Advanced Catholic Studies" title="Being, Nature and God" description="The philosophy behind the arguments for God." />
            </div>
            <Chips slugs={foundations.reason} more={[{ href: "/category/faith-and-reason", label: "Faith and Reason" }]} />
          </div>
        </div>
      </section>

      {/* Become a Better Catholic Apologist: a suggested order through existing material; no tests or requirements. */}
      <section id="pathway" aria-labelledby="pathway-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="pathway-title">Become a better Catholic apologist</SectionTitle>
        <p className="-mt-2 mb-4 max-w-3xl leading-relaxed text-ink-soft">
          A suggested order, from first principles to advanced study, through what is already here. Go at your own pace; there are
          no tests, assignments or requirements.
        </p>
        <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {pathway.map((step, i) => (
            <li key={step.title} className="flex gap-3 rounded-2xl border border-line bg-card px-4 py-3">
              <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-tint font-semibold text-accent">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg leading-snug font-semibold text-ink">{step.title}</h3>
                <p className="mt-0.5 text-base leading-snug text-ink-soft">{step.description}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {step.links.map(resolve).map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={`${chip} text-base`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Browse all objections: every one kept, in labelled groups that open on request or when linked. */}
      <section id="arguments" aria-labelledby="arguments-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="arguments-title">Browse all objections</SectionTitle>
        <p className="-mt-2 mb-4 max-w-3xl leading-relaxed text-ink-soft">
          All {allObjections.length} objections, as people often put them, each with a full answer. Open a group to see its objections.
        </p>
        <div className="max-w-3xl space-y-3">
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
          {/* By Bible verse (2026-12-15): the verses an objection turns on, in Bible order, each leading to that objection. */}
          <details id="verses" className={disclosure}>
            <summary className={summaryRow}>
              <span className="font-semibold text-ink">
                By Bible verse <span className="font-normal text-ink-soft">({verseRows.length})</span>
              </span>
              {openChevron}
            </summary>
            <div className="border-t border-line px-4 pb-2 sm:px-5">
              <p className="pt-3 text-base leading-relaxed text-ink-soft">Verses people often quote in these conversations, in Bible order, each with the objection that turns on it.</p>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {verseRows.map(([verse, items]) => (
                  <li key={verse} className="py-2.5">
                    <p className="font-semibold text-ink">{verse}</p>
                    <ul>
                      {items.map((i) => (
                        <li key={i.href}>
                          <Link
                            href={i.href}
                            className="inline-flex min-h-11 items-center py-1 leading-snug font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
                          >
                            &ldquo;{i.claim}&rdquo;
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </details>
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

      {/* Trusted apologetics resources, by what each does best. Registry recordings only, with their review labels. */}
      <section id="resources" aria-labelledby="resources-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="resources-title">Trusted apologetics resources</SectionTitle>
        <p className="-mt-2 mb-4 max-w-3xl leading-relaxed text-ink-soft">
          Chosen for accuracy, clarity and charity. Each recording shows how much of it has been reviewed.
        </p>
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          {apologeticsResources.map((g) => (
            <div key={g.title}>
              <h3 className="type-h3 text-ink">{g.title}</h3>
              <p className="mt-0.5 mb-3 text-base text-ink-soft">{g.description}</p>
              <RecordingRows resources={resourcesFor(g.ids)} />
            </div>
          ))}
        </div>
        <h3 className="type-h3 mt-8 mb-3 text-ink">Structured study</h3>
        <ul className="grid gap-3 md:grid-cols-2">
          {studies.map((s) => (
            <li key={s.slug}>
              <CardLink href={`/learn/studies/${s.slug}`} eyebrow="Advanced Catholic Studies" title={s.title} description={s.description} />
            </li>
          ))}
          <li>
            <CardLink href="/resources" title="Trusted Catholic Resources" description="Scripture, Church documents, the Church Fathers, books, articles, and videos, each linked to the original." />
          </li>
        </ul>
      </section>
    </div>
  );
}
