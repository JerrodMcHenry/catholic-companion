import type { Metadata } from "next";
import Link from "next/link";
import { GuideCard, SectionTitle } from "@/components/cards";
import { quickLink as topic } from "@/components/quick-link";
import { commonArguments, debateTopics } from "@/content";
import { publishedEras, SH_HREF } from "@/content/salvation-history";
import { BELIEFS_HREF } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF, periods } from "@/content/church-history";
import { HOW_WE_GOT_HREF, SCRIPTURE_HREF } from "@/content/scripture";
import { EXPLORER_HREF, eraMarks, explorerModes, HOW_WE_GOT_QUESTION, linkKinds } from "@/content/bible-explorer";
import { CH_EXPLORER_HREF, churchModes } from "@/content/church-explorer-modes";
import { JOURNEYS_HREF, journeyStages, journeys } from "@/content/faith-journeys";
import { foundationsUnits } from "@/content/learning";
import { publishedSubjects, studiesParts } from "@/content/studies";
import { artFor } from "@/content/art";
import type { Artwork } from "@/content/art-types";
import { ArtCaption, ArtImage } from "@/components/art-image";
import { Disclosure, Glyph, MenuItem, MenuList, ScrollRow } from "@/components/explorer-ui";
import { SearchHandoffForm } from "@/components/search-handoff-form";

// Counts come from the data, so they cannot go stale (NE4A A1; it read "41" while there were 47). Two different
// numbers, labelled apart (2026-12-16): every objection answered on a topic page, as Defend the Faith counts them, and
// the curated list of common objections in everyday words.
const objectionTotal = debateTopics.reduce((n, t) => n + t.debate!.perspectives.reduce((k, p) => k + p.arguments.length, 0), 0);
const objectionCount = commonArguments.reduce((n, g) => n + g.items.length, 0);

export const metadata: Metadata = {
  title: "Learn the Faith",
  description: "Learn what the Catholic Church teaches and why: becoming Catholic and OCIA, Catholic Foundations, Scripture and Tradition, the Mass and sacraments, Church history, Mary and the saints, and Advanced Catholic Studies.",
};

// Learn the Faith (NE1, 2026-12-11): the primary destination for Catholic education. /explore renders this same page,
// so old links, bookmarks and its anchors (#start, #understand, #questions, #deeper) keep working. Every card leads to
// an existing page.
//
// 2026-12-16: one ordinary page with everything on it visible; no script decides what shows. It opens with the three
// ways to learn (structured learning, interactive exploration, subjects), each program under its own name, then the
// sections from before in their order. A row of plain links stays at the top of the screen to move between them.

const icons = {
  start: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" />,
  learn: <path d="M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5M21.5 9v6" />,
  beliefs: <path d="M12 3v18M7 8h10" />,
  saints: (
    <>
      <path d="M8 4.5c1-1 7-1 8 0M7 4.8c-.3.7.2 1.5 1.4 2M17 4.8c.3.7-.2 1.5-1.4 2" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6 21v-1.5a6 6 0 0 1 12 0V21" />
    </>
  ),
  questions: <path d="M3.5 4.5h11v8H8l-4.5 3.5zM14.5 8.5h6v8.5L17 14.5h-5V12.5" />,
  bible: <path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6.5v13" />,
  history: <path d="M12 2.5v4M10 4.5h4M5.5 21V11L12 6.5l6.5 4.5v10M3 21h18M10 21v-3.5a2 2 0 0 1 4 0V21" />,
  mass: <path d="M6.5 3h11c0 4.7-2.4 7.5-5.5 7.5S6.5 7.7 6.5 3zM12 10.5V18M8 21h8M9.5 18h5" />,
  story: <path d="M4 20c3-6 5-9 8-9s5 3 8 9M12 11V4M9 6.5h6M4 20h16" />,
  studies: <path d="M4 4h4v16H4zM10 4h4v16h-4zM15.6 4.8l3.8-1 3.4 15.4-3.8 1z" />,
  art: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
      <path d="m3.5 16.5 5-5 4 4 3-3 5 5" />
      <circle cx="15.5" cy="9" r="1.5" />
    </>
  ),
};

/** The row of links kept at the top of the screen: each opens a section of this page (ordinary anchors). */
const SECTIONS = [
  { href: "#overview", label: "Ways to learn", glyph: "dawn" },
  { href: "#start", label: "Start Here", glyph: "heart" },
  { href: "#belief-and-worship-title", label: "Beliefs", glyph: "cross" },
  { href: "#the-bible-title", label: "Bible", glyph: "book" },
  { href: "#church-history-title", label: "History", glyph: "church" },
  { href: "#questions", label: "Questions", glyph: "quill" },
  { href: "#deeper", label: "Go Deeper", glyph: "scroll" },
];

