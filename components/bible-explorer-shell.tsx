import type { ReactNode } from "react";
import Link from "next/link";
import { BackLink } from "@/components/cards";
import { SaveButton } from "@/components/save-button";
import { explorerModes, HOW_WE_GOT_HREF, type ModeId } from "@/content/bible-explorer";

// The Bible Explorer's frame (content/bible-explorer.ts): the same heading, the five modes and How We Got the Bible on
// every mode's page, so switching mode is one tap and each mode has its own address.
export function ExplorerShell({ mode, intro, children }: { mode: ModeId; intro: ReactNode; children: ReactNode }) {
  const current = explorerModes.find((m) => m.id === mode)!;
  return (
    <article className="@container mx-auto max-w-[72rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href="/learn#the-bible-title" label="Learn" />
        <SaveButton kind="page" id={`bible-explorer-${mode}`} title={`${current.title} (Bible Explorer)`} />
      </div>
      <p className="mt-4 text-sm font-semibold tracking-wide text-gold-ink uppercase">Bible Explorer</p>
      <h1 className="type-h1 mt-1 text-ink">{current.title}</h1>
      <nav aria-label="Bible Explorer modes" className="mt-4">
        <ul className="flex gap-1.5 overflow-x-auto pb-1 @min-[52rem]:flex-wrap @min-[52rem]:overflow-visible">
          {explorerModes.map((m) => {
            const on = m.id === mode;
            return (
              <li key={m.id} className="shrink-0">
                <Link
                  href={m.href}
                  aria-current={on ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 text-[0.95rem] whitespace-nowrap ${on ? "border-accent bg-accent font-semibold text-on-accent" : "border-line bg-card text-ink hover:border-gold"}`}
                >
                  {m.title}
                </Link>
              </li>
            );
          })}
          <li className="shrink-0">
            <Link href={HOW_WE_GOT_HREF} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-feature-line bg-feature px-4 text-[0.95rem] whitespace-nowrap text-ink hover:border-gold">
              How We Got the Bible <span aria-hidden>→</span>
            </Link>
          </li>
        </ul>
      </nav>
      <div className="mt-4 max-w-[46rem] leading-relaxed text-ink sm:text-lg">{intro}</div>
      <div className="mt-6">{children}</div>
      <p className="mt-12 max-w-[46rem] text-base leading-relaxed text-ink-soft">
        Every explanation here comes from the guides it links to (Salvation History, the introductions to the books,
        the answers and Beliefs Through History), which were prepared with AI-assisted research and have not yet been
        reviewed by qualified biblical scholars or theologians. For the Church&apos;s teaching, the Catechism and the
        documents cited are the authority.
      </p>
    </article>
  );
}
