"use client";

// Used by the Rosary page (F3C) and Journey to Catholicism (the homepage's questions stopped using it in NE1): content
// kept in closed disclosures, where a link to something inside one should open it.
import { useEffect } from "react";

/** Opens a closed disclosure when the address points into it (a set of mysteries, or a prayer in the steps), on
 *  arrival and when the hash changes. Some browsers do this themselves; this makes it dependable. */
export function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const d = el?.closest("details");
      if (el && d && !d.open) { d.open = true; el.scrollIntoView(); }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
