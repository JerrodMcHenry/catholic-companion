"use client";

// The Daily Catholic Companion's views (2026-12-15): Overview, Scripture, Prayer, Rosary, Saints, Season, Sunday and
// Live, one at a time, so the day is not one long page. The section anchors from before stay the address of each view
// (#readings, #pray, #morning, #walking, #evening, #rosary, #saint, #season, #study, #live; #growing is in the
// Overview), so every bookmark and deep link opens its view, and Back and Forward move between views.
//
// Which view shows is set on <html data-tv> (and the suggested time of prayer on data-tp) by a small script at the top
// of the page, before anything is drawn, and kept here afterwards; app/globals.css shows the matching view. Without
// JavaScript neither attribute exists, so every view shows, one after another, and the menu's links scroll to them.
// Nothing is stored: the suggested time of prayer comes from the device's clock each time the page opens.

import {
  useCallback,
  useLayoutEffect,
  useSyncExternalStore,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  Disclosure,
  Glyph,
  MenuItem,
  MenuList,
  ScrollRow,
} from "@/components/explorer-ui";

import {
  PERIOD_IDS,
  PERIODS,
  TODAY_VIEWS,
  VIEW_OF,
  periodNow,
} from "@/lib/today-views";

// One small store for the two attributes, shared by the menu, the views and the prayer chooser.
const listeners = new Set<() => void>();
const attr = (k: "tv" | "tp") =>
  typeof document === "undefined"
    ? null
    : (document.documentElement.dataset[k] ?? null);
function set(k: "tv" | "tp", v: string) {
  if (document.documentElement.dataset[k] === v) return;
  document.documentElement.dataset[k] = v;
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const useAttr = (k: "tv" | "tp") =>
  useSyncExternalStore(
    subscribe,
    () => attr(k),
    () => null,
  );
/** The time of prayer shown (suggested by the clock, or chosen): null before the page has started in the browser. */
export const usePrayerTime = () => useAttr("tp");

/** Open the view for an address; push it to history unless it came from history. */
function open(id: string, { push = true, focus = false } = {}) {
  const view = VIEW_OF[id];
  if (!view) return false;
  if (push)
    history.pushState(
      null,
      "",
      view === "overview" && id === "overview"
        ? location.pathname + location.search
        : `#${id}`,
    );
  set("tv", view);
  if (PERIOD_IDS.includes(id)) set("tp", id);
  // The views start just below the menu: if the reader has scrolled past that point, return to it, so the new view
  // starts at its top with the menu in sight. Otherwise nothing moves.
  const top = document.getElementById("today-views");
  const menu = document.getElementById("today-menu");
  if (top) {
    const sticky =
      menu && getComputedStyle(menu).position === "sticky"
        ? menu.offsetHeight
        : 0;
    const y = top.getBoundingClientRect().top + scrollY - sticky - 8;
    if (scrollY > y)
      scrollTo({ top: Math.max(0, y), behavior: "instant" as ScrollBehavior });
  }
  // Focus moves to the new view's heading, made focusable only now: arriving by a link focuses nothing.
  if (focus)
    requestAnimationFrame(() => {
      const h = document.querySelector<HTMLElement>(
        `[data-view="${view}"] [data-panel-title]`,
      );
      if (!h) return;
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    });
  return true;
}
/** A link inside the page that names a view: #rosary, or /today#rosary. */
function viewTarget(a: HTMLAnchorElement) {
  const url = new URL(a.href, location.href);
  if (url.pathname !== location.pathname || a.target) return null;
  const id = decodeURIComponent(url.hash.slice(1));
  return VIEW_OF[id] ? id : null;
}

/** Keeps the views in step with the address: on arrival (also after moving here from another page), and on Back and
 *  Forward. Wraps the views so that a link inside any of them to another view opens it in place. */
export function TodayViews({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    // Arriving from another page of the app runs no page script: set the view before the first paint here.
    const h = decodeURIComponent(location.hash.slice(1));
    set("tv", VIEW_OF[h] ?? "overview");
    if (PERIOD_IDS.includes(h)) set("tp", h);
    else if (!attr("tp")) set("tp", periodNow());
    const sync = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      open(VIEW_OF[id] ? id : "overview", { push: false });
    };
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
      delete document.documentElement.dataset.tv;
      delete document.documentElement.dataset.tp;
    };
  }, []);
  const onClick = useCallback((e: MouseEvent) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    const a = (e.target as HTMLElement).closest("a");
    const id = a && viewTarget(a);
    if (id && open(id, { focus: true })) e.preventDefault();
  }, []);
  return (
    // A click on a link to another view, caught before an app link handles it (the links themselves are ordinary links).
    <div id="today-views" onClickCapture={onClick} className="scroll-mt-20">
      {children}
    </div>
  );
}

