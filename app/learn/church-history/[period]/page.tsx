import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink, CardLink, MediaList, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { KindLabel, Paragraphs, StudiesList } from "@/components/history";
import { LinkedText } from "@/components/linked-text";
import { SaveButton } from "@/components/save-button";
import { historyMediaFor } from "@/content/resources-history-media";
import { getTopic, resourcesFor, topicsFor } from "@/content";
import { BELIEFS_HREF } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF, findPeriod, kindLabel, periodHref, periods } from "@/content/church-history";
import { ArtPlate } from "@/components/artwork";

export const dynamicParams = false;

export function generateStaticParams() {
  return periods.map((p) => ({ period: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/church-history/[period]">): Promise<Metadata> {
  const period = findPeriod((await params).period);
  return { title: period && `${period.title} · Church History`, description: period?.short };
}

const navCard = "flex min-h-14 flex-col justify-center rounded-xl border border-line bg-card px-4 py-3";

// NE4D: one period of Church History. Its sections (some marked as difficult chapters, other traditions or the
// evidence for apostolic continuity), the people who shaped it, the primary sources to read, and further learning.
export default async function PeriodPage({ params }: PageProps<"/learn/church-history/[period]">) {
  const period = findPeriod((await params).period);
  if (!period) notFound();
  const prev = periods[period.number - 2];
  const next = periods[period.number];

  const found = resourcesFor([...period.resources, ...(historyMediaFor[period.slug] ?? [])]);
  const media = found.filter((r) => r.type === "video");
  const reading = found.filter((r) => r.type !== "video");

  return (
    <article className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href={`${CHURCH_HISTORY_HREF}#periods`} label="Church History" />
        <SaveButton kind="page" id={`church-history-${period.slug}`} title={`${period.title} (Church History)`} />
      </div>
      <p className="mt-4 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
        Period {period.number} of {periods.length} · {period.dates}
      </p>
      <h1 className="type-h1 mt-1 text-ink">{period.title}</h1>
      <Paragraphs items={period.intro} className="mt-4 space-y-3 sm:text-lg" />
      <ArtPlate at={["period", period.slug]} className="mt-6" />

      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-line bg-card px-5 py-4">
        <p className="font-semibold text-ink">On this page</p>
        <ol className="mt-1 list-decimal space-y-0.5 pl-7 marker:text-ink-soft">
          {period.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="inline-flex min-h-11 items-center py-1 leading-snug text-accent hover:underline">
                {s.title}
              </a>
            </li>
          ))}
          <li>
            <a href="#people" className="inline-flex min-h-11 items-center py-1 leading-snug text-accent hover:underline">
              People of this period
            </a>
          </li>
          <li>
            <a href="#sources" className="inline-flex min-h-11 items-center py-1 leading-snug text-accent hover:underline">
              Read the sources
            </a>
          </li>
        </ol>
      </nav>

      {period.sections.map((s) => (
        <section key={s.id} aria-labelledby={`${s.id}-title`} id={s.id} className="mt-12 scroll-mt-6">
          {kindLabel[s.kind] && (
            <p className="mb-2">
              <KindLabel>{kindLabel[s.kind]}</KindLabel>
            </p>
          )}
          <SectionTitle id={`${s.id}-title`}>{s.title}</SectionTitle>
          <Paragraphs items={s.paragraphs} />
        </section>
      ))}

      <section aria-labelledby="people-title" id="people" className="mt-12 scroll-mt-6">
        <SectionTitle id="people-title">People of this period</SectionTitle>
        <ul className="divide-y divide-line border-y border-line">
          {period.figures.map((f) => {
            const topic = f.topic ? getTopic(f.topic) : undefined;
            return (
              <li key={f.name} className="py-3">
                <p className="font-semibold text-ink">
                  {topic ? (
                    <a href={`/topic/${topic.slug}`} className="text-accent underline">
                      {f.name}
                    </a>
                  ) : (
                    f.name
                  )}{" "}
                  <span className="font-normal text-ink-soft">({f.dates})</span>
                </p>
                <p className="mt-0.5 leading-relaxed text-ink">
                  <LinkedText text={f.why} />
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="sources-title" id="sources" className="mt-12 scroll-mt-6">
        <SectionTitle id="sources-title">Read the sources</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">Writings from the period itself, in English translation.</p>
        <ul className="space-y-3">
          {period.sources.map((s) => {
            const r = s.resource ? resourcesFor([s.resource])[0] : undefined;
            return (
              <li key={s.title}>
                <CardLink href={r?.url ?? s.url!} external eyebrow={`${s.author} · ${s.date}`} title={s.title} description={s.why} />
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="deeper-title" id="go-deeper" className="mt-12 scroll-mt-6">
        <SectionTitle id="deeper-title">Go deeper</SectionTitle>
        {period.topics.length > 0 && (
          <>
            <h3 className="mb-3 font-semibold text-ink">Questions in Catholic Companion</h3>
            <TopicList topics={topicsFor(period.topics)} />
          </>
        )}
        {period.studies.length > 0 && (
          <>
            <h3 className="mt-8 mb-3 font-semibold text-ink">Advanced Catholic Studies</h3>
            <StudiesList paths={period.studies} />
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
        <p className="mt-6 text-base leading-relaxed text-ink-soft">
          How Catholic beliefs and practices developed across these centuries:{" "}
          <a href={BELIEFS_HREF} className="font-medium text-accent underline">
            Catholic Beliefs Through History
          </a>
          .
        </p>
      </section>

      <nav aria-label="Periods" className="mt-12 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <a href={periodHref(prev)} className={navCard}>
            <span className="text-sm text-ink-soft">‹ Previous period</span>
            <span className="font-medium text-accent">{prev.title}</span>
          </a>
        ) : (
          <Link href="/learn/salvation-history/pentecost-and-the-apostolic-church" className={navCard}>
            <span className="text-sm text-ink-soft">‹ The Story of Salvation</span>
            <span className="font-medium text-accent">Pentecost and the Apostolic Church</span>
          </Link>
        )}
        {next ? (
          <a href={periodHref(next)} className={`${navCard} sm:text-right`}>
            <span className="text-sm text-ink-soft">Next period ›</span>
            <span className="font-medium text-accent">{next.title}</span>
          </a>
        ) : (
          <a href={CHURCH_HISTORY_HREF} className={`${navCard} sm:text-right`}>
            <span className="text-sm text-ink-soft">All periods ›</span>
            <span className="font-medium text-accent">The History of Christ&apos;s Church</span>
          </a>
        )}
      </nav>

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Draft. This history was prepared with AI-assisted research and has not yet been reviewed by qualified historians
        or theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the authority.
      </p>
    </article>
  );
}
