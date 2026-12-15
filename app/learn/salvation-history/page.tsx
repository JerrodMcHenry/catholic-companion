import type { Metadata } from "next";
import { BackLink, CardLink, SectionTitle, TopicList } from "@/components/cards";
import { SaveButton } from "@/components/save-button";
import { topicsFor } from "@/content";
import { covenantNote, covenantThread, eraHref, eras, overview, threads } from "@/content/salvation-history";

type Stop = { title: string; passage: string; text: string; era: number; section?: string };

// One stop of a thread: the passage, its short text, and a link to the era section that tells it.
function StopList({ stops }: { stops: Stop[] }) {
  return (
    <ol className="space-y-3">
      {stops.map((c) => {
        const era = eras.find((e) => e.number === c.era)!;
        return (
          <li key={c.title} className="rounded-xl border border-line bg-card px-4 py-3 sm:px-5">
            <span className="block font-medium text-ink">
              {c.title} <span className="font-normal text-ink-soft">({c.passage})</span>
            </span>
            <span className="mt-0.5 block leading-relaxed text-ink-soft">{c.text}</span>
            <span className="mt-1 block text-base text-ink-soft">
              {era.status === "published" && c.section ? (
                <a href={`${eraHref(era)}#${c.section}`} className="inline-flex min-h-11 items-center font-medium text-accent underline">
                  Read it in Era {era.number}: {era.title}
                </a>
              ) : (
                <>Era {era.number}: {era.title} (in preparation)</>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export const metadata: Metadata = { title: overview.title, description: overview.short };

// NE4A A1: the overview of the Salvation History journey. Eras not yet written are listed as future content, never
// linked (approved plan; check:salvation-history verifies it).
export default function SalvationHistoryPage() {
  const published = eras.filter((e) => e.status === "published").length;
  return (
    <article className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href="/learn#understand" label="Learn" />
        <SaveButton kind="page" id="salvation-history" title={overview.title} />
      </div>
      <h1 className="type-h1 mt-4 text-ink">{overview.title}</h1>
      <div className="mt-3 space-y-3 leading-relaxed text-ink sm:text-lg">
        {overview.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className="mt-6">
        <CardLink href="/learn/bible" eyebrow="Bible Explorer" title="See the story as a timeline" description="All twelve eras on one line, with Christ at the center: choose an era to see its people, books, covenants and readings at a glance." />
      </div>

      <section aria-labelledby="eras-title" id="eras" className="mt-10 scroll-mt-6">
        <SectionTitle id="eras-title">The twelve eras</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">
          {published === eras.length
            ? "All twelve eras are written. Read them in order, or start with any era that interests you."
            : `${published} of 12 eras are written so far. The others are listed so you can see the whole story; they will be added one at a time.`}
        </p>
        <ol className="space-y-3">
          {eras.map((era) =>
            era.status === "published" ? (
              <li key={era.slug}>
                <CardLink href={eraHref(era)} eyebrow={`Era ${era.number} · ${era.told}`} title={era.title} description={era.short} />
              </li>
            ) : (
              <li key={era.slug} className="rounded-xl border border-dashed border-line px-4 py-3 sm:px-5">
                <span className="mb-1 block text-[0.8125rem] font-semibold tracking-wide text-ink-soft uppercase">
                  Era {era.number} · In preparation
                </span>
                <span className="block font-medium text-ink">{era.title}</span>
                <span className="mt-0.5 block text-base leading-snug text-ink-soft">{era.short}</span>
              </li>
            ),
          )}
        </ol>
      </section>

      <section aria-labelledby="how-title" id="how-to-read" className="mt-10 scroll-mt-6">
        <SectionTitle id="how-title">How to read the story</SectionTitle>
        <dl className="space-y-4">
          {overview.howToRead.map((h) => (
            <div key={h.title} className="rounded-2xl border border-line bg-card px-5 py-4">
              <dt className="font-semibold text-ink">{h.title}</dt>
              <dd className="mt-1 leading-relaxed text-ink-soft">{h.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="covenants-title" id="covenants" className="mt-10 scroll-mt-6">
        <SectionTitle id="covenants-title">The thread of the covenants</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">
          A covenant is a solemn bond that makes a family relationship: God binds himself to his people and they to him.
          Again and again, the story turns on one.
        </p>
        <StopList stops={covenantThread} />
        <p className="mt-4 text-base leading-relaxed text-ink-soft">{covenantNote}</p>
      </section>

      {threads.map((t) => (
        <section key={t.id} aria-labelledby={`${t.id}-title`} id={t.id} className="mt-10 scroll-mt-6">
          <SectionTitle id={`${t.id}-title`}>{t.title}</SectionTitle>
          <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">{t.intro}</p>
          <StopList stops={t.stops} />
          <p className="mt-4 text-base leading-relaxed text-ink-soft">{t.note}</p>
        </section>
      ))}

      <section aria-labelledby="related-title" className="mt-10">
        <SectionTitle id="related-title">Related questions in Catholic Companion</SectionTitle>
        <TopicList topics={topicsFor(["salvation-history", "divine-revelation", "how-to-read-the-bible", "where-to-start-reading-the-bible"])} />
      </section>

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Draft. This journey was prepared with AI-assisted research and has not yet been reviewed by qualified biblical
        scholars or theologians. For the Church&apos;s teaching, the Catechism and
        the documents cited are the authority.
      </p>
    </article>
  );
}
