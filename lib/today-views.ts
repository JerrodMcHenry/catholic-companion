// The Daily Catholic Companion's views and times of prayer (2026-12-15), shared by the page (app/today/page.tsx) and
// its browser part (components/today-views.tsx).

export const TODAY_VIEWS = [
  { id: "overview", label: "Overview", glyph: "dawn" },
  { id: "readings", label: "Scripture", glyph: "book" },
  { id: "pray", label: "Prayer", glyph: "flame" },
  { id: "rosary", label: "Rosary", glyph: "cross" },
  { id: "saint", label: "Saints", glyph: "people" },
  { id: "season", label: "Season", glyph: "stars" },
  { id: "study", label: "Sunday", glyph: "church" },
  { id: "live", label: "Live", glyph: "heart" },
] as const;
export const PERIODS = [
  { id: "morning", label: "Morning" },
  { id: "walking", label: "Daytime" },
  { id: "evening", label: "Evening" },
] as const;

/** Every address on the page and the view it opens. */
export const VIEW_OF: Record<string, string> = {
  overview: "overview",
  growing: "overview",
  readings: "readings",
  pray: "pray",
  morning: "pray",
  walking: "pray",
  evening: "pray",
  rosary: "rosary",
  saint: "saint",
  season: "season",
  study: "study",
  live: "live",
};
export const PERIOD_IDS = ["morning", "walking", "evening"];
/** The time of prayer the device's clock suggests: morning until noon, the day until five, then the evening. */
export const periodNow = () => {
  const h = new Date().getHours();
  return h >= 4 && h < 12
    ? "morning"
    : h >= 12 && h < 17
      ? "walking"
      : "evening";
};

/** The script placed before the page's content: the same rules as components/today-views.tsx, so the right view is drawn the first time. */
export const TODAY_BOOT = `(function(){var V=${JSON.stringify(VIEW_OF)},h=decodeURIComponent(location.hash.slice(1)),d=document.documentElement,n=new Date().getHours();d.dataset.tv=V[h]||"overview";d.dataset.tp=${JSON.stringify(PERIOD_IDS)}.indexOf(h)>=0?h:n>=4&&n<12?"morning":n>=12&&n<17?"walking":"evening"})()`;
