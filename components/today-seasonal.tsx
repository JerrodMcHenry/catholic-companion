"use client";

// Today's two seasonal lines (F2: their own small module, so Today does not load the hubs' "Now" panels).
// The novena of the day (only while one is under way) and the season's spiritual journey.
import Link from "next/link";
import { novenasOn, rangeLabel } from "@/lib/devotions";
import { JOURNEY_TITLES } from "@/lib/journeys";
import { useCurrentJourney, useYear } from "@/components/calendar-hooks";
import { useToday } from "@/components/today-card";

const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";

/** One line, only during a novena's traditional nine days (from the calendar). The day number is the calendar's,
 *  never the reader's progress. Renders nothing otherwise. */
export function TodayNovena() {
  const today = useToday();
  const year = useYear(today);
  if (!today || !year) return null;
  const now = novenasOn(year, today);
  if (!now.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {now.map((n) => <li key={n.id}><Link href={`/novenas-and-devotions#novena-${n.id}`} className={chip}>The {n.name}: day {n.day} of its nine days ({rangeLabel(n.start, n.end)})</Link></li>)}
    </ul>
  );
}

/** One line naming the season's journey. Renders nothing until the calendar has loaded. */
export function TodayJourney() {
  const current = useCurrentJourney();
  if (current.state !== "ok") return null;
  return (
    <p>
      <Link href={`/spiritual-journeys#journey-${current.id}`} className={chip}>Spiritual journey: {JOURNEY_TITLES[current.id].title}</Link>
    </p>
  );
}
