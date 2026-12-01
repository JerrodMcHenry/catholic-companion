"use client";

// Shared by the Rosary page (F3C) and the homepage's Life's Greatest Questions (F3D): both keep content in closed
// disclosures, and a link to something inside one should open it.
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
