// D3 (approved F5B): search words never go into the page address. A search box on another page hands its words
// to the search page here, in memory, so they are not written to the address bar, browser history, the host's
// request logs or any browser storage. They are gone on reload, by design.

let pending = "";
// The page the search started from, when it asks to be offered as the way back (Defend the Faith, 2026-12-16).
let origin: { href: string; label: string } | null = null;

/** Called by a search box on another page just before it opens the search page. */
export function handOff(query: string, from: { href: string; label: string } | null = null) {
  pending = query;
  origin = from;
}

/** The page the handed-over search came from, if it asked to be offered as the way back. */
export function peekHandoffFrom() {
  return origin;
}

/** Read by the search page as it starts. Reading does not clear it (React may run initializers twice). */
export function peekHandoff() {
  return pending;
}

/** Called once the search page has taken the words. */
export function clearHandoff() {
  pending = "";
  origin = null;
}
