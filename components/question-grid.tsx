"use client";

// Life's Greatest Questions on the home page: a grid of question cards. Choosing one opens its answer in a
// panel that spans the full row beneath the chosen card. The panel follows its card in the page order (so
// keyboard and screen-reader users reach it next), and grid-flow-dense lets the remaining cards of that row
// fill in above it, so the grid keeps its shape at every column count.

import Link from "next/link";
import { useState } from "react";
import { MediaList } from "@/components/cards";
import { Segments } from "@/components/segments";
import type { Resource } from "@/content/types";
import type { Segment } from "@/lib/citations";

export type Ref = { label: string; url: string };
export type Question = {
  id: string;
  question: string;
  answer: Segment[][]; // Paragraphs, with references already linked (lib/citations.ts).
  scripture: Ref[];
  catechism: Ref[];
  deeper: { href: string; title: string }[];
  watch: Resource[]; // Recordings from the shared registry, in reading order; shown as on topic pages.
};

const line = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const heart = "M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z";

const icons: Record<string, React.ReactNode> = {
  god: <path d={heart} />,
  purpose: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  jesus: <path d="M12 3v18M7 8h10" />,
  suffering: (
    <>
      <path d={heart} />
      <path d="m12.6 7.6-1.8 3.6 2.6 1.4-1.6 3.4" />
    </>
  ),
  saved: <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zm0 15A1.5 1.5 0 0 0 6.5 21H19M12 6.5v7M9.5 9h5" />,
  death: <path d="M3 17h18M6.5 17a5.5 5.5 0 0 1 11 0M12 5v3M5.6 9.6l1.5 1.5M18.4 9.6l-1.5 1.5M8 21h8" />,
  closer: <path d="M12 21v-9m0 0C12 8.5 9.5 6 5 6c0 4 2.7 6 7 6zm0 2c0-3.5 2.5-5.5 7-5.5 0 3.5-2.5 5.5-7 5.5zM7.5 21h9" />,
  truth: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z" />,
};

const refLink = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3 text-base text-accent hover:border-gold";
const label = "text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase";

function Refs({ title, refs, prefix = "" }: { title: string; refs: Ref[]; prefix?: string }) {
  return (
    <div className="mt-4">
      <h4 className={label}>{title}</h4>
      <ul className="mt-2 flex flex-wrap gap-2">
        {refs.map((r) => (
          <li key={r.label}>
            <a href={r.url} target="_blank" rel="noopener noreferrer" className={refLink}>
              {prefix}
              {r.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function QuestionGrid({ questions }: { questions: Question[] }) {
  const [open, setOpen] = useState<string | null>(null);

  const close = (id: string) => {
    setOpen(null);
    document.getElementById(`q-${id}`)?.focus(); // Return focus to the card that opened the answer.
  };

  return (
    <div
      className="grid grid-flow-row-dense grid-cols-1 gap-3 min-[340px]:grid-cols-2 md:grid-cols-4"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) close(open);
      }}
    >
      {questions.map((q) => {
        const expanded = open === q.id;
        return [
          <button
            key={q.id}
            id={`q-${q.id}`}
            type="button"
            aria-expanded={expanded}
            aria-controls={`a-${q.id}`}
            onClick={() => setOpen(expanded ? null : q.id)}
            className="group flex min-h-16 items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 text-left transition-colors hover:border-gold hover:bg-tint aria-expanded:border-accent aria-expanded:bg-tint aria-expanded:ring-1 aria-expanded:ring-accent min-[340px]:flex-col min-[340px]:justify-between min-[340px]:px-3 min-[340px]:py-4 min-[340px]:text-center sm:px-4"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-well text-accent md:size-12">
              <svg {...line} className="size-6 md:size-7">
                {icons[q.id]}
              </svg>
            </span>
            <span className="flex-1 leading-snug font-semibold text-ink min-[340px]:flex min-[340px]:items-center min-[340px]:justify-center sm:text-lg">{q.question}</span>
            <svg {...line} strokeWidth={2} className="size-5 shrink-0 text-gold-ink transition-transform group-aria-expanded:rotate-180">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>,
          // Every answer is in the page; closed ones are hidden (display: none), which also takes them out of the grid.
          <section
              key={`${q.id}-answer`}
              id={`a-${q.id}`}
              hidden={!expanded}
              aria-labelledby={`h-${q.id}`}
              className="col-span-full rounded-2xl border border-accent bg-card px-5 pt-4 pb-5 sm:px-7 sm:pt-5 sm:pb-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 id={`h-${q.id}`} className="pt-2 text-2xl leading-tight font-semibold tracking-[-0.01em] text-balance text-ink">
                  {q.question}
                </h3>
                <button
                  type="button"
                  onClick={() => close(q.id)}
                  className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-accent hover:bg-tint"
                >
                  <span className="sr-only">Close answer</span>
                  <svg {...line} strokeWidth={2} className="size-5">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <div className="max-w-3xl">
              {q.answer.map((p, i) => (
                <p key={i} className="mt-3 text-lg leading-[1.7] text-ink">
                  <Segments segments={p} />
                </p>
              ))}
              <Refs title="In Scripture" refs={q.scripture} />
              <Refs title="Catechism" refs={q.catechism} prefix="CCC " />
              {q.watch.length > 0 && (
                <div className="mt-4">
                  <h4 className={label}>Watch &amp; Learn</h4>
                  <div className="mt-2">
                    <MediaList resources={q.watch} compact />
                  </div>
                </div>
              )}
              <h4 className={`mt-4 ${label}`}>Go deeper</h4>
              <ul className="mt-1 space-y-1">
                {q.deeper.map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} className="inline-flex min-h-11 items-center font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent">
                      {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
              </div>
            </section>,
        ];
      })}
    </div>
  );
}
