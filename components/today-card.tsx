"use client";

// The Daily Catholic Companion card on the homepage (DL2; "Today with Christ" until F3D), plus the two hooks the Today page shares with it:
// - useToday(): the device's local date. One store for the whole page: one timer to the next local midnight, and
//   a re-check whenever the page becomes visible or regains focus (after sleep, or after the device's time zone
//   changes). Nothing is stored or sent anywhere.
// - useDay(date): that date's calendar entry, from the one annual file it needs (lib/liturgical-day.ts caches it,
//   so the card and every part of the Today page share one request).
// The card (F3C) names the day and offers its four daily actions: the readings, morning prayer, today's Rosary
// mysteries and, only during a novena's traditional nine days, that novena. The full day lives on /today. Its links
// work before the calendar has loaded, and without JavaScript.

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { SEASON_LABEL, displayTitle, isSupported, localDateKey, longDate, lookupDay, loadYear, readingsUrl, READINGS_CALENDAR_URL, type CalendarYear, type Lookup } from "@/lib/liturgical-day";
import { rosaryFor } from "@/lib/rosary";
import { novenasOn, rangeLabel } from "@/lib/devotions";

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

/** The calendar year containing `iso`: undefined while loading, null when it is unavailable or unsupported. */
export function useYear(iso: string | null): CalendarYear | null | undefined {
  const y = iso ? Number(iso.slice(0, 4)) : null;
  const [state, setState] = useState<{ y: number; data: CalendarYear | null } | null>(null);
  useEffect(() => {
    if (!y) return;
    let live = true;
    loadYear(y).then((data) => live && setState({ y, data }), () => live && setState({ y, data: null }));
    return () => { live = false; };
  }, [y]);
  return state?.y === y ? state.data : undefined;
}

const icon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const glyphs = {
  readings: <path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6.5v13" />,
  morning: <path d="M12 4v2M5.6 7.6l1.4 1.4M18.4 7.6 17 9M3 15h2M19 15h2M7.5 15a4.5 4.5 0 0 1 9 0M3 19h18" />,
  rosary: (
    <>
      <circle cx="12" cy="8" r="5" strokeDasharray="1.5 2.2" />
      <path d="M12 13v3M10 18h4M12 16v5" />
    </>
  ),
  novena: <path d="M12 3c1.5 2 2.5 3.3 2.5 4.8a2.5 2.5 0 0 1-5 0C9.5 6.3 10.5 5 12 3zM9.5 11h5v10h-5zM7 21h10" />,
};

/** One of the card's daily actions: an icon, a title, a short line, and a chevron (or the new-tab mark). */
function Action({ href, title, detail, glyph, external }: { href: string; title: string; detail: React.ReactNode; glyph: React.ReactNode; external?: boolean }) {
  // Reflow (2026-12-12): when the row is too narrow for its decorative icon as well as its words (a narrow phone with
  // greatly enlarged text), the icon steps aside; the title, detail and arrow stay. A container query on the row itself.
  const cls = "@container flex h-full min-h-14 items-center gap-3 rounded-xl border border-line bg-page px-4 py-3 transition-colors hover:border-gold hover:bg-tint";
  const body = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent @max-[11rem]:hidden">
        <svg {...icon} className="size-6">{glyph}</svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-ink">{title}</span>
        <span className="block text-base leading-snug text-ink-soft">{detail}</span>
      </span>
      <svg {...icon} strokeWidth={2} className="size-5 shrink-0 text-gold-ink">
        {external ? <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /> : <path d="m9 6 6 6-6 6" />}
      </svg>
      {external && <NewTab />}
    </>
  );
  return external ? <a href={href} {...ext} className={cls}>{body}</a> : <Link href={href} className={cls}>{body}</Link>;
}

export function TodayCard() {
  const today = useToday();
  const { lookup } = useDay(today);
  const year = useYear(today);
  const day = lookup?.state === "ok" ? lookup.day : null;
  const regional = day?.regional;
  const rosary = today ? rosaryFor(today) : null;
  // A novena only during its traditional nine days, computed from the calendar (lib/devotions.ts); the day number
  // is the calendar's, never the reader's progress.
  const novena = today && year ? novenasOn(year, today)[0] : undefined;
  return (
    <section aria-labelledby="today-card-title" className="mx-auto max-w-3xl rounded-2xl border border-line bg-card p-5 text-left shadow-sm sm:p-6">
      <h2 id="today-card-title" className="type-h2 text-ink">Daily Catholic Companion</h2>
      <p className="mt-1 text-ink-soft" aria-live="polite">{today ? longDate(today) : "\u00a0"}</p>
      <div className="mt-2 min-h-[3.5rem]" aria-busy={!lookup}>
        {day ? (
          <>
            <p className="text-xl font-semibold text-ink">
              {regional
                ? `${displayTitle(regional.find((r) => r.region === "ascension-thursday")!.celebration.title).title} in five provinces; ${displayTitle(regional.find((r) => r.region === "ascension-sunday")!.celebration.title).title} elsewhere`
                : displayTitle(day.celebration.title).title}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-ink-soft"><Swatch color={day.celebration.colors[0]} />{SEASON_LABEL[day.season]}</p>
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
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        <li>
          <Action href={today && isSupported(today) ? readingsUrl(today) : READINGS_CALENDAR_URL} external glyph={glyphs.readings} title="Today’s Mass readings" detail="On the U.S. bishops’ site" />
        </li>
        <li><Action href="/prayer/morning" glyph={glyphs.morning} title="Morning prayer" detail="Offer the day to God" /></li>
        <li>
          <Action
            href="/prayer/rosary#today"
            glyph={glyphs.rosary}
            title="Today’s Rosary"
            detail={rosary ? `The ${rosary.set} Mysteries` : "The mysteries for each day"}
          />
        </li>
        {novena && (
          <li>
            <Action
              href={`/novenas-and-devotions#novena-${novena.id}`}
              glyph={glyphs.novena}
              title={`The ${novena.name}`}
              detail={`Day ${novena.day} of its nine days (${rangeLabel(novena.start, novena.end)})`}
            />
          </li>
        )}
      </ul>
      <Link href="/today" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-accent-strong">
        Open the Daily Catholic Companion
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d="m9 6 6 6-6 6" /></svg>
      </Link>
    </section>
  );
}
