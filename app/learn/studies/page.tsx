import type { Metadata } from "next";
import Link from "next/link";
import { BackLink, SectionTitle } from "@/components/cards";
import { studiesOrder, studiesParts, studiesSubjects } from "@/content/studies";

export const metadata: Metadata = {
  title: "Advanced Catholic Studies",
  description: "A free, self-paced guide to Catholic philosophy and theology, from college to graduate level. In preparation.",
};

// Advanced Catholic Studies: the approved framework of 17 subjects in five parts (content/studies.ts). In E1 every
// subject is "in preparation" and has no lesson pages yet; subjects appear as links only once published (E2–E6),
// after academic review. Nothing unfinished is presented as complete.

export default function StudiesPage() {
  const position = new Map(studiesOrder.map((n, i) => [n, i + 1]));
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href="/learn" label="Educational Paths" />
      <h1 className="type-h1 mt-4 text-ink">Advanced Catholic Studies</h1>
      <p className="mt-3 leading-relaxed text-ink-soft sm:text-lg">
        A structured guide to Catholic philosophy and theology, from introductory college level to graduate scholarship. Each
        lesson will point you to the best primary sources, lectures and scholarship, with a complete free path and optional books
        and courses.
      </p>

      <div role="note" className="mt-6 rounded-2xl border border-feature-line bg-feature px-5 py-4 leading-relaxed text-ink">
        <p className="font-semibold">In preparation</p>
        <p className="mt-1">
          The subjects below are being researched and will be published as each is completed and reviewed by qualified scholars.
          Until then, <Link href="/learn/foundations" className="font-medium text-feature-ink underline underline-offset-2">Foundations of the Catholic Faith</Link>{" "}
          is the place to start.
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
                <li key={x.slug} className="rounded-xl border border-line bg-card px-4 py-3 sm:px-5">
                  <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
                    Subject {x.number} · Suggested order {position.get(x.number)} · {x.status === "in-preparation" ? "In preparation" : "Available"}
                  </p>
                  <h3 className="mt-1 font-medium text-ink">{x.title}</h3>
                  <p className="mt-0.5 text-base leading-snug text-ink-soft">{x.description}</p>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
