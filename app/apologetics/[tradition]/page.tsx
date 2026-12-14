import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, CardLink, MediaList, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { SaveButton } from "@/components/save-button";
import {
  debatesFor,
  getTradition,
  hasPage,
  resourcesFor,
  subTraditions,
  topicsFor,
  traditions,
} from "@/content";
import { traditionHistory } from "@/content/connections";

export const dynamicParams = false; // Traditions without content yet have no page.

export function generateStaticParams() {
  return traditions.filter(hasPage).map((t) => ({ tradition: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apologetics/[tradition]">): Promise<Metadata> {
  const tradition = getTradition((await params).tradition);
  return { title: tradition?.name, description: tradition?.overview?.[0] };
}

export default async function TraditionPage({ params }: PageProps<"/apologetics/[tradition]">) {
  const tradition = getTradition((await params).tradition);
  if (!tradition?.overview) notFound();
  const parent = tradition.parent ? getTradition(tradition.parent) : undefined;
  const denominations = subTraditions(tradition.slug);
  // As on topic pages: recordings get their own Watch & Learn section; everything else stays in Catholic resources.
  const isMedia = (type: string) => type === "video" || type === "podcast";
  const media = resourcesFor(tradition.resources).filter((r) => isMedia(r.type));
  const reading = resourcesFor(tradition.resources).filter((r) => !isMedia(r.type));
  const questions = debatesFor(tradition.slug);
  const related = topicsFor(tradition.related);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink
          href={parent ? `/apologetics/${parent.slug}` : "/apologetics#traditions"}
          label={parent ? parent.name : "Defend the Faith"}
        />
        <SaveButton kind="tradition" id={tradition.slug} title={tradition.name} />
      </div>
      <h1 className="type-h1 mt-4 text-ink">{tradition.name}</h1>

      <div className="mt-5 space-y-4 leading-relaxed">
        {tradition.overview.map((paragraph, i) => (
          <p key={paragraph} className={i === 0 ? "text-lg" : undefined}>
            {paragraph}
          </p>
        ))}
      </div>

      {denominations.length > 0 && (
        <div className="mt-5 rounded-2xl bg-tint px-5 py-4 leading-relaxed">
          <p className="font-medium">Traditions within {tradition.name}</p>
          {denominations.some(hasPage) && (
            <ul className="mt-2 space-y-2">
              {denominations.filter(hasPage).map((d) => (
                <li key={d.slug}>
                  <CardLink href={`/apologetics/${d.slug}`} title={d.name} />
                </li>
              ))}
            </ul>
          )}
          {denominations.some((d) => !hasPage(d)) && (
            <p className="mt-2 text-ink-soft">
              <span className="font-medium text-ink">Also covered here:</span>{" "}
              {denominations.filter((d) => !hasPage(d)).map((d) => d.name).join(", ")}
            </p>
          )}
        </div>
      )}

      {traditionHistory[tradition.slug] && (
        <section aria-labelledby="history" className="mt-12">
          <SectionTitle id="history">In Church history</SectionTitle>
          <ul className="space-y-3">
            {traditionHistory[tradition.slug].map((c) => (
              <li key={c.href}>
                <CardLink href={c.href} eyebrow={c.eyebrow} title={c.title} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {tradition.differences && (
        <section aria-labelledby="differences" className="mt-12">
          <SectionTitle id="differences">Main differences</SectionTitle>
          <ul className="space-y-3 rounded-2xl border border-line bg-card px-5 py-5">
            {tradition.differences.map((d) => (
              <li key={d} className="flex gap-3 leading-snug">
                <span aria-hidden="true" className="mt-0.5 text-accent">✦</span>
                {d}
              </li>
            ))}
          </ul>
        </section>
      )}

      {questions.length + related.length > 0 && (
        <section aria-labelledby="questions" className="mt-12">
          <SectionTitle id="questions">Questions to explore</SectionTitle>
          <TopicList topics={[...questions, ...related]} />
        </section>
      )}

      {tradition.sources && (
        <section aria-labelledby="sources" className="mt-12">
          <SectionTitle id="sources">Sources for this view</SectionTitle>
          <ResourceList resources={resourcesFor(tradition.sources)} />
        </section>
      )}

      {media.length > 0 && (
        <section id="watch" aria-labelledby="watch-title" className="mt-12 scroll-mt-6">
          <SectionTitle id="watch-title">Watch &amp; Learn</SectionTitle>
          <MediaList resources={media} />
        </section>
      )}

      {reading.length > 0 && (
        <section aria-labelledby="catholic-resources" className="mt-12">
          <SectionTitle id="catholic-resources">Catholic resources</SectionTitle>
          <ResourceList resources={reading} />
        </section>
      )}
    </div>
  );
}
