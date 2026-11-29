// Find a Parish: pure helpers shared by the page and the data build (scripts/parishes/build.mjs).
// No network, no storage, no React. The church data itself is generated from OpenStreetMap (ODbL)
// into public/parishes/ and is never imported here.

export const CELL_DEGREES = 0.5; // Grid cell size of the static data files (about 55 km north to south).
export const SEARCH_RADII_KM = [25, 50, 100]; // Widen the search until at least MIN_RESULTS churches are found.
export const MIN_RESULTS = 5;
export const MAX_RESULTS = 30;

export type Kind = "church" | "cathedral" | "chapel" | "monastery";

// One church as stored in a cell file: [id, name, lat, lon, kind, rite, website, phone, address].
// id is the OpenStreetMap element ("n123", "w456", "r789"); rite is "" for Latin (Roman) Catholic churches.
export type ChurchRecord = [string, string, number, number, Kind, string, string, string, string];

export type Church = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  kind: Kind;
  rite: string;
  website?: string;
  phone?: string;
  address?: string;
};

// Records come from OpenStreetMap (untrusted). The build already validates links and numbers; they are checked
// again here so a damaged or altered data file can never produce a script link or a malformed phone link.
export const fromRecord = ([id, name, lat, lon, kind, rite, website, phone, address]: ChurchRecord): Church => ({
  id: String(id),
  name: String(name),
  lat: Number(lat),
  lon: Number(lon),
  kind: (["church", "cathedral", "chapel", "monastery"] as const).includes(kind) ? kind : "church",
  rite: typeof rite === "string" ? rite : "",
  website: safeWebsite(website),
  phone: safePhone(phone),
  address: address ? String(address) : undefined,
});

// Eastern Catholic Churches in communion with Rome, keyed by OpenStreetMap denomination value.
export const EASTERN_RITES: Record<string, string> = {
  greek_catholic: "Greek Catholic",
  ukrainian_greek_catholic: "Ukrainian Greek Catholic",
  romanian_greek_catholic: "Romanian Greek Catholic",
  ruthenian_catholic: "Ruthenian Catholic",
  byzantine_catholic: "Byzantine Catholic",
  maronite: "Maronite Catholic",
  melkite: "Melkite Greek Catholic",
  chaldean: "Chaldean Catholic",
  "syro-malabar": "Syro-Malabar Catholic",
  syro_malabar: "Syro-Malabar Catholic",
  "syro-malankara": "Syro-Malankara Catholic",
  armenian_catholic: "Armenian Catholic",
  coptic_catholic: "Coptic Catholic",
  syriac_catholic: "Syriac Catholic",
  ethiopian_catholic: "Ethiopian Catholic",
  eritrean_catholic: "Eritrean Catholic",
};
export const LATIN_DENOMINATIONS = ["roman_catholic", "catholic", "latin"];

const KIND_LABEL: Record<Kind, string> = {
  church: "Catholic church",
  cathedral: "Cathedral",
  chapel: "Chapel",
  monastery: "Monastery church",
};

// "Catholic church", "Chapel", "Ukrainian Greek Catholic church", "Maronite Catholic cathedral".
// Parish status is never claimed: OpenStreetMap has no reliable tag for it.
export function churchLabel(kind: Kind, rite: string) {
  if (!rite) return KIND_LABEL[kind];
  return `${rite} ${kind === "church" ? "church" : KIND_LABEL[kind].toLowerCase()}`;
}

// Longitude cell indexes run from -360 to 359 for a 0.5° grid; wrap across the antimeridian.
const LON_CELLS = Math.round(360 / CELL_DEGREES);
const wrapLonIndex = (j: number) => ((((j + LON_CELLS / 2) % LON_CELLS) + LON_CELLS) % LON_CELLS) - LON_CELLS / 2;
const LAT_MIN = Math.round(-90 / CELL_DEGREES);
const LAT_MAX = Math.round(90 / CELL_DEGREES) - 1;

export function cellOf(lat: number, lon: number) {
  const i = Math.min(LAT_MAX, Math.max(LAT_MIN, Math.floor(lat / CELL_DEGREES)));
  return `${i}_${wrapLonIndex(Math.floor(lon / CELL_DEGREES))}`;
}

