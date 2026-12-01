"use client";

// Calendar hooks shared by the date-aware islands (F2: one copy instead of one per module). Both read the calendar
// through lib/liturgical-day.ts, which fetches each year file once per page and caches it; no date logic here.
import { journeyFor, type JourneyId } from "@/lib/journeys";
import type { CalendarDay, CalendarYear } from "@/lib/liturgical-day";
import { useDay, useToday, useYear } from "@/components/today-card";

// useYear lives with useToday and useDay (components/today-card.tsx, F3C) so the homepage card can use it without
// loading the journeys; re-exported here for the existing islands.
export { useYear };

export type CurrentJourney =
  | { state: "loading" }
  | { state: "none"; reason: "unsupported" | "unavailable"; retry: () => void }
  | { state: "ok"; id: JourneyId; day: CalendarDay; year: CalendarYear | null };

/** Today's seasonal journey, from the calendar (lib/journeys.ts). */
export function useCurrentJourney(): CurrentJourney {
  const today = useToday();
  const { lookup, retry } = useDay(today);
  const year = useYear(today);
  if (!lookup || year === undefined) return { state: "loading" };
  if (lookup.state !== "ok") return { state: "none", reason: lookup.state, retry };
  return { state: "ok", id: journeyFor(lookup.day, year), day: lookup.day, year };
}
