"use client";

// A row of choices with one panel shown at a time (Defend, 2026-12-15): the Bible books on Defend, the traditions to
// compare, the steps of the study path and the parts of a topic's evidence map. A tab list in the WAI-ARIA pattern:
// Left/Right (Up/Down in a column) move between choices and show them, Home and End go to either end. Every panel is in
// the page's HTML, so its links can be found and followed without JavaScript (then all panels show).

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { BackToChooser, reveal } from "@/components/explorer-ui";

export type ChooserItem = { id: string; tab: ReactNode; panel: ReactNode };
type Variant = "chips" | "tiles" | "steps";

const tabClass: Record<Variant, (on: boolean) => string> = {
  chips: (on) =>
    `inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-full border px-4 py-1 text-left text-[0.95rem] transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent" : "border-line bg-card text-ink hover:border-gold"}`,
  tiles: (on) =>
    `flex h-full min-h-14 w-full items-start gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-colors ${on ? "border-accent bg-accent text-on-accent" : "border-line bg-card text-ink hover:border-gold"}`,
  steps: (on) =>
    `group flex w-full min-h-12 items-start gap-3 rounded-xl px-2 py-2 text-left transition-colors ${on ? "bg-tint" : "hover:bg-tint/60"}`,
};
const listClass: Record<Variant, string> = {
  chips: "flex flex-wrap gap-1.5", // every option in sight, wrapping (mobile section navigation, 2026-12-20)
  tiles: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",
  steps:
    "relative space-y-1 before:absolute before:top-5 before:bottom-5 before:left-[1.5625rem] before:w-px before:bg-line",
};

export function Chooser({
  label,
  items,
  initial,
  variant = "chips",
  className = "",
  panelClassName = "",
  listClassName,
  back,
  followHash = false,
}: {
  label: string;
  items: ChooserItem[];
  initial?: string;
  variant?: Variant;
  className?: string;
  panelClassName?: string;
  listClassName?: string;
  /** A "Back to…" link after the panel that returns to the selected choice (long panels on a phone). */
  back?: string;
  /** The Holy Mass (Phase 2, 2026-12-19): a link to `#<choice id>`, or to an anchor inside a panel (`/mass#mass-gloria`),
   *  shows that panel and brings the anchor into view, on arrival and when the hash changes. Off by default, so the
   *  other choosers behave as before. */
  followHash?: boolean;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [selected, setSelected] = useState(initial ?? items[0]?.id);
  const [changed, setChanged] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  // The anchor to bring into view once its panel is shown (a new object each time, so the same anchor can repeat).
  const [target, setTarget] = useState<{ id: string }>();
  const keys = items.map((i) => i.id).join("|");
  useEffect(() => {
    if (!followHash) return;
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (!h) return;
      if (keys.split("|").includes(h)) return setSelected(h);
      const el = document.getElementById(h);
      const owner = el && root.current?.contains(el) ? el.closest<HTMLElement>("[data-choice]")?.dataset.choice : undefined;
      if (owner) {
        setSelected(owner);
        setTarget({ id: h });
      }
    };
    read();
    // A link to the anchor already in the address fires no hashchange (Phase 4: the moment index on /mass, after another
    // group was chosen by hand), so a click on such a link is followed here.
    const same = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (a && a.getAttribute("href") === location.hash) read();
    };
    window.addEventListener("hashchange", read);
    document.addEventListener("click", same);
    return () => {
      window.removeEventListener("hashchange", read);
      document.removeEventListener("click", same);
    };
  }, [followHash, keys]);
  // Once the panel holding the anchor is shown (the same render), scroll to the anchor and move focus there.
  useEffect(() => {
    const el = target && document.getElementById(target.id);
    if (!el) return;
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.scrollIntoView({ block: "start" });
    el.focus({ preventScroll: true });
  }, [target]);
  const tabId = (id: string) => `${uid}-tab-${id}`;
  const panelId = (id: string) => `${uid}-panel-${id}`;
  const choose = (id: string, show: boolean) => {
    setSelected(id);
    setChanged(true);
    if (show && variant !== "chips") reveal(panel.current);
  };
  const onKey = (e: KeyboardEvent) => {
    const ids = items.map((i) => i.id);
    const i = ids.indexOf(selected);
    const column = variant === "steps";
    const next = {
      [column ? "ArrowDown" : "ArrowRight"]: i + 1,
      [column ? "ArrowUp" : "ArrowLeft"]: i - 1,
      Home: 0,
      End: ids.length - 1,
    }[e.key];
    if (next === undefined || next < 0 || next >= ids.length) return;
    e.preventDefault();
    choose(ids[next], false);
    document.getElementById(tabId(ids[next]))?.focus();
  };
  const list = (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={variant === "steps" ? "vertical" : "horizontal"}
      className={listClassName ?? listClass[variant]}
      onKeyDown={onKey}
    >
      {items.map((it) => {
        const on = it.id === selected;
        return (
          <button
            key={it.id}
            id={tabId(it.id)}
            type="button"
            role="tab"
            aria-selected={on}
            aria-controls={panelId(it.id)}
            tabIndex={on ? 0 : -1}
            onClick={() => choose(it.id, true)}
            className={`${tabClass[variant](on)} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink`}
            data-selected={on ? "" : undefined}
          >
            {it.tab}
          </button>
        );
      })}
    </div>
  );
  return (
    <div ref={root} className={className} data-chooser>
      {/* Without JavaScript every panel shows. The rule sits in Tailwind's base layer: an !important rule there outranks
          an unlayered one, so the preflight's `[hidden]{display:none!important}` would otherwise win (Phase 8B). */}
      <noscript>
        <style>
          {"@layer base{[data-chooser] [role=tabpanel][hidden]{display:block!important}}[data-chooser] [data-back]{display:none}"}
        </style>
      </noscript>
      {variant === "chips" ? (
        <div className="pt-2 pb-2">{list}</div>
      ) : (
        list
      )}
      <div ref={panel} className={`scroll-mt-4 ${panelClassName}`}>
        {items.map((it) => (
          <div
            key={it.id}
            id={panelId(it.id)}
            role="tabpanel"
            aria-labelledby={tabId(it.id)}
            tabIndex={0}
            hidden={it.id !== selected}
            data-choice={followHash ? it.id : undefined}
            className={`rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink ${changed ? "explorer-fade" : ""}`}
          >
            {it.panel}
          </div>
        ))}
      </div>
      {back && (
        <div data-back>
          <BackToChooser id={tabId(selected)} label={back} always />
        </div>
      )}
    </div>
  );
}
