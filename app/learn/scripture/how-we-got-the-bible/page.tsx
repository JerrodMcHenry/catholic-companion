import type { Metadata } from "next";
import { BackLink, CardLink, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { LinkedText } from "@/components/linked-text";
import { SaveButton } from "@/components/save-button";
import { resourcesFor, topicsFor } from "@/content";
import { SCRIPTURE_HREF } from "@/content/scripture";
import { howWeGot } from "@/content/scripture/how-we-got";
import { bibleHistoryLinks } from "@/content/connections";

export const metadata: Metadata = { title: howWeGot.title, description: howWeGot.short };

// NE4C: How We Got the Bible. One page in numbered sections, with a contents list; the doctrine of inspiration and the
// detailed canon history stay in their topics, which this page links rather than repeats.
export default function HowWeGotTheBiblePage() {
  return (
    <article className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href={SCRIPTURE_HREF} label="Sacred Scripture" />
        <SaveButton kind="page" id="how-we-got-the-bible" title={howWeGot.title} />
      </div>
      <h1 className="type-h1 mt-4 text-ink">{howWeGot.title}</h1>
      <div className="mt-3 space-y-3 leading-relaxed text-ink sm:text-lg">
        {howWeGot.intro.map((p) => (
          <p key={p}>
            <LinkedText text={p} />
          </p>
        ))}
      </div>

      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-line bg-card px-5 py-4">
        <p className="font-semibold text-ink">On this page</p>
        <ol className="mt-1 list-decimal space-y-0.5 pl-7 marker:text-ink-soft">
          {howWeGot.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="inline-flex min-h-11 items-center py-1 leading-snug text-accent hover:underline">
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {howWeGot.sections.map((s, i) => (
        <section key={s.id} aria-labelledby={`${s.id}-title`} id={s.id} className="mt-12 scroll-mt-6">
          <p className="mb-1 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
            Part {i + 1} of {howWeGot.sections.length}
          </p>
          <SectionTitle id={`${s.id}-title`}>{s.title}</SectionTitle>
          <div className="space-y-4 leading-relaxed text-ink">
            {s.paragraphs.map((p) => (
              <p key={p}>
                <LinkedText text={p} />
              </p>
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="books-title" className="mt-12">
        <SectionTitle id="books-title">The books themselves</SectionTitle>
        <ul className="space-y-3">
          <li>
            <CardLink href={SCRIPTURE_HREF} eyebrow="Learn" title="The Books of the Bible" description="Introductions to all 73 books: who wrote them, when and why, and how the Church reads them." />
          </li>
        </ul>
      </section>

      <section aria-labelledby="history-title" className="mt-12">
        <SectionTitle id="history-title">The same story in Church History</SectionTitle>
        <ul className="space-y-3">
          {bibleHistoryLinks.map((c) => (
            <li key={c.href}>
              <CardLink href={c.href} eyebrow={c.eyebrow} title={c.title} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="related-title" className="mt-12">
        <SectionTitle id="related-title">Related questions in Catholic Companion</SectionTitle>
        <TopicList topics={topicsFor(howWeGot.topics)} />
      </section>

      <section aria-labelledby="resources-title" id="further-learning" className="mt-12 scroll-mt-6">
        <SectionTitle id="resources-title">Further learning</SectionTitle>
        <ResourceList resources={resourcesFor(howWeGot.resources)} />
      </section>

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Draft. This guide was prepared with AI-assisted research and has not yet been reviewed by qualified biblical
        scholars, historians or theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the
        authority.
      </p>
    </article>
  );
}
