import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink, CardLink, SectionTitle, TopicList } from "@/components/cards";
import { LessonResources } from "@/components/lesson-resources";
import { SaveButton } from "@/components/save-button";
import { resourcesFor, topicsFor } from "@/content";
import { findLesson, lessonSequence, type LessonRole } from "@/content/studies";
import { learnPagesForLesson } from "@/content/connections";
import { levelLabel } from "@/content/types";

export const dynamicParams = false; // Only written, published lessons have pages.

export function generateStaticParams() {
  return lessonSequence.map(({ subject, lesson }) => ({ subject: subject.slug, lesson: lesson.slug }));
}

const find = async (params: PageProps<"/learn/studies/[subject]/[lesson]">["params"]) => {
  const { subject, lesson } = await params;
  const found = findLesson(lesson);
  return found && found.subject.slug === subject ? found : undefined;
};

export async function generateMetadata({ params }: PageProps<"/learn/studies/[subject]/[lesson]">): Promise<Metadata> {
  const found = await find(params);
  return { title: found && `${found.lesson.title} · Advanced Catholic Studies`, description: found?.lesson.intro };
}

// The approved progression: an accessible start, academic explanation, the primary source, then optional study.
const steps: { roles: LessonRole[]; id: string; title: string; note?: string }[] = [
  { roles: ["start"], id: "start", title: "Start here" },
  { roles: ["core"], id: "understand", title: "Understand it more deeply" },
  { roles: ["primary"], id: "sources", title: "Read the primary sources" },
  { roles: ["further"], id: "further", title: "Going further (optional)", note: "Free supplementary reading, listening and scholarship. Choose what interests you." },
  { roles: ["book", "course"], id: "books", title: "Optional books and courses", note: "Never required. Borrow from a library where you can; your library can often obtain books it does not own." },
];

const pill = "inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold";

export default async function LessonPage({ params }: PageProps<"/learn/studies/[subject]/[lesson]">) {
  const found = await find(params);
  if (!found) notFound();
  const { subject, module, lesson } = found;
  const index = lessonSequence.findIndex((l) => l.lesson.slug === lesson.slug);
  const previous = lessonSequence[index - 1];
  const next = lessonSequence[index + 1];
  const present = steps
    .map((s) => ({ ...s, items: lesson.resources.filter((r) => s.roles.includes(r.role)) }))
    .filter((s) => s.items.length > 0);
  const checked = resourcesFor(lesson.resources.map((r) => r.id))
    .map((r) => r.verified)
    .filter(Boolean)
    .sort()
    .at(-1);
  const href = (l: (typeof lessonSequence)[number]) => `/learn/studies/${l.subject.slug}/${l.lesson.slug}`;

  const usedBy = learnPagesForLesson(`/learn/studies/${subject.slug}/${lesson.slug}`);
  return (
    <article className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href={`/learn/studies/${subject.slug}#${module.id}`} label={subject.title} />
        <SaveButton kind="lesson" id={lesson.slug} title={lesson.title} />
      </div>
      <p className="mt-4 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
        {module.title} · <span>Level: {levelLabel[lesson.level]}</span>
      </p>
      <h1 className="type-h1 mt-1 text-ink">{lesson.title}</h1>
      <p className="mt-3 leading-relaxed text-ink sm:text-lg">{lesson.intro}</p>
      {lesson.contentNote && (
        <p role="note" className="mt-4 rounded-xl border border-line bg-tint px-4 py-3 text-base leading-relaxed text-ink">
          <span className="font-semibold">Content note: </span>
          {lesson.contentNote}
        </p>
      )}
      {lesson.pastoralNote && (
        <p role="note" className="mt-4 rounded-xl border border-line bg-tint px-4 py-3 text-base leading-relaxed text-ink">
          <span className="font-semibold">Pastoral note: </span>
          {lesson.pastoralNote}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <section aria-labelledby="why-title" className="rounded-2xl border border-line bg-card p-5">
          <h2 id="why-title" className="font-semibold text-ink">Why it matters</h2>
          <p className="mt-1.5 leading-relaxed text-ink-soft">{lesson.why}</p>
        </section>
        <section aria-labelledby="outcomes-title" className="rounded-2xl border border-line bg-card p-5">
          <h2 id="outcomes-title" className="font-semibold text-ink">You will understand</h2>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed text-ink-soft marker:text-gold-ink">
            {lesson.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      </div>

      {lesson.terms && (
        <section aria-labelledby="terms-title" className="mt-4 rounded-2xl bg-tint px-5 py-4">
          <h2 id="terms-title" className="font-semibold text-ink">Key terms</h2>
          <dl className="mt-2 space-y-2 leading-relaxed">
            {lesson.terms.map((t) => (
              <div key={t.term}>
                <dt className="inline font-semibold text-ink">{t.term}: </dt>
                <dd className="inline text-ink-soft">{t.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {lesson.teaching && (
        <section aria-labelledby="teaching-title" className="mt-4 rounded-2xl border border-feature-line bg-feature px-5 py-4">
          <h2 id="teaching-title" className="font-semibold text-ink">Church teaching and open questions</h2>
          <p className="mt-1.5 leading-relaxed text-ink">{lesson.teaching}</p>
        </section>
      )}

      <nav aria-label="Suggested order" className="mt-8">
        <h2 className="mb-2 font-semibold text-ink">Suggested order</h2>
        <ol className="flex flex-wrap gap-2">
          {present.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={pill}>
                {i + 1}. {s.title}
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-base text-ink-soft">Where a step offers another format (“Or instead”), choose one; you do not need both.</p>
      </nav>

      {present.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-10 scroll-mt-6">
          <SectionTitle id={`${s.id}-title`}>{s.title}</SectionTitle>
          {s.note && <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">{s.note}</p>}
          <LessonResources items={s.items} />
        </section>
      ))}

      {usedBy.length > 0 && (
        <section aria-labelledby="used-by-title" className="mt-10">
          <SectionTitle id="used-by-title">Where this lesson fits in Learn</SectionTitle>
          <ul className="space-y-3">
            {usedBy.map((c) => (
              <li key={c.href}>
                <CardLink href={c.href} eyebrow={c.eyebrow} title={c.title} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {lesson.related && (
        <section aria-labelledby="related-title" className="mt-10">
          <SectionTitle id="related-title">Related questions in Catholic Companion</SectionTitle>
          <TopicList topics={topicsFor(lesson.related)} />
        </section>
      )}

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Links, authors and access were checked{checked ? ` on ${new Date(checked + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}` : ""}. This
        lesson was prepared with AI-assisted research and has not yet been reviewed by qualified scholars. Recommending a
        resource is not an endorsement of everything in it.
      </p>

      <nav aria-label="Lessons" className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {previous ? (
          <Link href={href(previous)} className="flex min-h-14 flex-col justify-center rounded-xl border border-line bg-card px-4 py-3 hover:border-gold">
            <span className="text-base text-ink-soft">‹ Previous lesson</span>
            <span className="font-medium text-ink">{previous.lesson.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={href(next)} className="flex min-h-14 flex-col justify-center rounded-xl border border-line bg-card px-4 py-3 text-right hover:border-gold sm:col-start-2">
            <span className="text-base text-ink-soft">Next lesson ›</span>
            <span className="font-medium text-ink">{next.lesson.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
