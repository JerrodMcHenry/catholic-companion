"use client";

// The liturgical calendar (DL1C). Everything runs in the browser from the static annual files in public/liturgy/:
// - The date is the device's own local date (lib/liturgical-day.ts); nothing about the visitor is stored or sent.
// - Only the year being shown is loaded. A slow or failed request can never show another year's data.
// - A date chosen by the visitor is kept in the address (?date=YYYY-MM-DD) so a refresh or a shared link shows it.
//   With no chosen date the page follows today, including across midnight.

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  FIRST_YEAR,
  LAST_YEAR,
  NOTES,
  RANK_LABEL,
  READINGS_CALENDAR_URL,
  SEASON_LABEL,
  SUBDIVISION_LABEL,
  colorText,
  displayTitle,
  isSupported,
  isValidDateKey,
  loadYear,
  localDateKey,
  longDate,
  readingsUrl,
  type CalendarDay,
  type CalendarYear,
} from "@/lib/liturgical-day";
import { NewTab, ReadingsNote, StatusNotice, Readings, RegionalCard, SWATCH, Swatch, Title, ext, obligationLine, penanceLine } from "@/components/liturgical-day-parts";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = [["Sun", "Sunday"], ["Mon", "Monday"], ["Tue", "Tuesday"], ["Wed", "Wednesday"], ["Thu", "Thursday"], ["Fri", "Friday"], ["Sat", "Saturday"]];
const USCCB_CALENDAR = (ly: number) => `https://www.usccb.org/resources/${ly}cal.pdf`;

const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const shift = (iso: string, days: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + days * 86400000).toISOString().slice(0, 10);
const clampToRange = (iso: string) => (iso < `${FIRST_YEAR}-01-01` ? `${FIRST_YEAR}-01-01` : iso > `${LAST_YEAR}-12-31` ? `${LAST_YEAR}-12-31` : iso);
const monthOf = (iso: string) => ({ y: Number(iso.slice(0, 4)), m: Number(iso.slice(5, 7)) - 1 });

const icon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const button = "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-line bg-card px-4 font-medium text-accent transition-colors hover:border-gold disabled:opacity-50 disabled:hover:border-line";
const select = "min-h-11 rounded-xl border border-line bg-card px-3 text-ink";

type YearState = CalendarYear | "loading" | "error";

function Learn({ day }: { day: CalendarDay }) {
  const links: [string, string][] = [["/topic/liturgical-year", "The liturgical year"]];
  if (day.season === "advent") links.push(["/topic/advent", "Advent"]);
  if (day.season === "lent" && day.subdivision !== "holy-week") links.push(["/topic/lent", "Lent"]);
  if (day.celebration.id === "ash-wednesday") links.push(["/topic/ash-wednesday", "Ash Wednesday"]);
  if (day.subdivision === "holy-week" || day.season === "triduum") links.push(["/topic/holy-week", "Holy Week"]);
  if (day.celebration.id === "holy-saturday" || day.celebration.id === "easter") links.push(["/topic/easter-vigil", "The Easter Vigil"]);
  if (day.obligation.mass === "holy-day" || day.obligation.abrogated || day.obligation.mass === "unresolved" || day.regional) links.push(["/topic/holy-days-of-obligation", "Holy days of obligation"]);
  if (day.penance.fast || day.penance.abstinence) links.push(["/topic/fasting-and-abstinence", "Fasting and abstinence"]);
  links.push(["/topic/what-happens-at-mass", "What happens at Mass"]);
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map(([href, label]) => (
        <li key={href}><Link href={href} className={button}>{label}</Link></li>
      ))}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-4">
      <h3 className="type-h3 text-ink">{title}</h3>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

