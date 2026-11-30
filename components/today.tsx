"use client";

// The parts of Today with Christ (/today, DL2) that depend on the date: small islands inside a page whose
// prayer and learning links are prerendered (app/today/page.tsx), so the page is useful before the calendar loads
// and without JavaScript. All islands share one date (useToday) and one annual file (useDay).

import Link from "next/link";
import {
  NOTES,
  RANK_LABEL,
  SEASON_LABEL,
  SUBDIVISION_LABEL,
  colorText,
  displayTitle,
  longDate,
  READINGS_CALENDAR_URL,
  sundayOnOrAfter,
  type CalendarDay,
  type Lookup,
} from "@/lib/liturgical-day";
import { NewTab, Readings, RegionalCard, StatusNotice, Swatch, Title, ext, obligationLine, penanceLine } from "@/components/liturgical-day-parts";
import { useDay, useToday } from "@/components/today-card";

const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
const calendarLink = (date: string) => `/liturgical-calendar?date=${date}`;

function Fallback({ lookup, date }: { lookup: Lookup | null; date: string | null }) {
  if (!lookup) return <p role="status" className="text-ink-soft">{date ? "Loading today’s celebration…" : "Loading…"}</p>;
  return (
    <div className="rounded-2xl border border-line bg-card p-4">
      <p className="font-semibold text-ink">
        {lookup.state === "unsupported" ? "The calendar covers 2025 to 2031." : "Today’s calendar is temporarily unavailable."}
      </p>
      <p className="mt-1 text-ink">
        The day&apos;s readings are always on the{" "}
        <a href={READINGS_CALENDAR_URL} {...ext} className="text-accent underline">USCCB readings calendar<NewTab /></a>.
      </p>
    </div>
  );
}

/** Today's date, celebration, season, colour, cycle, optional memorials, status, obligation and penance. */
export function TodayHeader() {
  const today = useToday();
  const { lookup, retry } = useDay(today);
  if (lookup?.state !== "ok") {
    return (
      <div className="space-y-3">
        <Fallback lookup={lookup} date={today} />
        {lookup?.state === "unavailable" && <button type="button" onClick={retry} className={chip}>Try again</button>}
      </div>
    );
  }
  const day = lookup.day;
  const provisional = day.status === "provisional";
  const c = day.celebration;
  const obligation = day.regional ? null : obligationLine(day.date, day.obligation, provisional);
  const penance = penanceLine(day, provisional);
  const rank = c.id === "all-souls" ? "Commemoration" : RANK_LABEL[c.rank]?.label;
  const season = `${SEASON_LABEL[day.season]}${day.subdivision && day.season !== "triduum" ? `, ${SUBDIVISION_LABEL[day.subdivision]}` : ""}`;
  return (
    <div className="space-y-4">
      <p className="text-lg text-ink-soft">{longDate(day.date)}</p>
      {day.regional ? (
        <>
          <p className="text-ink">Today the Ascension of the Lord is kept in some U.S. provinces and not in others. Both are shown; your diocese&apos;s province decides.</p>
          <div className="grid gap-3 lg:grid-cols-2">
            {["ascension-thursday", "ascension-sunday"].map((id) => day.regional!.find((r) => r.region === id)!).map((r) => (
              <RegionalCard key={r.region} r={r} date={day.date} provisional={provisional} />
            ))}
          </div>
          <p className="text-base text-ink-soft">{NOTES.regional}</p>
        </>
      ) : (
        <div>
          <Title raw={c.title} as="h2" className="type-h2 text-ink" />
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-soft">
            {rank && c.rank !== "weekday" && <span>{rank}</span>}
            <span className="inline-flex items-center gap-1.5"><Swatch color={c.colors[0]} />{colorText(c.colors, c.colorChoice)}</span>
            <span>{season}</span>
            <span>Sunday readings Year {day.sundayCycle}{day.weekdayCycle && `, weekday Year ${day.weekdayCycle}`}</span>
          </p>
          {day.optional.length > 0 && (
            <p className="mt-2 text-ink">
              Or the optional memorial of {day.optional.map((o) => displayTitle(o.title).title).join("; ")}.
            </p>
          )}
          {day.transferredFrom && <p className="mt-2 text-ink">Moved to today from {longDate(day.transferredFrom)}.</p>}
        </div>
      )}
      <StatusNotice status={day.status} />
      {(obligation || penance) && (
        <div className="space-y-1">
          {obligation}
          {penance}
          <details className="rounded-xl border border-line bg-page p-3">
            <summary className="min-h-11 cursor-pointer font-semibold text-accent">About obligations and penance</summary>
            <p className="mt-2 text-ink">{NOTES.obligation}</p>
            <p className="mt-2 text-ink">{NOTES.penance}</p>
          </details>
        </div>
      )}
      <p><Link href={calendarLink(day.date)} className={chip}>See today in the Liturgical Calendar</Link></p>
    </div>
  );
}

