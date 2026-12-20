"use client";

// The interactive map for Find a Parish. Loaded only on that page, and only once there are results
// (next/dynamic with ssr: false in parish-finder.tsx), so MapLibre never reaches other pages.
// The results list is the complete, accessible equivalent: everything here is also available there.

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import type { Nearby } from "@/lib/parishes";

type Props = {
  churches: Nearby[];
  center: { lat: number; lon: number };
  showCenter: boolean; // The user's own location, only after they allowed it.
  selected: string | null;
  onSelect: (id: string) => void;
  onFail: () => void;
};

// OpenFreeMap styles (free, no key, no cookies). Attribution is added automatically from the style.
const STYLE = { light: "https://tiles.openfreemap.org/styles/positron", dark: "https://tiles.openfreemap.org/styles/dark" };
const prefersDark = () => typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ParishMap({ churches, center, showCenter, selected, onSelect, onFail }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const lib = useRef<typeof import("maplibre-gl") | null>(null);
  const [ready, setReady] = useState(false);
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Create the map once.
  useEffect(() => {
    let cancelled = false;
    let made: MapLibreMap | null = null;
    const placed = markers.current;
    (async () => {
      try {
        const m = await import("maplibre-gl");
        m.setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href);
        if (cancelled || !box.current) return;
        lib.current = m;
        made = new m.Map({
          container: box.current,
          style: prefersDark() ? STYLE.dark : STYLE.light,
          center: [center.lon, center.lat],
          zoom: 11,
          cooperativeGestures: true, // Scrolling the page never gets trapped by the map.
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          attributionControl: { compact: false, customAttribution: '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Church data © OpenStreetMap contributors</a>' },
        });
        made.touchZoomRotate.disableRotation();
        made.addControl(new m.NavigationControl({ showCompass: false }), "top-right");
        made.on("load", () => !cancelled && setReady(true));
        // F3B: the base map style refers to a few decorative fill patterns (such as "wood-pattern") that its sprite
        // does not include. Give each a transparent 1×1 image, so the map draws the area plainly instead of logging
        // an error. Church markers and the data are unaffected.
        made.setMissingStyleImageResolver((id: string) => {
          if (made && !made.hasImage(id)) made.addImage(id, { width: 1, height: 1, data: new Uint8Array(4) });
        });
        made.on("error", (e) => {
          // A missing tile is not a failure; losing the style or WebGL is.
          if (!made?.isStyleLoaded() && !cancelled) onFail();
          console.warn("Map:", e.error?.message);
        });
        map.current = made;
      } catch (e) {
        console.warn("Map unavailable:", e);
        if (!cancelled) onFail();
      }
    })();
    return () => {
      cancelled = true;
      made?.remove();
      map.current = null;
      placed.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the map is created once; later props are applied below.
  }, []);

  // Markers and the visible area follow the results.
  useEffect(() => {
    const m = lib.current;
    const mp = map.current;
    if (!m || !mp || !ready) return;
    for (const mk of markers.current.values()) mk.remove();
    markers.current.clear();
    const bounds = new m.LngLatBounds([center.lon, center.lat], [center.lon, center.lat]);
    churches.forEach((c, i) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "parish-marker";
      el.tabIndex = -1; // Keyboard and screen-reader users use the list, which has the same items.
      el.textContent = String(i + 1);
      el.setAttribute("aria-label", `${i + 1}. ${c.name}`);
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        onSelectRef.current(c.id);
      });
      markers.current.set(c.id, new m.Marker({ element: el }).setLngLat([c.lon, c.lat]).addTo(mp));
      bounds.extend([c.lon, c.lat]);
    });
    if (showCenter) {
      const you = document.createElement("span");
      you.className = "parish-you";
      you.setAttribute("aria-hidden", "true");
      markers.current.set("__you", new m.Marker({ element: you }).setLngLat([center.lon, center.lat]).addTo(mp));
    }
    mp.fitBounds(bounds, { padding: 48, maxZoom: 14, duration: 0 });
  }, [churches, center, showCenter, ready]);

  // Highlight the selected church and bring it into view.
  useEffect(() => {
    for (const [id, mk] of markers.current) mk.getElement().classList.toggle("is-selected", id === selected);
    const c = churches.find((x) => x.id === selected);
    if (c && map.current) map.current.easeTo({ center: [c.lon, c.lat], duration: reduceMotion() ? 0 : 300 });
  }, [selected, churches]);

  const recenter = () => {
    const m = lib.current;
    if (!m || !map.current) return;
    const bounds = new m.LngLatBounds([center.lon, center.lat], [center.lon, center.lat]);
    for (const c of churches) bounds.extend([c.lon, c.lat]);
    map.current.fitBounds(bounds, { padding: 48, maxZoom: 14, duration: reduceMotion() ? 0 : 300 });
  };

  return (
    // "Show all results" sits below the map, not over it, so it never covers the map's attribution (which wraps to
    // several lines on narrow screens and with enlarged text) or its controls (final stabilization, 2026-12-19).
    <div className="flex h-full flex-col gap-2">
      <div ref={box} className="parish-map min-h-0 w-full flex-1 overflow-hidden rounded-2xl border border-line bg-tint" role="region" aria-label="Map of the churches in the list" />
      {ready && (
        <button
          type="button"
          onClick={recenter}
          className="min-h-11 shrink-0 self-start rounded-full border border-line bg-card px-4 text-base font-medium text-accent hover:border-gold"
        >
          Show all results
        </button>
      )}
    </div>
  );
}
