"use client";

// A link to a place on the same page (#id), for Defend and its argument pages (2026-12-16).
//
// The browser's own jump to #id adds a history entry with no state. The app router ignores Back or Forward into such an
// entry from another page (node_modules/next/dist/client/components/app-router.js, handlePopState: no state, no
// action), so the address changes and the previous page stays on screen. Here the browser still makes its own jump
// (scrolling, :target, focus and the hashchange that OpenOnHash and the Defend switcher follow are unchanged); the new
// entry is then given the state of the entry it was made from: the same page, so Back and Forward show it. Without
// JavaScript, or for an address elsewhere, this is an ordinary link.
import type { ComponentProps, MouseEvent } from "react";

export function HashLink({ href, onClick, ...props }: ComponentProps<"a"> & { href: string }) {
  const keep = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!href.startsWith("#") || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const state: unknown = window.history.state;
    if (state == null || window.location.hash === href) return; // nothing to keep, or no new entry
    window.addEventListener("hashchange", () => window.history.replaceState(state, "", window.location.href), { once: true });
  };
  return <a href={href} onClick={keep} {...props} />;
}
