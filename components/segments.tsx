// Renders text whose references have been linked (see lib/citations.ts). Plain function, no hooks,
// so both server pages and the home page's client question cards can use it.

import type { Segment } from "@/lib/citations";

export function Segments({ segments }: { segments: Segment[] }) {
  return segments.map((s, i) =>
    s.href ? (
      <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/45 decoration-1 underline-offset-[3px] hover:decoration-accent">
        {s.text}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      s.text
    ),
  );
}
