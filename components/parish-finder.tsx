"use client";

// Find a Parish. Everything runs in the browser:
// - "Use my current location" asks for the position only when pressed; it stays in memory and is never stored,
//   put in a URL, or sent anywhere. Static data files for the surrounding area are fetched from this site.
// - A typed place is sent to the geocoder (see lib/geocode.ts) and nowhere else.
// - Distances are straight-line and computed here. The list works on its own if the map cannot load.

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { geocode, geocoderAvailable, geocoderName, geocoderUrl, type Place } from "@/lib/geocode";
import {
  MIN_RESULTS,
  SEARCH_RADII_KM,
  cellsAround,
  churchLabel,
  defaultUnit,
  directionsLinks,
  formatDistance,
  fromRecord,
  nearest,
  osmUrl,
  telHref,
  type Church,
  type ChurchRecord,
  type Nearby,
  type Unit,
} from "@/lib/parishes";

// If the map code itself cannot be downloaded, report failure so the list carries on alone.
function MapUnavailable({ onFail }: { onFail: () => void }) {
  useEffect(onFail, [onFail]);
  return null;
}
const ParishMap = dynamic(() => import("@/components/parish-map").catch(() => ({ default: MapUnavailable })), {
  ssr: false,
  loading: () => <div className="h-full rounded-2xl border border-line bg-tint" aria-hidden="true" />,
});

type Manifest = { version: string; generated: string; path: string; cells: Record<string, number> };
type Origin = { lat: number; lon: number; label: string; device: boolean; accuracyKm?: number };
type Phase = "idle" | "locating" | "geocoding" | "choose" | "loading" | "results" | "empty" | "error";

// Downloaded data is kept in memory for this visit only.
let manifestPromise: Promise<Manifest> | null = null;
const cellCache = new Map<string, Promise<Church[]>>();

function loadManifest() {
  manifestPromise ??= fetch("/parishes/manifest.json", { signal: AbortSignal.timeout(20_000) }).then((r) => {
    if (!r.ok) throw new Error(`manifest ${r.status}`);
    return r.json() as Promise<Manifest>;
  });
  manifestPromise.catch(() => (manifestPromise = null));
  return manifestPromise;
}

function loadCell(m: Manifest, key: string) {
  let p = cellCache.get(key);
  if (!p) {
    p = fetch(`/parishes/${m.path}${key}.json`, { signal: AbortSignal.timeout(20_000) })
      .then((r) => {
        if (!r.ok) throw new Error(`cell ${r.status}`);
        return r.json() as Promise<{ items: ChurchRecord[] }>;
      })
      .then((d) => d.items.map(fromRecord));
    p.catch(() => cellCache.delete(key));
    cellCache.set(key, p);
  }
  return p;
}

// Widen from 25 to 50 to 100 km until enough churches are found, loading only the cells each radius touches.
async function findNear(lat: number, lon: number) {
  const m = await loadManifest();
  for (const radius of SEARCH_RADII_KM) {
    const keys = cellsAround(lat, lon, radius).filter((k) => m.cells[k]);
    const churches = (await Promise.all(keys.map((k) => loadCell(m, k)))).flat();
    const found = nearest(churches, lat, lon, radius);
    if (found.length >= MIN_RESULTS || radius === SEARCH_RADII_KM.at(-1)) return { found, radius, manifest: m };
  }
  throw new Error("unreachable");
}

