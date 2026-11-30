import type { Metadata } from "next";
import Link from "next/link";
import { BackLink, SectionTitle } from "@/components/cards";
import { Chips, NumberedTopics } from "@/components/topic-lists";
import { foundationsUnits } from "@/content/learning";

export const metadata: Metadata = {
  title: "Foundations of the Catholic Faith",
  description: "A guided path through the essentials of the Catholic faith, in ten short units, for anyone.",
};

// Foundations of the Catholic Faith: the beginner sequence (content/learning.ts), built entirely from existing
// topics. Unit anchors (#unit-1 …) are stable; old /start#stage-n links point here. No tracking or tests.

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function FoundationsPage() {
  return (
    <div className="measure mx-auto max-w-4xl">
      <BackLink href="/learn" label="Learn the Faith" />
      <h1 className="type-h1 mt-4 text-ink">Foundations of the Catholic Faith</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft sm:text-lg">
        What Catholics believe, how they worship, pray and live, in ten short units. For anyone: the curious, people of
        other faiths or none, Catholics returning or wanting a firmer foundation.
      </p>

      <section aria-labelledby="how-title" className="mt-6 rounded-2xl bg-tint px-5 py-5 leading-relaxed">
        <h2 id="how-title" className="font-semibold text-ink">
          Unit 0: How to use this path
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink-soft marker:text-gold-ink">
          <li>Go in order or start wherever you like. Each unit has a few essential questions; the rest is there when you want more.</li>
          <li>Common questions and objections are included in the units where they come up.</li>
          <li>“Read alongside” suggests the Catechism and a passage of Scripture for each unit.</li>
          <li>Learning is free and self-paced. There are no tests, no accounts, and nothing to sign up for. You don’t need to be considering becoming Catholic.</li>
        </ul>
      </section>

      <div className="mt-12">
        <SectionTitle id="units-title">The units</SectionTitle>
      </div>
      <nav aria-label="Units" className="-mt-1 mb-6">
        <ol className="flex flex-wrap gap-2">
          {foundationsUnits.map((u, i) => (
            <li key={u.id}>
              <a href={`#${u.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">
                {i + 1}. {u.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="space-y-4">
        {foundationsUnits.map((u, i) => (
          <section key={u.id} id={u.id} aria-labelledby={`${u.id}-title`} className="scroll-mt-6 rounded-2xl border border-line bg-card p-4 sm:p-5">
            <div className="flex items-start gap-4">
              <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-well text-lg font-bold text-accent">
                {i + 1}
              </span>
              <div>
                <h3 id={`${u.id}-title`} className="type-h3 text-ink">
                  <span className="sr-only">Unit {i + 1}: </span>
                  {u.title}
                </h3>
                <p className="mt-1 leading-relaxed text-ink-soft">{u.description}</p>
              </div>
            </div>
            <div className="mt-4">
              <NumberedTopics slugs={u.essential} />
            </div>
            {u.questions.length > 0 && (
              <div className="mt-4">
                <h4 className="mb-2 font-semibold text-ink">Questions people ask</h4>
                <Chips slugs={u.questions} />
              </div>
            )}
            {u.deeper.length + (u.next?.length ?? 0) > 0 && (
              <div className="mt-4">
                <h4 className="mb-2 font-semibold text-ink">{u.deeper.length ? "Go deeper" : "Where to go next"}</h4>
                <Chips slugs={u.deeper} more={u.next} />
              </div>
            )}
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              <span className="font-semibold text-ink">Read alongside: </span>
              {u.readAlongside.map((r, j) => (
                <span key={r.href}>
                  {j > 0 && " · "}
                  <a href={r.href} {...external} className="font-medium text-accent underline underline-offset-2">
                    {r.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </span>
              ))}
            </p>
          </section>
        ))}
      </div>

      <p className="mt-10 leading-relaxed text-ink-soft">
        Ready for more? <Link href="/learn/studies" className="font-medium text-accent underline underline-offset-2">Advanced Catholic Studies</Link> goes
        further into philosophy and theology. Thinking about becoming Catholic?{" "}
        <Link href="/start" className="font-medium text-accent underline underline-offset-2">Journey to Catholicism</Link> has the practical steps and the
        OCIA companion.
      </p>
    </div>
  );
}
