"use client";

// Connected Faith Journeys (content/faith-journeys.ts): one belief at a time, from Scripture to Catholic life. As in
// Biblical Connections, a row of beliefs to choose from, the whole journey visible at a glance, and one panel for the
// chosen stage. The choice is kept in the address (#eucharist, #eucharist-living), so it can be shared, bookmarked
// and reached from the pages it links to.
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { BackToChooser, ext, Glyph, Hint, linkCls, NextSteps, Panel, reveal, useFade } from "@/components/explorer-ui";
import { ArtCaption, ArtImage } from "@/components/art-image";
import type { Artwork } from "@/content/art-types";

export type JourneyItem = {
  title: string;
  href: string;
  sub?: string; // A passage reference or a date.
  text?: string;
  kind?: string; // What kind of claim or connection this is.
  defined?: boolean;
  outside?: { url: string; label: string }; // The passage on the USCCB site, a Catechism paragraph.
};
export type StageView = {
  id: string;
  label: string;
  group: string;
  question: string;
  matters: string;
  glyph: string;
  count: string;
  items: JourneyItem[];
  note?: JourneyItem;
  more: { href: string; label: string }[];
};
export type JourneyView = { art?: Artwork; id: string; title: string; question: string; intro: string; missing: string[]; stages: StageView[]; next: { href: string; label: string; note: string; glyph: string }[] };

const SHOWN = 4; // Items shown before "Show more": enough to see what a stage holds, without a wall of text.

