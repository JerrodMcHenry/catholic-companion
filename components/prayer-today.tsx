"use client";

// Prayer Companion's link to the day (DL3): which Marian antiphon is customary today (the Angelus, or the Regina
// Caeli in Easter Time, read from the liturgical calendar), and which Rosary mysteries are suggested for today's
// weekday (Rosarium Virginis Mariae 38). Both are customs, never obligations. Uses the shared date and the one
// annual calendar file (components/today-card.tsx); nothing is stored.

import { useDay, useToday } from "@/components/today-card";

const SETS = ["Glorious", "Joyful", "Sorrowful", "Glorious", "Luminous", "Sorrowful", "Joyful"]; // Sunday … Saturday
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function PrayerToday({ show }: { show: "angelus" | "rosary" }) {
  const today = useToday();
  const { lookup } = useDay(show === "angelus" ? today : null);
  if (!today) return null;
  const box = "rounded-xl border border-line bg-tint px-4 py-3 text-ink";
  if (show === "rosary") {
    const wd = new Date(`${today}T12:00:00Z`).getUTCDay();
    const set = SETS[wd];
    return (
      <p className={box}>
        Today is {DAYS[wd]}: the <a href={`#mysteries-${set.toLowerCase()}`} className="font-semibold text-accent underline">{set} Mysteries</a> are suggested. Any set may be prayed on any day.
      </p>
    );
  }
  if (lookup?.state !== "ok") return null;
  const easter = lookup.day.season === "easter";
  return (
    <p className={box}>
      {easter
        ? <>Today is in Easter Time, so the <a href="#prayer-regina-caeli" className="font-semibold text-accent underline">Regina Caeli</a> is customary in place of the Angelus.</>
        : <>Today the <a href="#prayer-angelus" className="font-semibold text-accent underline">Angelus</a> is customary; in Easter Time the Regina Caeli takes its place.</>}
    </p>
  );
}