/** The menu of views: one row, kept in sight at the top of the screen while reading (when the screen is tall enough),
 *  scrolling sideways on a phone. The current view is marked in words for screen readers and by colour and weight. */
export function TodayMenu() {
  const tv = useAttr("tv");
  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    e.preventDefault();
    open(id);
  };
  return (
    <nav
      id="today-menu"
      aria-label="Today's sections"
      className="z-[5] -mx-4 border-b border-line bg-page px-4 sm:-mx-6 sm:px-6 [@media(min-height:36rem)]:sticky [@media(min-height:36rem)]:top-0"
    >
      {/* On a phone the row scrolls sideways, keeping the current view in sight, and "All 8" beside it opens every view
          (explorer-ui ScrollRow and Disclosure; mobile section navigation, 2026-12-20). */}
      <div className="@container flex items-center gap-2">
        <div className="min-w-0 flex-1 @max-[16rem]:[@media(scripting:enabled)]:hidden">
          <ScrollRow
            arrows={false}
            className="-mx-1 overflow-x-auto px-1 py-2 [scrollbar-width:none]"
          >
            <ul className="flex gap-1 lg:justify-between">
              {TODAY_VIEWS.map((v) => {
                const on = (tv ?? "overview") === v.id;
                return (
                  <li key={v.id} className="shrink-0">
                    <a
                      href={`#${v.id}`}
                      onClick={(e) => go(e, v.id)}
                      aria-current={on ? "true" : undefined}
                      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 font-medium whitespace-nowrap transition-colors ${on ? "bg-accent text-on-accent" : "text-accent hover:bg-well"}`}
                    >
                      <Glyph
                        name={v.glyph}
                        className="hidden size-5 sm:block"
                      />
                      {v.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </ScrollRow>
        </div>
        <Disclosure
          overlay
          className="shrink-0 py-2 lg:hidden @max-[16rem]:flex-1"
          summary={
            <>
              <span>
                All {TODAY_VIEWS.length}
                <span className="sr-only"> of Today&apos;s sections</span>
              </span>
            </>
          }
        >
          <MenuList>
            {TODAY_VIEWS.map((v) => {
              const on = (tv ?? "overview") === v.id;
              return (
                <MenuItem key={v.id} on={on}>
                  <a
                    href={`#${v.id}`}
                    onClick={(e) => go(e, v.id)}
                    aria-current={on ? "true" : undefined}
                  >
                    {v.label}
                  </a>
                </MenuItem>
              );
            })}
          </MenuList>
        </Disclosure>
      </div>
    </nav>
  );
}

/** The three times of prayer. The device's clock suggests one when the page opens; the reader's choice then stands
 *  (the clock never changes it while praying). Hidden without JavaScript, when all three show. */
export function PrayerTimes() {
  const tp = useAttr("tp");
  const choose = (id: string) => {
    set("tp", id);
    history.replaceState(null, "", `#${id}`);
  };
  return (
    <div
      role="group"
      aria-label="Time of prayer"
      className="today-js flex flex-wrap gap-2"
    >
      {PERIODS.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={tp === p.id}
          onClick={() => choose(p.id)}
          className={`inline-flex min-h-11 items-center rounded-full border px-4 font-medium transition-colors ${tp === p.id ? "border-accent bg-accent text-on-accent" : "border-line bg-card text-accent hover:border-gold"}`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
