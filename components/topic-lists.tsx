// Topic lists shared by Journey to Catholicism (/start) and Foundations of the Catholic Faith (/learn/foundations):
// numbered essential questions, and compact chips for "go deeper" lists. Server components; existing topics only.

import Link from "next/link";
import { topicsFor } from "@/content";

export const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3.5 text-base font-medium text-accent transition-colors hover:border-gold";

export function Chips({ slugs, more = [], labels = {} }: { slugs: string[]; more?: { href: string; label: string }[]; labels?: Record<string, string> }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {topicsFor(slugs).map((t) => (
        <li key={t.slug}>
          <Link href={`/topic/${t.slug}`} className={chip}>
            {labels[t.slug] ?? t.title}
          </Link>
        </li>
      ))}
      {more.map((m) => (
        <li key={m.href}>
          <Link href={m.href} className={`${chip} border-gold`}>
            {m.label} ›
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function NumberedTopics({ slugs }: { slugs: string[] }) {
  return (
    <ol className="grid gap-2 md:grid-cols-2">
      {topicsFor(slugs).map((topic, index) => (
        <li key={topic.slug}>
          <Link
            href={`/topic/${topic.slug}`}
            className="flex h-full min-h-14 items-center gap-3 rounded-xl border border-line bg-page px-4 py-3 transition-colors hover:border-gold"
          >
            <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full border border-gold text-base font-semibold text-gold-ink">
              {index + 1}
            </span>
            <span className="font-medium text-ink">{topic.question}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