export function FaithJourneys({ journeys }: { journeys: JourneyView[] }) {
  const [at, setAt] = useState({ journey: journeys[0].id, stage: journeys[0].stages[0].id });
  const [all, setAll] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const key = journeys.map((j) => `${j.id}:${j.stages.map((s) => s.id).join(",")}`).join("|");
  useEffect(() => {
    // "#eucharist" opens a journey at its first stage; "#eucharist-living" opens one of its stages.
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      for (const part of key.split("|")) {
        const [id, stages] = part.split(":");
        const list = stages.split(",");
        if (h === id) return setAt({ journey: id, stage: list[0] });
        if (h.startsWith(`${id}-`) && list.includes(h.slice(id.length + 1))) return setAt({ journey: id, stage: h.slice(id.length + 1) });
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [key]);
  const j = journeys.find((x) => x.id === at.journey) ?? journeys[0];
  const s = j.stages.find((x) => x.id === at.stage) ?? j.stages[0];
  const i = j.stages.indexOf(s);
  const fade = useFade(`${j.id}-${s.id}`);
  const pick = (id: string, show = true) => {
    setAt({ journey: j.id, stage: id });
    setAll(false);
    history.replaceState(null, "", `#${j.id}-${id}`);
    if (show) reveal(panel.current);
  };
  const chooseJourney = (id: string) => {
    const x = journeys.find((y) => y.id === id)!;
    setAt({ journey: id, stage: x.stages[0].id });
    setAll(false);
    history.replaceState(null, "", `#${id}`);
  };
  const onKeys = (e: KeyboardEvent) => {
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: j.stages.length - 1 }[e.key];
    if (next === undefined || next < 0 || next >= j.stages.length) return;
    e.preventDefault();
    pick(j.stages[next].id, false);
    document.getElementById(`${j.id}-${j.stages[next].id}`)?.focus();
  };
  // The ways to live a belief are one line each, and the parish comes last: all are shown.
  const limit = s.id === "living" ? s.items.length : SHOWN;
  const shown = all ? s.items : s.items.slice(0, limit);
  const following = j.stages[i + 1];
  const steps = [
    ...(following ? [{ href: `#${j.id}-${following.id}`, label: `Next: ${following.label}`, note: following.question, glyph: following.glyph }] : []),
    ...j.next.filter((n) => (s.group === "Scripture" ? n.glyph === "book" : s.group === "History" ? n.glyph === "church" : s.group === "Teaching" ? n.glyph === "people" : n.glyph === "next")),
    ...(following ? [] : j.next.filter((n) => n.glyph !== "next").slice(0, 2)),
  ].slice(0, 3);
  return (
    <div>
      <p id="journey-choose" className="font-semibold text-ink">
        Choose a belief
      </p>
      {/* Every belief in sight, wrapping onto further lines (mobile section navigation, 2026-12-20). */}
      <div role="group" aria-labelledby="journey-choose" className="mt-1.5 flex flex-wrap gap-1.5 pb-2">
        {journeys.map((x) => {
          const on = x.id === j.id;
          return (
            <button
              key={x.id}
              id={x.id}
              type="button"
              aria-pressed={on}
              onClick={() => chooseJourney(x.id)}
              className={`inline-flex min-h-11 max-w-full scroll-mt-24 items-center rounded-full border px-4 py-1 text-left text-[0.95rem] transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent" : "border-line bg-card text-ink hover:border-accent"}`}
            >
              {x.title}
            </button>
          );
        })}
      </div>

      <section aria-labelledby="journey-title" className="mt-4 rounded-2xl border border-line bg-card px-3 py-4 sm:px-5">
        <div className="flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <h2 id="journey-title" className="font-serif text-2xl text-ink sm:text-3xl">
              {j.title}
            </h2>
            <p className="mt-1 text-lg text-ink">{j.question}</p>
            <p className="mt-1 text-ink-soft">{j.intro}</p>
          </div>
          {j.art && (
            <figure className="hidden w-32 shrink-0 sm:block lg:w-40">
              <div className="overflow-hidden rounded-xl border border-line">
                <ArtImage art={j.art} sizes="10rem" className="aspect-[4/5] object-cover" />
              </div>
              <ArtCaption art={j.art} caption="none" className="text-[0.75rem]" />
            </figure>
          )}
        </div>
        <Hint className="mt-3">Select a step to see what it shows. The journey runs from Scripture to everyday life; start anywhere.</Hint>
        <ol aria-label={`The journey of ${j.title}, step by step`} onKeyDown={onKeys} className="mt-3 grid gap-y-1 @min-[52rem]:grid-flow-col @min-[52rem]:auto-cols-fr @min-[52rem]:gap-x-1">
          {j.stages.map((x, n) => {
            const on = x.id === s.id;
            const firstOfGroup = n === 0 || j.stages[n - 1].group !== x.group;
            return (
              <li key={x.id} className="relative flex flex-col">
                <span className={`mb-1 hidden h-5 text-[0.7rem] font-semibold tracking-wide uppercase @min-[52rem]:block ${firstOfGroup ? "border-l-2 border-gold pl-1.5 text-gold-ink" : ""}`}>
                  {firstOfGroup ? x.group : ""}
                </span>
                {firstOfGroup && <span className="mt-2 mb-0.5 border-l-2 border-gold pl-1.5 text-[0.7rem] font-semibold tracking-wide text-gold-ink uppercase @min-[52rem]:hidden">{x.group}</span>}
                <div className="relative flex flex-1">
                  <span aria-hidden className={`absolute left-[1.6rem] w-1 bg-accent @min-[52rem]:hidden ${n === 0 ? "top-6" : "top-0"} ${n === j.stages.length - 1 ? "h-6" : "bottom-0"}`} />
                  <span
                    aria-hidden
                    className={`absolute top-[1.55rem] hidden h-1 bg-accent @min-[52rem]:block ${n === 0 ? "left-1/2" : "left-0"} ${n === j.stages.length - 1 ? "right-1/2" : "right-0"}`}
                  />
                  <button
                    id={`${j.id}-${x.id}`}
                    type="button"
                    aria-pressed={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => pick(x.id)}
                    className={`group relative flex w-full scroll-mt-24 items-center gap-3 rounded-xl py-1 pr-2 pl-1 text-left transition-colors @min-[52rem]:flex-col @min-[52rem]:gap-1 @min-[52rem]:px-1 @min-[52rem]:pb-2 @min-[52rem]:text-center ${on ? "bg-well" : "hover:bg-tint"}`}
                  >
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-full border-2 ${on ? "border-accent bg-accent text-on-accent ring-4 ring-gold" : "border-gold bg-card text-accent group-hover:border-accent"}`}
                    >
                      <Glyph name={x.glyph} className="size-6" />
                    </span>
                    <span className="min-w-0">
                      <span className={`block leading-tight text-ink ${on ? "font-semibold" : ""}`}>{x.label}</span>
                      <span className="block text-sm text-ink-soft">{x.count}</span>
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
        {j.missing.length > 0 && (
          <p className="mt-2 text-sm text-ink-soft">Not every step applies to every belief. This journey has no “{j.missing.join("” or “")}” step yet: the app does not hold enough to support one.</p>
        )}
      </section>

      <Panel panel={panel} label="The selected step" className={`mt-5 ${fade}`}>
        <BackToChooser id={`${j.id}-${s.id}`} label="Back to the journey" />
        <p className="text-sm font-semibold tracking-wide text-gold-ink uppercase">
          {j.title} · Step {i + 1} of {j.stages.length}
        </p>
        <h2 data-panel-title tabIndex={-1} className="type-h2 mt-0.5 flex items-center gap-2 text-ink outline-none">
          <Glyph name={s.glyph} className="size-7 shrink-0 text-accent" />
          {s.label}
        </h2>
        <p className="mt-2 font-serif text-xl text-ink">{s.question}</p>
        <p className="mt-2 leading-relaxed text-ink-soft">{s.matters}</p>
        {s.note && (
          <div className="mt-4 rounded-xl border-2 border-gold bg-tint px-4 py-3">
            <p className="font-semibold text-ink">
              <Link href={s.note.href} className={linkCls}>
                {s.note.title}
              </Link>
            </p>
            <p className="mt-1 leading-relaxed text-ink">{s.note.text}</p>
          </div>
        )}
        <ol className="mt-4 space-y-3">
          {shown.map((x) => (
            <li key={x.href + x.title} className="rounded-xl border border-line bg-page px-4 py-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {x.kind && (
                  <span className="inline-flex items-center rounded-md border border-accent bg-well px-1.5 py-0.5 text-[0.72rem] leading-4 font-semibold tracking-wide text-accent uppercase">
                    {x.kind}
                  </span>
                )}
                {x.defined && (
                  <span className="inline-flex items-center rounded-md border border-accent bg-accent px-1.5 py-0.5 text-[0.72rem] leading-4 font-semibold tracking-wide text-on-accent uppercase">
                    Defined as dogma
                  </span>
                )}
                {x.sub && <span className="text-sm text-ink-soft">{x.sub}</span>}
              </div>
              <p className="mt-1 font-semibold">
                <Link href={x.href} className={linkCls}>
                  {x.title}
                </Link>
              </p>
              {x.text && <p className="mt-1 leading-relaxed text-ink">{x.text}</p>}
              {x.outside && (
                <a href={x.outside.url} {...ext} className={`mt-1 inline-flex min-h-11 items-center text-[0.95rem] ${linkCls}`}>
                  {x.outside.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ol>
        {s.items.length > limit && (
          <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className={`mt-2 inline-flex min-h-11 items-center gap-1.5 font-semibold ${linkCls}`}>
            <span aria-hidden>{all ? "▾" : "▸"}</span> {all ? "Show fewer" : `Show all ${s.items.length}`}
          </button>
        )}
        {s.more.length > 0 && (
          <details className="mt-3 rounded-xl border border-line px-4 py-2">
            <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">Go deeper</summary>
            <ul className="mb-2 space-y-1">
              {s.more.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        )}
        {/* A step or journey on this page ("#eucharist-living") is opened here: a same-page link alone would change
            the address without telling the page. */}
        <div
          onClickCapture={(e) => {
            const href = (e.target as HTMLElement).closest("a")?.getAttribute("href");
            if (!href?.startsWith("#")) return;
            e.preventDefault();
            const id = href.slice(1);
            const x = journeys.find((y) => id === y.id || id.startsWith(`${y.id}-`));
            if (!x) return;
            const stage = id === x.id ? x.stages[0].id : id.slice(x.id.length + 1);
            setAt({ journey: x.id, stage });
            setAll(false);
            history.replaceState(null, "", href);
            reveal(panel.current);
            requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("[data-panel-title]")?.focus({ preventScroll: true }));
          }}
        >
          <NextSteps items={steps} />
        </div>
        <BackToChooser id={`${j.id}-${s.id}`} label="Back to the journey" always />
      </Panel>
    </div>
  );
}
