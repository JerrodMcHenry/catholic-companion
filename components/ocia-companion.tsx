// The OCIA Companion (F3D): seven learning areas, each a disclosure, holding its subjects. A subject shows what you
// will learn, one place to start, a video alternative and its common questions; Scripture and Church history,
// living the faith and going deeper are one tap further, in "More on this subject". Server component; every link
// is an existing page or registry resource (content/ocia.ts, checked by scripts/checks/learning.mjs).

import Link from "next/link";
import { CardLink, MediaList } from "@/components/cards";
import { chip } from "@/components/topic-lists";
import { getTopic, resourcesFor } from "@/content";
import { ociaAreas, type OciaLink, type OciaSubject } from "@/content/ocia";

const label = "mb-1.5 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const chevron = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-90">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

function Links({ links }: { links: OciaLink[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => <li key={l.href}><Link href={l.href} className={chip}>{l.label}</Link></li>)}
    </ul>
  );
}
const topicLinks = (slugs: string[] = []) => slugs.map((s) => ({ href: `/topic/${s}`, label: getTopic(s)!.title }));

function Subject({ s }: { s: OciaSubject }) {
  const start = getTopic(s.start)!;
  const [video] = s.watch ? resourcesFor([s.watch]) : [];
  const refs = { scripture: (start.teaching.scripture ?? []).slice(0, 3), catechism: (start.teaching.catechism ?? []).slice(0, 3) };
  const hasMore = (s.foundations?.length ?? 0) > 0 || refs.scripture.length > 0 || refs.catechism.length > 0 || (s.live?.length ?? 0) > 0 || (s.deeper?.length ?? 0) > 0;
  return (
    <article id={`ocia-${s.id}`} aria-labelledby={`ocia-${s.id}-title`} className="scroll-mt-6 space-y-3 border-t border-line pt-5 first:border-t-0 first:pt-0">
      <div>
        <h4 id={`ocia-${s.id}-title`} className="text-lg font-semibold text-ink">{s.title}</h4>
        <p className="mt-0.5 text-ink-soft">{s.learn}</p>
        {s.applies && <p className="mt-1.5 text-base text-ink"><span className="font-semibold">Who this concerns: </span>{s.applies}</p>}
      </div>
      <CardLink href={`/topic/${s.start}`} eyebrow="Start here" title={start.question} />
      {video && <MediaList resources={[video]} compact />}
      {s.questions && s.questions.length > 0 && (
        <div>
          <span className={label}>Common questions and objections</span>
          <ul className="space-y-1">
            {s.questions.map((q) => (
              <li key={q}><Link href={`/topic/${q}`} className="inline-flex min-h-11 items-center font-medium text-accent underline decoration-accent/45 underline-offset-4 hover:decoration-accent">{getTopic(q)!.question}</Link></li>
            ))}
          </ul>
        </div>
      )}
      {s.note && <p className="rounded-xl bg-tint px-4 py-3 text-base text-ink">{s.note}</p>}
      {hasMore && (
        <details className="group rounded-xl border border-line bg-page">
          <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-3 py-2 font-medium text-accent">{chevron}More on this subject</summary>
          <div className="space-y-4 px-3 pb-4">
            {((s.foundations?.length ?? 0) > 0 || refs.scripture.length > 0 || refs.catechism.length > 0) && (
              <div>
                <span className={label}>Scripture and Church history</span>
                {s.foundations && <Links links={topicLinks(s.foundations)} />}
                {(refs.scripture.length > 0 || refs.catechism.length > 0) && (
                  <p className="mt-2 text-base text-ink-soft">
                    {refs.scripture.length > 0 && <>Scripture: {refs.scripture.map((r, i) => <span key={r.passage}>{i > 0 && ", "}<a href={r.url} {...ext} className="underline">{r.passage}<span className="sr-only"> (opens in a new tab)</span></a></span>)}. </>}
                    {refs.catechism.length > 0 && <>Catechism: {refs.catechism.map((r, i) => <span key={r.paragraphs}>{i > 0 && ", "}<a href={r.url} {...ext} className="underline">{r.paragraphs}<span className="sr-only"> (opens in a new tab)</span></a></span>)}.</>}
                  </p>
                )}
              </div>
            )}
            {s.live && <div><span className={label}>Living the faith</span><Links links={s.live} /></div>}
            {s.deeper && <div><span className={label}>Go deeper</span><Links links={s.deeper} /></div>}
          </div>
        </details>
      )}
    </article>
  );
}

export function OciaCompanion() {
  return (
    <div className="space-y-3">
      {ociaAreas.map((a) => (
        <details key={a.id} id={`ocia-area-${a.id}`} className="group scroll-mt-6 rounded-2xl border border-line bg-card">
          <summary className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl p-4 hover:bg-tint sm:p-5">
            <span className="min-w-0 flex-1">
              <h3 className="type-h3 text-ink">{a.title}</h3>
              <span className="block text-base text-ink-soft">{a.subjects.map((s) => s.title).join(" · ")}</span>
            </span>
            {chevron}
          </summary>
          <div className="space-y-5 px-4 pb-5 sm:px-5">
            {a.subjects.map((s) => <Subject key={s.id} s={s} />)}
          </div>
        </details>
      ))}
    </div>
  );
}
