"use client";

// Used by the Rosary page (F3C), Journey to Catholicism, topic pages ("Learn more", and each objection since
// 2026-12-15) and Defend: content kept in closed disclosures, where a link to something inside one should open it.
import { useEffect } from "react";

/** Opens a closed disclosure when the address points into it (a set of mysteries, or a prayer in the steps), on
 *  arrival and when the hash changes. Some browsers do this themselves; this makes it dependable. */
export function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      // The target itself when it is a disclosure (an objection, #objection-…), and every disclosure around it.
      let opened = false;
      for (let d = el.closest("details"); d; d = d.parentElement?.closest("details") ?? null) {
        if (!d.open) { d.open = true; opened = true; }
      }
      if (opened) el.scrollIntoView();
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
