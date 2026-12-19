import Link from "next/link";
import { getTopic, type LifeGroup } from "@/content";

// Faith Through Every Season of Life (F3C), shared by /life and /live since 2026-12-18: a circumstance group as a card,
// its first two questions as rows and the rest in a native disclosure, so every question stays on the page, in order,
// with no script. The full topic question is each link's title.

const line = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// One line icon per group (24×24, drawn in the accent colour like the rest of the site).
const icons: Record<string, React.ReactNode> = {
  purpose: <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />,
  emotions: <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />,
  fear: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v13M8.5 10.5h7M5 14a7 7 0 0 0 14 0" />
    </>
  ),
  grief: <path d="M12 2.5v4M10 4.5h4M7 21v-8.5a5 5 0 0 1 10 0V21M5 21h14" />,
  suffering: <path d="M12 3v18M7.5 8h9M8 21h8" />,
  family: (
    <>
      <circle cx="8" cy="7.5" r="2.5" />
      <circle cx="16" cy="7.5" r="2.5" />
      <path d="M3.5 19v-1.5a4.5 4.5 0 0 1 9 0V19M11.5 19v-1.5a4.5 4.5 0 0 1 9 0V19" />
    </>
  ),
  work: <path d="M4 8.5h16v10.5H4zM9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5M4 13h16" />,
  mercy: <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.7h3.7M12 9.5v5M9.5 12h5" />,
  virtue: <path d="M12 21v-9m0 0C12 8.5 9.5 6 5 6c0 4 2.7 6 7 6zm0 2c0-3.5 2.5-5.5 7-5.5 0 3.5-2.5 5.5-7 5.5zM7.5 21h9" />,
  rest: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
};

/** A group's questions as rows: the prompt, and a chevron. */
function Prompts({ prompts }: { prompts: LifeGroup["prompts"] }) {
  return (
    <ul className="mt-3 divide-y divide-line border-y border-line">
      {prompts.map((p) => (
        <li key={p.prompt}>
          <Link href={`/topic/${p.slug}`} title={getTopic(p.slug)!.question} className="flex min-h-12 items-center gap-3 py-2 text-ink transition-colors hover:text-accent">
            <span className="flex-1">{p.prompt}</span>
            <svg {...line} strokeWidth={2} className="size-5 shrink-0 text-gold-ink"><path d="m9 6 6 6-6 6" /></svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** One group: icon, title, description, the first two questions, and the rest under "n more questions". The heading id
 *  is `life-<id>`, the anchor these groups have always had on /life. */
export function LifeGroupCard({ group: g }: { group: LifeGroup }) {
  const [shown, rest] = [g.prompts.slice(0, 2), g.prompts.slice(2)];
  return (
    <section aria-labelledby={`life-${g.id}`} className="h-full rounded-2xl border border-line bg-card p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent">
          <svg {...line} className="size-6">{icons[g.id]}</svg>
        </span>
        <div className="min-w-0">
          <h2 id={`life-${g.id}`} className="type-h3 scroll-mt-6 text-ink">{g.title}</h2>
          <p className="mt-1 text-base leading-snug text-ink-soft">{g.description}</p>
        </div>
      </div>
      <Prompts prompts={shown} />
      {rest.length > 0 && (
        <details className="group mt-1">
          <summary className="flex min-h-11 cursor-pointer items-center gap-1.5 font-medium text-accent">
            <svg {...line} strokeWidth={2} className="size-5 transition-transform group-open:rotate-90"><path d="m9 6 6 6-6 6" /></svg>
            <span className="group-open:hidden">{rest.length} more {rest.length === 1 ? "question" : "questions"}</span>
            <span className="hidden group-open:inline">Fewer questions</span>
          </summary>
          <Prompts prompts={rest} />
        </details>
      )}
    </section>
  );
}
