"use client";

// A row of choices with one panel shown at a time (Defend, 2026-12-15): the Bible books on Defend, the traditions to
// compare, the steps of the study path and the parts of a topic's evidence map. A tab list in the WAI-ARIA pattern:
// Left/Right (Up/Down in a column) move between choices and show them, Home and End go to either end. Every panel is in
// the page's HTML, so its links can be found and followed without JavaScript (then all panels show).

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { BackToChooser, reveal, ScrollRow } from "@/components/explorer-ui";

export type ChooserItem = { id: string; tab: ReactNode; panel: ReactNode };
type Variant = "chips" | "tiles" | "steps";

const tabClass: Record<Variant, (on: boolean) => string> = {
  chips: (on) =>
    `inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-[0.95rem] whitespace-nowrap transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent" : "border-line bg-card text-ink hover:border-gold"}`,
  tiles: (on) =>
    `flex h-full min-h-14 w-full items-start gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-colors ${on ? "border-accent bg-accent text-on-accent" : "border-line bg-card text-ink hover:border-gold"}`,
  steps: (on) =>
    `group flex w-full min-h-12 items-start gap-3 rounded-xl px-2 py-2 text-left transition-colors ${on ? "bg-tint" : "hover:bg-tint/60"}`,
};
const listClass: Record<Variant, string> = {
  chips: "flex w-max gap-1.5",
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
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [selected, setSelected] = useState(initial ?? items[0]?.id);
  const [changed, setChanged] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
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
            className={`${tabClass[variant](on)} shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink`}
            data-selected={on ? "" : undefined}
          >
            {it.tab}
          </button>
        );
      })}
    </div>
  );
  return (
    <div className={className} data-chooser>
      {/* Without JavaScript every panel shows. The rule sits in Tailwind's base layer: an !important rule there outranks
          an unlayered one, so the preflight's `[hidden]{display:none!important}` would otherwise win (Phase 8B). */}
      <noscript>
        <style>
          {"@layer base{[data-chooser] [role=tabpanel][hidden]{display:block!important}}[data-chooser] [data-back]{display:none}"}
        </style>
      </noscript>
      {variant === "chips" ? (
        <ScrollRow className="-mx-1.5 overflow-x-auto px-1.5 pt-2 pb-2">
          {list}
        </ScrollRow>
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
