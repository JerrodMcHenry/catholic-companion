import type { Metadata } from "next";
import { BackLink, CardLink, SectionTitle, TopicList } from "@/components/cards";
import { KindLabel, Paragraphs } from "@/components/history";
import { SaveButton } from "@/components/save-button";
import { topicsFor } from "@/content";
import { beliefHref, beliefs, claimKinds, overview } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF } from "@/content/church-history";

export const metadata: Metadata = { title: overview.title, description: overview.short };

// NE4E: the overview, under Defend the Faith (also linked from Learn). How to read the labels, then the nine beliefs.
export default function BeliefsThroughHistoryPage() {
  return (
    <div className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href="/apologetics#history" label="Defend the Faith" />
        <SaveButton kind="page" id="beliefs-through-history" title={overview.title} />
      </div>
      <h1 className="type-h1 mt-4 text-ink">{overview.title}</h1>
      <Paragraphs items={overview.intro} className="mt-3 space-y-3 sm:text-lg" />

      <section aria-labelledby="labels-title" id="how-to-read" className="mt-10 scroll-mt-6">
        <SectionTitle id="labels-title">How to read these pages</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">Every dated item carries one of five labels.</p>
        <dl className="space-y-3">
          {claimKinds.map((k) => (
            <div key={k.kind}>
              <dt>
                <KindLabel>{k.label}</KindLabel>
              </dt>
              <dd className="mt-1 leading-relaxed text-ink">{k.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="beliefs-title" id="beliefs" className="mt-12 scroll-mt-6">
        <SectionTitle id="beliefs-title">Nine beliefs and practices</SectionTitle>
        <ol className="space-y-3">
          {beliefs.map((b) => (
            <li key={b.slug}>
              <CardLink href={beliefHref(b)} eyebrow={b.question} title={b.title} description={b.short} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="more-title" className="mt-12">
        <SectionTitle id="more-title">The history behind them</SectionTitle>
        <ul className="space-y-3">
          <li>
            <CardLink href="/learn/church-explorer/beliefs" eyebrow="Church History Explorer" title="Follow each belief through history" description="Each belief as a path of milestones from Scripture to today, linked to the councils, people and periods behind them." />
          </li>
          <li>
            <CardLink href={CHURCH_HISTORY_HREF} eyebrow="Learn" title="The History of Christ's Church" description="Two thousand years, period by period: the councils, the Fathers, the divisions and the reforms." />
          </li>
        </ul>
      </section>

      <section aria-labelledby="related-title" className="mt-12">
        <SectionTitle id="related-title">Related questions in Catholic Companion</SectionTitle>
        <TopicList topics={topicsFor(overview.topics)} />
      </section>

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Draft. These pages were prepared with AI-assisted research and have not yet been reviewed by qualified historians
        or theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the authority.
      </p>
    </div>
  );
}
