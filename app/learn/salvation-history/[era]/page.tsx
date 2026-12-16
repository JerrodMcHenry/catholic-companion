import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink, CardLink, ResourceList, SectionTitle } from "@/components/cards";
import { LinkedText } from "@/components/linked-text";
import { OpenOnHash } from "@/components/open-on-hash";
import { SaveButton } from "@/components/save-button";
import { resourcesFor } from "@/content";
import { eraHref, eraNeighbors, findEra, publishedEras, SH_HREF } from "@/content/salvation-history";
import { bookHref, books } from "@/content/scripture";
import { findLesson } from "@/content/studies";
import { eraContinues } from "@/content/connections";
import { ArtPlate } from "@/components/artwork";

export const dynamicParams = false; // Only written, published eras have pages; future eras have none.

export function generateStaticParams() {
  return publishedEras.map((e) => ({ era: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/salvation-history/[era]">): Promise<Metadata> {
  const era = findEra((await params).era);
  return { title: era && `${era.title} · Salvation History`, description: era?.description };
}

const box = "rounded-xl border border-line bg-tint px-4 py-3 text-base leading-relaxed text-ink";
const navCard = "flex min-h-14 flex-col justify-center rounded-xl border border-line bg-card px-4 py-3";
const textLink = "inline-flex min-h-11 items-center font-medium text-accent underline decoration-accent/45 decoration-1 underline-offset-[3px] hover:decoration-accent";
const chevron = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
// The material after the story, listed after the numbered sections in the contents.
const endMatter = [
  { id: "people", title: "People in this era" },
  { id: "read", title: "Read it in the Bible" },
  { id: "how-the-story-continues", title: "How the story continues" },
  { id: "go-deeper", title: "Go deeper" },
];
/* NE4A A7 Step 1: the contents of an era. One numbered list of the sections (their existing ids), then the end
   matter. Shown in a disclosure in the reading column and, where the page is wide enough, open in a sticky column
   beside it instead (a container query, so enlarged text falls back to the disclosure). */
function Contents({ sections }: { sections: { id: string; title: string }[] }) {
  return (
    <>
      <ol className="list-decimal space-y-0.5 pl-7 marker:text-ink-soft">
        {sections.map((s) => (
          <li key={s.id} className="pl-1">
            <a href={`#${s.id}`} className="inline-flex min-h-11 items-center py-1 leading-snug text-accent hover:underline">
              {s.title}
            </a>
          </li>
        ))}
      </ol>
      <ul className="mt-2 space-y-0.5 border-t border-line pt-2 pl-1">
        {endMatter.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="inline-flex min-h-11 items-center py-1 leading-snug text-accent hover:underline">
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export default async function EraPage({ params }: PageProps<"/learn/salvation-history/[era]">) {
  const era = findEra((await params).era);
  if (!era) notFound();
  const { prev, next, upcoming } = eraNeighbors(era);
  const lessons = era.deeper.lessons.map((slug) => findLesson(slug)!);
  const eraBooks = books.filter((b) => b.eras.some((e) => e.era === era.number));
  const lessonHref = (l: (typeof lessons)[number]) => `/learn/studies/${l.subject.slug}/${l.lesson.slug}`;

  const total = era.sections.length;
  return (
    // A7 Step 1: the reading column stays 44rem and centred; a wide page adds the contents column to its left.
    <div className="@container">
      <div className="@min-[68rem]:grid @min-[68rem]:grid-cols-[minmax(0,1fr)_44rem_minmax(0,1fr)] @min-[68rem]:gap-x-6">
        <nav aria-label="In this era" className="hidden @min-[68rem]:block">
          <div className="sticky top-6 max-h-[calc(100dvh-3rem)] overflow-y-auto pb-4 text-[0.9375rem]">
            <p className="mb-1 font-semibold text-ink">In this era</p>
            <Contents sections={era.sections} />
          </div>
        </nav>
        <article className="mx-auto w-full max-w-[44rem]">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <BackLink href={`${SH_HREF}#eras`} label="Salvation History" />
            <SaveButton kind="page" id={`salvation-history-${era.slug}`} title={`${era.title} (Salvation History)`} />
          </div>
          <p className="mt-4 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Era {era.number} of 12</p>
          <h1 className="type-h1 mt-1 text-ink">{era.title}</h1>
          {/* The data reads "The Acts of the Apostles…" (it was shown in capitals before A7); mid-sentence it is "the". */}
          <p className="mt-2 text-base leading-snug text-ink-soft">Told in {era.told.replace(/^The /, "the ")}</p>
          <div className="mt-3 space-y-3 leading-relaxed text-ink sm:text-lg">
            {era.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ArtPlate at={["era", era.slug]} className="mt-6" />
          {era.contentNote && (
            <p role="note" className={`mt-4 ${box}`}>
              <span className="font-semibold">Content note: </span>
              {era.contentNote}
            </p>
          )}
          <p role="note" className={`mt-3 ${box}`}>
            <span className="font-semibold">When: </span>
            {era.when}
          </p>

          {/* The contents (A7 Step 1): closed by default; hidden where the contents column is shown instead. */}
          <details id="in-this-era" className="group mt-6 scroll-mt-6 rounded-2xl border border-line bg-card @min-[68rem]:hidden">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 font-semibold text-accent hover:bg-tint">
              <span>
                In this era <span className="font-normal text-ink-soft">· {total} sections</span>
              </span>
              {chevron}
            </summary>
            <nav aria-label="In this era" className="border-t border-line px-4 pt-2 pb-3">
              <Contents sections={era.sections} />
            </nav>
          </details>

          {era.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-10 scroll-mt-6">
              <p className="mb-1 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
                Section {i + 1} of {total}
              </p>
              <SectionTitle id={`${s.id}-title`}>{s.title}</SectionTitle>
              <div className="space-y-5 text-lg leading-[1.7] text-ink">
                {s.paragraphs.map((p) => (
                  <p key={p}>
                    <LinkedText text={p} />
                  </p>
                ))}
              </div>
              {s.note && (
                <aside aria-labelledby={`${s.id}-note`} className="mt-6 rounded-2xl border border-feature-line bg-feature px-5 py-4">
                  <h3 id={`${s.id}-note`} className="scroll-mt-6 font-semibold text-ink">{s.note.title}</h3>
                  <div className="mt-2 space-y-3 leading-relaxed text-ink">
                    {s.note.paragraphs.map((p) => {
                      const label = p.match(/^([A-Z][^.:]{0,45}): /);
                      return (
                        <p key={p}>
                          {label && <span className="font-semibold">{label[1]}: </span>}
                          <LinkedText text={label ? p.slice(label[0].length) : p} />
                        </p>
                      );
                    })}
                  </div>
                </aside>
              )}
              {/* A7 Step 1: the way on. "Contents" is hidden where the contents column is always in view. */}
              <p className="mt-6 flex flex-wrap items-center gap-x-6 border-t border-line pt-2 text-base">
                {era.sections[i + 1] && (
                  <a href={`#${era.sections[i + 1].id}`} className={textLink}>
                    Next: {era.sections[i + 1].title} ›
                  </a>
                )}
                <a href="#in-this-era" className={`${textLink} @min-[68rem]:hidden`}>
                  Contents
                </a>
              </p>
            </section>
          ))}

          <section aria-labelledby="people-title" id="people" className="mt-12 scroll-mt-6">
            <SectionTitle id="people-title">People in this era</SectionTitle>
            <dl className="space-y-3">
              {era.people.map((p) => (
                <div key={p.name} className="rounded-xl border border-line bg-card px-4 py-3 sm:px-5">
                  <dt className="font-medium text-ink">
                    <a href={`#${p.section}`} className="text-accent underline decoration-accent/45 decoration-1 underline-offset-[3px] hover:decoration-accent">
                      {p.name}
                    </a>
                  </dt>
                  <dd className="mt-0.5 leading-relaxed text-ink-soft">{p.line}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="read-title" id="read" className="mt-12 scroll-mt-6">
            <SectionTitle id="read-title">Read it in the Bible</SectionTitle>
            <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">The passages open in the New American Bible on the website of the U.S. bishops.</p>
            <ul className="space-y-3">
              {era.readings.map((r) => (
                <li key={r.passage}>
                  <CardLink href={r.url} external title={r.passage} description={r.why} />
                </li>
              ))}
            </ul>
            {/* NE4B: introductions to the books whose story this era tells. */}
            {eraBooks.length > 0 && (
              <p className="mt-5 leading-relaxed text-ink-soft">
                Introductions to the books:{" "}
                {eraBooks.map((b, i) => (
                  <span key={b.slug}>
                    {i > 0 && " · "}
                    <a href={bookHref(b)} className="font-medium text-accent underline decoration-accent/45 decoration-1 underline-offset-[3px] hover:decoration-accent">
                      {b.name}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </section>

          <section aria-labelledby="continues-title" id="how-the-story-continues" className="mt-12 scroll-mt-6">
            <SectionTitle id="continues-title">How the story continues</SectionTitle>
            <h3 className="font-semibold text-ink">In the New Testament</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-ink marker:text-gold-ink">
              {era.leads.nt.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="mt-6 font-semibold text-ink">In Christian tradition</h3>
            <p className="mt-1 leading-relaxed text-ink-soft">
              Readings by the Church Fathers and later tradition, which see Christ foreshadowed in these stories. They are not
              stated in the passages themselves.
            </p>
            <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-ink marker:text-gold-ink">
              {era.leads.tradition.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="mt-6 font-semibold text-ink">In Jewish tradition</h3>
            <p className="mt-1 leading-relaxed text-ink-soft">These are Israel&apos;s Scriptures, and Jews read them within their own living tradition.</p>
            <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-ink marker:text-gold-ink">
              {era.leads.jewish.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {eraContinues[era.number] && (
              <>
                <h3 className="mt-6 mb-3 font-semibold text-ink">In the history of the Church</h3>
                <ul className="space-y-3">
                  {eraContinues[era.number].map((c) => (
                    <li key={c.href}>
                      <CardLink href={c.href} eyebrow={c.eyebrow} title={c.title} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section aria-labelledby="deeper-title" id="go-deeper" className="mt-12 scroll-mt-6">
            <SectionTitle id="deeper-title">Go deeper</SectionTitle>
            <h3 className="mb-3 font-semibold text-ink">Questions in Catholic Companion</h3>
            <ul className="space-y-3">
              {era.deeper.topics.map((t) => (
                <li key={t.href}>
                  <CardLink href={t.href} title={t.label} />
                </li>
              ))}
            </ul>
            <h3 className="mt-8 mb-3 font-semibold text-ink">Lessons in Advanced Catholic Studies</h3>
            <ul className="space-y-3">
              {lessons.map((l) => (
                <li key={l.lesson.slug}>
                  <CardLink href={lessonHref(l)} eyebrow={l.subject.title} title={l.lesson.title} />
                </li>
              ))}
            </ul>
            <h3 className="mt-8 mb-3 font-semibold text-ink">Sources and further reading</h3>
            <p className="-mt-1 mb-4 leading-relaxed text-ink-soft">
              Church documents, the Fathers, Jewish sources and scholarship, including secular scholarship. Recommending a
              resource is not an endorsement of everything in it.
            </p>
            {/* A7 Step 1: the full list in a disclosure; a link to #sources (or into it) opens it (OpenOnHash). */}
            <details id="sources" className="group scroll-mt-6 rounded-2xl border border-line bg-card">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 font-semibold text-accent hover:bg-tint">
                <span className="group-open:hidden">Show all {era.deeper.resources.length} sources</span>
                <span className="hidden group-open:inline">Hide the {era.deeper.resources.length} sources</span>
                {chevron}
              </summary>
              <div className="border-t border-line px-3 pt-4 pb-4 sm:px-4">
                <ResourceList resources={resourcesFor(era.deeper.resources)} />
              </div>
            </details>
          </section>

          <p className="mt-10 text-base leading-relaxed text-ink-soft">
            Draft. This era was prepared with AI-assisted research and has not yet been reviewed by qualified biblical scholars
            or theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the authority.
          </p>

          <nav aria-label="Eras" className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            {prev ? (
              <Link href={eraHref(prev)} className={`${navCard} hover:border-gold`}>
                <span className="text-base text-ink-soft">‹ Previous era</span>
                <span className="font-medium text-ink">{prev.title}</span>
              </Link>
            ) : (
              <Link href={SH_HREF} className={`${navCard} hover:border-gold`}>
                <span className="text-base text-ink-soft">‹ Overview</span>
                <span className="font-medium text-ink">All twelve eras</span>
              </Link>
            )}
            {next ? (
              <Link href={eraHref(next)} className={`${navCard} text-right hover:border-gold sm:col-start-2`}>
                <span className="text-base text-ink-soft">Next era ›</span>
                <span className="font-medium text-ink">{next.title}</span>
              </Link>
            ) : upcoming ? (
              <p className={`${navCard} border-dashed text-right sm:col-start-2`}>
                <span className="text-base text-ink-soft">Next era, in preparation</span>
                <span className="font-medium text-ink">{upcoming.title}</span>
              </p>
            ) : (
              // The last era (A6): no next era, so the way on is back to the overview.
              <Link href={SH_HREF} className={`${navCard} text-right hover:border-gold sm:col-start-2`}>
                <span className="text-base text-ink-soft">Overview ›</span>
                <span className="font-medium text-ink">All twelve eras</span>
              </Link>
            )}
          </nav>
          <OpenOnHash />
        </article>
      </div>
    </div>
  );
}