// Every cell that a circle of radiusKm around (lat, lon) touches, so searches near cell edges and the
// antimeridian load the neighbouring files too.
export function cellsAround(lat: number, lon: number, radiusKm: number): string[] {
  const dLat = radiusKm / 110.574;
  const cos = Math.cos((Math.min(89, Math.abs(lat)) * Math.PI) / 180);
  const dLon = Math.min(180, radiusKm / (111.32 * cos));
  const i0 = Math.max(LAT_MIN, Math.floor((lat - dLat) / CELL_DEGREES));
  const i1 = Math.min(LAT_MAX, Math.floor((lat + dLat) / CELL_DEGREES));
  const j0 = Math.floor((lon - dLon) / CELL_DEGREES);
  const j1 = Math.floor((lon + dLon) / CELL_DEGREES);
  const cells = new Set<string>();
  for (let i = i0; i <= i1; i++) {
    for (let j = j0; j <= j1 && j - j0 < LON_CELLS; j++) cells.add(`${i}_${wrapLonIndex(j)}`);
  }
  return [...cells];
}

// Great-circle ("straight-line") distance in kilometres.
export function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const r = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * r) / 2) ** 2 +
    Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return 2 * 6371.0088 * Math.asin(Math.min(1, Math.sqrt(a)));
}

export type Nearby = Church & { km: number };

export function nearest(churches: Church[], lat: number, lon: number, radiusKm: number, limit = MAX_RESULTS): Nearby[] {
  return churches
    .map((c) => ({ ...c, km: distanceKm(lat, lon, c.lat, c.lon) }))
    .filter((c) => c.km <= radiusKm)
    .sort((a, b) => a.km - b.km || a.name.localeCompare(b.name))
    .slice(0, limit);
}

export type Unit = "km" | "mi";

// Miles where people measure distance in miles; kilometres elsewhere.
export function defaultUnit(locale: string): Unit {
  const region = locale.split(/[-_]/)[1]?.toUpperCase();
  return region === "US" || region === "GB" || region === "LR" || region === "MM" ? "mi" : "km";
}

export function formatDistance(km: number, unit: Unit, locale = "en") {
  const value = unit === "mi" ? km / 1.609344 : km;
  const digits = value < 10 ? 1 : 0;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value)} ${unit}`;
}

// Only http(s) links are shown. Bare "www." addresses get https; anything else is dropped.
export function safeWebsite(raw: string | undefined) {
  const first = raw?.split(";")[0].trim();
  if (!first) return undefined;
  try {
    const url = new URL(/^www\./i.test(first) ? `https://${first}` : first);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

// A phone number to display, and the digits for a tel: link. Values that do not look like a number are dropped.
export function safePhone(raw: string | undefined) {
  const first = raw?.split(";")[0].trim();
  if (!first || !/^\+?[\d\s().\-/]{5,}$/.test(first)) return undefined;
  const digits = first.replace(/[^\d+]/g, "");
  return digits.replace(/\+/g, "").length >= 5 ? first : undefined;
}
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// For merging the same church mapped twice (a point and a building outline) under slightly different names.
export function normalizeName(name: string) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[’'`.,()\-]/g, " ")
    .replace(/\bsaint\b|\bste?\b/g, "st")
    .replace(/\b(the|church|roman|catholic|parish|of)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Links to the user's own maps app. Only the church's coordinates are sent, never the user's location.
export function directionsLinks(c: Pick<Church, "lat" | "lon" | "name">) {
  const at = `${c.lat.toFixed(6)},${c.lon.toFixed(6)}`;
  return [
    { label: "Apple Maps", href: `https://maps.apple.com/?daddr=${at}&q=${encodeURIComponent(c.name)}` },
    { label: "Google Maps", href: `https://www.google.com/maps/dir/?api=1&destination=${at}` },
    { label: "OpenStreetMap", href: `https://www.openstreetmap.org/directions?to=${encodeURIComponent(at)}` },
  ];
}

export function osmUrl(id: string) {
  const type = { n: "node", w: "way", r: "relation" }[id[0]];
  return type ? `https://www.openstreetmap.org/${type}/${id.slice(1)}` : undefined;
}