function DayDetail({ day }: { day: CalendarDay }) {
  const provisional = day.status === "provisional";
  const c = day.celebration;
  // All Souls ranks with the solemnities (UNLY §59) but is a commemoration, not a solemnity.
  const rank = c.id === "all-souls" ? { label: "Commemoration", about: "ranked with the solemnities" } : RANK_LABEL[c.rank];
  const significantOmitted = (day.omitted ?? []).filter((o) => ["solemnity", "feast", "memorial"].includes(o.rank ?? ""));
  const showWeek = day.week && day.season !== "christmas" && day.season !== "triduum" && day.subdivision !== "holy-week";
  const season = `${SEASON_LABEL[day.season]}${showWeek ? `, week ${day.week}` : ""}${day.subdivision && day.season !== "triduum" ? ` (${SUBDIVISION_LABEL[day.subdivision]})` : ""}`;
  // Ash Wednesday and the days of Holy Week rank above every solemnity; "weekday" would mislead, so no rank is shown.
  const showRank = !(c.rank === "weekday" && /^(ash-wednesday|holy-week-|holy-thursday|good-friday|holy-saturday)/.test(c.id));
  const obligation = day.regional ? null : obligationLine(day.date, day.obligation, provisional);
  const penance = penanceLine(day, provisional);
  const regional = day.regional ? ["ascension-thursday", "ascension-sunday"].map((id) => day.regional!.find((r) => r.region === id)!).filter(Boolean) : [];
  return (
    <div className="space-y-4">
      <StatusNotice status={day.status} />

      {day.regional ? (
        <>
          <p className="text-ink">
            The Ascension of the Lord is kept on different days in different parts of the United States. Which applies
            depends on your diocese&apos;s ecclesiastical province.
          </p>
          <div className="grid gap-3 lg:grid-cols-2">
            {regional.map((r) => <RegionalCard key={r.region} r={r} date={day.date} provisional={provisional} />)}
          </div>
          <p className="text-base text-ink-soft">{NOTES.regional}</p>
          <ReadingsNote />
        </>
      ) : (
        <div className="@container">
          <Title raw={c.title} as="h3" className="type-h2 text-ink" />
          {/* Two columns only when this box is wide enough (a container query), so large text never squeezes the values (DL9). */}
          <dl className="mt-3 grid gap-x-6 gap-y-2 wrap-anywhere @md:grid-cols-[auto_minmax(0,1fr)]">
            {showRank && (
              <>
                <dt className="font-semibold text-ink">Rank</dt>
                <dd className="text-ink">{rank ? <>{rank.label}<span className="text-ink-soft">: {rank.about}</span></> : c.rank}</dd>
              </>
            )}
            <dt className="font-semibold text-ink">Colour</dt>
            <dd className="inline-flex items-center gap-2 text-ink"><Swatch color={c.colors[0]} />{colorText(c.colors, c.colorChoice)}</dd>
            <dt className="font-semibold text-ink">Season</dt>
            <dd className="text-ink">{season}</dd>
            <dt className="font-semibold text-ink">Readings cycle</dt>
            <dd className="text-ink">
              Sunday Year {day.sundayCycle}{day.weekdayCycle && <>, weekday Year {day.weekdayCycle}</>}
              <span className="block text-base text-ink-soft">Sunday readings follow a three-year cycle; weekday readings in Ordinary Time a two-year cycle.</span>
            </dd>
          </dl>
        </div>
      )}

      {!day.regional && day.optional.length > 0 && (
        <Section title={day.optional.length > 1 ? "Optional memorials" : "Optional memorial"}>
          <p className="text-ink-soft">The priest may celebrate {day.optional.length > 1 ? "one of these" : "this"} instead of the {c.rank === "weekday" ? "weekday" : "day"}.</p>
          <ul className="list-disc space-y-1 pl-6 text-ink">
            {day.optional.map((o, i) => <li key={i}><Title raw={o.title} /></li>)}
          </ul>
        </Section>
      )}

      {(day.transferredFrom || significantOmitted.length > 0) && (
        <Section title="This year">
          {day.transferredFrom && <p className="text-ink">Moved here from {longDate(day.transferredFrom)}, when it could not be celebrated.</p>}
          {significantOmitted.map((o) => <p key={o.id} className="text-ink">{displayTitle(o.title).title} is not celebrated this year: a higher-ranking day falls on its date.</p>)}
        </Section>
      )}

      {!day.regional && (
        <Section title="Mass readings">
          <Readings date={day.date} celebrationId={c.id} masses={day.masses} provisional={provisional} />
        </Section>
      )}

      {(obligation || day.regional) && (
        <Section title="Mass obligation">
          {obligation || <p className="text-ink">See each province above.</p>}
          <details className="rounded-xl border border-line bg-page p-3">
            <summary className="min-h-11 cursor-pointer font-semibold text-accent">About obligations</summary>
            <p className="mt-2 text-ink">{NOTES.obligation}</p>
          </details>
        </Section>
      )}

      {penance && (
        <Section title="Penance">
          {penance}
          <details className="rounded-xl border border-line bg-page p-3">
            <summary className="min-h-11 cursor-pointer font-semibold text-accent">About fasting and abstinence</summary>
            <p className="mt-2 text-ink">{NOTES.penance}</p>
          </details>
        </Section>
      )}

      <Section title="Learn more">
        <Learn day={day} />
      </Section>

      <details className="rounded-xl border border-line bg-card p-3">
        <summary className="min-h-11 cursor-pointer font-semibold text-accent">Source and verification</summary>
        <div className="mt-2 space-y-2 text-ink">
          {day.source ? (
            <p>
              USCCB, Liturgical Calendar for the Dioceses of the United States of America {day.source.liturgicalYear}, page {day.source.page} (
              <a href={USCCB_CALENDAR(day.source.liturgicalYear)} {...ext} className="text-accent underline">PDF<NewTab /></a>).
            </p>
          ) : (
            <p>Calculated from the Universal Norms on the Liturgical Year and the U.S. norms. No official calendar is available yet for this date.</p>
          )}
          <p>{provisional ? NOTES.provisional : day.status === "unresolved" ? NOTES.unresolved : NOTES.matched}</p>
          <p className="text-base text-ink-soft">
            Local feasts, diocesan and religious-order celebrations, and Eastern Catholic calendars are not included. Your
            parish&apos;s calendar takes precedence.
          </p>
        </div>
      </details>
    </div>
  );
}

