"use client";

// The Rosary page's overview and guided prayer (Pray, 2026-12-18). One choice of mysteries for the whole page: today's
// set by default (lib/rosary.ts, Rosarium Virginis Mariae 38, a custom and never an obligation), or the set chosen on
// this visit. The overview offers three equal ways to pray it: step by step here, or with Bishop Barron's recording of
// that same set to watch or to listen to (the one resource registry, content/resources.ts, which Today also uses). The
// guided prayer shows one part at a time (the opening, each decade, the closing) with Previous and Next and direct
// links between the parts; the person prays at their own pace. Nothing is timed, advanced automatically, scored or
// kept: the choice and the place in the prayer last only while the page is open. The continuous text further down the
// page (RosaryDecades) follows the same choice. Without JavaScript the overview links to the four sets and the full text.

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ArtCaption, ArtImage } from "@/components/art-image";
import { useToday } from "@/components/today-card";
import { mysteriesAnchor, rosaryFor, type MysterySet } from "@/lib/rosary";
import type { RosarySet } from "@/components/prayer-today";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;
const icon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const pill = "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
const eyebrow = "block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase";
const ORDINAL = ["First", "Second", "Third", "Fourth", "Fifth"];

type Choice = { set: MysterySet | null; todays: MysterySet | null; weekday: string | null; choose: (s: MysterySet) => void };
const RosaryContext = createContext<Choice | null>(null);

/** The page's one choice of mysteries, shared by the overview, the guided prayer and the continuous decades. */
export function RosaryChoice({ children }: { children: React.ReactNode }) {
  const today = useToday();
  const r = today ? rosaryFor(today) : null;
  const [picked, choose] = useState<MysterySet | null>(null);
  return <RosaryContext.Provider value={{ set: picked ?? r?.set ?? null, todays: r?.set ?? null, weekday: r?.weekday ?? null, choose }}>{children}</RosaryContext.Provider>;
}
export const useRosaryChoice = () => useContext(RosaryContext);

export type PrayerWords = { title: string; text: string[] };
type Words = Record<"sign" | "creed" | "ourFather" | "hailMary" | "gloryBe" | "holyQueen", PrayerWords>;

function PrayerText({ p, label }: { p: PrayerWords; label?: string }) {
  return (
    <div>
      <p className="font-semibold text-ink">{label ?? p.title}</p>
      <div className="mt-1 space-y-2 text-[1.1875rem] leading-[1.75] text-ink">{p.text.map((line, i) => <p key={i}>{line}</p>)}</div>
    </div>
  );
}

