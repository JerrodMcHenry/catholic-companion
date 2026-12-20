"use client";

// Shared pieces for the interactive explorers (the Bible Explorer now; a Church History explorer can use the same):
// symbols, a selection kept in the address, a panel that shows the selection in words, and lines drawn between the
// nodes of a diagram. Every picture here has a text equivalent beside it; the symbols are decorative (aria-hidden).
import Link from "next/link";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type MouseEvent as ReactMouseEvent, type ReactNode, type RefObject } from "react";

// ---------------------------------------------------------------------------------------------------------------
// Symbols: simple line drawings on a 24-unit grid, in the current text color.

const paths: Record<string, ReactNode> = {
  creation: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  stars: (
    <path d="M9 4.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6L9 12.7l-3.2 1.7.6-3.6-2.6-2.5 3.6-.5zM17.5 13.5l.8 1.6 1.7.3-1.2 1.2.3 1.7-1.6-.8-1.6.8.3-1.7-1.2-1.2 1.7-.3zM18 5.5v2M17 6.5h2M6 18.5v2M5 19.5h2" />
  ),
  waves: <path d="M2.5 8c2.4-2 4.6-2 7 0s4.6 2 7 0 3.8-1.6 5 0M2.5 13c2.4-2 4.6-2 7 0s4.6 2 7 0 3.8-1.6 5 0M2.5 18c2.4-2 4.6-2 7 0s4.6 2 7 0 3.8-1.6 5 0" />,
  tablets: <path d="M3.5 20.5v-12a3.75 3.75 0 0 1 7.5 0v12zM13 20.5v-12a3.75 3.75 0 0 1 7.5 0v12zM5.5 11.5H9M5.5 14.5H9M15 11.5h3.5M15 14.5h3.5" />,
  hills: <path d="M2 19.5l6-8.5 4 5 3-3.5 7 7zM15 6.5a1.75 1.75 0 1 0 0 .01M2 19.5h20" />,
  crown: <path d="M4.5 17.5L3 8.5l5 4 4-7.5 4 7.5 5-4-1.5 9zM4.5 20.5h15" />,
  scroll: <path d="M6 6.5a2 2 0 1 1 4 0v11a2 2 0 1 1-4 0zM8 4.5h10a2 2 0 0 1 0 4h-2M10 19.5h8V8.5M12 11h2.5M12 14h2.5" />,
  harp: <path d="M7.5 20c-3-5-2.5-11 1-15.5M16.5 20c3-5 2.5-11-1-15.5M8.5 4.5h7M6.5 20h11M10 7v13M12 6.5V20M14 7v13" />,
  temple: <path d="M3 9l9-5 9 5zM5.5 9v9M10 9v9M14 9v9M18.5 9v9M3 18h18M2 21h20" />,
  cross: <path d="M12 2.5v19M6.5 8h11" />,
  flame: <path d="M12 2.5c3 4 6 6.5 6 11.5a6 6 0 0 1-12 0c0-3 1.6-4.8 3-6.7.4 2.1 1.4 3.2 2.6 3.6-.4-3.5-.2-5.9.4-8.4z" />,
  dawn: <path d="M2.5 17.5h19M6.5 17.5a5.5 5.5 0 0 1 11 0M12 5v3M5 9.5l2 2M19 9.5l-2 2M5.5 20.5h13" />,
  rainbow: <path d="M2.5 18a9.5 9.5 0 0 1 19 0M6 18a6 6 0 0 1 12 0M9.5 18a2.5 2.5 0 0 1 5 0" />,
  heart: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />,
  city: <path d="M3.5 21V10l3-2.5 3 2.5v11M14.5 21V10l3-2.5 3 2.5v11M9.5 21v-6.5a2.5 2.5 0 0 1 5 0V21M9.5 12h5M2 21h20" />,
  book: <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13" />,
  link: <path d="M9.5 14.5l5-5M8 11l-2 2a3.5 3.5 0 0 0 5 5l2-2M16 13l2-2a3.5 3.5 0 0 0-5-5l-2 2" />,
  figure: (
    <>
      <circle cx="9" cy="9" r="5" />
      <circle cx="15" cy="15" r="5" strokeDasharray="2.5 2.5" />
    </>
  ),
  church: <path d="M12 2.5v4M10 4.5h4M5 21v-9.5l7-5 7 5V21M10 21v-5h4v5M3 21h18" />,
  quill: <path d="M5 19c4-1 9.5-6 13.5-14.5C12.5 6.5 7 11.5 5 19zM5 19l6.5-6.5M4 21h9" />,
  search: <path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20.5 20.5" />,
  tap: (
    <path d="M9 11.5V5a1.75 1.75 0 0 1 3.5 0v5.5M12.5 10V8.75a1.75 1.75 0 0 1 3.5 0V11M16 10.5a1.75 1.75 0 0 1 3.5 0V15a6.5 6.5 0 0 1-6.5 6.5h-.6a6 6 0 0 1-4.9-2.5L4.3 15.3a1.7 1.7 0 0 1 2.6-2.2L9 15" />
  ),
  next: <path d="M4 12h15M13 6l6 6-6 6" />,
  prev: <path d="M20 12H5M11 6l-6 6 6 6" />,
  chevron: <path d="M6 9.5l6 6 6-6" />,
  people: <path d="M9 11a3.25 3.25 0 1 0 0-6.5A3.25 3.25 0 0 0 9 11zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 10.5a2.75 2.75 0 1 0 0-5.5M17.5 14c2 .6 3.5 2.8 3.5 6" />,
};
export type GlyphName = keyof typeof paths;