/** Explore by subject: each subject by name, straight to its page; the sections below list everything in it. */
const SUBJECTS = [
  { href: "/category/beliefs", title: "Catholic beliefs", icon: icons.beliefs },
  { href: "/category/sacraments", title: "Mass and sacraments", icon: icons.mass },
  { href: "/category/bible", title: "Scripture and Tradition", icon: icons.bible },
  { href: CHURCH_HISTORY_HREF, title: "Church history", icon: icons.history },
  { href: "/category/mary-and-the-saints", title: "Mary, saints and martyrs", icon: icons.saints },
  { href: "/apologetics", title: "Questions and objections", icon: icons.questions },
  { href: "/resources", title: "More educational resources", icon: icons.studies },
];

/** Start Here's optional suggested path. Every step leads to pages that exist: the Catholic Foundations unit on it
 *  first, then one other page. Nothing is recorded, and any step can be the first. */
const ROADMAP: { key: string; title: string; text: string; links: { href: string; label: string }[] }[] = [
  { key: "encounter", title: "Encounter God", text: "Who God is, and why he made us.", links: [{ href: "/learn/foundations#unit-1", label: "Discovering God" }, topic("does-god-exist", "Does God exist?")] },
  { key: "jesus", title: "Discover Jesus Christ", text: "Who Jesus is, and why his life, death and Resurrection matter.", links: [{ href: "/learn/foundations#unit-2", label: "Discovering Jesus Christ" }, topic("who-is-jesus", "Who is Jesus?")] },
  { key: "scripture", title: "Understand Scripture", text: "The Bible as one story that leads to Christ.", links: [{ href: "/learn/foundations#unit-3", label: "Sacred Scripture" }, { href: EXPLORER_HREF, label: "The Story of Salvation" }] },
  { key: "church", title: "Discover Christ's Church", text: "The community Jesus founded on his apostles.", links: [{ href: "/learn/foundations#unit-4", label: "The Catholic Church" }, { href: CH_EXPLORER_HREF, label: "The Story of the Church" }] },
  { key: "beliefs", title: "Understand Catholic Beliefs", text: "What the Creed says, and how it fits together.", links: [{ href: "/learn/foundations#unit-5", label: "Essential Beliefs: the Creed" }, { href: JOURNEYS_HREF, label: "Connected Faith Journeys" }] },
  { key: "live", title: "Live the Faith", text: "The Mass, prayer and the sacraments in daily life.", links: [{ href: "/learn/foundations#unit-9", label: "Living the Faith" }, topic("what-happens-at-mass", "The Mass, step by step")] },
  { key: "deepen", title: "Deepen Your Understanding", text: "Honest questions, and serious study.", links: [{ href: "/learn/foundations#unit-10", label: "Next Steps" }, { href: "/learn/studies", label: "Advanced Catholic Studies" }] },
];

const STUDY_HREF = "/learn/studies";
const textLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent";
const primaryBtn = "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-4 font-semibold text-on-accent transition-colors hover:bg-accent-strong sm:px-5";
const disclosure = "mt-2 rounded-lg border border-line bg-page";
const summary = "flex min-h-11 cursor-pointer items-center px-3 font-medium text-accent";

/** A small square of a work of art beside a link. Decorative: the link says where it leads, and each work is credited
 *  where it is shown in full (as on Today's Overview). */
function Thumb({ art, glyph = "cross", className = "size-14" }: { art?: Artwork; glyph?: string; className?: string }) {
  return (
    <span className={`block shrink-0 overflow-hidden rounded-lg border border-line bg-well ${className}`}>
      {art ? <ArtImage art={art} decorative crop="square" sizes="5rem" className="h-full" /> : <span className="grid h-full place-items-center text-accent"><Glyph name={glyph} className="size-6" /></span>}
    </span>
  );
}

/** A program on the Overview: its own name and artwork, what it is, and its most-used ways in. */
function Program({ href, title, label, text, art, children }: { href: string; title: string; label: string; text: string; art?: Artwork; children?: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-card p-3 sm:p-4">
      <Link href={href} className="group flex items-start gap-3">
        <Thumb art={art} className="size-16" />
        <span className="min-w-0 flex-1">
          <span className="block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">{label}</span>
          <span className="block text-lg leading-snug font-semibold text-ink group-hover:text-accent group-hover:underline">{title}</span>
          <span className="mt-0.5 block text-base leading-snug text-ink-soft">{text}</span>
        </span>
      </Link>
      {children && <div className="mt-auto pt-2">{children}</div>}
    </div>
  );
}

/** A titled group inside a section (the group headings are anchors from before). */
function Group({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-labelledby={id}>
      <h3 id={id} className="type-h3 mb-3 scroll-mt-20 text-ink">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} id={id} className="mt-12 scroll-mt-20">
      <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
      <p className="-mt-2 mb-4 max-w-2xl text-ink-soft">{intro}</p>
      <div className="@container space-y-8">{children}</div>
    </section>
  );
}

