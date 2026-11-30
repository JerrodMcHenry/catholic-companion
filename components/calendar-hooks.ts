"use client";

// Calendar hooks shared by the date-aware islands (F2: one copy instead of one per module). Both read the calendar
// through lib/liturgical-day.ts, which fetches each year file once per page and caches it; no date logic here.
import { useEffect, useState } from "react";
import { journeyFor, type JourneyId } from "@/lib/journeys";
import { loadYear, type CalendarDay, type CalendarYear } from "@/lib/liturgical-day";
import { useDay, useToday } from "@/components/today-card";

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
