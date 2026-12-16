// Defend the Faith (2026-12-14): the pieces shared by the Defend landing page and its subject pages. They only arrange
// what the topics already hold: the objection lists, and a topic's short answer with its key Scripture and early
// witnesses, for use in a conversation. The full answer stays on the topic page.

import Link from "next/link";
import { cite, getTopic, getTradition, objectionHref, type CommonArgument, type Resource, type Topic } from "@/content";
import { mediaLine } from "@/content/types";
import { MediaList } from "@/components/cards";
import { SaveButton } from "@/components/save-button";
import { Segments } from "@/components/segments";

const chevron = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-gold-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

/** Objections as people put them, each to the topic that answers it. */
// Each objection links to its answer: the objection itself on the topic page where one is named (it opens there).
export function ObjectionList({ items }: { items: CommonArgument[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item.claim}>
          <Link href={objectionHref(item)} className="group flex min-h-12 items-center gap-3 py-2.5 transition-colors">
            <span className="flex-1">
              <span className="block leading-snug font-medium text-ink group-hover:text-accent">&ldquo;{item.claim}&rdquo;</span>
              <span className="mt-0.5 block text-base leading-snug text-ink-soft">Answered in: {getTopic(item.slug)!.question}</span>
            </span>
            {chevron}
          </Link>
        </li>
      ))}
    </ul>
  );
}

const externalLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent";

/** A topic's short answer, with up to three Scripture passages (those with a note on their context first) and the
 *  early Christian witnesses it cites, and the way into the full answer and its objections. */
export function QuickAnswer({ topic, headingLevel = 3 }: { topic: Topic; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as const;
  const passages = [...(topic.teaching.scripture ?? [])].sort((a, b) => Number(Boolean(b.note)) - Number(Boolean(a.note))).slice(0, 3);
  const fathers = topic.debate?.fathers ?? [];
  const objections = topic.debate?.perspectives.reduce((n, p) => n + p.arguments.length, 0) ?? 0;
  return (
    <article className="rounded-2xl border border-line bg-card px-4 py-4 sm:px-5">
      <H className="text-lg leading-snug font-semibold">
        <Link href={`/topic/${topic.slug}`} className="text-ink hover:text-accent hover:underline">
          {topic.question}
        </Link>
      </H>
      <p className="mt-2 leading-relaxed text-ink">
        <Segments segments={cite(topic.summary)} />
      </p>
      {passages.length > 0 && (
        <div className="mt-3">
          <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Key Scripture</p>
          <ul className="mt-1 space-y-1.5">
            {passages.map((s) => (
              <li key={s.passage} className="text-base leading-snug">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center ${externalLink}`}>
                  {s.passage}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {s.note && <span className="block text-ink-soft">{s.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {fathers.length > 0 && (
        <p className="mt-3 text-base leading-snug text-ink-soft">
          <span className="font-semibold text-ink">Early Church: </span>
          {fathers.map((f) => f.name).join("; ")}
        </p>
      )}
      <ul className="mt-3 flex flex-wrap gap-2">
        <li>
          <Link href={`/topic/${topic.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-accent bg-page px-3.5 font-semibold text-accent hover:bg-tint">
            Full answer
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
          </Link>
        </li>
        {objections > 0 && (
          <li>
            <Link href={`/topic/${topic.slug}#objections`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3.5 font-medium text-accent hover:border-gold">
              {objections} objections and responses
            </Link>
          </li>
        )}
      </ul>
    </article>
  );
}

/** Recordings as one compact row each: the title, who presents it and how long it runs, and the review label (how
 *  much of it has been reviewed), with its Save button. For lists of several groups on one page. */
export function RecordingRows({ resources }: { resources: Resource[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {resources.map((r) => (
        <li key={r.id} className="flex items-start gap-2 py-2">
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="group min-h-11 min-w-0 flex-1 py-1">
            <span className="block leading-snug font-medium text-ink group-hover:text-accent group-hover:underline">{r.title}</span>
            <span className="mt-0.5 block text-base leading-snug text-ink-soft">
              {[r.presenter ?? r.source, r.duration, mediaLine(r)].filter(Boolean).join(" · ")}
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <SaveButton kind="resource" id={r.id} title={r.title} compact />
        </li>
      ))}
    </ul>
  );
}

/** The first sentence of a response, for a short preview (not after "St.", "ch." and the like). */
export function firstSentence(text: string, min = 0): string {
  const one = firstSentenceOnly(text);
  if (one.length >= min || one.length === text.length) return one;
  return `${one} ${firstSentence(text.slice(one.length).trimStart(), min - one.length)}`;
}

function firstSentenceOnly(text: string) {
  const end = /[.?!](?=\s+[“"(A-Z])/g;
  for (let m = end.exec(text); m; m = end.exec(text)) {
    if (/\b(St|ch|cf|Dr|vol|art|nos?|e\.g|i\.e)$/i.test(text.slice(Math.max(0, m.index - 4), m.index))) continue;
    return text.slice(0, m.index + 1);
  }
  return text;
}

/** Every objection answered on the given topic pages (2026-12-15), grouped by page, each linking to the objection
 *  itself, with who raises it and whether it has a further exchange. */
export function ObjectionsByTopic({ topics }: { topics: Topic[] }) {
  return (
    <div className="space-y-5">
      {topics.map((t) => {
        const args = t.debate!.perspectives.flatMap((p) => p.arguments.map((a) => ({ a, tradition: getTradition(p.tradition)!.name })));
        return (
          <div key={t.slug}>
            <p className="leading-snug font-semibold text-ink">
              <Link href={`/topic/${t.slug}#objections`} className="hover:text-accent hover:underline">
                {t.question}
              </Link>{" "}
              <span className="font-normal text-ink-soft">({args.length})</span>
            </p>
            <ul className="mt-1.5 divide-y divide-line border-y border-line">
              {args.map(({ a, tradition }) => (
                <li key={a.id}>
                  <Link href={`/topic/${t.slug}#objection-${a.id}`} className="group flex min-h-11 items-center gap-3 py-2">
                    <span className="flex-1 leading-snug">
                      <span className="text-ink group-hover:text-accent">&ldquo;{a.claim}&rdquo;</span>
                      <span className="mt-0.5 block text-[0.9375rem] text-ink-soft">
                        {tradition}
                        {a.reply ? " · with a further exchange" : ""}
                      </span>
                    </span>
                    {chevron}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}


/** Recordings as cards in a grid (2026-12-15): the shared media card (components/cards). */
export function MediaCards({ resources }: { resources: Resource[] }) {
  return <MediaList resources={resources} grid />;
}
