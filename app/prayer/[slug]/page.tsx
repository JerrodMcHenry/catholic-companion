import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, CardLink, SectionTitle, ToSections } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { PrayerBlock, RelatedCollections, SourceNotes } from "@/components/prayer";
import { SaveButton } from "@/components/save-button";
import { ArtHeader } from "@/components/artwork";
import { RosaryChoice } from "@/components/rosary-guide";
import { getPrayerCollection, prayerCollections, prayerLabel } from "@/content/prayers";
import { journeyHref, journeyStageOf } from "@/content/faith-journeys";

export const dynamicParams = false;
export function generateStaticParams() {
  return prayerCollections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/prayer/[slug]">): Promise<Metadata> {
  const c = getPrayerCollection((await params).slug);
  return c ? { title: c.title, description: c.short, robots: { index: false, follow: false } } : {};
}

// A Prayer Companion collection: prayers with their sources, guidance, and links to existing teaching.
const related: Record<string, string[]> = {
  "learning-to-pray": ["morning", "scripture", "essential-prayers"],
  morning: ["through-the-day", "evening", "essential-prayers"],
  "through-the-day": ["morning", "evening", "marian"],
  evening: ["morning", "seasons-of-life", "liturgy-of-the-hours"],
  "essential-prayers": ["rosary", "marian", "learning-to-pray"],
  rosary: ["marian", "essential-prayers", "scripture"],
  "divine-mercy": ["rosary", "eucharist", "stations-of-the-cross"],
  marian: ["rosary", "through-the-day", "essential-prayers"],
  scripture: ["learning-to-pray", "liturgy-of-the-hours", "rosary"],
  eucharist: ["scripture", "divine-mercy", "essential-prayers"],
  "stations-of-the-cross": ["divine-mercy", "rosary", "scripture"],
  "liturgy-of-the-hours": ["morning", "evening", "scripture"],
  "seasons-of-life": ["evening", "spiritual-protection", "learning-to-pray"],
  "spiritual-protection": ["essential-prayers", "seasons-of-life", "eucharist"],
};

export default async function PrayerCollectionPage({ params }: PageProps<"/prayer/[slug]">) {
  const c = getPrayerCollection((await params).slug);
  if (!c) notFound();
  // Pray (2026-12-18): long pages get a way back to their sections at the end of each one.
  const long = c.sections.length > 2;
  const page = (
    <div className="measure mx-auto max-w-4xl">
      <BackLink href="/prayer" label="Pray" />
      {/* The collection's work of art, where one serves the prayer (content/art.ts, prayer); small on phones. */}
      <ArtHeader at={["prayer", c.slug]} compactPhone className="mt-3 sm:mt-4">
        {/* The Save button moves below the title only when the title's longest word cannot fit beside it (2026-12-19). */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="type-h1 min-w-0 grow basis-[min-content] text-ink [overflow-wrap:break-word]">{c.title}</h1>
          <SaveButton kind="prayer" id={c.slug} title={c.title} />
        </div>
        <div className="mt-3 max-w-3xl space-y-3 text-ink sm:text-lg">
          {c.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </ArtHeader>
      {c.notice === "seasons" && <CrisisNotice variant="brief" />}
      {/* NE2: every prayer on the page, as links to its text (Essential Catholic Prayers). */}
      {c.directory && (
        <nav aria-labelledby="directory-title" className="mt-6 rounded-2xl border border-line bg-card p-4 sm:p-5">
          <h2 id="directory-title" className="font-semibold text-ink">The prayers on this page</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[...new Set(c.sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === "prayers" ? b.ids : []))))].map((id) => (
              <li key={id}><a href={`#prayer-${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold">{prayerLabel(id)}</a></li>
            ))}
          </ul>
        </nav>
      )}
      {long && (
        <nav id="sections" aria-label="On this page" className="mt-6 scroll-mt-6">
          <ul className="flex flex-wrap gap-2">
            {c.sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold">{s.title}</a></li>
            ))}
          </ul>
        </nav>
      )}
      <div className="mt-10 space-y-12">
        {c.sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-6">
            <SectionTitle id={`${s.id}-title`}>{s.title}</SectionTitle>
            <div className="space-y-5">{s.blocks.map((b, i) => <PrayerBlock key={i} block={b} />)}</div>
            {long && <ToSections />}
          </section>
        ))}
        {(c.catechism?.length || c.scripture?.length) && (
          <section aria-labelledby="sources" className="rounded-2xl border border-line bg-card p-5">
            <h2 id="sources" className="type-h3 text-ink">Church teaching and Scripture</h2>
            {c.catechism && (
              <p className="mt-2 text-ink">
                Catechism of the Catholic Church:{" "}
                {c.catechism.map((r, i) => <span key={r.paragraphs}>{i > 0 && ", "}<a href={r.url} target="_blank" rel="noopener noreferrer" className="text-accent underline">{r.paragraphs}<span className="sr-only"> (opens in a new tab)</span></a></span>)}
              </p>
            )}
            {c.scripture && (
              <p className="mt-2 text-ink">
                Scripture:{" "}
                {c.scripture.map((r, i) => <span key={r.passage}>{i > 0 && ", "}<a href={r.url} target="_blank" rel="noopener noreferrer" className="text-accent underline">{r.passage}<span className="sr-only"> (opens in a new tab)</span></a></span>)}
              </p>
            )}
          </section>
        )}
        <SourceNotes ids={c.sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === "prayers" ? b.ids : b.kind === "rosary-steps" ? b.steps.flatMap((x) => x.prayers ?? []) : [])))} />
        {(() => {
          const at = journeyStageOf(`/prayer/${c.slug}`);
          return at ? <CardLink href={journeyHref(at.journey.id, "living")} eyebrow="Connected Faith Journey" title={`${at.journey.title}: the belief behind this prayer`} description="Follow it from Scripture and the first Christians to the Church's teaching today." /> : null;
        })()}
        <section aria-labelledby="more">
          <SectionTitle id="more">More from the Prayer Companion</SectionTitle>
          <RelatedCollections items={(related[c.slug] ?? []).map((s) => getPrayerCollection(s)!)} />
        </section>
      </div>
    </div>
  );
  // The Rosary: one choice of mysteries for its overview, guided prayer and decades (components/rosary-guide.tsx).
  return c.slug === "rosary" ? <RosaryChoice>{page}</RosaryChoice> : page;
}
