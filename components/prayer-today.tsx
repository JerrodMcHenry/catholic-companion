"use client";

// Prayer Companion's link to the day (DL3): which Marian antiphon is customary today (the Angelus, or the Regina
// Caeli in Easter Time, read from the liturgical calendar). F3C: today's Rosary on the Rosary page, from the one
// weekday rule shared with the homepage card and Today (lib/rosary.ts, Rosarium Virginis Mariae 38). Both are customs,
// never obligations. Uses the shared date and the one annual calendar file (components/today-card.tsx); nothing is stored.

import { GuidedRecording } from "@/components/cards";
import { useDay, useToday } from "@/components/today-card";
import { mysteriesAnchor, rosaryFor, type MysterySet } from "@/lib/rosary";
import type { Resource } from "@/content/types";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function PrayerToday({ show }: { show: "angelus" }) {
  const today = useToday();
  const { lookup } = useDay(show === "angelus" ? today : null);
  if (!today || lookup?.state !== "ok") return null;
  const box = "rounded-xl border border-line bg-tint px-4 py-3 text-ink";
  const easter = lookup.day.season === "easter";
  return (
    <p className={box}>
      {easter
        ? <>Today is in Easter Time, so the <a href="#prayer-regina-caeli" className="font-semibold text-accent underline">Regina Caeli</a> is customary in place of the Angelus.</>
        : <>Today the <a href="#prayer-angelus" className="font-semibold text-accent underline">Angelus</a> is customary; in Easter Time the Regina Caeli takes its place.</>}
    </p>
  );
}

export type RosarySet = { set: MysterySet; days: string; items: { title: string; ref: string; url?: string }[]; watch?: Resource; listen?: Resource };

/** Today's Rosary (F3C): the weekday's set, its five mysteries in order with their Scripture, the way to begin, and
 *  the set's guided recording. Before the date is known (or without JavaScript), the four sets are offered instead. */
export function RosaryToday({ sets }: { sets: RosarySet[] }) {
  const today = useToday();
  const r = today ? rosaryFor(today) : null;
  const s = r && sets.find((x) => x.set === r.set);
  if (!s || !r) {
    return (
      <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <p className="text-ink">Choose a set of mysteries:</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {sets.map((x) => <li key={x.set}><a href={`#${mysteriesAnchor(x.set)}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold">The {x.set} Mysteries</a></li>)}
        </ul>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <span className="mb-1 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase" aria-live="polite">Today is {r.weekday}</span>
        <h3 className="type-h3 text-ink">The {s.set} Mysteries</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-ink marker:font-semibold marker:text-accent">
          {s.items.map((m) => (
            <li key={m.title} className="pl-1">
              {m.title}
              <span className="block text-base text-ink-soft">
                {m.url ? <a href={m.url} {...ext} className="underline">{m.ref}<span className="sr-only"> (opens in a new tab)</span></a> : m.ref}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-base text-ink-soft">
          Traditionally prayed on {s.days} (Rosarium Virginis Mariae 38). This is a recommendation, not an obligation: any set may be prayed on any day.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="#how" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-accent-strong">
            Begin praying
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d="m9 6 6 6-6 6" /></svg>
          </a>
          <a href="#mysteries" className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold">Choose another set</a>
        </div>
      </div>
      {s.watch && <GuidedRecording watch={s.watch} listen={s.listen} label={`Pray the ${s.set} Mysteries with Bishop Barron`} />}
    </div>
  );
}
