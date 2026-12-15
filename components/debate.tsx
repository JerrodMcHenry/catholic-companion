// The common objections section of a topic page. Kept apart from the topic page only
// so that page stays short; it is rendered there and nowhere else.

import Link from "next/link";
import { getTradition, resourcesFor, type Authority, type Debate, type Topic } from "@/content";

// Plain-language labels, so readers can tell Church teaching from apologetic reasoning.
const authorityLabel: Record<Authority, string> = {
  dogma: "Church dogma (infallibly taught)",
  doctrine: "Church teaching",
  "theological-opinion": "Theological opinion",
  "pastoral-reflection": "Pastoral reflection drawn from Church teaching",
  "apologetic-argument": "Apologetic argument, not official teaching",
};

function AuthorityNote({ authority }: { authority: Authority }) {
  return <p className="mt-3 text-[0.9375rem] font-medium text-gold-ink">{authorityLabel[authority]}</p>;
}

const externalLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent";

const chevron = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

// Shown after the Catholic answer and closed by default, so readers meet what Catholics
// believe first and open the objections only if they want them.
export function DebateSections({ debate }: { debate: Debate }) {
  return (
    <section aria-labelledby="objections" className="mt-12">
      <details className="group rounded-2xl border border-line bg-card">
        <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4">
          <span id="objections" className="type-h3 text-ink">
            Common objections and Catholic responses
          </span>
          {chevron}
        </summary>
        <div className="space-y-8 border-t border-line px-5 pt-5 pb-6">
          <div>
            <h3 className="font-medium text-accent">What Catholics believe</h3>
            <p className="mt-2 leading-relaxed">{debate.catholicPosition.summary}</p>
            <AuthorityNote authority={debate.catholicPosition.authority} />
          </div>
          {debate.perspectives.map((p) => {
            const tradition = getTradition(p.tradition)!;
            return (
              <div key={p.tradition}>
                <h3 className="-my-1 text-lg font-semibold text-ink">
                  <Link href={`/apologetics/${tradition.slug}`} className="inline-flex min-h-11 items-center text-accent hover:underline">
                    {tradition.name}
                  </Link>
                </h3>
                <p className="mt-2 leading-relaxed">{p.position}</p>
                {p.variations && <p className="mt-3 leading-relaxed text-ink-soft">{p.variations}</p>}
                <ul className="mt-4 space-y-3">
                  {p.arguments.map((a) => (
                    <li key={a.claim}>
                      <details className="group/arg rounded-2xl border border-line">
                        <summary className="flex min-h-14 cursor-pointer list-none items-start gap-4 rounded-2xl px-5 py-4">
                          <span className="flex-1 leading-snug">{a.claim}</span>
                          <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-gold-ink transition-transform group-open/arg:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </summary>
                        <div className="border-t border-line px-5 pt-4 pb-5">
                          <h4 className="font-medium text-accent">Catholic response</h4>
                          <p className="mt-2 leading-relaxed">{a.response}</p>
                          <AuthorityNote authority={a.authority} />
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
                <h4 className="mt-4 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">In their own words</h4>
                <ul className="mt-1 space-y-1">
                  {resourcesFor(p.sources).map((r) => (
                    <li key={r.id}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center py-1.5 leading-snug ${externalLink}`}>
                        {r.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </details>
    </section>
  );
}

// Early Church witnesses, shown in "Scripture and Church teaching".
export function Fathers({ fathers }: { fathers: NonNullable<Debate["fathers"]> }) {
  return (
    <div>
      <h3 id="from-the-fathers" className="mb-3 scroll-mt-6 font-medium text-ink">From the early Church</h3>
      <ul className="space-y-3">
        {fathers.map((f) => (
          <li key={f.url} className="rounded-2xl border border-line px-5 py-4">
            <p className="font-medium">{f.name}</p>
            <a href={f.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center text-base ${externalLink}`}>
              {f.work}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="text-base leading-snug text-ink-soft">{f.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// A tradition page's objections (2026-12-14): for each question on which this tradition (or one within it) holds a
// view, that view in its holders' terms, its objections to Catholic teaching, and the Catholic responses, grouped by
// subject. The same perspectives the topic pages show, gathered in one place; the full answer stays on the topic page.
export function TraditionObjections({ groups, family }: { groups: { title: string; topics: Topic[] }[]; family: string[] }) {
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.title}>
          {groups.length > 1 && <h3 className="type-h3 mb-2 text-ink">{g.title}</h3>}
          <ul className="space-y-2">
            {g.topics.map((t) => (
              <li key={t.slug}>
                <details className="group rounded-2xl border border-line bg-card">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 hover:bg-tint sm:px-5">
                    <span className="font-semibold leading-snug text-ink">{t.question}</span>
                    {chevron}
                  </summary>
                  <div className="space-y-5 border-t border-line px-4 pt-4 pb-5 sm:px-5">
                    {t.debate!.perspectives.filter((p) => family.includes(p.tradition)).map((p) => (
                      <div key={p.tradition}>
                        {family.length > 1 && <p className="font-medium text-accent">{getTradition(p.tradition)!.name}</p>}
                        <h4 className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Their view</h4>
                        <p className="mt-1 leading-relaxed">{p.position}</p>
                        {p.variations && <p className="mt-2 leading-relaxed text-ink-soft">{p.variations}</p>}
                        <ul className="mt-4 space-y-4">
                          {p.arguments.map((a) => (
                            <li key={a.claim} className="border-l-2 border-gold pl-4">
                              <p className="font-medium leading-snug text-ink">{a.claim}</p>
                              <h5 className="mt-2 font-medium text-accent">Catholic response</h5>
                              <p className="mt-1 leading-relaxed">{a.response}</p>
                              <AuthorityNote authority={a.authority} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href={`/topic/${t.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-accent bg-page px-3.5 font-semibold text-accent hover:bg-tint">
                      Full answer, with Scripture and the early Church
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
                    </Link>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