export function Glyph({ name, className = "size-6" }: { name: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {paths[name] ?? null}
    </svg>
  );
}

/** One short, visible instruction just above the thing it explains: what to choose, and what choosing does. */
export function Hint({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-[0.95rem] leading-snug font-medium text-accent ${className}`}>
      <Glyph name="tap" className="mt-px size-5" />
      <span>{children}</span>
    </p>
  );
}

/**
 * A row that scrolls sideways on a narrow screen. Its controls never cover it (mobile section navigation, 2026-12-20):
 * with `arrows`, a back and a forward button below the row, at its end, while it scrolls, each dimmed when there is
 * nothing more that way; the sticky section menus use an "All" disclosure instead (Disclosure). The current
 * choice (aria-current, aria-pressed or aria-selected) is kept in view, without moving the page. The arrows are a
 * convenience for touch and pointer: keyboard users tab through the row itself, which the browser scrolls to follow.
 */
export function ScrollRow({
  className,
  arrows = true,
  children,
  ...rest
}: { className: string; arrows?: boolean; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, "className" | "children">) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ scrolls: false, start: true, end: true });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      const max = el.scrollWidth - el.clientWidth;
      const next = { scrolls: max > 4, start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 };
      setEdge((e) => (e.scrolls === next.scrolls && e.start === next.start && e.end === next.end ? e : next));
    };
    const current = () => {
      const c = el.querySelector<HTMLElement>('[aria-current]:not([aria-current="false"]), [aria-pressed="true"], [aria-selected="true"]');
      if (!c) return;
      const r = c.getBoundingClientRect(), box = el.getBoundingClientRect();
      if (r.left < box.left || r.right > box.right) el.scrollLeft += r.left - box.left - (box.width - r.width) / 2;
    };
    current();
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    const mo = new MutationObserver(current);
    mo.observe(el, { subtree: true, attributes: true, attributeFilter: ["aria-current", "aria-pressed", "aria-selected"] });
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, []);
  const arrow = (dir: 1 | -1, off: boolean) => (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden
      disabled={off}
      onClick={() => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: reduced() ? "auto" : "smooth" })}
      className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-accent bg-card text-accent shadow-sm disabled:border-line disabled:text-ink-soft disabled:shadow-none"
    >
      <Glyph name={dir < 0 ? "prev" : "next"} className="size-5" />
    </button>
  );
  return (
    <div className="min-w-0 flex-1">
      {/* The edge toward more options fades, so a word cut there reads as "more this way" rather than as a fault. */}
      <div
        ref={ref}
        className={`${className} ${
          edge.scrolls && !edge.end && !edge.start
            ? "[mask-image:linear-gradient(to_right,transparent,black_1.5rem,black_calc(100%_-_2.5rem),transparent)]"
            : edge.scrolls && !edge.end
              ? "[mask-image:linear-gradient(to_left,transparent,black_2.5rem)]"
              : edge.scrolls && !edge.start
                ? "[mask-image:linear-gradient(to_right,transparent,black_1.5rem)]"
                : ""
        }`}
        {...rest}
      >
        {children}
      </div>
      {arrows && edge.scrolls && (
        <div className="mt-1.5 flex justify-end gap-2">
          {arrow(-1, edge.start)}
          {arrow(1, edge.end)}
        </div>
      )}
    </div>
  );
}

// Where a disclosure gives way to its list always shown (the list's own wide layout): the toggle is hidden there, and
// the list is collapsed only below it, and only when script runs. Literal class names, for Tailwind.
const WIDE = {
  "48": { toggle: "@min-[48rem]:hidden", closed: "@max-[48rem]:[@media(scripting:enabled)]:hidden" },
  "52": { toggle: "@min-[52rem]:hidden", closed: "@max-[52rem]:[@media(scripting:enabled)]:hidden" },
  "60": { toggle: "@min-[60rem]:hidden", closed: "@max-[60rem]:[@media(scripting:enabled)]:hidden" },
} as const;

/**
 * A labelled control that shows every option of a menu or selector (mobile section navigation, 2026-12-20). The
 * toggle names what it opens and how many options there are ("All 8"; "The Popes … All 7"); its chevron turns when
 * open. Choosing an option closes it (a button returns focus to the toggle; a link navigates); so does Escape, which
 * returns focus to the toggle, or moving focus out of it. Nothing traps focus.
 * - `overlay`: the list opens over the page below the toggle (sticky section menus), scrolling inside itself if it must,
 *   so the menu's own height never grows; a tap outside closes it. Its height is measured when it opens and whenever the
 *   screen is resized or the tab bar is shown or hidden, never on scrolling (which only moves it) (2026-12-20): it ends above the fixed tab bar, or above the bottom safe area where the
 *   bar is hidden or in the page, so the bar can never cover or take a tap meant for an option. Where that would leave
 *   less than three options (short screens, landscape, enlarged text), or the toggle is partly above the screen, it is
 *   first scrolled to the top of the screen and, if still needed, the bar slides away as it does while reading, and comes back when the menu closes. Without script
 *   the toggle is hidden and the row it accompanies remains. In a menu narrower than 16rem (enlarged text), the toggle
 *   fills the line, the row beside it having given way (the menu is the @container).
 * - `wide`: in the page; at and above that container width the list is always shown, as before, and the toggle hidden.
 *   Without script the list is always shown at every width (its options are the page's own, rendered once).
 */
export function Disclosure({
  summary,
  children,
  overlay = false,
  wide,
  className = "",
  panelClassName = "",
}: { summary: ReactNode; children: ReactNode; overlay?: boolean; wide?: keyof typeof WIDE; className?: string; panelClassName?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<string>();
  const id = useId();
  useLayoutEffect(() => {
    const p = panel.current, t = toggle.current;
    if (!open || !overlay || !p || !t) return;
    const bar = document.querySelector<HTMLElement>("[data-tab-bar]");
    const fixed = () => !!bar && bar.offsetHeight > 0 && getComputedStyle(bar).position === "fixed";
    const GAP = 8;
    let hid = false, frame = 0;
    const fit = (first: boolean) => {
      frame = 0;
      // Room for three options at least (or all, if fewer), measured from the rendered list.
      const need = Math.min(p.scrollHeight, 3 * (p.querySelector("li")?.offsetHeight ?? 44) + 16);
      // Measured from where the list itself begins (below the toggle, the menu's padding and the list's margin).
      const below = () => innerHeight - p.getBoundingClientRect().top - GAP;
      if (first && (below() < need || t.getBoundingClientRect().top < 0)) root.current?.scrollIntoView({ block: "start" });
      let barH = fixed() && !bar!.hasAttribute("data-hidden") ? bar!.offsetHeight : 0;
      if (barH && below() - barH < need) { bar!.setAttribute("data-hidden", ""); hid = true; barH = 0; }
      // A shown bar's height includes the safe area; without it, the safe area is kept clear instead. While the menu is
      // open, the page keeps clear for focus only what really covers its foot (normally 8.5rem, for the bar at its
      // tallest), so tabbing through the options scrolls the list, not the page.
      const foot = barH ? `${barH}px` : "env(safe-area-inset-bottom, 0px)";
      document.documentElement.style.scrollPaddingBottom = foot;
      setRoom(barH ? `${Math.max(below() - barH, 0)}px` : `max(calc(${below()}px - ${foot}), 0px)`);
    };
    const later = () => { if (!frame) frame = requestAnimationFrame(() => fit(false)); };
    fit(true);
    const watch = bar ? new MutationObserver(later) : null;
    if (bar) watch!.observe(bar, { attributes: true, attributeFilter: ["data-hidden"] });
    window.addEventListener("resize", later);
    return () => {
      cancelAnimationFrame(frame);
      watch?.disconnect();
      window.removeEventListener("resize", later);
      if (hid) bar?.removeAttribute("data-hidden");
      document.documentElement.style.removeProperty("scroll-padding-bottom");
      setRoom(undefined);
    };
  }, [open, overlay]);
  useEffect(() => {
    if (!open) return;
    const close = (focus: boolean) => {
      setOpen(false);
      if (focus && toggle.current?.offsetParent) toggle.current.focus({ preventScroll: true });
    };
    const key = (e: globalThis.KeyboardEvent) => e.key === "Escape" && close(true);
    const outside = (e: PointerEvent) => overlay && !root.current?.contains(e.target as Node) && close(false);
    const away = (e: FocusEvent) => e.relatedTarget instanceof Node && !root.current?.contains(e.relatedTarget) && close(false);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    const r = root.current;
    r?.addEventListener("focusout", away);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      r?.removeEventListener("focusout", away);
    };
  }, [open, overlay]);
  // Choosing an option closes the list: after a button (a selection on this page) focus returns to the toggle, which
  // now names the choice; a link navigates, and the browser moves the reading position to where it leads.
  const chose = (e: ReactMouseEvent) => {
    const t = (e.target as HTMLElement).closest("a, button");
    if (!t || !open) return;
    setOpen(false);
    if (t.tagName === "BUTTON" && toggle.current?.offsetParent) requestAnimationFrame(() => toggle.current?.focus({ preventScroll: true }));
  };
  const w = wide && WIDE[wide];
  return (
    <div ref={root} className={`${overlay ? "relative" : ""} ${className}`}>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={`items-center gap-2 border border-accent bg-card font-medium text-accent hover:bg-well [@media(scripting:none)]:hidden ${
          overlay
            ? "inline-flex min-h-11 rounded-full px-3.5 whitespace-nowrap @max-[16rem]:flex @max-[16rem]:w-full @max-[16rem]:flex-wrap @max-[16rem]:justify-between @max-[16rem]:py-1.5 @max-[16rem]:whitespace-normal @max-[16rem]:wrap-break-word"
            : "flex min-h-11 w-full flex-wrap rounded-xl px-4 py-1.5 text-left wrap-break-word"
        } ${w ? w.toggle : ""}`}
      >
        {summary}
        <Glyph name="chevron" className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={id}
        ref={panel}
        onClick={chose}
        style={overlay && room ? { maxHeight: room } : undefined}
        className={`${
          overlay
            ? `${open ? "" : "hidden"} absolute top-full right-0 z-20 mt-1.5 w-[min(22rem,calc(100vw-1rem))] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-card p-2 shadow-lg`
            : `${open ? "mt-2" : w ? w.closed : "[@media(scripting:enabled)]:hidden"}`
        } ${panelClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

/** The options of a menu opened by Disclosure, one per line; the current one is filled and bold, as in the row. */
export function MenuList({ children }: { children: ReactNode }) {
  return <ul className="flex flex-col gap-0.5">{children}</ul>;
}
/** One option in a MenuList: its link or button fills the line (styled here, so server pages can use it too). */
export function MenuItem({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <li
      className={`[&>*]:flex [&>*]:min-h-11 [&>*]:w-full [&>*]:items-center [&>*]:gap-2 [&>*]:rounded-xl [&>*]:px-3 [&>*]:py-1.5 [&>*]:text-left [&>*]:leading-snug ${
        on ? "[&>*]:bg-accent [&>*]:font-semibold [&>*]:text-on-accent" : "[&>*]:text-ink [&>*]:hover:bg-well"
      }`}
    >
      {children}
    </li>
  );
}

/** Two or three places to go next, each from a relationship the content already states. */
export function NextSteps({ items, title = "Where to go next" }: { items: { href: string; label: string; note: string; glyph: string }[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="mt-5 rounded-xl border border-line bg-tint px-4 py-3">
      <h3 className="flex items-center gap-2 font-semibold text-ink">
        <Glyph name="next" className="size-5 text-accent" /> {title}
      </h3>
      <ul className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-2">
        {items.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="flex min-h-11 items-start gap-2.5 rounded-lg border border-line bg-card px-3 py-2 hover:border-accent">
              <Glyph name={s.glyph} className="mt-0.5 size-5 text-accent" />
              <span className="min-w-0">
                <span className="block font-semibold text-accent underline underline-offset-2">{s.label}</span>
                <span className="block text-sm leading-snug text-ink-soft">{s.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Selection, kept in the address (#genesis, #era-10) so it can be shared, bookmarked and reached by Back.

/** The panel fades in when the reader changes the selection, not on arrival (and never with reduced motion). */
export function useFade(key: string) {
  const [first] = useState(key);
  return key === first ? "" : "explorer-fade";
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Bring a panel into view when it is out of sight (on a phone, below a long chooser), and move focus to its title. */
export function reveal(el: HTMLElement | null) {
  requestAnimationFrame(() => {
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top > window.innerHeight * 0.6 || top < 0) {
      el.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" });
      el.querySelector<HTMLElement>("[data-panel-title]")?.focus({ preventScroll: true });
    }
  });
}
/** Return to a chooser item (the "Back to…" link on a phone). */
export function backTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
  el.focus({ preventScroll: true });
}

export function useSelection(ids: string[], initial: string) {
  const [selected, setSelected] = useState(initial);
  const panel = useRef<HTMLDivElement>(null);
  const key = ids.join("|");
  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (key.split("|").includes(h)) setSelected(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [key]);
  const choose = useCallback((id: string, show = true) => {
    setSelected(id);
    history.replaceState(null, "", `#${id}`);
    if (show) reveal(panel.current);
  }, []);
  return { selected, choose, panel };
}

/** Left and Right (or Up and Down) move along a row of choices, Home and End go to either end. */
export function arrowKeys(ids: string[], selected: string, choose: (id: string, show?: boolean) => void, vertical = false) {
  return (e: KeyboardEvent) => {
    const i = ids.indexOf(selected);
    const next = { [vertical ? "ArrowDown" : "ArrowRight"]: i + 1, [vertical ? "ArrowUp" : "ArrowLeft"]: i - 1, Home: 0, End: ids.length - 1 }[e.key];
    if (next === undefined || next < 0 || next >= ids.length) return;
    e.preventDefault();
    choose(ids[next], false);
    document.getElementById(ids[next])?.focus();
  };
}

// ---------------------------------------------------------------------------------------------------------------
// The panel and its parts.

export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
export const linkCls = "text-accent underline underline-offset-2 hover:decoration-2";

export function Panel({ panel, label, children, className = "" }: { panel: RefObject<HTMLDivElement | null>; label: string; children: ReactNode; className?: string }) {
  return (
    <div ref={panel} role="region" aria-label={label} className={`scroll-mt-4 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}
export function PanelTitle({ eyebrow, glyph, christ, children }: { eyebrow?: ReactNode; glyph?: string; christ?: boolean; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3.5">
      {glyph && (
        <span
          className={`grid size-14 shrink-0 place-items-center rounded-full border-2 ${christ ? "border-feature-line bg-feature-button text-on-feature-button" : "border-gold bg-well text-accent"}`}
        >
          <Glyph name={glyph} className="size-7" />
        </span>
      )}
      <div className="min-w-0">
        {eyebrow && <p className="text-sm font-semibold tracking-wide text-gold-ink uppercase">{eyebrow}</p>}
        <h2 data-panel-title tabIndex={-1} className="type-h2 mt-0.5 text-ink outline-none">
          {children}
        </h2>
      </div>
    </div>
  );
}
export function Block({ title, glyph, children, className = "mt-5" }: { title: string; glyph?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="flex items-center gap-2 font-semibold text-ink">
        {glyph && <Glyph name={glyph} className="size-5 text-accent" />}
        {title}
      </h3>
      <div className="mt-1.5 leading-relaxed text-ink">{children}</div>
    </div>
  );
}
export function Passage({ passage, url }: { passage: string; url?: string }) {
  return url ? (
    <a href={url} {...ext} className={`font-semibold ${linkCls}`}>
      {passage}
      <span className="sr-only"> (opens the New American Bible on the USCCB site)</span>
    </a>
  ) : (
    <span className="font-semibold">{passage}</span>
  );
}
export function InlineLinks({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1">
      {items.map((l) => (
        <li key={l.href + l.label}>
          <Link href={l.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
/** Links as small labelled chips (people, books): easier to scan than a sentence of names. */
export function ChipLinks({ items, more }: { items: { href: string; label: string }[]; more?: { href: string; label: string } }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((l) => (
        <li key={l.href + l.label}>
          <Link href={l.href} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3 text-[0.95rem] text-ink hover:border-accent hover:text-accent">
            {l.label}
          </Link>
        </li>
      ))}
      {more && (
        <li>
          <Link href={more.href} className={`inline-flex min-h-11 items-center px-1 ${linkCls}`}>
            {more.label}
          </Link>
        </li>
      )}
    </ul>
  );
}
export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-accent px-4 font-semibold text-accent hover:bg-well">
      {children} <span aria-hidden>→</span>
    </Link>
  );
}
export function PrevNext({ ids, selected, choose, names, noun = "" }: { ids: string[]; selected: string; choose: (id: string, show?: boolean) => void; names: Record<string, string>; noun?: string }) {
  const i = ids.indexOf(selected);
  const btn =
    "inline-flex min-h-11 max-w-[48%] items-center gap-1.5 rounded-full border border-line bg-card px-4 text-left text-ink hover:border-accent disabled:opacity-40 disabled:hover:border-line";
  const go = (n: number) => {
    choose(ids[n], false);
    document.getElementById(ids[n])?.focus({ preventScroll: true });
  };
  return (
    <nav aria-label={`Previous and next ${noun}`.trim()} className="flex flex-wrap items-center justify-between gap-2">
      <button type="button" className={btn} disabled={i <= 0} onClick={() => go(i - 1)}>
        <span aria-hidden>←</span>
        <span className="truncate">
          <span className="sr-only">Previous: </span>
          {i > 0 ? names[ids[i - 1]] : "Previous"}
        </span>
      </button>
      <span className="text-sm text-ink-soft @max-[26rem]:hidden" aria-hidden>
        {i + 1} of {ids.length}
      </span>
      <button type="button" className={btn} disabled={i >= ids.length - 1} onClick={() => go(i + 1)}>
        <span className="truncate">
          <span className="sr-only">Next: </span>
          {i < ids.length - 1 ? names[ids[i + 1]] : "Next"}
        </span>
        <span aria-hidden>→</span>
      </button>
    </nav>
  );
}
/** On a phone the panel sits below the chooser: a way back to the item just chosen. */
export function BackToChooser({ id, label, always = false }: { id: string; label: string; always?: boolean }) {
  return (
    <button type="button" onClick={() => backTo(id)} className={`inline-flex min-h-11 items-center gap-1 text-sm ${linkCls} ${always ? "mt-2" : "mb-2 @min-[60rem]:hidden"}`}>
      <span aria-hidden>↑</span> {label}
    </button>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Lines between the nodes of a diagram. Nodes carry data-node="<id>" inside the box; the lines are measured from them
// after layout and redrawn when the box changes size. The diagram's meaning is also given in words beside it.

export type LineStyle = "parent" | "spouse" | "sibling" | "disciple" | "other" | "path";
/** One line between two nodes; a label is written on lines whose meaning the style alone does not give ("Uncle"). */
export type Edge = { from: string; to: string; style: LineStyle; label?: string };
const strokes: Record<LineStyle, { stroke: string; width: number; dash?: string }> = {
  parent: { stroke: "var(--color-accent)", width: 2 },
  spouse: { stroke: "var(--color-accent)", width: 5 },
  sibling: { stroke: "var(--color-ink-soft)", width: 2, dash: "1 5" },
  disciple: { stroke: "var(--color-accent)", width: 2, dash: "8 5" },
  other: { stroke: "var(--color-ink-soft)", width: 1.5, dash: "4 3" },
  path: { stroke: "var(--color-gold)", width: 3 },
};
/** A short sample of a line style, for legends. */
export function LineSample({ style }: { style: LineStyle }) {
  const s = strokes[style];
  return (
    <svg aria-hidden viewBox="0 0 36 10" className="h-2.5 w-9 shrink-0" strokeLinecap="round">
      <line x1="2" y1="5" x2="34" y2="5" stroke={s.stroke} strokeWidth={s.width} strokeDasharray={s.dash} />
      {style === "spouse" && <line x1="2" y1="5" x2="34" y2="5" stroke="var(--color-card)" strokeWidth={1.5} />}
    </svg>
  );
}

type Box = { l: number; r: number; t: number; b: number; cx: number; cy: number; w: number };
type Drawn = Edge & { d: string; at?: [number, number]; beside?: boolean };
/** A path through right-angled turns, its corners rounded. */
function elbow(points: [number, number][], radius = 7) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [p, c, n] = [points[i - 1], points[i], points[i + 1]];
    const r = Math.min(radius, Math.hypot(c[0] - p[0], c[1] - p[1]) / 2, Math.hypot(n[0] - c[0], n[1] - c[1]) / 2);
    const into = [Math.sign(c[0] - p[0]), Math.sign(c[1] - p[1])];
    const out = [Math.sign(n[0] - c[0]), Math.sign(n[1] - c[1])];
    d += ` L${c[0] - into[0] * r} ${c[1] - into[1] * r} Q${c[0]} ${c[1]} ${c[0] + out[0] * r} ${c[1] + out[1] * r}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last[0]} ${last[1]}`;
}
/**
 * Lay out the lines of a family or circle. A child's line comes down from the point between its two parents (or from a
 * single parent, or a teacher), so the children of one couple share a line. Spouses and siblings side by side are joined
 * across the gap between them, farther apart by an arc above; other relationships are drawn to one side of a node's
 * centre, so they never run into a parent's line, and carry their label.
 */
function layout(el: HTMLElement, edges: Edge[]): { w: number; h: number; lines: Drawn[] } {
  const b = el.getBoundingClientRect();
  const boxes = new Map<string, Box>();
  for (const n of el.querySelectorAll<HTMLElement>("[data-node]")) {
    const r = n.getBoundingClientRect();
    const l = r.left - b.left,
      t = r.top - b.top;
    boxes.set(n.dataset.node!, { l, r: l + r.width, t, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2, w: r.width });
  }
  const rowTop = Math.min(...[...boxes.values()].map((x) => x.t));
  const lines: Drawn[] = [];
  const tree = edges.filter((e) => e.style === "parent" || e.style === "disciple");
  for (const target of new Set(tree.map((e) => e.to))) {
    const into = tree.filter((e) => e.to === target);
    const t = boxes.get(target);
    if (!t) continue;
    const from = into.map((e) => boxes.get(e.from)).filter((x): x is Box => !!x);
    const couple = from.length === 2 && Math.abs(from[0].cy - from[1].cy) < 12 && from[0].cy < t.t;
    const origins: { e: Edge; x: number; y: number; s: Box }[] = couple
      ? [{ e: into[0], x: (from[0].cx + from[1].cx) / 2, y: from[0].cy, s: from[0] }]
      : into.flatMap((e) => (boxes.get(e.from) ? [{ e, x: boxes.get(e.from)!.cx, y: 0, s: boxes.get(e.from)! }] : []));
    for (const o of origins) {
      const below = o.s.cy < t.cy;
      const y1 = couple ? o.y : below ? o.s.b : o.s.t;
      const bar = below ? (o.s.b + t.t) / 2 : (t.b + o.s.t) / 2;
      const d = elbow([
        [o.x, y1],
        [o.x, bar],
        [t.cx, bar],
        [t.cx, below ? t.t : t.b],
      ]);
      // A couple's line belongs to both parents, so it lights up when either is selected.
      for (const e of couple ? into : [o.e]) lines.push({ ...e, d: couple && e !== into[0] ? "" : d });
    }
  }
  for (const e of edges.filter((x) => !tree.includes(x))) {
    const p = boxes.get(e.from),
      q = boxes.get(e.to);
    if (!p || !q) continue;
    let d: string;
    let at: [number, number];
    if (Math.abs(p.cy - q.cy) < 12) {
      const [l, r] = p.l < q.l ? [p, q] : [q, p];
      if (r.l - l.r < 48) {
        d = `M${l.r} ${l.cy} L${r.l} ${l.cy}`;
        at = [(l.r + r.l) / 2, l.t - 9];
      } else {
        // Arcs go above the row, except a labelled one in a lower row, which goes beneath it, clear of the parents' lines.
        const under = e.style === "other" && l.t > rowTop + 4;
        const [x1, x2] = [l.r - l.w * 0.22, r.l + r.w * 0.22];
        const y = under ? l.b : l.t;
        const lift = (under ? 1 : -1) * (16 + Math.min(14, (x2 - x1) / 20));
        d = `M${x1} ${y} C${x1} ${y + lift}, ${x2} ${y + lift}, ${x2} ${y}`;
        at = [(x1 + x2) / 2, y + lift * 0.75];
      }
    } else {
      const [u, w] = p.cy < q.cy ? [p, q] : [q, p];
      // Straight down runs a little left of centre; otherwise the line leaves and meets each node on the side facing the other.
      const straight = Math.abs(u.cx - w.cx) < 4;
      const side = straight ? -1 : Math.sign(w.cx - u.cx);
      const [x1, x2] = [u.cx + side * u.w * 0.3, w.cx + (straight ? side : -side) * w.w * 0.3];
      const m = (u.b + w.t) / 2;
      d = `M${x1} ${u.b} C${x1} ${m}, ${x2} ${m}, ${x2} ${w.t}`;
      at = [(x1 + x2) / 2, m];
      // A label on a line straight down is written just right of it, clear of the parents' lines.
      if (straight) {
        lines.push({ ...e, d, at: [x1 + 5, u.b + 11], beside: true });
        continue;
      }
    }
    lines.push({ ...e, d, at });
  }
  return { w: b.width, h: b.height, lines };
}

export function Connectors({ box, edges, active = [] }: { box: RefObject<HTMLElement | null>; edges: Edge[]; active?: string[] }) {
  const [drawn, setDrawn] = useState<{ w: number; h: number; lines: Drawn[] }>({ w: 0, h: 0, lines: [] });
  const key = JSON.stringify(edges);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const list = JSON.parse(key) as Edge[];
    const draw = () => setDrawn(layout(el, list));
    // The observer reports the box's size as soon as it starts observing, and again whenever it changes.
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    for (const n of el.querySelectorAll("[data-node]")) ro.observe(n);
    return () => ro.disconnect();
  }, [box, key]);
  const lit = (l: Edge) => !active.length || active.includes(l.from) || active.includes(l.to);
  // A couple's shared line is drawn once; it is lit if either parent, or the child, is selected.
  const shared = (l: Drawn) => drawn.lines.filter((x) => x.to === l.to && x.style === l.style && (x.d === "" || x === l));
  return (
    <>
      <svg aria-hidden className="pointer-events-none absolute inset-0 overflow-visible" width={drawn.w} height={drawn.h}>
        {[...drawn.lines]
          .filter((l) => l.d)
          .sort((a, c) => Number(shared(a).some(lit)) - Number(shared(c).some(lit)))
          .map((l) => {
            const s = strokes[l.style];
            const on = shared(l).some(lit);
            return (
              <g key={`${l.from}>${l.to}`} opacity={on ? 1 : 0.25} className="transition-opacity">
                <path d={l.d} fill="none" stroke={s.stroke} strokeWidth={s.width + (active.length && on ? 0.75 : 0)} strokeDasharray={s.dash} strokeLinecap="round" />
                {l.style === "spouse" && <path d={l.d} fill="none" stroke="var(--color-card)" strokeWidth={1.5} />}
              </g>
            );
          })}
      </svg>
      {drawn.lines
        .filter((l) => l.label && l.at)
        .map((l) => (
          <span
            key={`${l.from}>${l.to}`}
            aria-hidden
            style={{ left: l.at![0], top: l.at![1] }}
            className={`pointer-events-none absolute ${l.beside ? "" : "-translate-x-1/2"} -translate-y-1/2 rounded-md border border-line bg-card px-1.5 text-[0.7rem] leading-4 whitespace-nowrap text-ink-soft transition-opacity ${lit(l) ? "" : "opacity-40"}`}
          >
            {l.label}
          </span>
        ))}
    </>
  );
}
