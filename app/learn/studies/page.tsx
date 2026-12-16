import type { Metadata } from "next";
import Link from "next/link";
import { BackLink, CardLink, SectionTitle } from "@/components/cards";
import { studiesOrder, studiesParts, studiesSubjects } from "@/content/studies";
import { ArtHeader } from "@/components/artwork";

export const metadata: Metadata = {
  title: "Advanced Catholic Studies",
  description: "A free, self-paced guide to Catholic philosophy and theology, from college to graduate level.",
};

// Advanced Catholic Studies: the approved framework of 17 subjects in five parts (content/studies.ts). A subject links
// to its page only once its lessons are written and published; the rest are listed as "in preparation". Nothing
// unfinished is presented as complete.

export default function StudiesPage() {
  const position = new Map(studiesOrder.map((n, i) => [n, i + 1]));
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href="/learn" label="Learn the Faith" />
      <ArtHeader at={["page", "studies"]} className="mt-4">
        <h1 className="type-h1 text-ink">Advanced Catholic Studies</h1>
        <p className="mt-3 leading-relaxed text-ink-soft sm:text-lg">
          A structured guide to Catholic philosophy and theology, from introductory college level to graduate scholarship. Each
          lesson points you to the best primary sources, lectures and scholarship, with a complete free path and optional books
          and courses.
        </p>
      </ArtHeader>

      <div role="note" className="mt-6 rounded-2xl border border-feature-line bg-feature px-5 py-4 leading-relaxed text-ink">
        <p className="font-semibold">A curriculum awaiting review</p>
        <p className="mt-1">
          All seventeen subjects are now available as a first edition. Lessons were prepared with
          AI-assisted research and have not yet been reviewed by qualified scholars. New to the faith? Begin with{" "}
          <Link href="/learn/foundations" className="font-medium text-feature-ink underline underline-offset-2">Foundations of the Catholic Faith</Link>.
        </p>
      </div>

      <p className="mt-6 leading-relaxed text-ink-soft">
        Self-paced and free: no tests, assignments, grades, certificates or accounts. Completing it is not a degree or an academic
        qualification. Philosophy comes first, as in Catholic programs of study, but you may begin with any subject.
      </p>

      {studiesParts.map((part) => (
        <section key={part.id} aria-labelledby={`${part.id}-title`} className="mt-10">
          <SectionTitle id={`${part.id}-title`}>{part.title}</SectionTitle>
          <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">{part.description}</p>
          <ul className="space-y-3">
            {studiesSubjects
              .filter((x) => x.part === part.id)
              .map((x) => (
                <li key={x.slug}>
                  {x.status === "published" ? (
                    <CardLink
                      href={`/learn/studies/${x.slug}`}
                      eyebrow={`Subject ${x.number} · Suggested order ${position.get(x.number)} · ${x.modules!.length} modules, ${x.modules!.reduce((n, m) => n + m.lessons.length, 0)} lessons`}
                      title={x.title}
                      description={x.description}
                    />
                  ) : (
                    <div className="rounded-xl border border-dashed border-line px-4 py-3 sm:px-5">
                      <p className="text-[0.8125rem] font-semibold tracking-wide text-ink-soft uppercase">
                        Subject {x.number} · Suggested order {position.get(x.number)} · In preparation
                      </p>
                      <h3 className="mt-1 font-medium text-ink">{x.title}</h3>
                      <p className="mt-0.5 text-base leading-snug text-ink-soft">{x.description}</p>
                    </div>
                  )}
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
