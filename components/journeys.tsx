"use client";

// Seasonal Spiritual Journeys (DL8): the browser islands. "Now" on the hub shows today's journey from the calendar,
// with guidance for today or the coming Sunday; each journey panel opens when it is current or linked; Today shows
// one line. They read the calendar files Today already loads (useDay, loadYear) and lib/journeys.ts. Nothing is
// stored or sent.

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { targetSunday } from "@/lib/bible-study";
import { JOURNEY_TITLES, journeyFor, momentFor, type JourneyId, type MomentKey } from "@/lib/journeys";
import { NOTES, READINGS_CALENDAR_URL, SEASON_LABEL, displayTitle, loadYear, longDate, type CalendarDay, type CalendarYear } from "@/lib/liturgical-day";
import { NewTab, StatusNotice, ext, obligationLine, penanceLine } from "@/components/liturgical-day-parts";
import { useDay, useToday } from "@/components/today-card";
import { regionalTitle } from "@/lib/saint-of-the-day";

const HUB = "/spiritual-journeys";
const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
type Link_ = { href: string; label: string };
export type MomentData = MomentKey & { title: string; text: string; links: Link_[] };

function useYear(iso: string | null) {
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

/** Today's journey, once the calendar has loaded: null while loading or when the year is not supported. */
function useCurrentJourney(): { state: "loading" } | { state: "none"; reason: "unsupported" | "unavailable"; retry: () => void } | { state: "ok"; id: JourneyId; day: CalendarDay; year: CalendarYear | null } {
  const today = useToday();
  const { lookup, retry } = useDay(today);
  const year = useYear(today);
  if (!lookup || year === undefined) return { state: "loading" };
  if (lookup.state !== "ok") return { state: "none", reason: lookup.state, retry };
  return { state: "ok", id: journeyFor(lookup.day, year), day: lookup.day, year };
}

function MomentView({ label, m }: { label: string; m: MomentData }) {
  return (
    <div className="rounded-xl border border-feature-line bg-feature p-4">
      <p className="text-base font-semibold text-ink-soft">{label}</p>
      <p className="mt-1 font-semibold text-ink">{m.title}</p>
      <p className="mt-1 text-ink">{m.text}</p>
      {m.links.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-2">
          {m.links.map((l) => <li key={l.href}><Link href={l.href} className={chip}>{l.label}</Link></li>)}
        </ul>
      )}
    </div>
  );
}

/** The hub's "Now": the current journey, today's celebration and obligations from the calendar, and guidance for
 *  today or the coming Sunday. */
export function JourneyNow({ moments }: { moments: Record<JourneyId, MomentData[]> }) {
  const current = useCurrentJourney();
  const today = useToday();
  const sunday = today ? targetSunday(today) : null;
  const sundayLookup = useDay(sunday && sunday !== today ? sunday : null).lookup;
  const sundayYear = useYear(sunday && sunday !== today ? sunday : null);
  if (current.state === "loading") return <p role="status" className="text-ink-soft">Finding today in the Church&apos;s year…</p>;
  if (current.state === "none") {
    return (
      <div className="space-y-3 rounded-2xl border border-line bg-card p-4 text-ink">
        <p>
          {current.reason === "unsupported"
            ? "The liturgical calendar here covers 2025 to 2031, so today's journey cannot be chosen. Every journey is below."
            : "Today's calendar is temporarily unavailable. Every journey is below."}
        </p>
        <p>The day&apos;s celebration is always on the <a href={READINGS_CALENDAR_URL} {...ext} className="text-accent underline">USCCB readings calendar<NewTab /></a>.</p>
        {current.reason === "unavailable" && <button type="button" onClick={current.retry} className={chip}>Try again</button>}
      </div>
    );
  }
  const { id, day, year } = current;
  const j = JOURNEY_TITLES[id];
  const provisional = day.status === "provisional";
  const obligation = obligationLine(day.date, day.obligation, provisional);
  const penance = penanceLine(day, provisional);
  // Guidance from the current journey first, then any other (the Ascension falls in the Pentecost days in most provinces).
  const all = (first: JourneyId) => [...moments[first], ...Object.entries(moments).filter(([k]) => k !== first).flatMap(([, m]) => m)];
  const todayMoment = momentFor(all(id), day, year);
  const sundayDay = sundayLookup?.state === "ok" ? sundayLookup.day : null;
  const sundayMoment = !todayMoment && sundayDay ? momentFor(all(journeyFor(sundayDay, sundayYear ?? null)), sundayDay, sundayYear ?? null) : null;
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <p className="text-lg text-ink-soft">{longDate(day.date)} · {SEASON_LABEL[day.season]}</p>
        <p className="type-h3 mt-1 text-ink">{regionalTitle(day) ?? displayTitle(day.celebration.title).title}</p>
        <div className="mt-2 space-y-1">
          {obligation}
          {obligation && <p className="text-base text-ink-soft">{NOTES.obligation}</p>}
          {penance}
          {penance && <p className="text-base text-ink-soft">{NOTES.penance}</p>}
          {day.regional && <p className="text-base text-ink-soft">{NOTES.regional}</p>}
        </div>
        {provisional && <div className="mt-3"><StatusNotice status={day.status} /></div>}
        <p className="mt-4 text-ink">Your journey now: <span className="font-semibold">{j.title}</span>: {j.theme}.</p>
        <p className="mt-3"><a href={`#journey-${id}`} className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 font-medium text-on-accent">Open the {j.title} journey</a></p>
      </div>
      {todayMoment && <MomentView label="Today" m={todayMoment} />}
      {sundayMoment && sundayDay && <MomentView label={`This Sunday, ${longDate(sundayDay.date)}`} m={sundayMoment} />}
    </div>
  );
}

const subscribeHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };
const getHash = () => window.location.hash;

/** One journey, as a disclosure that opens when it is the current journey (and no other is linked) or when a link
 *  names it. The person can open and close any journey freely. */
export function JourneyPanel({ id, title, theme, children }: { id: JourneyId; title: string; theme: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const hash = useSyncExternalStore(subscribeHash, getHash, () => "");
  const current = useCurrentJourney();
  const linked = hash.startsWith("#journey-") ? hash === `#journey-${id}` : null;
  const isCurrent = current.state === "ok" && current.id === id;
  useEffect(() => {
    if (!ref.current) return;
    if (linked) { ref.current.open = true; ref.current.scrollIntoView({ block: "start" }); }
    else if (linked === null && isCurrent) ref.current.open = true;
  }, [linked, isCurrent]);
  return (
    <details ref={ref} id={`journey-${id}`} className="scroll-mt-6 rounded-2xl border border-line bg-card">
      <summary className="flex min-h-11 cursor-pointer list-none flex-wrap items-baseline gap-x-3 gap-y-1 p-5 sm:p-6">
        <h3 className="type-h3 text-ink">{title}</h3>
        <span className="text-ink-soft">{theme}</span>
        {isCurrent && <span className="rounded-full bg-feature px-3 py-0.5 text-base font-medium text-feature-ink">Now</span>}
      </summary>
      <div className="space-y-6 border-t border-line p-5 sm:p-6">{children}</div>
    </details>
  );
}

/** Today: one line naming the season's journey. Renders nothing until the calendar has loaded. */
export function TodayJourney() {
  const current = useCurrentJourney();
  if (current.state !== "ok") return null;
  const j = JOURNEY_TITLES[current.id];
  return (
    <p>
      <Link href={`${HUB}#journey-${current.id}`} className={chip}>Spiritual journey: {j.title}</Link>
    </p>
  );
}
