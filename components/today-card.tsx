"use client";

// Today with Christ on the homepage (DL2), plus the two hooks the Today page shares with it:
// - useToday(): the device's local date. One store for the whole page: one timer to the next local midnight, and
//   a re-check whenever the page becomes visible or regains focus (after sleep, or after the device's time zone
//   changes). Nothing is stored or sent anywhere.
// - useDay(date): that date's calendar entry, from the one annual file it needs (lib/liturgical-day.ts caches it,
//   so the card and every part of the Today page share one request).
// The card is deliberately small: the full day lives on /today. Its links work before the calendar has loaded,
// and without JavaScript.

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { SEASON_LABEL, displayTitle, isSupported, localDateKey, longDate, lookupDay, readingsUrl, READINGS_CALENDAR_URL, type Lookup } from "@/lib/liturgical-day";

// Kept here rather than imported, so the homepage loads none of the calendar page's display code.
const SWATCH: Record<string, string> = { white: "#ffffff", red: "#b3261e", green: "#2e7d32", violet: "#6a3d9a", rose: "#e7a1b7", black: "#1d1d1f" };
const Swatch = ({ color }: { color: string }) => <span aria-hidden="true" className="inline-block size-4 shrink-0 rounded-full border border-line" style={{ background: SWATCH[color] ?? "transparent" }} />;
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

let current: string | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();
function refresh() {
  const now = localDateKey();
  if (now !== current) { current = now; listeners.forEach((l) => l()); }
  clearTimeout(timer);
  const d = new Date();
  timer = setTimeout(refresh, new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 1).getTime() - d.getTime());
}
const onVisible = () => { if (document.visibilityState === "visible") refresh(); };
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", refresh);
    queueMicrotask(refresh);
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) { clearTimeout(timer); document.removeEventListener("visibilitychange", onVisible); window.removeEventListener("focus", refresh); }
  };
}
/** The device's local date, or null before the page has started in the browser (never the server's date). */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, () => current, () => null);
}

/** The calendar entry for a date. A response for an older date is ignored if the date has changed meanwhile. */
export function useDay(date: string | null): { lookup: Lookup | null; retry: () => void } {
  const [state, setState] = useState<{ date: string; lookup: Lookup } | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!date) return;
    let live = true;
    lookupDay(date).then((lookup) => { if (live) setState({ date, lookup }); });
    return () => { live = false; };
  }, [date, attempt]);
  return { lookup: state && state.date === date ? state.lookup : null, retry: () => setAttempt((a) => a + 1) };
}

const pill = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";

export function TodayCard() {
  const today = useToday();
  const { lookup } = useDay(today);
  const day = lookup?.state === "ok" ? lookup.day : null;
  const regional = day?.regional;
  const cycle = day ? `Sunday readings Year ${day.sundayCycle}${day.weekdayCycle ? `, weekday Year ${day.weekdayCycle}` : ""}` : null;
  return (
    <section aria-labelledby="today-card-title" className="mx-auto max-w-3xl rounded-2xl border border-line bg-card p-5 text-left shadow-sm sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="today-card-title" className="type-h2 text-ink">Today with Christ</h2>
        <p className="text-ink-soft" aria-live="polite">{today ? longDate(today) : " "}</p>
      </div>
      <div className="mt-3 min-h-[4.5rem]" aria-busy={!lookup}>
        {day ? (
          <>
            <p className="text-xl font-semibold text-ink">
              {regional
                ? `${displayTitle(regional.find((r) => r.region === "ascension-thursday")!.celebration.title).title} in five provinces; ${displayTitle(regional.find((r) => r.region === "ascension-sunday")!.celebration.title).title} elsewhere`
                : displayTitle(day.celebration.title).title}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-soft">
              <span className="inline-flex items-center gap-1.5"><Swatch color={day.celebration.colors[0]} />{SEASON_LABEL[day.season]}</span>
              <span>{cycle}</span>
            </p>
            {day.status === "provisional" && <p className="mt-1 text-base text-ink-soft">Provisional: calculated, not yet confirmed by the official U.S. calendar.</p>}
          </>
        ) : lookup?.state === "unsupported" ? (
          <p className="text-ink">The calendar covers 2025 to 2031. Today&apos;s readings are on the USCCB site.</p>
        ) : lookup?.state === "unavailable" ? (
          <p className="text-ink">Today&apos;s calendar could not be loaded. The readings are always on the USCCB site.</p>
        ) : (
          <p className="text-ink-soft">{today ? "Loading today’s celebration…" : "Each day’s celebration, readings and prayer."}</p>
        )}
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        <li>
          <a href={today && isSupported(today) ? readingsUrl(today) : READINGS_CALENDAR_URL} {...ext} className={pill}>
            Today&apos;s Mass readings<NewTab />
          </a>
        </li>
        <li><Link href="/prayer/morning" className={pill}>Morning prayer</Link></li>
        <li><Link href="/liturgical-calendar" className={pill}>Liturgical calendar</Link></li>
      </ul>
      <Link href="/today" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-accent-strong">
        Open Today with Christ
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d="m9 6 6 6-6 6" /></svg>
      </Link>
    </section>
  );
}
