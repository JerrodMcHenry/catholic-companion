"use client";

// Defend's four experiences (2026-12-15): Find an Answer, Compare Beliefs, Explore the Evidence and Study Apologetics,
// one shown at a time. Each has its own address (#find, #compare, #evidence, #study), so it can be shared, bookmarked
// and reached with Back and Forward. Every older anchor (#subjects, #traditions, #history, #pathway, #verses, ...)
// still works: a link to anything inside an experience opens that experience and goes to it. All four are in the page's
// HTML; without JavaScript they are shown one after another.

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Glyph } from "@/components/explorer-ui";

export type Experience = {
  id: string;
  title: string;
  purpose: string;
  glyph: string;
  content: ReactNode;
};

export function DefendExperiences({
  experiences,
}: {
  experiences: Experience[];
}) {
  const ids = experiences.map((e) => e.id);
  const [current, setCurrent] = useState(ids[0]);
  const [changed, setChanged] = useState(false);
  const [target, setTarget] = useState<{ id: string; n: number } | null>(null);
  const nav = useRef<HTMLElement>(null);
  const key = ids.join("|");

  // Which experience the address points to, and what to bring into view once it is shown.
  useEffect(() => {
    const all = key.split("|");
    let n = 0;
    const sync = (arrival: boolean) => {
      const hash = decodeURIComponent(location.hash.slice(1));
      const el = hash ? document.getElementById(hash) : null;
      const mode = !hash
        ? all[0]
        : all.includes(hash)
          ? hash
          : (el?.closest<HTMLElement>("[data-experience]")?.dataset
              .experience ?? null);
      if (!mode) return;
      setCurrent((prev) => {
        if (prev !== mode && !arrival) setChanged(true);
        return mode;
      });
      if (!(arrival && !hash)) setTarget({ id: hash, n: ++n });
    };
    sync(true);
    const onChange = () => sync(false);
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("popstate", onChange);
    };
  }, [key]);

  // After the experience is shown: an experience's own address brings its choices into view (they usually already
  // are); any other anchor opens the disclosures around it and goes to it.
  useLayoutEffect(() => {
    if (!target) return;
    const all = key.split("|");
    if (!target.id || all.includes(target.id)) {
      const top = nav.current?.getBoundingClientRect().top ?? 0;
      if (top < 0 || top > window.innerHeight * 0.5)
        nav.current?.scrollIntoView({ block: "start" });
      return;
    }
    const el = document.getElementById(target.id);
    if (!el) return;
    for (
      let d = el.closest("details");
      d;
      d = d.parentElement?.closest("details") ?? null
    )
      d.open = true;
    el.scrollIntoView({ block: "start" });
  }, [target, current, key]);

  // Choosing an experience adds a history entry (so Back returns to the one before) without jumping the page.
  const choose = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
      return;
    e.preventDefault();
    if (id === current && location.hash === `#${id}`) return;
    history.pushState(null, "", `#${id}`);
    setChanged(true);
    setCurrent(id);
  };

  return (
    <>
      {/* Without JavaScript every experience shows: the [hidden] rule sits in Tailwind's base layer, because an !important rule there outranks an unlayered one and the preflight's `[hidden]{display:none!important}` would otherwise win (see components/chooser.tsx). */}
      <noscript>
        <style>{"@layer base{[data-experience][hidden]{display:block!important}}"}</style>
      </noscript>
      <nav
        ref={nav}
        aria-label="Ways to use Defend the Faith"
        className="mt-5 scroll-mt-4"
      >
        <ul className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {experiences.map((x) => {
            const on = x.id === current;
            return (
              <li key={x.id}>
                <a
                  href={`#${x.id}`}
                  onClick={choose(x.id)}
                  aria-current={on ? "true" : undefined}
                  className={`flex h-full min-h-16 flex-col gap-1 rounded-2xl border px-3 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink sm:px-4 ${on ? "border-accent bg-accent text-on-accent shadow-sm" : "border-line bg-card text-ink hover:border-gold hover:bg-tint"}`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-lg ${on ? "bg-on-accent/15" : "bg-tint text-accent"}`}
                    >
                      <Glyph name={x.glyph} className="size-5" />
                    </span>
                    <span className="text-[1.0625rem] leading-tight font-semibold">
                      {x.title}
                    </span>
                  </span>
                  <span
                    className={`text-[0.9375rem] leading-snug ${on ? "text-on-accent" : "text-ink-soft"}`}
                  >
                    {x.purpose}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      {experiences.map((x) => (
        <div
          key={x.id}
          id={x.id}
          data-experience={x.id}
          hidden={x.id !== current}
          className={`scroll-mt-4 ${changed ? "explorer-fade" : ""}`}
        >
          {x.content}
        </div>
      ))}
    </>
  );
}
