import type { Metadata } from "next";
import { BackLink, CardLink, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { KindLabel, Paragraphs } from "@/components/history";
import { SaveButton } from "@/components/save-button";
import { resourcesFor, topicsFor } from "@/content";
import { historyMediaFor } from "@/content/resources-history-media";
import { BELIEFS_HREF } from "@/content/beliefs";
import { kindLabel, overview, periodHref, periods, sectionsOfKind } from "@/content/church-history";

export const metadata: Metadata = { title: overview.title, description: overview.short };

// NE4D: the overview. The twelve periods in order, the case for apostolic continuity and where each period weighs it,
// and two indexes that make the difficult chapters and the other Christian traditions easy to find.
export default function ChurchHistoryPage() {
  const indexes = [
    { kind: "continuity" as const, id: "continuity-by-period", title: "The evidence, period by period" },
    { kind: "difficult" as const, id: "difficult-chapters", title: "Difficult chapters" },
    { kind: "traditions" as const, id: "other-traditions", title: "Other Christian traditions" },
  ];
  return (
    <div className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href="/learn#understand" label="Learn" />
        <SaveButton kind="page" id="church-history" title={overview.title} />
      </div>
      <h1 className="type-h1 mt-4 text-ink">{overview.title}</h1>
      <Paragraphs items={overview.intro} className="mt-3 space-y-3 sm:text-lg" />

      <div className="mt-6">
        <CardLink href="/learn/church-explorer" eyebrow="Interactive" title="Church History Explorer" description="Explore the same history by choosing: a timeline of the periods, the apostles and their successors, all 267 popes, the 21 councils, the saints and beliefs through history." />
      </div>

      {/* Every section in sight, wrapping onto further lines (mobile section navigation, 2026-12-20). */}
      <nav aria-label="On this page" className="mt-6">
        <ul className="flex flex-wrap gap-2 pb-1">
          {[["periods", "The twelve periods"], ["continuity", "Apostolic continuity"], ["difficult-chapters", "Difficult chapters"], ["other-traditions", "Other traditions"]].map(([id, label]) => (
            <li key={id} className="max-w-full">
              <a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 py-1 font-medium text-accent hover:border-gold">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="periods-title" id="periods" className="mt-10 scroll-mt-6">
        <SectionTitle id="periods-title">The twelve periods</SectionTitle>
        <ol className="space-y-3">
          {periods.map((p) => (
            <li key={p.slug}>
              <CardLink href={periodHref(p)} eyebrow={`Period ${p.number} · ${p.dates}`} title={p.title} description={p.short} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="continuity-title" id="continuity" className="mt-12 scroll-mt-6">
        <SectionTitle id="continuity-title">Apostolic continuity: what the evidence shows</SectionTitle>
        <Paragraphs items={overview.continuity} />
      </section>

      {indexes.map((x) => {
        const items = sectionsOfKind(x.kind);
        return (
          <section key={x.id} aria-labelledby={`${x.id}-title`} id={x.id} className="mt-12 scroll-mt-6">
            <SectionTitle id={`${x.id}-title`}>{x.title}</SectionTitle>
            <p className="-mt-2 mb-3">
              <KindLabel>{kindLabel[x.kind]}</KindLabel>
            </p>
            <ul className="divide-y divide-line border-y border-line">
              {items.map(({ period, section }) => (
                <li key={`${period.slug}-${section.id}`}>
                  <a href={`${periodHref(period)}#${section.id}`} className="flex min-h-12 flex-col justify-center py-2 hover:bg-well">
                    <span className="font-medium text-accent">{section.title}</span>
                    <span className="text-sm text-ink-soft">
                      Period {period.number}: {period.title} ({period.dates})
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section aria-labelledby="more-title" className="mt-12">
        <SectionTitle id="more-title">Keep going</SectionTitle>
        <ul className="space-y-3">
          <li>
            <CardLink href={BELIEFS_HREF} eyebrow="Defend the Faith" title="Catholic Beliefs Through History" description="The Eucharist, the papacy, Mary, the sacraments and more: from Scripture and the earliest evidence to today." />
          </li>
          <li>
            <CardLink href="/learn/salvation-history" eyebrow="Learn" title="The Story of Salvation" description="The biblical story from Creation to the apostolic Church, which this history continues." />
          </li>
          <li>
            <CardLink href="/learn/studies/church-history-councils" eyebrow="Advanced Catholic Studies" title="Church History and the Ecumenical Councils" description="A university-level course of lessons and readings." />
          </li>
        </ul>
        <h3 className="mt-8 mb-3 font-semibold text-ink">A guided course</h3>
        <ResourceList resources={resourcesFor(historyMediaFor.overview ?? [])} />
      </section>

      <section aria-labelledby="related-title" className="mt-12">
        <SectionTitle id="related-title">Related questions in Catholic Companion</SectionTitle>
        <TopicList topics={topicsFor(overview.topics)} />
      </section>

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Draft. This history was prepared with AI-assisted research and has not yet been reviewed by qualified historians
        or theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the authority.
      </p>
    </div>
  );
}
