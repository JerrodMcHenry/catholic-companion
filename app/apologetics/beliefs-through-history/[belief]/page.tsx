import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, CardLink, MediaList, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { KindLabel, Paragraphs, StudiesList } from "@/components/history";
import { LinkedText } from "@/components/linked-text";
import { SaveButton } from "@/components/save-button";
import { historyMediaFor } from "@/content/resources-history-media";
import { resourcesFor, topicsFor } from "@/content";
import { BELIEFS_HREF, beliefHref, beliefs, claimLabel, findBelief } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF } from "@/content/church-history";
import { journeyHref, journeysOfBelief } from "@/content/faith-journeys";
import { ArtPlate } from "@/components/artwork";

export const dynamicParams = false;

export function generateStaticParams() {
  return beliefs.map((b) => ({ belief: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apologetics/beliefs-through-history/[belief]">): Promise<Metadata> {
  const belief = findBelief((await params).belief);
  return { title: belief && `${belief.title} · Beliefs Through History`, description: belief?.short };
}

const navCard = "flex min-h-14 flex-col justify-center rounded-xl border border-line bg-card px-4 py-3";

// NE4E: one belief, traced in order: Scripture, the earliest evidence, development, the Church's teaching today, what
// was not there at first, and how other Christians see it. Every dated item names its kind of claim.
export default async function BeliefPage({ params }: PageProps<"/apologetics/beliefs-through-history/[belief]">) {
  const belief = findBelief((await params).belief);
  if (!belief) notFound();
  const prev = beliefs[belief.number - 2];
  const next = beliefs[belief.number];
  const contents: [string, string][] = [
    ["in-scripture", "In Scripture"],
    ["earliest-evidence", "The earliest evidence"],
    ["how-it-developed", "How it developed"],
    ...(belief.practices?.length ? ([["the-practices", "The practices, one by one"]] as [string, string][]) : []),
    ["today", "What the Church teaches today"],
    ["not-at-first", "What was not there at first"],
    ["other-christians", "How other Christians see it"],
    ["go-deeper", "Go deeper"],
  ];

  const found = resourcesFor([...belief.resources, ...(historyMediaFor[belief.slug] ?? [])]);
  const media = found.filter((r) => r.type === "video");
  const reading = found.filter((r) => r.type !== "video");

  return (
    <article className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href={`${BELIEFS_HREF}#beliefs`} label="Beliefs Through History" />
        <SaveButton kind="page" id={`beliefs-${belief.slug}`} title={`${belief.title} (Beliefs Through History)`} />
      </div>
      <p className="mt-4 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
        Catholic Beliefs Through History · {belief.number} of {beliefs.length}
      </p>
      <h1 className="type-h1 mt-1 text-ink">{belief.title}</h1>
      <p className="mt-3 text-lg leading-snug font-medium text-ink-soft">{belief.question}</p>
      <Paragraphs items={belief.intro} className="mt-4 space-y-3 sm:text-lg" />
      <ArtPlate at={["belief", belief.slug]} className="mt-6" />

      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-line bg-card px-5 py-4">
        <p className="font-semibold text-ink">On this page</p>
        <ol className="mt-1 list-decimal space-y-0.5 pl-7 marker:text-ink-soft">
          {contents.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="inline-flex min-h-11 items-center py-1 leading-snug text-accent hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section aria-labelledby="in-scripture-title" id="in-scripture" className="mt-12 scroll-mt-6">
        <SectionTitle id="in-scripture-title">In Scripture</SectionTitle>
        <Paragraphs items={belief.scripture.paragraphs} />
        <h3 className="mt-6 mb-2 font-semibold text-ink">Passages to read</h3>
        <ul className="divide-y divide-line border-y border-line">
          {belief.scripture.passages.map((p) => (
            <li key={p.ref} className="py-3">
              <p className="font-semibold text-ink">{p.ref}</p>
              <p className="mt-0.5 leading-relaxed text-ink">
                <LinkedText text={p.why} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="earliest-evidence-title" id="earliest-evidence" className="mt-12 scroll-mt-6">
        <SectionTitle id="earliest-evidence-title">The earliest evidence</SectionTitle>
        <ol className="space-y-5">
          {belief.earliest.map((e) => {
            const r = e.resource ? resourcesFor([e.resource])[0] : undefined;
            const href = r?.url ?? e.url;
            return (
              <li key={`${e.date}-${e.source}`} className="border-l-2 border-gold pl-4">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-ink">{e.date}</span>
                  <KindLabel>{claimLabel[e.kind]}</KindLabel>
                </p>
                <p className="mt-1 font-medium text-ink">
                  {href ? (
                    <a href={href} className="text-accent underline" rel="noopener noreferrer" target="_blank">
                      {e.source}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    e.source
                  )}
                </p>
                <p className="mt-1 leading-relaxed text-ink">
                  <LinkedText text={e.text} />
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="how-it-developed-title" id="how-it-developed" className="mt-12 scroll-mt-6">
        <SectionTitle id="how-it-developed-title">How it developed</SectionTitle>
        <ol className="space-y-5">
          {belief.development.map((d) => (
            <li key={`${d.date}-${d.title}`} className="border-l-2 border-line pl-4">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold text-ink">{d.date}</span>
                <KindLabel>{claimLabel[d.kind]}</KindLabel>
              </p>
              <h3 className="mt-1 font-semibold text-ink">{d.title}</h3>
              <p className="mt-1 leading-relaxed text-ink">
                <LinkedText text={d.text} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      {belief.practices?.length ? (
        <section aria-labelledby="the-practices-title" id="the-practices" className="mt-12 scroll-mt-6">
          <SectionTitle id="the-practices-title">The practices, one by one</SectionTitle>
          <div className="space-y-8">
            {belief.practices.map((p) => (
              <div key={p.name}>
                <h3 className="type-h3 text-ink">{p.name}</h3>
                <p className="mt-1 mb-2">
                  <KindLabel>{claimLabel[p.kind]}</KindLabel>
                </p>
                <Paragraphs items={p.paragraphs} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="today-title" id="today" className="mt-12 scroll-mt-6">
        <SectionTitle id="today-title">What the Church teaches today</SectionTitle>
        <Paragraphs items={belief.today} />
      </section>

      <section aria-labelledby="not-at-first-title" id="not-at-first" className="mt-12 scroll-mt-6">
        <SectionTitle id="not-at-first-title">What was not there at first</SectionTitle>
        <Paragraphs items={belief.notAtFirst} />
      </section>

      <section aria-labelledby="other-christians-title" id="other-christians" className="mt-12 scroll-mt-6">
        <SectionTitle id="other-christians-title">How other Christians see it</SectionTitle>
        <Paragraphs items={belief.otherViews} />
      </section>

      <section aria-labelledby="go-deeper-title" id="go-deeper" className="mt-12 scroll-mt-6">
        <SectionTitle id="go-deeper-title">Go deeper</SectionTitle>
        {belief.topics.length > 0 && (
          <>
            <h3 className="mb-3 font-semibold text-ink">Questions in Catholic Companion</h3>
            <TopicList topics={topicsFor(belief.topics)} />
          </>
        )}
        {belief.studies.length > 0 && (
          <>
            <h3 className="mt-8 mb-3 font-semibold text-ink">Advanced Catholic Studies</h3>
            <StudiesList paths={belief.studies} />
          </>
        )}
        {media.length > 0 && (
          <>
            <h3 className="mt-8 mb-3 font-semibold text-ink">Watch and listen</h3>
            <MediaList resources={media} />
          </>
        )}
        {reading.length > 0 && (
          <>
            <h3 className="mt-8 mb-3 font-semibold text-ink">Further learning</h3>
            <ResourceList resources={reading} />
          </>
        )}
        <ul className="mt-8 space-y-3">
          {journeysOfBelief(belief.slug).map((j) => (
            <li key={j.id}>
              <CardLink href={journeyHref(j.id, "early")} eyebrow="Connected Faith Journey" title={`${j.title}: from Scripture to everyday life`} description="This history alongside the Bible, the Church's teaching today, common questions and how to live it." />
            </li>
          ))}
          <li>
            <CardLink href={`/learn/church-explorer/beliefs#${belief.slug}`} eyebrow="Church History Explorer" title="Follow this belief through history" description="Step through these milestones one at a time, with the councils, people and periods behind them." />
          </li>
          <li>
            <CardLink href={CHURCH_HISTORY_HREF} eyebrow="Learn" title="The History of Christ's Church" description="The centuries in which these beliefs were handed on, defended and defined." />
          </li>
        </ul>
      </section>

      <nav aria-label="Beliefs" className="mt-12 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <a href={beliefHref(prev)} className={navCard}>
            <span className="text-sm text-ink-soft">‹ Previous</span>
            <span className="font-medium text-accent">{prev.title}</span>
          </a>
        ) : (
          <a href={BELIEFS_HREF} className={navCard}>
            <span className="text-sm text-ink-soft">‹ All beliefs</span>
            <span className="font-medium text-accent">Catholic Beliefs Through History</span>
          </a>
        )}
        {next ? (
          <a href={beliefHref(next)} className={`${navCard} sm:text-right`}>
            <span className="text-sm text-ink-soft">Next ›</span>
            <span className="font-medium text-accent">{next.title}</span>
          </a>
        ) : (
          <a href={BELIEFS_HREF} className={`${navCard} sm:text-right`}>
            <span className="text-sm text-ink-soft">All beliefs ›</span>
            <span className="font-medium text-accent">Catholic Beliefs Through History</span>
          </a>
        )}
      </nav>

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Draft. This page was prepared with AI-assisted research and has not yet been reviewed by qualified historians or
        theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the authority.
      </p>
    </article>
  );
}