/** Today's Mass readings: references, Lectionary numbers and the USCCB links (regional cards carry their own). */
export function TodayReadings() {
  const today = useToday();
  const { lookup } = useDay(today);
  if (lookup?.state !== "ok") {
    return (
      <p>
        <a href={READINGS_CALENDAR_URL} {...ext} className={chip}>Today&apos;s readings on the USCCB site<NewTab /></a>
      </p>
    );
  }
  const day = lookup.day;
  if (day.regional) return <p className="text-ink">The readings for each province are shown with today&apos;s celebration above.</p>;
  return <Readings date={day.date} celebrationId={day.celebration.id} masses={day.masses} provisional={day.status === "provisional"} />;
}

/** A Gospel reflection for today's date only. Word on Fire's page shows the current day's reflection. */
export function TodayReflection({ reflection }: { reflection: { url: string; title: string; source: string } }) {
  const today = useToday();
  const { lookup } = useDay(today);
  if (lookup?.state !== "ok") return null;
  return (
    <a href={reflection.url} {...ext} className="block rounded-xl border border-line bg-card px-4 py-3 transition-colors hover:border-gold hover:bg-tint">
      <span className="block font-medium text-ink">{reflection.title}</span>
      <span className="mt-0.5 block text-base text-ink-soft">
        {reflection.source}. A short reflection on the current day&apos;s Gospel; check that the date at the top of their page
        is {longDate(lookup.day.date)}. An outside site, not reviewed by Catholic Companion.
      </span>
      <NewTab />
    </a>
  );
}

/** Seasonal context from existing topics, and a saint profile when today's celebration or memorial has one. */
export function TodaySeason({ seasons, saints }: { seasons: Record<string, { slug: string; label: string }[]>; saints: Record<string, { slug: string; title: string }> }) {
  const today = useToday();
  const { lookup } = useDay(today);
  if (lookup?.state !== "ok") return null;
  const day: CalendarDay = lookup.day;
  const key = day.season === "triduum" ? "triduum" : day.subdivision === "holy-week" ? "holy-week" : day.season;
  const ids = [day.celebration.id, ...day.optional.map((o) => o.id ?? ""), ...(day.regional ?? []).map((r) => r.celebration.id)];
  const people = [...new Set(ids)].map((id) => saints[id]).filter(Boolean);
  return (
    <div className="space-y-3">
      <ul className="flex flex-wrap gap-2">
        {(seasons[key] ?? []).map((s) => <li key={s.slug}><Link href={`/topic/${s.slug}`} className={chip}>{s.label}</Link></li>)}
      </ul>
      {people.map((p) => (
        <Link key={p.slug} href={`/topic/${p.slug}`} className="block rounded-xl border border-line bg-card px-4 py-3 transition-colors hover:border-gold hover:bg-tint">
          <span className="mb-1 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Celebrated today</span>
          <span className="block font-medium text-ink">{p.title}</span>
        </Link>
      ))}
    </div>
  );
}

/** The coming Sunday's readings, for personal study and preparation (not today's Mass). */
export function TodayStudy() {
  const today = useToday();
  const sunday = today ? sundayOnOrAfter(today) : null;
  const { lookup } = useDay(sunday);
  if (!sunday) return null;
  if (lookup?.state !== "ok") {
    return <p><a href={READINGS_CALENDAR_URL} {...ext} className={chip}>Sunday readings on the USCCB site<NewTab /></a></p>;
  }
  const day = lookup.day;
  const r = day.regional?.find((x) => x.region === "ascension-sunday");
  const title = displayTitle((r?.celebration ?? day.celebration).title).title;
  const masses = r?.masses ?? day.masses;
  return (
    <div className="space-y-3">
      <p className="text-ink">
        <span className="font-semibold">{sunday === today ? "Today" : longDate(sunday)}:</span> {title}
        {r && " (in provinces that keep the Ascension on Sunday)"}
      </p>
      <Readings date={sunday} celebrationId={(r?.celebration ?? day.celebration).id} masses={masses} provisional={day.status === "provisional"} note={false} />
      <p className="text-base text-ink-soft">
        The readings themselves, for reading ahead on your own or with others. They are not a Catholic Companion study
        guide; the resources below explain how to pray and study with Scripture.
      </p>
    </div>
  );
}