const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 font-semibold transition-colors disabled:opacity-60";
const chip = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
const icon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const External = () => (
  <svg {...icon} className="size-4 shrink-0">
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

export function ParishFinder() {
  const inputId = useId();
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [query, setQuery] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [places, setPlaces] = useState<Place[]>([]);
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [results, setResults] = useState<Nearby[]>([]);
  const [radius, setRadius] = useState(SEARCH_RADII_KM[0]);
  const [unit, setUnit] = useState<Unit>(() => (typeof navigator === "undefined" ? "km" : defaultUnit(navigator.language)));
  const [version, setVersion] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [mapFailed, setMapFailed] = useState(false);
  const failMap = useCallback(() => setMapFailed(true), []);
  const busy = phase === "locating" || phase === "geocoding" || phase === "loading";
  const locale = typeof navigator === "undefined" ? "en" : navigator.language;

  async function search(o: Origin) {
    setOrigin(o);
    setPhase("loading");
    setStatus("Finding Catholic churches nearby…");
    setSelected(null);
    try {
      const { found, radius: r, manifest } = await findNear(o.lat, o.lon);
      setResults(found);
      setRadius(r);
      setVersion(manifest.generated.slice(0, 10));
      setPhase(found.length ? "results" : "empty");
      setStatus(
        found.length
          ? `${found.length} Catholic ${found.length === 1 ? "church" : "churches"} found near ${o.label}.`
          : `No Catholic churches found within ${SEARCH_RADII_KM.at(-1)} km of ${o.label}.`,
      );
      requestAnimationFrame(() => heading.current?.focus());
    } catch (e) {
      console.warn(e);
      setPhase("error");
      setMessage("Church information could not be loaded. Check your connection and try again.");
      setStatus("Church information could not be loaded.");
    }
  }

  // F3B: when typed place search is not configured (as in production), never suggest it; point to an independent
  // directory instead (MassTimes, already in the registry as masstimes-directory). Nothing is sent to it from here.
  const otherwise = geocoderAvailable ? " Search by city or postal code instead." : " You can also find parishes and Mass times at MassTimes.org.";

  function locate() {
    if (!("geolocation" in navigator)) {
      setPhase("error");
      setMessage(`This browser cannot share your location.${otherwise}`);
      input.current?.focus();
      return;
    }
    setPhase("locating");
    setStatus("Asking your browser for your location…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const accuracyKm = pos.coords.accuracy / 1000;
        search({ lat: pos.coords.latitude, lon: pos.coords.longitude, label: "your location", device: true, accuracyKm });
      },
      (err) => {
        setPhase("error");
        setMessage(
          err.code === err.PERMISSION_DENIED
            ? `Location is turned off for this site. To search, allow location in your browser settings.${otherwise}`
            : err.code === err.TIMEOUT
              ? `Finding your location took too long. Try again.${otherwise}`
              : `Your location isn't available right now. Try again.${otherwise}`,
        );
        setStatus("Location not available.");
        input.current?.focus();
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 10 * 60_000 },
    );
  }

  async function lookUp(e: React.FormEvent) {
    e.preventDefault();
    const text = query.trim();
    if (!text) {
      setPhase("error");
      setMessage("Enter a city, ZIP code, or postal code.");
      input.current?.focus();
      return;
    }
    setPhase("geocoding");
    setStatus(`Looking up ${text}…`);
    try {
      const found = await geocode(text, locale.slice(0, 2), AbortSignal.timeout(12_000));
      if (!found.length) {
        setPhase("error");
        setMessage(`We couldn't find "${text}". Check the spelling, or try a nearby city or a full postal code.`);
        setStatus("Place not found.");
        input.current?.focus();
      } else if (found.length === 1) {
        choose(found[0]);
      } else {
        setPlaces(found);
        setPhase("choose");
        setStatus(`${found.length} places match. Choose one.`);
      }
    } catch (err) {
      console.warn(err);
      setPhase("error");
      setMessage("Place search isn't available right now. Check your connection, try again in a moment, or use your current location.");
      setStatus("Place search unavailable.");
    }
  }

  const choose = (p: Place) => search({ lat: p.lat, lon: p.lon, label: [p.label, p.detail].filter(Boolean).join(", "), device: false });

  function changeLocation() {
    setPhase("idle");
    setResults([]);
    setOrigin(null);
    requestAnimationFrame(() => input.current?.focus());
  }

  function select(id: string, fromMap: boolean) {
    setSelected(id);
    if (fromMap) {
      const el = document.getElementById(`church-${id}`);
      el?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      el?.focus({ preventScroll: true });
    }
  }

  const showResults = phase === "results" && origin;
  const dist = (km: number) => formatDistance(km, unit, locale);

  return (
    <div>
      <p role="status" aria-live="polite" className="sr-only">
        {status}
      </p>

      {!showResults && (
        <section aria-label="Search for churches" className="mt-6 rounded-2xl border border-line bg-card p-4 sm:p-5">
          <button type="button" onClick={locate} disabled={busy} className={`${button} w-full bg-accent text-on-accent hover:bg-accent-strong sm:w-auto`}>
            <svg {...icon} className="size-5">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
              <circle cx="12" cy="12" r="7" />
            </svg>
            {phase === "locating" ? "Finding your location…" : "Use my current location"}
          </button>
          {geocoderAvailable ? (
            <>
              <p className="my-3 text-ink-soft">or</p>
              <form onSubmit={lookUp} className="flex flex-col gap-2 sm:flex-row" role="search">
                <label htmlFor={inputId} className="sr-only">
                  City, ZIP code, or postal code
                </label>
                <input
                  ref={input}
                  id={inputId}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="City, ZIP code, or postal code"
                  autoComplete="postal-code"
                  enterKeyHint="search"
                  className="min-h-12 flex-1 rounded-full border-2 border-line bg-page px-5 text-lg text-ink placeholder:text-ink-soft focus:border-gold-ink focus:outline-none"
                />
                <button type="submit" disabled={busy} className={`${button} border-2 border-accent text-accent hover:bg-tint`}>
                  {phase === "geocoding" ? "Searching…" : "Search"}
                </button>
              </form>
            </>
          ) : (
            <p className="mt-3 text-ink-soft">
              Searching by city or postal code isn&rsquo;t available on this site yet. Use your current location, or find
              parishes and Mass times at{" "}
              <a href="https://masstimes.org/" target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-2">MassTimes.org<span className="sr-only"> (opens in a new tab)</span></a>, an independent directory.
            </p>
          )}

          {phase === "choose" && (
            <fieldset className="mt-4">
              <legend className="mb-2 font-semibold text-ink">Which place did you mean?</legend>
              <ul className="space-y-2">
                {places.map((p) => (
                  <li key={`${p.label}|${p.detail}|${p.lat}`}>
                    <button type="button" onClick={() => choose(p)} className="flex min-h-12 w-full flex-col items-start rounded-xl border border-line bg-page px-4 py-2 text-left hover:border-gold">
                      <span className="font-medium text-ink">{p.label}</span>
                      {p.detail && <span className="text-base text-ink-soft">{p.detail}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </fieldset>
          )}
          {phase === "loading" && <p className="mt-4 text-ink-soft">Finding Catholic churches nearby…</p>}
          {phase === "error" && (
            <p className="mt-4 rounded-xl bg-tint px-4 py-3 text-ink" role="alert">
              {message}
            </p>
          )}
          {phase === "empty" && origin && <Empty origin={origin} unit={unit} onChange={changeLocation} />}
        </section>
      )}

      {showResults && (
        <section aria-labelledby="results-title" className="mt-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="results-title" ref={heading} tabIndex={-1} className="type-h2 text-ink focus:outline-none">
                Catholic churches near you
              </h2>
              <p className="mt-1 text-ink-soft">
                {results.length} near {origin.label} · within {dist(radius)}, straight-line distance
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div role="group" aria-label="Distance unit" className="flex rounded-full border border-line bg-card p-0.5">
                {(["km", "mi"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={unit === u}
                    onClick={() => setUnit(u)}
                    className="min-h-10 min-w-12 rounded-full px-3 font-medium text-ink-soft aria-pressed:bg-accent aria-pressed:text-on-accent"
                  >
                    {u === "km" ? "km" : "miles"}
                  </button>
                ))}
              </div>
              <button type="button" onClick={changeLocation} className={chip}>
                Change location
              </button>
            </div>
          </div>

          {origin.device && origin.accuracyKm !== undefined && origin.accuracyKm > 3 && (
            <p className="mt-3 rounded-xl bg-tint px-4 py-3 text-ink">
              Your location is approximate (within about {dist(origin.accuracyKm)}). If these churches look far off,{" "}
              {geocoderAvailable ? "search by city or postal code instead." : "try again, or look up Mass times at MassTimes.org."}
            </p>
          )}

          <p className="mt-4 rounded-xl border border-feature-line bg-feature px-4 py-3 text-ink">
            Church locations are sourced from OpenStreetMap. Please confirm Mass times and parish details before visiting. Some listings may be incomplete or
            outdated, and a church listed here is not necessarily a parish.
          </p>

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <ol className="space-y-3">
              {results.map((c, i) => (
                <ChurchCard key={c.id} church={c} n={i + 1} distance={dist(c.km)} selected={selected === c.id} onShow={mapFailed ? undefined : () => select(c.id, false)} />
              ))}
            </ol>
            {!mapFailed ? (
              <div className="order-first h-[16.25rem] sm:h-[23.25rem] lg:sticky lg:top-4 lg:order-none lg:h-[39.25rem]">
                <ParishMap churches={results} center={origin} showCenter={origin.device} selected={selected} onSelect={(id) => select(id, true)} onFail={failMap} />
              </div>
            ) : (
              <p className="order-first rounded-xl bg-tint px-4 py-3 text-ink lg:order-none">The map couldn&rsquo;t load. The list has every church and its directions.</p>
            )}
          </div>
        </section>
      )}

      {(showResults || phase === "empty") && <More />}
      <AboutData version={version} />
    </div>
  );
}

function ChurchCard({ church: c, n, distance, selected, onShow }: { church: Nearby; n: number; distance: string; selected: boolean; onShow?: () => void }) {
  const osm = osmUrl(c.id);
  return (
    <li
      id={`church-${c.id}`}
      tabIndex={-1}
      className={`rounded-2xl border bg-card p-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${selected ? "border-accent ring-1 ring-accent" : "border-line"}`}
    >
      <div className="flex gap-3">
        <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-well text-[0.9375rem] font-bold text-accent">
          {n}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg leading-snug font-semibold text-ink">{c.name}</h3>
          <p className="text-ink-soft">
            {churchLabel(c.kind, c.rite)} · <span className="text-ink">{distance}</span>
            <span className="sr-only"> straight-line distance</span>
          </p>
          {c.address && <p className="mt-0.5 text-ink-soft">{c.address}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <details className="group relative">
              <summary className={`${chip} cursor-pointer list-none`}>
                Directions
                <svg {...icon} className="size-4 transition-transform group-open:rotate-180">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <ul className="absolute z-10 mt-1 w-48 rounded-xl border border-line bg-card p-1 shadow-md">
                {directionsLinks(c).map((d) => (
                  <li key={d.label}>
                    <a href={d.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-between gap-2 rounded-lg px-3 font-medium text-accent hover:bg-tint">
                      {d.label}
                      <External />
                      <NewTab />
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            {c.website && (
              <a href={c.website} target="_blank" rel="noopener noreferrer nofollow" className={chip}>
                Website
                <External />
                <NewTab />
              </a>
            )}
            {c.phone && (
              <a href={telHref(c.phone)} className={chip}>
                Call <span className="font-normal text-ink-soft">{c.phone}</span>
              </a>
            )}
            {onShow && (
              <button type="button" onClick={onShow} className={chip} aria-pressed={selected}>
                Show on map
              </button>
            )}
          </div>
          {osm && (
            <a href={osm} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-base text-ink-soft underline decoration-line underline-offset-4 hover:text-accent">
              Listing details on OpenStreetMap
              <NewTab />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

function Empty({ origin, unit, onChange }: { origin: Origin; unit: Unit; onChange: () => void }) {
  return (
    <div className="mt-4 rounded-xl bg-tint px-4 py-4 text-ink" role="alert">
      <p className="font-semibold">No Catholic churches found within {formatDistance(SEARCH_RADII_KM.at(-1)!, unit)} of {origin.label}.</p>
      <p className="mt-1">
        That doesn&rsquo;t mean there are none: OpenStreetMap doesn&rsquo;t list every church yet, and some listings are incomplete or outdated. Try a nearby town, or use the directories below.
      </p>
      <button type="button" onClick={onChange} className={`${chip} mt-3`}>
        Try another place
      </button>
    </div>
  );
}

function More() {
  return (
    <section aria-labelledby="more-title" className="mt-10 rounded-2xl border border-line bg-card p-4 sm:p-5">
      <h2 id="more-title" className="type-h3 text-ink">
        Mass times and more
      </h2>
      <p className="mt-1 text-ink-soft">A church&rsquo;s own website is the best place for Mass, Confession, and Adoration times, and for asking about OCIA.</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        <li>
          <a href="https://masstimes.org/" target="_blank" rel="noopener noreferrer" className={chip}>
            Search MassTimes.org
            <External />
            <NewTab />
          </a>
        </li>
        <li>
          <a href="https://www.usccb.org/about/bishops-and-dioceses/all-dioceses" target="_blank" rel="noopener noreferrer" className={chip}>
            U.S. dioceses (USCCB)
            <External />
            <NewTab />
          </a>
        </li>
        <li>
          <Link href="/topic/finding-a-parish" className={chip}>
            How do I find a parish?
          </Link>
        </li>
      </ul>
      <p className="mt-2 text-base text-ink-soft">MassTimes.org opens its own search page; your diocese&rsquo;s website lists all of its parishes.</p>
    </section>
  );
}

function AboutData({ version }: { version: string }) {
  return (
    <details className="group mt-6 rounded-2xl border border-line bg-card">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 font-semibold text-accent hover:bg-tint">
        About this information
        <svg {...icon} className="size-5 shrink-0 transition-transform group-open:rotate-180">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="space-y-3 border-t border-line px-5 pt-4 pb-5 text-ink">
        <p>
          Church locations come from{" "}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/45 underline-offset-[3px]">
            OpenStreetMap
            <NewTab />
          </a>
          , a map built by volunteers, and include places tagged as Latin or Eastern Catholic churches. They are not verified by any diocese. Catholic
          Companion never decides from a name that a church is Catholic, and it does not mark which churches are parishes because the map data does not
          record it reliably.
        </p>
        <p>
          Contains information from OpenStreetMap, which is made available here under the{" "}
          <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/45 underline-offset-[3px]">
            Open Database License (ODbL)
            <NewTab />
          </a>
          . The church data used here is free to download under the same licence:{" "}
          <a href="/parishes/README.txt" className="text-accent underline decoration-accent/45 underline-offset-[3px]">
            dataset and method
          </a>
          {version && <> (updated {version})</>}.
        </p>
        <p>
          Map: OpenFreeMap © OpenMapTiles, data © OpenStreetMap contributors.
          {geocoderAvailable && (
            <>
              {" "}Place search:{" "}
              <a href={geocoderUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/45 underline-offset-[3px]">
                {geocoderName}
                <NewTab />
              </a>
              , using OpenStreetMap data.
            </>
          )}
        </p>
        <p>
          Privacy: your location is used only in your browser to sort churches by distance. It is never stored. Your browser downloads church data for the
          surrounding area (about 50 km across) from this site, and map images for the area you view from OpenFreeMap.{geocoderAvailable && <> A typed place is sent to {geocoderName}.</>}
          Directions open in the maps app you choose with only the church&rsquo;s location.
        </p>
        <p>
          See a mistake?{" "}
          <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/45 underline-offset-[3px]">
            Corrections made in OpenStreetMap
            <NewTab />
          </a>{" "}
          reach this page with the next monthly update.
        </p>
      </div>
    </details>
  );
}
