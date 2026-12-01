// D3 (approved F5B): search words never go into the page address. A search box on another page hands its words
// to the search page here, in memory, so they are not written to the address bar, browser history, the host's
// request logs or any browser storage. They are gone on reload, by design.

let pending = "";

/** Called by a search box on another page just before it opens the search page. */
export function handOff(query: string) {
  pending = query;
}

/** Read by the search page as it starts. Reading does not clear it (React may run initializers twice). */
export function peekHandoff() {
  return pending;
}

/** Called once the search page has taken the words. */
export function clearHandoff() {
  pending = "";
}