/** The set buttons: today's is marked, the chosen one pressed. */
function SetChooser({ sets, c, id }: { sets: RosarySet[]; c: Choice; id: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-labelledby={id}>
      {sets.map((x) => {
        const on = x.set === c.set;
        return (
          <li key={x.set}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => c.choose(x.set)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 font-medium transition-colors ${on ? "border-accent bg-accent text-on-accent" : "border-line bg-page text-accent hover:border-gold"}`}
            >
              {x.set}{x.set === c.todays && <span className="ml-1.5 font-normal">(today)</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** The top of the Rosary page: the mysteries, and the ways to pray them. */
export function RosaryOverview({ sets, words, guideUrl }: { sets: RosarySet[]; words: Words; guideUrl?: string }) {
  const c = useRosaryChoice();
  const [guided, setGuided] = useState(false);
  const overviewHeading = useRef<HTMLHeadingElement>(null);
  const returning = useRef(false);
  useEffect(() => {
    if (!guided && returning.current) {
      returning.current = false;
      overviewHeading.current?.focus();
    }
  }, [guided]);
  const s = c && sets.find((x) => x.set === c.set);

  // Before the date is known (and without JavaScript): the four sets and the full text, all prerendered links.
  if (!c || !s) {
    return (
      <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <p className="text-ink">Choose a set of mysteries:</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {sets.map((x) => <li key={x.set}><a href={`#${mysteriesAnchor(x.set)}`} className={pill}>The {x.set} Mysteries</a></li>)}
        </ul>
        <p className="mt-4"><a href="#how" className="font-medium text-accent underline">Read the complete Rosary, step by step</a></p>
      </div>
    );
  }

  if (guided) {
    return <RosaryGuide set={s} words={words} guideUrl={guideUrl} onClose={() => { returning.current = true; setGuided(false); }} />;
  }

  const chosenToday = s.set === c.todays;
  return (
    <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
      {/* Today's recommendation and the set chosen on this visit are told apart. */}
      <p className={eyebrow} aria-live="polite">{chosenToday ? `Recommended for today, ${c.weekday}` : "Your choice"}</p>
      <h3 ref={overviewHeading} tabIndex={-1} className="type-h3 text-ink focus:outline-none" aria-live="polite">The {s.set} Mysteries</h3>
      {!chosenToday && c.weekday && c.todays && (
        <p className="mt-1 text-base text-ink-soft">Recommended for today, {c.weekday}: the {c.todays} Mysteries.</p>
      )}
      <div className="mt-3">
        <p id="overview-choose" className="sr-only">Choose the mysteries</p>
        <SetChooser sets={sets} c={c} id="overview-choose" />
      </div>
      <ol className="mt-4 space-y-2 text-ink">
        {s.items.map((m, i) => (
          <li key={m.title} className="flex items-center gap-3">
            {m.art ? (
              <span className="size-14 shrink-0 overflow-hidden rounded-lg border border-line">
                <ArtImage art={m.art} decorative sizes="3.5rem" className="aspect-square object-cover" />
              </span>
            ) : (
              <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-tint font-semibold text-accent">{i + 1}</span>
            )}
            <span>
              <span className="sr-only">{i + 1}. </span>
              {m.title}
              <span className="block text-base text-ink-soft">
                {m.url ? <a href={m.url} {...ext} className="underline">{m.ref}<NewTab /></a> : m.ref}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-base text-ink-soft">
        Traditionally prayed on {s.days} (Rosarium Virginis Mariae 38). This is a recommendation, not an obligation: any set may be prayed on any day.
      </p>

      {/* Three equal ways to pray this set: read, watch, listen. */}
      <ul className="mt-5 grid gap-2 sm:grid-cols-3">
        <li>
          <button type="button" onClick={() => setGuided(true)} className="flex min-h-14 w-full items-center gap-3 rounded-xl bg-accent px-4 py-2 text-left font-semibold text-on-accent transition-colors hover:bg-accent-strong">
            <svg {...icon} className="size-6 shrink-0"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" /></svg>
            <span>Begin praying<span className="block text-[0.9375rem] font-normal">Step by step, at your own pace</span></span>
          </button>
        </li>
        {s.watch && (
          <li>
            <a href={s.watch.url} {...ext} className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-line bg-page px-4 py-2 font-semibold text-accent transition-colors hover:border-gold">
              <svg {...icon} strokeWidth={1.8} className="size-6 shrink-0"><circle cx="12" cy="12" r="9" /><path d="m10 8.5 5.5 3.5-5.5 3.5z" /></svg>
              <span>Watch with {s.watch.presenter}<span className="block text-[0.9375rem] font-normal text-ink-soft">Video{s.watch.duration ? ` · ${s.watch.duration}` : ""} · {s.watch.source}</span></span>
              <span className="sr-only">: {s.watch.title} (opens in a new tab)</span>
            </a>
          </li>
        )}
        {s.listen && (
          <li>
            <a href={s.listen.url} {...ext} className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-line bg-page px-4 py-2 font-semibold text-accent transition-colors hover:border-gold">
              <svg {...icon} strokeWidth={1.8} className="size-6 shrink-0"><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zm16 0h-3v6h2a1 1 0 0 0 1-1z" /></svg>
              <span>Listen with {s.listen.presenter}<span className="block text-[0.9375rem] font-normal text-ink-soft">Audio{s.listen.duration ? ` · ${s.listen.duration}` : ""} · {s.listen.source}</span></span>
              <span className="sr-only">: {s.listen.title} (opens in a new tab)</span>
            </a>
          </li>
        )}
      </ul>
      {s.watch && (
        <p className="mt-2 text-[0.875rem] leading-snug text-ink-soft">
          The {s.set} Mysteries prayed by {s.watch.presenter}, published by {s.watch.source} (source verified; supplementary, content not yet reviewed).
        </p>
      )}
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
        <li><a href="#how" className="inline-flex min-h-11 items-center font-medium text-accent underline">Read the complete Rosary</a></li>
        <li><a href="#pray-along" className="inline-flex min-h-11 items-center font-medium text-accent underline">Pray along with another recording</a></li>
        <li><a href="#understanding" className="inline-flex min-h-11 items-center font-medium text-accent underline">Learn how to pray the Rosary</a></li>
      </ul>
    </div>
  );
}

type Part = { key: string; short: string; name: string };

/** The guided prayer: one part at a time, in order, with the chosen set's art, Scripture and recording. */
function RosaryGuide({ set: s, words: w, guideUrl, onClose }: { set: RosarySet; words: Words; guideUrl?: string; onClose: () => void }) {
  const parts: Part[] = [
    { key: "opening", short: "Opening", name: "Opening prayers" },
    ...s.items.map((m, i) => ({ key: `decade-${i + 1}`, short: String(i + 1), name: `${ORDINAL[i]} decade: ${m.title}` })),
    { key: "closing", short: "Closing", name: "Closing prayers" },
  ];
  const [at, setAt] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  // Opening the guide, or moving to another part: the part's heading takes focus and comes into view.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (moved.current) top.current?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    heading.current?.focus({ preventScroll: moved.current });
    moved.current = true;
  }, [at]);
  const go = (i: number) => setAt(Math.max(0, Math.min(parts.length - 1, i)));
  const decade = at >= 1 && at <= 5 ? s.items[at - 1] : null;

  return (
    <div ref={top} className="scroll-mt-6 rounded-2xl border border-line bg-card p-4 sm:p-6" role="region" aria-label={`Guided Rosary: the ${s.set} Mysteries`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:underline">
          <svg {...icon} className="size-5"><path d="m15 6-6 6 6 6" /></svg>
          Rosary overview
        </button>
        <span className="font-semibold text-ink">The {s.set} Mysteries</span>
      </div>

      {/* Every part, one tap away; the current one is marked. */}
      <nav aria-label="Parts of the Rosary" className="mt-3">
        <ol className="flex flex-wrap gap-1.5">
          {parts.map((p, i) => (
            <li key={p.key}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === at ? "step" : undefined}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3 font-medium transition-colors ${i === at ? "border-accent bg-accent text-on-accent" : "border-line bg-page text-accent hover:border-gold"}`}
              >
                <span aria-hidden="true">{p.short}</span>
                <span className="sr-only">{p.name}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-5 space-y-5">
        {at === 0 && (
          <>
            <h3 ref={heading} tabIndex={-1} className="type-h3 text-ink focus:outline-none">Opening prayers</h3>
            <p className="text-ink">Holding the crucifix, make the Sign of the Cross and pray the Apostles&apos; Creed. Then, on the beads that follow, pray the Our Father, three Hail Marys and the Glory Be.</p>
            <PrayerText p={w.sign} />
            <PrayerText p={w.creed} />
            <PrayerText p={w.ourFather} />
            <PrayerText p={w.hailMary} label={`${w.hailMary.title}, three times`} />
            <PrayerText p={w.gloryBe} />
          </>
        )}
        {decade && (
          <>
            <div>
              <span className={eyebrow}>{ORDINAL[at - 1]} decade of five · The {s.set} Mysteries</span>
              <h3 ref={heading} tabIndex={-1} className="type-h3 text-ink focus:outline-none" aria-live="polite">{decade.title}</h3>
              <p className="text-base text-ink-soft">
                {decade.url ? <a href={decade.url} {...ext} className="underline">{decade.ref}<NewTab /></a> : decade.ref}
              </p>
            </div>
            {decade.art && (
              <figure>
                <div className="flex justify-center overflow-hidden rounded-xl border border-line bg-tint">
                  <ArtImage art={decade.art} sizes="(min-width: 48rem) 30rem, 70vw" maxHeight={15} />
                </div>
                <ArtCaption art={decade.art} caption="short" />
              </figure>
            )}
            <p className="text-ink">Announce the mystery; you may read its Scripture. Then pray the Our Father, ten Hail Marys while thinking about the mystery, and the Glory Be.</p>
            <PrayerText p={w.ourFather} />
            <PrayerText p={w.hailMary} label={`${w.hailMary.title}, ten times`} />
            <PrayerText p={w.gloryBe} />
            <p className="text-base text-ink-soft">
              Optional: many add the short prayer associated with Fatima here. Its wording varies
              {guideUrl ? <>; the <a href={guideUrl} {...ext} className="underline">U.S. bishops&apos; guide<NewTab /></a> gives the form used in the United States</> : ""}.
            </p>
          </>
        )}
        {at === parts.length - 1 && (
          <>
            <h3 ref={heading} tabIndex={-1} className="type-h3 text-ink focus:outline-none">Closing prayers</h3>
            <p className="text-ink">After the fifth decade, pray the Hail, Holy Queen and end with the Sign of the Cross.</p>
            <PrayerText p={w.holyQueen} />
            <PrayerText p={w.sign} />
            <p className="text-base text-ink-soft">
              The customary closing prayers vary in wording
              {guideUrl ? <>; the <a href={guideUrl} {...ext} className="underline">U.S. bishops&apos; guide<NewTab /></a> gives the forms used in the United States</> : ""}.
            </p>
          </>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        {at > 0 ? (
          <button type="button" onClick={() => go(at - 1)} className={pill}>
            <svg {...icon} className="size-5"><path d="m15 6-6 6 6 6" /></svg>
            {at >= 2 ? "Previous mystery" : "Previous"}<span className="sr-only">: {parts[at - 1].name}</span>
          </button>
        ) : <span />}
        {at < parts.length - 1 ? (
          <button type="button" onClick={() => go(at + 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-accent-strong">
            {at === 0 ? "First mystery" : at < 5 ? "Next mystery" : "Closing prayers"}<span className="sr-only">: {parts[at + 1].name}</span>
            <svg {...icon} className="size-5"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        ) : (
          <button type="button" onClick={onClose} className={pill}>Back to the Rosary overview</button>
        )}
      </div>

      {(s.watch || s.listen) && (
        <p className="mt-4 text-base text-ink-soft">
          Pray these mysteries with {(s.watch ?? s.listen)!.presenter} ({(s.watch ?? s.listen)!.source}):{" "}
          {s.watch && <a href={s.watch.url} {...ext} className="font-medium text-accent underline">watch<span className="sr-only">: {s.watch.title}</span><NewTab /></a>}
          {s.watch && s.listen && " or "}
          {s.listen && <a href={s.listen.url} {...ext} className="font-medium text-accent underline">listen<span className="sr-only">: {s.listen.title}</span><NewTab /></a>}.
          {" "}The prayers&apos; sources are given with <a href="#how" className="underline">the complete Rosary</a>.
        </p>
      )}
    </div>
  );
}