/** An interactive explorer, featured: what it is, the way in, and a preview drawn from its own data. */
// level: an explorer is a heading level below its group (h4); directly under a section, it is an h3 (final stabilization).
function Explorer({ id, title, description, href, cta, glyph, eyebrow = "Interactive", level = 4, children }: { id: string; title: string; description: string; href: string; cta: string; glyph: string; eyebrow?: string; level?: 3 | 4; children: React.ReactNode }) {
  const Heading = level === 3 ? "h3" : "h4";
  return (
    <section aria-labelledby={id} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="max-w-2xl min-w-0 flex-1 basis-72">
          <p className="flex items-center gap-1.5 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
            <Glyph name={glyph} className="size-4" /> {eyebrow}
          </p>
          <Heading id={id} className="type-h3 mt-0.5 text-ink">{title}</Heading>
          <p className="mt-1 text-ink-soft">{description}</p>
        </div>
        <Link href={href} className={primaryBtn}>{cta}<span aria-hidden>→</span></Link>
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}
/** An explorer's modes: each with the question it answers, one tap from here. */
function Modes({ label, items }: { label: string; items: { href: string; title: string; note: string }[] }) {
  return (
    <ul aria-label={label} className="grid gap-x-6 gap-y-1 @min-[36rem]:grid-cols-2 @min-[56rem]:grid-cols-3">
      {items.map((m) => (
        <li key={m.href}>
          <Link href={m.href} className="group flex min-h-11 items-start gap-2 rounded-lg py-1.5">
            <Glyph name="next" className="mt-1 size-4 text-gold-ink" />
            <span>
              <span className="font-semibold text-accent group-hover:underline">{m.title}</span>
              <span className="block text-[0.9375rem] leading-snug text-ink-soft">{m.note}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function LearnPage() {
  const hero = artFor("page", "learn");
  return (
    <div className="mx-auto max-w-5xl">
      {/* The title keeps at least 10rem beside the work; with enlarged text the work wraps below it (2026-12-19). */}
      <header className="flex flex-wrap items-start justify-between gap-4 pb-3 sm:items-end">
        <div className="min-w-0 flex-[1_1_10rem]">
          <h1 className="type-h1 text-ink">Learn the Faith</h1>
          <p className="mt-2 max-w-2xl text-ink-soft sm:text-lg">Discover what Catholics believe, why they believe it, and how everything connects through Jesus Christ.</p>
        </div>
        {hero && (
          <figure className="shrink-0">
            <div className="sm:flex sm:items-end sm:gap-3">
              <ArtCaption art={hero} caption="short" className="hidden w-40 text-right sm:block" />
              <ArtImage art={hero} priority sizes="(min-width: 40rem) 7rem, 5rem" crop="square" className="w-20! rounded-xl border border-line sm:h-32! sm:w-auto! sm:aspect-auto!" />
            </div>
            <ArtCaption art={hero} caption="none" className="text-[0.75rem] sm:hidden" />
          </figure>
        )}
      </header>

      {/* Ordinary links to the sections of this page, kept in sight while reading (when the screen is tall enough). On a
          phone the row scrolls sideways and "All 7" beside it lists every section (mobile section navigation, 2026-12-20). */}
      <nav aria-label="On this page" className="z-[5] -mx-4 border-b border-line bg-page px-4 sm:-mx-6 sm:px-6 [@media(min-height:36rem)]:sticky [@media(min-height:36rem)]:top-0">
        <div className="@container flex items-center gap-2">
        <div className="min-w-0 flex-1 @max-[16rem]:[@media(scripting:enabled)]:hidden">
<ScrollRow arrows={false} className="-mx-1 overflow-x-auto px-1 py-2 [scrollbar-width:none]">
          <ul className="flex gap-1 lg:justify-between">
            {SECTIONS.map((s) => (
              <li key={s.href} className="shrink-0">
                <a href={s.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 font-medium whitespace-nowrap text-accent transition-colors hover:bg-well">
                  <Glyph name={s.glyph} className="size-5" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </ScrollRow>
</div>
        <Disclosure overlay className="shrink-0 py-2 lg:hidden @max-[16rem]:flex-1" summary={<>All {SECTIONS.length}<span className="sr-only"> sections of this page</span></>}>
          <MenuList>
            {SECTIONS.map((s) => (
              <MenuItem key={s.href} on={false}>
                <a href={s.href}>{s.label}</a>
              </MenuItem>
            ))}
          </MenuList>
        </Disclosure>
        </div>
      </nav>

      {/* The Overview: search, then the three ways to learn. Every program is named and one tap away. */}
      <section id="overview" aria-labelledby="overview-title" className="scroll-mt-20 space-y-7 pt-5">
        <h2 id="overview-title" className="sr-only">Ways to learn</h2>
        <SearchHandoffForm role="search" aria-label="Search Catholic Companion" className="max-w-2xl">
          <label htmlFor="learn-search" className="sr-only">Search the faith: a question, a belief or a book of the Bible</label>
          <div className="relative">
            <Glyph name="search" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-soft" />
            <input
              id="learn-search"
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              placeholder="Search the faith"
              className="min-h-12 w-full rounded-full border border-line bg-card pr-24 pl-12 text-ink shadow-sm transition-colors placeholder:text-ink-soft hover:border-gold focus:border-accent focus:outline-none"
            />
            <button type="submit" className="absolute top-1/2 right-1 flex min-h-10 -translate-y-1/2 items-center rounded-full bg-accent px-4 font-semibold text-on-accent transition-colors hover:bg-accent-strong">
              Search
            </button>
          </div>
        </SearchHandoffForm>

        <div role="group" aria-labelledby="structured-title">
          <h3 id="structured-title" className="type-h3 text-ink">Structured Learning</h3>
          <p className="mt-0.5 text-ink-soft">Learn step by step, at your own pace. Free, with no tests or accounts.</p>
          <ul className="mt-3 grid items-stretch gap-3 md:grid-cols-3">
            <li>
              <Program href="/learn/foundations" label="Begin here" title="Catholic Foundations" art={artFor("learn", "foundations")} text="Ten short units on what Catholics believe, and how they worship, pray and live.">
                <details className={disclosure}>
                  <summary className={summary}>The ten units</summary>
                  <ol className="list-decimal space-y-0.5 px-3 pb-2 pl-8 marker:text-ink-soft">
                    {foundationsUnits.map((u) => (
                      <li key={u.id}><Link href={`/learn/foundations#${u.id}`} className={`inline-flex min-h-9 items-center ${textLink}`}>{u.title}</Link></li>
                    ))}
                  </ol>
                </details>
              </Program>
            </li>
            <li>
              <Program href="/start" label="Becoming Catholic" title="The OCIA Companion" art={artFor("page", "start")} text="For anyone exploring the faith, or preparing in OCIA (the parish preparation for adults).">
                <ul className="flex flex-wrap gap-x-4">
                  <li><Link href="/start#ocia" className={`inline-flex min-h-11 items-center ${textLink}`}>OCIA subjects</Link></li>
                  <li><Link href="/start#growth" className={`inline-flex min-h-11 items-center ${textLink}`}>Spiritual growth</Link></li>
                  <li><Link href="/category/becoming-catholic" className={`inline-flex min-h-11 items-center ${textLink}`}>Becoming Catholic</Link></li>
                </ul>
              </Program>
            </li>
            <li>
              <Program href={STUDY_HREF} label="University level" title="Advanced Catholic Studies" art={artFor("page", "studies")} text="Seventeen subjects in philosophy and theology, from college to graduate level.">
                <details className={disclosure}>
                  <summary className={summary}>All {publishedSubjects.length} subjects</summary>
                  <ul className="space-y-0.5 px-3 pb-2">
                    {publishedSubjects.map((x) => (
                      <li key={x.slug}><Link href={`${STUDY_HREF}/${x.slug}`} className={`inline-flex min-h-9 items-center leading-snug ${textLink}`}>{x.title}</Link></li>
                    ))}
                  </ul>
                </details>
              </Program>
            </li>
          </ul>
        </div>

        <div role="group" aria-labelledby="interactive-title">
          <h3 id="interactive-title" className="type-h3 text-ink">Interactive Exploration</h3>
          <p className="mt-0.5 text-ink-soft">Explore for yourself, and see how everything connects.</p>
          <ul className="mt-3 grid items-stretch gap-3 md:grid-cols-3">
            <li>
              <Program href={EXPLORER_HREF} label="The Bible" title="Bible Explorer" art={artFor("learn", "bible-explorer")} text="The story of salvation era by era, all 73 books, its people and God's covenants." />
            </li>
            <li>
              <Program href={CH_EXPLORER_HREF} label="Two thousand years" title="Church History Explorer" art={artFor("learn", "church-explorer")} text="The apostles, all 267 popes, the 21 councils, the saints, and beliefs through history." />
            </li>
            <li>
              <Program href={JOURNEYS_HREF} label="How it fits together" title="Connected Faith Journeys" art={artFor("page", "faith-journeys")} text="Follow one belief from the Bible and the first Christians to today's teaching and daily life." />
            </li>
          </ul>
        </div>

        <div role="group" aria-labelledby="by-subject-title">
          <h3 id="by-subject-title" className="type-h3 text-ink">Explore by Subject</h3>
          <ul className="mt-3 grid grid-cols-1 gap-2 min-[26rem]:grid-cols-2 md:grid-cols-4">
            {SUBJECTS.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="flex h-full min-h-12 items-center gap-2.5 rounded-xl border border-line bg-card px-3 py-2 transition-colors hover:border-gold hover:bg-tint">
                  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="size-6 shrink-0 text-accent">{s.icon}</svg>
                  <span className="leading-snug font-medium text-ink">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Start Here (#start from before): three starting points, each leading to a different place, then a suggested path. */}
      <Section id="start" title="Start Here" intro="Wherever you are coming from, begin here.">
        <ul className="grid items-start gap-3 @min-[45rem]:grid-cols-3">
          <li>
            <GuideCard
              compact
              href="/topic/what-do-catholics-believe"
              title="New here? Start here"
              description="Exploring Catholicism for the first time? The Catholic faith in a nutshell, a few minutes' read, with a path to every question."
              icon={icons.beliefs}
              feature
            />
          </li>
          <li>
            <GuideCard
              compact
              href="/start"
              title="The OCIA Companion"
              description="Considering becoming Catholic, or preparing in OCIA (the parish preparation for adults)? The journey and its rites, the faith subject by subject, prayer and your questions."
              icon={icons.start}
              links={[
                { href: "/start#ocia", label: "OCIA subjects" },
                { href: "/start#growth", label: "Spiritual growth" },
                { href: "/category/becoming-catholic", label: "Becoming Catholic" },
              ]}
            />
          </li>
          <li>
            <GuideCard
              compact
              href="/learn/foundations"
              title="Catholic Foundations"
              description="Learning step by step: ten short units on what Catholics believe, and how they worship, pray and live. Free, self-paced, no tests."
              icon={icons.learn}
            />
          </li>
        </ul>

        <section id="roadmap" aria-labelledby="roadmap-title" className="scroll-mt-20">
          <h3 id="roadmap-title" className="type-h3 text-ink">A suggested path <span className="font-normal text-ink-soft">(optional)</span></h3>
          <p className="mt-0.5 max-w-3xl text-ink-soft">Seven steps many people find helpful, each leading to pages already here. Begin with any step; nothing is tracked, and there are no tests.</p>
          <ol className="mt-4 grid gap-3 @min-[40rem]:grid-cols-2 @min-[62rem]:grid-cols-7 @min-[62rem]:gap-2">
            {ROADMAP.map((s, i) => (
              <li key={s.key} className="flex gap-3 rounded-xl border border-line bg-card p-3 @min-[62rem]:flex-col @min-[62rem]:gap-2 @min-[62rem]:p-2">
                <Thumb art={artFor("learn", `step-${s.key}`)} className="size-16 @min-[62rem]:aspect-square @min-[62rem]:size-auto @min-[62rem]:w-full" />
                <div className="min-w-0">
                  <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Step {i + 1}</p>
                  <h4 className="leading-snug font-semibold text-ink @min-[62rem]:text-base">{s.title}</h4>
                  <p className="mt-0.5 text-[0.9375rem] leading-snug text-ink-soft">{s.text}</p>
                  <ul className="mt-1">
                    {s.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className={`inline-flex min-h-11 items-center text-[0.9375rem] leading-snug @min-[62rem]:min-h-9 ${textLink}`}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Section>

      <Section id="understand" title="Understand the Catholic Faith" intro="What the Church believes, where it comes from, how Catholics worship, and the people who lived it.">
        <Group id="belief-and-worship-title" title="Belief and worship">
          {/* Connected Faith Journeys (2026-12-16): one belief at a time, from Scripture to everyday life. */}
          <section aria-labelledby="faith-journeys-title" className="rounded-2xl border border-feature-line bg-feature p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
              <div className="max-w-2xl min-w-0 flex-1 basis-72">
                <p className="flex items-center gap-1.5 text-[0.8125rem] font-semibold tracking-wide text-feature-ink uppercase">
                  <Glyph name="link" className="size-4" /> Interactive: Connected Faith Journeys
                </p>
                <h4 id="faith-journeys-title" className="type-h3 mt-0.5 scroll-mt-20 text-ink">How does everything in the Catholic faith fit together?</h4>
                <p className="mt-1 text-ink">Follow a belief such as the Eucharist from the Bible and the first Christians to what the Church teaches today, the questions people ask, and how to live it.</p>
              </div>
              <Link href={JOURNEYS_HREF} className={primaryBtn}>Open the journeys<span aria-hidden>→</span></Link>
            </div>
            {/* The stages each journey moves through (content/faith-journeys.ts); a journey shows only the stages it has. */}
            <ol aria-label="The stages of a journey" className="mt-4 flex flex-wrap items-center gap-x-1 gap-y-2">
              {journeyStages.map((st, i) => (
                <li key={st.id} className="flex items-center gap-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-feature-line bg-feature-well px-2.5 py-1 text-[0.9375rem] text-ink">
                    <Glyph name={st.glyph} className="size-4 text-feature-ink" />
                    {st.label}
                  </span>
                  {i < journeyStages.length - 1 && <span aria-hidden className="text-feature-ink">→</span>}
                </li>
              ))}
            </ol>
            <p className="mt-5 font-semibold text-ink">Choose a belief to follow</p>
            <ul className="mt-2 grid grid-cols-1 gap-2 min-[22rem]:grid-cols-2 @min-[40rem]:grid-cols-3 @min-[56rem]:grid-cols-5">
              {journeys.map((j) => (
                <li key={j.id}>
                  <Link href={`${JOURNEYS_HREF}#${j.id}`} className="flex h-full min-h-11 items-center gap-2.5 rounded-xl border border-feature-line bg-card p-1.5 pr-2.5 transition-colors hover:border-accent">
                    <Thumb art={artFor("journey", j.id)} className="size-10" />
                    <span className="leading-snug font-medium text-ink">{j.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <ul className="grid items-start gap-3 @min-[45rem]:grid-cols-2 @min-[60rem]:grid-cols-3">
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/beliefs"
                title="What Catholics Believe"
                description="God, Jesus Christ, the Holy Spirit, the Church, salvation, and eternal life."
                icon={icons.beliefs}
                links={[topic("who-is-jesus", "Jesus Christ"), topic("what-is-the-trinity", "The Trinity"), topic("how-are-we-saved", "Salvation"), { href: "/category/church", label: "The Church" }]}
              />
            </li>
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/sacraments"
                title="The Mass & the Sacraments"
                description="What the sacraments are, what happens at Mass, and why the Eucharist is the center of Catholic life."
                icon={icons.mass}
                links={[
                  topic("what-happens-at-mass", "The Mass, step by step"),
                  { href: "/mass", label: "The Holy Mass" },
                  topic("seven-sacraments", "All seven sacraments"),
                  topic("what-is-the-eucharist", "The Eucharist"),
                ]}
              />
            </li>
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/mary-and-the-saints"
                title="Mary, Saints & Martyrs"
                description="The Blessed Virgin Mary, and lives of faith, courage and holiness throughout history."
                icon={icons.saints}
                links={[
                  // Each opens its collection on the category page (ids in content/saints.ts); every collection is linked.
                  { href: "/category/mary-and-the-saints#mary", label: "The Blessed Virgin Mary" },
                  { href: "/category/mary-and-the-saints#young-saints", label: "Young Saints & Martyrs" },
                  { href: "/category/mary-and-the-saints#martyrs", label: "Christian Martyrs" },
                  { href: "/category/mary-and-the-saints#understanding", label: "Understanding the Saints" },
                  { href: "/category/mary-and-the-saints#doctors", label: "Doctors of the Church" },
                  { href: "/category/mary-and-the-saints#modern", label: "Modern Saints" },
                ]}
              />
            </li>
          </ul>
        </Group>

        <Group id="the-bible-title" title="The Bible">
          <Explorer
            id="bible-explorer-title"
            title="Bible Explorer"
            glyph="book"
            href={EXPLORER_HREF}
            cta="Open the Bible Explorer"
            description="Explore the whole Bible: walk the story of salvation era by era with Christ at its center, browse all 73 books, meet its people, follow God's covenants, and trace beliefs such as the Eucharist from the Old Testament to the New."
          >
            {/* The Explorer's own twelve eras (content/bible-explorer.ts); each opens that era in the Explorer. */}
            <ol aria-label="The story of salvation in twelve eras" className="grid grid-cols-3 gap-2 @min-[36rem]:grid-cols-4 @min-[56rem]:grid-cols-6">
              {publishedEras.map((e) => {
                const mark = eraMarks[e.number];
                const christ = mark?.part === "christ";
                return (
                  <li key={e.slug}>
                    <Link href={`${EXPLORER_HREF}#era-${e.number}`} className={`flex h-full flex-col gap-1.5 rounded-xl border p-1.5 transition-colors hover:border-accent ${christ ? "border-feature-line bg-feature" : "border-line bg-page"}`}>
                      <Thumb art={artFor("era", e.slug)} glyph={mark?.symbol} className="aspect-[3/2] w-full" />
                      <span className="px-0.5 pb-0.5 text-[0.875rem] leading-tight">
                        <span className="text-ink-soft">{e.number}. </span>
                        <span className="font-medium text-ink">{mark?.short ?? e.title}</span>
                        {christ && <span className="block text-[0.8125rem] text-ink-soft">The center of the story</span>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            <Modes label="Bible Explorer modes" items={[...explorerModes.map((m) => ({ href: m.href, title: m.title, note: m.question })), { href: HOW_WE_GOT_HREF, title: "How We Got the Bible", note: HOW_WE_GOT_QUESTION }]} />
            <p className="text-[0.9375rem] text-ink-soft">
              Biblical Connections labels every link it draws: {linkKinds.map((k) => k.label.toLowerCase()).join(", ").replace(/, ([^,]*)$/, ", or $1")}.
            </p>
          </Explorer>
          <ul className="grid items-start gap-3 @min-[45rem]:grid-cols-2 @min-[60rem]:grid-cols-3">
            <li>
              {/* NE4B–NE4C: Sacred Scripture, the books one by one and how the Bible came to us. */}
              <GuideCard
                compact
                level={4}
                href={SCRIPTURE_HREF}
                title="Sacred Scripture"
                description="All 73 books of the Bible introduced one by one, and how the Bible came to us."
                icon={icons.bible}
                links={[
                  { href: `${SCRIPTURE_HREF}#old-testament`, label: "The Old Testament" },
                  { href: `${SCRIPTURE_HREF}#new-testament`, label: "The New Testament" },
                  { href: HOW_WE_GOT_HREF, label: "How We Got the Bible" },
                ]}
              />
            </li>
            <li>
              {/* NE4A A1: the Salvation History journey. Every era is listed on its overview page. */}
              <GuideCard
                compact
                level={4}
                href={SH_HREF}
                title="The Story of Salvation"
                description="The whole story of the Bible, from Creation to the new creation, told era by era."
                icon={icons.story}
                links={[{ href: `${SH_HREF}#eras`, label: `Explore all ${publishedEras.length} eras`, strong: true }]}
              />
            </li>
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/bible"
                title="The Bible & Sacred Tradition"
                description="How God speaks through Scripture and Tradition, and how to read the Bible."
                icon={icons.bible}
                links={[topic("what-is-sacred-tradition", "Sacred Tradition"), topic("catholic-bible-books", "The Catholic Bible"), topic("where-to-start-reading-the-bible", "Where to start reading")]}
              />
            </li>
          </ul>
        </Group>

        <Group id="church-history-title" title="The Church's history">
          <Explorer
            id="church-explorer-title"
            title="Church History Explorer"
            glyph="church"
            href={CH_EXPLORER_HREF}
            cta="Open the Church History Explorer"
            description="Explore two thousand years: follow the story of the Church from Pentecost to today, meet the apostles and those who came after them, all 267 popes, the 21 councils and the saints, and trace beliefs such as the Eucharist from Scripture to the Church's teaching today."
          >
            {/* The Explorer's own twelve periods (content/church-history); each opens that period in the Explorer. */}
            <ol aria-label="The story of the Church in twelve periods" className="grid grid-cols-2 gap-2 @min-[36rem]:grid-cols-3 @min-[56rem]:grid-cols-6">
              {periods.map((p) => (
                <li key={p.slug}>
                  <Link href={`${CH_EXPLORER_HREF}#period-${p.number}`} className="flex h-full flex-col gap-1.5 rounded-xl border border-line bg-page p-1.5 transition-colors hover:border-accent">
                    <Thumb art={artFor("period", p.slug)} glyph="church" className="aspect-[3/2] w-full" />
                    <span className="px-0.5 pb-0.5 text-[0.875rem] leading-tight">
                      <span className="block font-medium text-ink">{p.title}</span>
                      <span className="text-[0.8125rem] text-ink-soft">{p.dates}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <Modes label="Church History Explorer modes" items={churchModes.map((m) => ({ href: m.href, title: m.title, note: m.short }))} />
          </Explorer>
          <ul className="grid items-start gap-3 @min-[45rem]:grid-cols-2">
            <li>
              {/* NE4D: the chronological history, twelve periods from the apostles to today. */}
              <GuideCard
                compact
                level={4}
                href={CHURCH_HISTORY_HREF}
                title="The History of Christ's Church"
                description="Two thousand years, period by period: the martyrs and Fathers, the councils, East and West, the Reformations and the modern Church."
                icon={icons.history}
                links={[
                  { href: `${CHURCH_HISTORY_HREF}#periods`, label: "The twelve periods" },
                  { href: `${CHURCH_HISTORY_HREF}#continuity`, label: "Apostolic continuity" },
                  { href: `${CHURCH_HISTORY_HREF}#difficult-chapters`, label: "Difficult chapters" },
                ]}
              />
            </li>
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/history"
                title="Church Fathers & Historical Topics"
                description="Single questions from history: what the first Christians believed, the Church Fathers, the councils and turning points."
                icon={icons.history}
                links={[topic("early-church", "The early Church"), topic("who-are-the-church-fathers", "Church Fathers"), topic("council-of-nicaea", "Nicaea")]}
              />
            </li>
          </ul>
        </Group>
      </Section>

      {/* The questions and objections themselves live in Defend the Faith; this keeps the old /explore#questions anchor. */}
      <Section id="questions" title="Questions & Objections" intro="Honest answers for the curious, the skeptical, and those coming from another faith.">
        <ul className="grid items-start gap-3 @min-[45rem]:grid-cols-2">
          <li>
            <GuideCard
              compact
              href="/apologetics"
              title="Common Questions & Objections"
              description="In Defend the Faith: the objections people most often raise, answered from Scripture, history, reason and Church teaching."
              icon={icons.questions}
              links={[
                { href: "/apologetics#arguments", label: `All ${objectionTotal} objections answered` },
                { href: "/apologetics#objections-1", label: `${objectionCount} common objections in everyday words` },
                { href: "/category/faith-and-reason", label: "Faith & Reason" },
                { href: "/apologetics#traditions", label: "Other traditions & religions" },
              ]}
            />
          </li>
          <li>
            {/* NE4E: lives in Defend the Faith; reached from here too. */}
            <GuideCard
              compact
              href={BELIEFS_HREF}
              title="Catholic Beliefs Through History"
              description="In Defend the Faith: where Catholic beliefs and practices come from, from Scripture and the earliest evidence to today."
              icon={icons.beliefs}
              links={[
                { href: `${BELIEFS_HREF}/eucharist-and-mass`, label: "The Eucharist" },
                { href: `${BELIEFS_HREF}/papacy-and-succession`, label: "The papacy" },
                { href: `${BELIEFS_HREF}/mary`, label: "Mary" },
              ]}
            />
          </li>
        </ul>
      </Section>

      <Section id="deeper" title="Go Deeper" intro="For study at a university level, with Sunday's Scripture, or in the Church's own sources.">
        <Explorer
          id="studies-title"
          level={3}
          title="Advanced Catholic Studies"
          glyph="scroll"
          eyebrow="Free and self-paced"
          href={STUDY_HREF}
          cta="Browse all subjects"
          description="A structured guide to Catholic philosophy and theology, from college to graduate level, built on primary sources and free scholarship."
        >
          {/* Every subject, by part (content/studies.ts), in the recommended order; any can be the first. */}
          <div className="grid gap-x-6 gap-y-4 @min-[40rem]:grid-cols-2 @min-[60rem]:grid-cols-3">
            {studiesParts.map((part) => (
              <div key={part.id} role="group" aria-labelledby={`part-${part.id}`}>
                <h4 id={`part-${part.id}`} className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">{part.title}</h4>
                <ul className="mt-1">
                  {publishedSubjects.filter((x) => x.part === part.id).map((x) => (
                    <li key={x.slug}>
                      <Link href={`${STUDY_HREF}/${x.slug}`} className={`inline-flex min-h-9 items-center py-0.5 leading-snug ${textLink}`}>{x.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="flex flex-wrap gap-x-5">
            <Link href={`${STUDY_HREF}/introduction`} className={`inline-flex min-h-11 items-center ${textLink}`}>Begin with the introduction</Link>
            <Link href={`${STUDY_HREF}/sacred-scripture`} className={`inline-flex min-h-11 items-center ${textLink}`}>Sacred Scripture</Link>
            <Link href={`${STUDY_HREF}/church-history-councils`} className={`inline-flex min-h-11 items-center ${textLink}`}>Church history & the councils</Link>
          </p>
        </Explorer>
        <ul className="grid items-start gap-3 @min-[45rem]:grid-cols-3">
          <li>
            <GuideCard compact href="/bible-study" title="Liturgical Bible Study" description="Study each Sunday's readings during the week." icon={icons.bible} />
          </li>
          <li>
            <GuideCard compact href="/resources" title="Trusted Catholic Resources" description="Scripture, Church documents, the Church Fathers, books, articles, and videos." icon={icons.studies} />
          </li>
          <li>
            <GuideCard compact href="/sacred-art" title="Sacred Art" description="The paintings and icons throughout the app: what each shows, who made it and where it is." icon={icons.art} />
          </li>
        </ul>
      </Section>

      <div className="mt-12 max-w-3xl rounded-2xl bg-tint px-5 py-5 leading-relaxed">
        <h2 className="font-semibold text-ink">How the learning paths work</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink-soft marker:text-gold-ink">
          <li>Free and self-paced. There are no tests, assignments, grades, certificates, deadlines or accounts.</li>
          <li>Follow the suggested order, or explore any part on its own.</li>
          <li>Completing a path is not a degree or an academic qualification. All seventeen Advanced Studies subjects are a first edition, not yet reviewed by qualified scholars.</li>
          <li>
            Thinking about becoming Catholic? The practical steps and the OCIA companion are in{" "}
            <Link href="/start" className="font-medium text-accent underline underline-offset-2">The OCIA Companion</Link>.
          </li>
        </ul>
      </div>
    </div>
  );
}
