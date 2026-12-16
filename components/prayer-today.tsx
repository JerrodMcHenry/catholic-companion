"use client";

// Prayer Companion's link to the day (DL3): which Marian antiphon is customary today (the Angelus, or the Regina
// Caeli in Easter Time, read from the liturgical calendar). F3C: today's Rosary on the Rosary page, from the one
// weekday rule shared with the homepage card and Today (lib/rosary.ts, Rosarium Virginis Mariae 38). Both are customs,
// never obligations. Uses the shared date and the one annual calendar file (components/today-card.tsx); nothing is stored.

import { useState } from "react";
import { ArtCaption, ArtImage } from "@/components/art-image";
import { GuidedRecording } from "@/components/cards";
import { useDay, useToday } from "@/components/today-card";
import { mysteriesAnchor, rosaryFor, type MysterySet } from "@/lib/rosary";
import type { Resource } from "@/content/types";
import type { Artwork } from "@/content/art-types";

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

export type RosarySet = { set: MysterySet; days: string; items: { title: string; ref: string; url?: string; art?: Artwork }[]; watch?: Resource; listen?: Resource };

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
        <ol className="mt-3 space-y-2 text-ink">
          {s.items.map((m, i) => (
            <li key={m.title} className="flex items-center gap-3">
              {m.art ? (
                <span className="size-14 shrink-0 overflow-hidden rounded-lg border border-line">
                  <ArtImage art={{ ...m.art, alt: "" }} sizes="3.5rem" className="aspect-square object-cover" />
                </span>
              ) : (
                <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-tint font-semibold text-accent">{i + 1}</span>
              )}
              <span>
                <span className="sr-only">{i + 1}. </span>
                {m.title}
                <span className="block text-base text-ink-soft">
                  {m.url ? <a href={m.url} {...ext} className="underline">{m.ref}<span className="sr-only"> (opens in a new tab)</span></a> : m.ref}
                </span>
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
          <a href="#decades" className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold">Choose another set</a>
        </div>
      </div>
      {s.watch && <GuidedRecording watch={s.watch} listen={s.listen} label={`Pray the ${s.set} Mysteries with Bishop Barron`} />}
    </div>
  );
}

const ORDINAL = ["First", "Second", "Third", "Fourth", "Fifth"];
type Words = { id: string; title: string; text: string[] }[];

/** The guided Rosary's five decades (NE2, owner-approved): the chosen set's mysteries in order, each with its Scripture
 *  and the decade's prayers written out, so someone praying on a phone reads straight down: no panels to open, no
 *  scrolling back. Today's set is chosen at first (the shared weekday rule); any set may be chosen. Bishop Barron's
 *  guided recording for the chosen set sits above the decades; the other pray-along recording opens the steps. Nothing is counted, tracked or stored: the choice lasts only while the page is open. */
export function RosaryDecades({ sets, words }: { sets: RosarySet[]; words: Words }) {
  const today = useToday();
  const todays = today ? rosaryFor(today).set : null;
  // The set chosen on this visit, otherwise today's (known once the date is).
  const [picked, setChosen] = useState<MysterySet | null>(null);
  const chosen = picked ?? todays;
  const s = sets.find((x) => x.set === chosen);
  const [ourFather, hailMary, gloryBe] = words;
  const chip = "inline-flex min-h-11 items-center rounded-full border px-4 font-medium transition-colors";
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-line bg-card p-4 sm:p-5">
        <p className="font-semibold text-ink" id="decades-choose">The mysteries</p>
        <ul className="mt-2 flex flex-wrap gap-2" aria-labelledby="decades-choose">
          {sets.map((x) => (
            <li key={x.set}>
              <button
                type="button"
                aria-pressed={x.set === chosen}
                onClick={() => setChosen(x.set)}
                className={`${chip} ${x.set === chosen ? "border-accent bg-accent text-on-accent" : "border-line bg-page text-accent hover:border-gold"}`}
              >
                {x.set}{x.set === todays && <span className="ml-1.5 font-normal">(today)</span>}
              </button>
            </li>
          ))}
        </ul>
        {!s && <p className="mt-3 text-base text-ink-soft">Choose a set to see each decade with its mystery. All four sets are also listed below.</p>}
      </div>
      {s && (
        <>
          {s.watch && <GuidedRecording watch={s.watch} listen={s.listen} label={`Pray the ${s.set} Mysteries with Bishop Barron`} />}
          <h3 className="type-h3 text-ink" aria-live="polite">The {s.set} Mysteries</h3>
          <ol className="space-y-4">
            {s.items.map((m, i) => (
              <li key={m.title}>
                <section aria-labelledby={`decade-${i + 1}`} className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6">
                  <div>
                    <span className="block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">{ORDINAL[i]} decade</span>
                    <h4 id={`decade-${i + 1}`} className="type-h3 text-ink">{m.title}</h4>
                    <p className="text-base text-ink-soft">
                      {m.url ? <a href={m.url} {...ext} className="underline">{m.ref}<span className="sr-only"> (opens in a new tab)</span></a> : m.ref}
                    </p>
                  </div>
                  {m.art && (
                    <figure>
                      <div className="flex justify-center overflow-hidden rounded-xl border border-line bg-tint">
                        <ArtImage art={m.art} sizes="(min-width: 48rem) 40rem, 100vw" maxHeight={22} />
                      </div>
                      <ArtCaption art={m.art} caption="short" />
                    </figure>
                  )}
                  {[[ourFather, ourFather.title], [hailMary, `${hailMary.title}, ten times`], [gloryBe, gloryBe.title]].map(([w, label]) => {
                    const p = w as Words[number];
                    return (
                      <div key={p.id}>
                        <p className="font-semibold text-ink">{label as string}</p>
                        <div className="mt-1 space-y-2 text-[1.1875rem] leading-[1.75] text-ink">{p.text.map((line, k) => <p key={k}>{line}</p>)}</div>
                      </div>
                    );
                  })}
                </section>
              </li>
            ))}
          </ol>
          <p className="text-base text-ink-soft">The texts and their sources are given in full in the opening steps above.</p>
        </>
      )}
    </div>
  );
}
