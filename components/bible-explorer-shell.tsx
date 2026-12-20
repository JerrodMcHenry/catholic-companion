import type { ReactNode } from "react";
import Link from "next/link";
import { BackLink } from "@/components/cards";
import { SaveButton } from "@/components/save-button";
import { Disclosure } from "@/components/explorer-ui";
import { explorerModes, HOW_WE_GOT_HREF, HOW_WE_GOT_QUESTION, type ModeId } from "@/content/bible-explorer";

// The Bible Explorer's frame (content/bible-explorer.ts): the same heading, the five modes and How We Got the Bible on
// every mode's page, so switching mode is one tap and each mode has its own address. Each mode is introduced by the
// question it answers, and a newcomer is pointed to the Story of Salvation without being made to start there.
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
      <p className="mt-1 font-serif text-xl text-ink-soft sm:text-2xl">{current.question}</p>
      <nav aria-label="Bible Explorer modes" className="mt-4">
        {/* Where the modes do not fit on a line, a labelled control shows the current mode and opens them all, wrapped;
            wider, and without script, they are shown as before (mobile section navigation, 2026-12-20). */}
        <Disclosure
          wide="52"
          summary={
            <>
              <span className="min-w-0 flex-[1_1_auto]">
                <span className="block text-sm text-ink-soft">Bible Explorer<span className="sr-only">, current mode:</span></span>
                <span className="block font-semibold text-ink">{current.title}</span>
              </span>
              <span className="shrink-0">
                All {explorerModes.length + 1}
                <span className="sr-only"> ways to explore</span>
              </span>
            </>
          }
        >
          <ul className="flex flex-wrap gap-1.5 pb-1">
            {explorerModes.map((m) => {
              const on = m.id === mode;
              return (
                <li key={m.id} className="shrink-0">
                  <Link
                    href={m.href}
                    aria-current={on ? "page" : undefined}
                    className={`inline-flex min-h-11 max-w-full items-center rounded-full border px-4 py-1 text-left text-[0.95rem] ${on ? "border-accent bg-accent font-semibold text-on-accent" : "border-line bg-card text-ink hover:border-gold"}`}
                  >
                    {m.title}
                  </Link>
                </li>
              );
            })}
            <li className="shrink-0">
              <Link
                href={HOW_WE_GOT_HREF}
                className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-full border border-feature-line bg-feature px-4 py-1 text-left text-[0.95rem] text-ink hover:border-gold"
              >
                How We Got the Bible <span aria-hidden>→</span>
              </Link>
            </li>
          </ul>
        </Disclosure>
      </nav>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[0.95rem]">
        <p className="text-ink">
          {mode === "story" ? (
            <>
              <span className="font-semibold">New to the Bible?</span> This is the place to begin: the whole story, in twelve parts.
            </>
          ) : (
            <>
              <span className="font-semibold">New to the Bible?</span>{" "}
              <Link href={explorerModes[0].href} className="text-accent underline underline-offset-2 hover:decoration-2">
                Begin with the Story of Salvation
              </Link>
              , or explore here in any order.
            </>
          )}
        </p>
        <details className="group">
          <summary className="inline-flex min-h-11 cursor-pointer items-center gap-1 text-accent underline underline-offset-2">What each part answers</summary>
          <ul className="mt-1 mb-2 grid gap-x-6 gap-y-1 rounded-xl border border-line bg-card px-4 py-3 @min-[40rem]:grid-cols-2">
            {[...explorerModes.map((m) => ({ href: m.href, title: m.title, question: m.question })), { href: HOW_WE_GOT_HREF, title: "How We Got the Bible", question: HOW_WE_GOT_QUESTION }].map(
              (m) => (
                <li key={m.href}>
                  <Link href={m.href} className="inline-flex min-h-11 flex-col justify-center hover:underline">
                    <span className="font-semibold text-accent">{m.title}</span>
                    <span className="text-sm text-ink-soft">{m.question}</span>
                  </Link>
                </li>
              ),
            )}
          </ul>
        </details>
      </div>
      <div className="mt-4 max-w-[46rem] leading-relaxed text-ink sm:text-lg">{intro}</div>
      <div className="mt-6">{children}</div>
      <p className="mt-12 max-w-[46rem] text-base leading-relaxed text-ink-soft">
        Every explanation here comes from the guides it links to (Salvation History, the introductions to the books, the answers and Beliefs Through History), which were prepared with AI-assisted
        research and have not yet been reviewed by qualified biblical scholars or theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the authority.
      </p>
    </article>
  );
}