export function LiturgicalCalendar() {
  const [today, setToday] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [followToday, setFollowToday] = useState(true);
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const [focusDate, setFocusDate] = useState<string | null>(null);
  const [years, setYears] = useState<Record<number, YearState>>({});
  const [retry, setRetry] = useState(0);
  const [addressNote, setAddressNote] = useState<string | null>(null);
  const [announce, setAnnounce] = useState("");
  const gridRef = useRef<HTMLTableElement>(null);
  const moveFocus = useRef(false);

  // Start: today's local date, or the date in the address.
  useEffect(() => {
    const now = localDateKey();
    const asked = new URLSearchParams(window.location.search).get("date");
    let start = now;
    let follow = true;
    let note: string | null = null;
    if (asked) {
      if (!isValidDateKey(asked)) note = `“${asked}” is not a valid date, so today is shown.`;
      else { start = asked; follow = false; }
    }
    // Initialising from the device clock and the address can only happen in the browser.
    /* eslint-disable react-hooks/set-state-in-effect */
    setToday(now);
    setSelected(start);
    setFollowToday(follow);
    setFocusDate(clampToRange(start));
    setView(monthOf(clampToRange(start)));
    setAddressNote(note);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // A page left open across midnight moves "today", and follows it only if the visitor has not chosen a date.
  // One timer to the next local midnight, re-checked when the page becomes visible (timers sleep with the device).
  useEffect(() => {
    if (!today) return;
    const check = () => {
      const now = localDateKey();
      if (now === today) return;
      setToday(now);
      if (followToday) { setSelected(now); setFocusDate(clampToRange(now)); setView(monthOf(clampToRange(now))); }
    };
    const n = new Date();
    const next = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 1).getTime() - n.getTime();
    const timer = window.setTimeout(check, Math.max(1000, next));
    const onVisible = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVisible);
    return () => { window.clearTimeout(timer); document.removeEventListener("visibilitychange", onVisible); };
  }, [today, followToday]);

  // Load the year shown and the selected date's year. Each result is stored under its own year, so a slow
  // response can only ever fill its own year, never the one now on screen.
  const neededYears = useMemo(() => {
    const ys = new Set<number>();
    if (view) ys.add(view.y);
    if (selected && isSupported(selected)) ys.add(Number(selected.slice(0, 4)));
    return [...ys];
  }, [view, selected]);
  useEffect(() => {
    for (const y of neededYears) {
      if (years[y] && years[y] !== "error") continue;
      // Marking the year as loading before its file arrives.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setYears((s) => ({ ...s, [y]: "loading" }));
      loadYear(y).then((data) => setYears((s) => ({ ...s, [y]: data ?? "error" })));
    }
    // `years` is read only to skip years already loaded or loading.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [neededYears, retry]);

  const dayOf = useCallback((iso: string | null) => {
    if (!iso || !isSupported(iso)) return null;
    const y = years[Number(iso.slice(0, 4))];
    return y && typeof y === "object" ? y.days.find((d) => d.date === iso) ?? null : null;
  }, [years]);

  // Keyboard focus follows the roving date after arrow-key moves.
  useEffect(() => {
    if (!moveFocus.current || !focusDate) return;
    moveFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`button[data-date="${focusDate}"]`)?.focus();
  }, [focusDate, view]);

  const choose = (iso: string) => {
    setSelected(iso);
    setFocusDate(iso);
    setFollowToday(iso === today);
    setAddressNote(null);
    window.history.replaceState(null, "", iso === today ? window.location.pathname : `?date=${iso}`);
    const d = dayOf(iso);
    setAnnounce(`Selected ${longDate(iso)}${d ? `: ${displayTitle(d.regional ? "The Ascension of the Lord, by province" : d.celebration.title).title}` : ""}.`);
  };
  const goToday = () => {
    if (!today) return;
    const t = clampToRange(today);
    setView(monthOf(t));
    choose(today);
  };
  const showMonth = (y: number, m: number) => {
    const d = new Date(Date.UTC(y, m, 1));
    const next = { y: d.getUTCFullYear(), m: d.getUTCMonth() };
    if (next.y < FIRST_YEAR || next.y > LAST_YEAR) return;
    setView(next);
    setAnnounce(`${MONTHS[next.m]} ${next.y}`);
    if (focusDate && monthOf(focusDate).m !== next.m) setFocusDate(keyOf(next.y, next.m, Math.min(Number(focusDate.slice(8)), new Date(Date.UTC(next.y, next.m + 1, 0)).getUTCDate())));
  };

  const onGridKey = (e: KeyboardEvent<HTMLButtonElement>, iso: string) => {
    const wd = new Date(`${iso}T12:00:00Z`).getUTCDay();
    const moves: Record<string, number | "month-" | "month+"> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -wd, End: 6 - wd, PageUp: "month-", PageDown: "month+" };
    const mv = moves[e.key];
    if (mv === undefined) return;
    e.preventDefault();
    let target: string;
    if (typeof mv === "number") target = shift(iso, mv);
    else {
      const { y, m } = monthOf(iso);
      const t = new Date(Date.UTC(y, m + (mv === "month+" ? 1 : -1), 1));
      const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
      target = keyOf(t.getUTCFullYear(), t.getUTCMonth(), Math.min(Number(iso.slice(8)), last));
    }
    if (!isSupported(target)) return;
    moveFocus.current = true;
    setFocusDate(target);
    const tm = monthOf(target);
    if (!view || tm.y !== view.y || tm.m !== view.m) { setView(tm); setAnnounce(`${MONTHS[tm.m]} ${tm.y}`); }
  };

  if (!view || !today || !selected) {
    return <p role="status" className="mt-6 text-ink-soft">Loading the calendar…</p>;
  }

  const viewState = years[view.y];
  const selectedDay = dayOf(selected);
  const selectedState = isSupported(selected) ? years[Number(selected.slice(0, 4))] : undefined;
  const first = new Date(Date.UTC(view.y, view.m, 1));
  const daysInMonth = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const cells: (string | null)[] = [...Array(first.getUTCDay()).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => keyOf(view.y, view.m, i + 1))];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  const atStart = view.y === FIRST_YEAR && view.m === 0;
  const atEnd = view.y === LAST_YEAR && view.m === 11;
  const roving = focusDate && monthOf(focusDate).y === view.y && monthOf(focusDate).m === view.m ? focusDate : keyOf(view.y, view.m, 1);

  return (
    // Reflow (2026-12-12): side by side from 1024px only while both columns have room at the current text size (48rem,
    // which follows enlarged text); otherwise the day's details sit below the month, as on narrower screens.
    <div className="@container/cal mt-6">
    <div className="grid gap-8 lg:@min-[48rem]/cal:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:@min-[48rem]/cal:items-start">
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
      <section aria-labelledby="cal-month" className="min-w-0 rounded-2xl border border-line bg-card p-3 sm:p-4">
        {/* Reflow (2026-12-12): the controls wrap onto further lines with enlarged text rather than widen the page. */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="cal-month" className="type-h2 text-ink">{MONTHS[view.m]} {view.y}</h2>
          <button type="button" className={button} onClick={goToday} disabled={!isSupported(today)}>Today</button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" className={button} onClick={() => showMonth(view.y, view.m - 1)} disabled={atStart} aria-label="Previous month">
            <svg {...icon} className="size-5"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <label className="sr-only" htmlFor="cal-m">Month</label>
          <select id="cal-m" className={`${select} min-w-0 flex-1 basis-[7.5em]`} value={view.m} onChange={(e) => showMonth(view.y, Number(e.target.value))}>
            {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
          </select>
          <label className="sr-only" htmlFor="cal-y">Year</label>
          <select id="cal-y" className={`${select} min-w-0 flex-1 basis-[4.5em]`} value={view.y} onChange={(e) => showMonth(Number(e.target.value), view.m)}>
            {Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i).map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
          <button type="button" className={button} onClick={() => showMonth(view.y, view.m + 1)} disabled={atEnd} aria-label="Next month">
            <svg {...icon} className="size-5"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
        {viewState === "error" && (
          <p className="mt-3 text-ink-soft">Colours and celebrations for {view.y} could not be loaded.</p>
        )}
        {/* Reflow (2026-12-12): a calendar grid is a two-dimensional layout, so when seven columns cannot fit at the
            current text size it scrolls sideways inside this box rather than widening the page; numbers never break. */}
        <div className="mt-3 overflow-x-auto">
        <table ref={gridRef} className="w-full min-w-[15.5em] table-fixed border-collapse text-center wrap-normal" aria-labelledby="cal-month" aria-busy={viewState === "loading"}>
          <thead>
            <tr>{WEEKDAYS.map(([s, l]) => <th key={s} scope="col" abbr={l} className="pb-1 text-sm font-semibold text-ink-soft">{s}</th>)}</tr>
          </thead>
          <tbody>
            {weeks.map((w, wi) => (
              <tr key={wi}>
                {w.map((iso, di) => {
                  if (!iso) return <td key={di} />;
                  const d = typeof viewState === "object" ? viewState.days[Math.round((Date.parse(`${iso}T00:00:00Z`) - Date.UTC(view.y, 0, 1)) / 86400000)] : null;
                  const isSel = iso === selected;
                  const isToday = iso === today;
                  const label = `${longDate(iso)}${d ? `, ${d.regional ? "Ascension or Easter day, by province" : displayTitle(d.celebration.title).title}` : ""}${isToday ? ", today" : ""}`;
                  return (
                    <td key={di} className="p-px">
                      <button
                        type="button"
                        data-date={iso}
                        tabIndex={iso === roving ? 0 : -1}
                        aria-label={label}
                        aria-pressed={isSel}
                        aria-current={isToday ? "date" : undefined}
                        onClick={() => choose(iso)}
                        onKeyDown={(e) => onGridKey(e, iso)}
                        className={`flex min-h-11 w-full flex-col items-center justify-center gap-1 rounded-xl py-1 transition-colors sm:min-h-12 ${isSel ? "bg-accent font-semibold text-on-accent" : "text-ink hover:bg-tint"} ${isToday && !isSel ? "font-semibold ring-2 ring-accent ring-inset" : ""}`}
                      >
                        <span>{Number(iso.slice(8))}</span>
                        <span aria-hidden="true" className="h-1.5 w-5 rounded-full border border-line" style={{ background: d ? SWATCH[d.celebration.colors[0]] : "transparent" }} />
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <p className="mt-3 text-base text-ink-soft">
          Each bar shows the day&apos;s liturgical colour; the selected day&apos;s details give its name. Use the arrow keys to
          move between days and Enter to choose one.
        </p>
      </section>

      <section aria-labelledby="day-heading" className="min-w-0">
        <h2 id="day-heading" className="type-h2 text-ink">
          {longDate(selected)}
          {selected === today && <span className="ml-2 align-middle text-base font-semibold text-accent">Today</span>}
        </h2>
        {addressNote && <p className="mt-2 text-ink-soft">{addressNote}</p>}
        <div className="mt-4">
          {!isSupported(selected) ? (
            <div className="rounded-2xl border border-line bg-card p-4">
              <p className="font-semibold text-ink">This calendar covers 2025 to 2031.</p>
              <p className="mt-1 text-ink">
                For other dates, see the{" "}
                <a href={READINGS_CALENDAR_URL} {...ext} className="text-accent underline">USCCB readings calendar<NewTab /></a>.
              </p>
            </div>
          ) : selectedDay ? (
            <DayDetail day={selectedDay} />
          ) : selectedState === "error" ? (
            <div role="alert" className="rounded-2xl border border-line bg-card p-4">
              <p className="font-semibold text-ink">The calendar for {selected.slice(0, 4)} is temporarily unavailable.</p>
              <p className="mt-1 text-ink">Check your connection and try again. The readings are always on the USCCB site.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={button} onClick={() => setRetry((r) => r + 1)}>Try again</button>
                <a href={readingsUrl(selected)} {...ext} className={button}>Readings for this date<NewTab /></a>
              </div>
            </div>
          ) : (
            <p role="status" className="text-ink-soft">Loading the calendar for {selected.slice(0, 4)}…</p>
          )}
        </div>
      </section>
    </div>
    </div>
  );
}
