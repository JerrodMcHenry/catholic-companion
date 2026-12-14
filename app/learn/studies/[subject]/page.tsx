import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, CardLink, SectionTitle } from "@/components/cards";
import { publishedSubjects, studiesParts } from "@/content/studies";
import { subjectIntroductions } from "@/content/connections";
import { levelLabel } from "@/content/types";

export const dynamicParams = false; // Subjects still in preparation have no page.

export function generateStaticParams() {
  return publishedSubjects.map((x) => ({ subject: x.slug }));
}

const find = (slug: string) => publishedSubjects.find((x) => x.slug === slug);

export async function generateMetadata({ params }: PageProps<"/learn/studies/[subject]">): Promise<Metadata> {
  const subject = find((await params).subject);
  return { title: subject && `${subject.title} · Advanced Catholic Studies`, description: subject?.description };
}

// One subject of Advanced Catholic Studies: its overview, then its modules and lessons in order.
export default async function SubjectPage({ params }: PageProps<"/learn/studies/[subject]">) {
  const subject = find((await params).subject);
  if (!subject) notFound();
  const part = studiesParts.find((p) => p.id === subject.part)!;
  const modules = subject.modules ?? [];
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href="/learn/studies" label="Advanced Catholic Studies" />
      <p className="mt-4 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
        Subject {subject.number} · {part.title}
      </p>
      <h1 className="type-h1 mt-1 text-ink">{subject.title}</h1>
      <p className="mt-3 leading-relaxed text-ink-soft sm:text-lg">{subject.overview}</p>
      {subject.prerequisites && (
        <p className="mt-3 leading-relaxed text-ink-soft">
          <span className="font-semibold text-ink">Helpful first: </span>
          {subject.prerequisites}
        </p>
      )}

      {subjectIntroductions[subject.slug] && (
        <div className="mt-6">
          <h2 className="mb-3 font-semibold text-ink">New to this subject? Begin with</h2>
          <ul className="space-y-3">
            {subjectIntroductions[subject.slug].map((c) => (
              <li key={c.href}>
                <CardLink href={c.href} eyebrow={c.eyebrow} title={c.title} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {subject.slug === "sacred-scripture" && (
        <div className="mt-6">
          <CardLink href="/bible-study" eyebrow="Put it into practice" title="Liturgical Bible Study" description="Study the readings of each Sunday, Years A, B and C, with commentary, the Fathers and the Catechism." />
        </div>
      )}

      <nav aria-label="Modules" className="mt-6">
        <ol className="flex flex-wrap gap-2">
          {modules.map((m, i) => (
            <li key={m.id}>
              <a href={`#${m.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">
                {i + 1}. {m.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {modules.map((m, i) => (
        <section key={m.id} id={m.id} aria-labelledby={`${m.id}-title`} className="mt-10 scroll-mt-6">
          <SectionTitle id={`${m.id}-title`}>
            <span className="sr-only">Module {i + 1}: </span>
            {m.title}
          </SectionTitle>
          <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">
            <span className="font-medium text-ink">{levelLabel[m.level]}.</span> {m.description}
          </p>
          <ol className="space-y-3">
            {m.lessons.map((l, j) => (
              <li key={l.slug}>
                <CardLink
                  href={`/learn/studies/${subject.slug}/${l.slug}`}
                  eyebrow={`Lesson ${i + 1}.${j + 1} · ${levelLabel[l.level]}`}
                  title={l.title}
                />
              </li>
            ))}
          </ol>
        </section>
      ))}

      <p className="mt-12 rounded-2xl bg-tint px-5 py-4 leading-relaxed text-ink-soft">
        Self-paced and free: follow the order above or open any lesson. There are no tests, grades or certificates, and
        completing a subject is not an academic qualification.
      </p>
    </div>
  );
}
