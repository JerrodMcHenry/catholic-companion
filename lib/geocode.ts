// Find a Parish: turn a typed city, ZIP or postal code into a place. Runs in the browser.
//
// Production has NO place search for now. The public Nominatim service limits each application to one request
// per second in total across all users and asks for a proxy with caching; a static site cannot enforce that, so
// it is not used (see docs/release-readiness.md, "Geocoding compliance"). No other provider meets the project's
// free-without-overage rule today. Production pages therefore offer "Use my current location" only.
//
// Local development (`next dev`) uses komoot's public Photon demo server so the typed-search path can be
// exercised. It is never reachable in a production build. Only the typed text is sent, never coordinates.

export type Place = { label: string; detail: string; lat: number; lon: number; kind?: string };

const provider: "photon" | null = process.env.NODE_ENV === "development" ? "photon" : null;

export const geocoderAvailable = provider !== null;
export const geocoderName = provider ? "Photon (komoot, development only)" : "";
export const geocoderUrl = provider ? "https://photon.komoot.io/" : "";

export class GeocodeError extends Error {}

const join = (...parts: (string | undefined)[]) => [...new Set(parts.filter(Boolean))].join(", ");

type PhotonFeature = {
  geometry: { coordinates: [number, number] };
  properties: { name?: string; city?: string; county?: string; state?: string; country?: string; postcode?: string; type?: string; osm_value?: string };
};

async function photon(text: string, lang: string, signal: AbortSignal): Promise<Place[]> {
  const params = new URLSearchParams({ q: text, limit: "6" });
  if (["en", "de", "fr"].includes(lang)) params.set("lang", lang);
  const res = await fetch(`https://photon.komoot.io/api/?${params}`, { signal, referrerPolicy: "strict-origin-when-cross-origin" });
  if (!res.ok) throw new GeocodeError(`Photon ${res.status}`);
  const { features = [] } = (await res.json()) as { features?: PhotonFeature[] };
  return features.map(({ geometry, properties: p }) => ({
    label: p.type === "postcode" || (!p.name && p.postcode) ? join(p.postcode, p.city) : p.name || p.city || p.county || "",
    detail: join(p.city !== p.name ? p.city : undefined, p.state, p.country),
    lat: geometry.coordinates[1],
    lon: geometry.coordinates[0],
    kind: p.type === "other" ? p.osm_value : p.type,
  }));
}

// Counties, states and countries go last: a large area's centre may be far from its churches.
const RANK: Record<string, number> = { county: 1, state: 2, country: 3 }; // Everything else keeps the geocoder's order.
const BROAD: Record<string, string> = { county: "County or district", state: "State or region", country: "Country" };
const rank = (p: Place) => RANK[p.kind ?? ""] ?? 0;

// Courtesy limits for a shared free service: at most one request per second from this browser, and the same
// text is never looked up twice in one visit.
const MIN_INTERVAL_MS = 1100;
let lastRequest = 0;
const cache = new Map<string, Place[]>();

// Up to six distinct places, best first. Places with the same name and region are listed once.
export async function geocode(text: string, lang: string, signal: AbortSignal): Promise<Place[]> {
  const query = text.trim().slice(0, 120);
  if (!query || !provider) return [];
  const key = `${provider}|${lang}|${query.toLowerCase()}`;
  const cached = cache.get(key);
  if (cached) return cached;
  const wait = lastRequest + MIN_INTERVAL_MS - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastRequest = Date.now();
  const places = await photon(query, lang, signal);
  const seen = new Set<string>();
  const result = places
    .map((p, i) => ({ ...p, i, detail: BROAD[p.kind ?? ""] ? join(BROAD[p.kind!], p.detail) : p.detail }))
    .sort((a, b) => rank(a) - rank(b) || a.i - b.i)
    .filter((p) => {
      const k = `${p.label}|${p.detail}`.toLowerCase();
      if (!p.label || !Number.isFinite(p.lat) || !Number.isFinite(p.lon) || seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .map((p): Place => ({ label: p.label, detail: p.detail, lat: p.lat, lon: p.lon, kind: p.kind }));
  cache.set(key, result);
  return result;
}
