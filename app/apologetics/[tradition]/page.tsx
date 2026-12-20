import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, CardLink, MediaList, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { HashLink } from "@/components/hash-link";
import { SaveButton } from "@/components/save-button";
import { TraditionObjections } from "@/components/debate";
import { apologeticsSubjects } from "@/content/apologetics";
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
  // 2026-12-14: the page follows one order for every tradition: what they believe, where Catholics differ, their
  // objections and the Catholic responses (grouped by the Defend subjects), the history, their sources, resources.
  const family = [tradition.slug, ...denominations.map((d) => d.slug)];
  const groups = [...apologeticsSubjects.map((s) => ({ title: s.title, slugs: [...s.key, ...s.more] })), { title: "Other questions", slugs: questions.map((q) => q.slug) }]
    .map((g, _, all) => ({
      title: g.title,
      topics: questions.filter((q) => g.slugs.includes(q.slug) && all.findIndex((x) => x.slugs.includes(q.slug)) === all.indexOf(g)),
    }))
    .filter((g) => g.topics.length);
  const related = topicsFor(tradition.related).filter((t) => !questions.includes(t));
  const menu: [string, string, boolean][] = [
    ["beliefs", "What they believe", true],
    ["differences", "Differences", Boolean(tradition.differences)],
    ["objections", "Objections & responses", questions.length > 0],
    ["history", "History", Boolean(traditionHistory[tradition.slug])],
    ["sources", "Their sources", Boolean(tradition.sources)],
    [media.length ? "watch" : "catholic-resources", "Resources", media.length + reading.length > 0],
  ];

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
      {tradition.classification && <p className="mt-3 leading-relaxed text-ink-soft">{tradition.classification.note}</p>}
      {/* Every section in sight, wrapping onto further lines (mobile section navigation, 2026-12-20). */}
      <nav aria-label="On this page" className="mt-4">
        <ul className="flex flex-wrap gap-2 pb-1">
          {menu.filter(([, , on]) => on).map(([id, label]) => (
            <li key={id} className="max-w-full">
              <HashLink href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 py-1 font-medium text-accent hover:border-gold">
                {label}
              </HashLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-8">
        <SectionTitle id="beliefs">What they believe</SectionTitle>
      </div>
      <div className="space-y-4 leading-relaxed">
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

      {tradition.differences && (
        <section aria-labelledby="differences" className="mt-12 scroll-mt-6">
          <SectionTitle id="differences">Where Catholics differ</SectionTitle>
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

      {questions.length > 0 && (
        <section aria-labelledby="objections" className="mt-12 scroll-mt-6">
          <SectionTitle id="objections">Their objections and the Catholic response</SectionTitle>
          <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">
            On each question: the view as its holders put it, their objections to Catholic teaching, and the Catholic responses,
            each marked as Church teaching or as apologetic argument.
          </p>
          <TraditionObjections groups={groups} family={family} />
        </section>
      )}

      {traditionHistory[tradition.slug] && (
        <section aria-labelledby="history" className="mt-12 scroll-mt-6">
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

      {related.length > 0 && (
        <section aria-labelledby="questions" className="mt-12">
          <SectionTitle id="questions">Related questions</SectionTitle>
          <TopicList topics={related} />
        </section>
      )}

      {tradition.sources && (
        <section aria-labelledby="sources" className="mt-12 scroll-mt-6">
          <SectionTitle id="sources">In their own words</SectionTitle>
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
        <section aria-labelledby="catholic-resources" className="mt-12 scroll-mt-6">
          <SectionTitle id="catholic-resources">Catholic resources</SectionTitle>
          <ResourceList resources={reading} />
        </section>
      )}
    </div>
  );
}
