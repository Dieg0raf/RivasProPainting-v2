"use client";
import { prefersReducedMotion } from "../shared/motion";
import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMapInstance, LayerGroup } from "leaflet";
import "leaflet/dist/leaflet.css";

export interface MapCity {
  name: string;
  lat: number;
  lng: number;
}

interface LeafletMapProps {
  /** Cities to pin. Leave out for the original home-page service-area outline. */
  cities?: MapCity[];
  /** City the map zooms to and labels. */
  selectedCity?: string;
  /** City that is always drawn in red, such as the home base. */
  highlightedCity?: string;
  /** Cities pinned in the zoomed-out view. Every city is pinned once zoomed in. */
  featuredCities?: string[];
  onSelectCity?: (name: string) => void;
  className?: string;
  ariaLabel?: string;
}

const OSM_TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const CITY_ZOOM = 12;
const SHOW_ALL_ZOOM = 10;

const SERVICE_AREA_OUTLINE: [number, number][] = [
  [38.4, -122.7], // Santa Rosa
  [38.5, -122.3], // Napa Valley
  [38.4, -122.0], // Vacaville
  [38.2, -121.7], // Rio Vista
  [38.0, -121.6], // Antioch
  [37.9, -121.7], // Brentwood
  [37.7, -121.9], // Dublin/Pleasanton
  [37.5, -121.9], // Fremont
  [37.3, -121.9], // San Jose
  [37.2, -121.8], // South San Jose
  [37.3, -122.0], // Santa Clara
  [37.4, -122.2], // Palo Alto
  [37.6, -122.4], // San Mateo
  [37.8, -122.5], // San Francisco
  [37.9, -122.5], // Sausalito
  [38.1, -122.5], // San Rafael
  [38.3, -122.6], // Petaluma
];

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const PIN_HTML =
  '<span class="block h-full w-full rounded-full border-2 border-white bg-[#143a68] shadow-[0_1px_4px_rgba(5,31,69,0.35)] transition-colors hover:bg-primary-red"></span>';

const majorPinHtml = (label: string | null) =>
  '<span class="relative block h-full w-full rounded-full border-[3px] border-white bg-primary-red shadow-[0_1px_5px_rgba(5,31,69,0.45)]">' +
  (label
    ? `<b class="pointer-events-none absolute bottom-[26px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[5px] bg-primary-blue px-3 py-2 text-sm font-semibold text-white shadow-md md:text-base">${escapeHtml(label)}</b>`
    : "") +
  "</span>";

export default function LeafletMap({
  cities,
  selectedCity = "",
  highlightedCity = "",
  featuredCities,
  onSelectCity,
  className,
  ariaLabel,
}: LeafletMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMapInstance | null>(null);
  const leafletRef = useRef<typeof import("leaflet") | null>(null);
  const markersRef = useRef<LayerGroup | null>(null);
  const onSelectRef = useRef(onSelectCity);
  const lastSelectedRef = useRef(selectedCity);
  const [ready, setReady] = useState(false);
  const [zoom, setZoom] = useState(0);

  const interactive = Boolean(cities?.length);

  useEffect(() => {
    onSelectRef.current = onSelectCity;
  }, [onSelectCity]);

  // Create the map once. Leaflet is imported here so it never runs on the server.
  useEffect(() => {
    let cancelled = false;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    import("leaflet").then((L) => {
      if (cancelled || !mapRef.current || mapInstanceRef.current) return;
      leafletRef.current = L;

      const reduceMotion = prefersReducedMotion();
      // On touch screens one finger scrolls the page; pinch still zooms and pans the map.
      const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

      const map = L.map(mapRef.current, {
        center: [37.9066, -122.0614],
        zoom: 8,
        zoomControl: false,
        zoomAnimation: !reduceMotion,
        fadeAnimation: !reduceMotion,
        markerZoomAnimation: !reduceMotion,
        inertia: !reduceMotion,
        dragging: interactive && !coarsePointer,
        touchZoom: interactive,
        scrollWheelZoom: false,
        doubleClickZoom: interactive,
        boxZoom: interactive,
        keyboard: interactive,
      });
      mapInstanceRef.current = map;

      L.tileLayer(OSM_TILES, {
        maxZoom: 19,
        attribution: OSM_ATTRIBUTION,
      }).addTo(map);

      if (interactive && cities) {
        L.control.zoom({ position: "topright" }).addTo(map);
        const bounds = L.latLngBounds(cities.map((c) => [c.lat, c.lng]));
        const selected = cities.find((c) => c.name === selectedCity);
        if (selected) map.setView([selected.lat, selected.lng], CITY_ZOOM);
        else map.fitBounds(bounds, { padding: [24, 24] });
        markersRef.current = L.layerGroup().addTo(map);
        map.on("zoomend", () => setZoom(map.getZoom()));
        setZoom(map.getZoom());
        setReady(true);
      } else {
        L.polygon(SERVICE_AREA_OUTLINE, { color: "blue", weight: 2 })
          .addTo(map)
          .bindPopup("<b>Our Area of Service.</b>")
          .openPopup();
      }

      resizeTimer = setTimeout(() => map.invalidateSize(), 100);
    });

    return () => {
      cancelled = true;
      clearTimeout(resizeTimer);
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
      markersRef.current = null;
      setReady(false);
    };
    // The map is built once; later prop changes are handled by the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Zoom to the selected city, or back out to the whole Bay Area.
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapInstanceRef.current;
    if (!ready || !L || !map || !cities) return;
    if (lastSelectedRef.current === selectedCity) return;
    lastSelectedRef.current = selectedCity;

    const selected = cities.find((c) => c.name === selectedCity);
    const animate = !prefersReducedMotion();
    if (selected) {
      map.flyTo([selected.lat, selected.lng], CITY_ZOOM, { animate, duration: 0.8 });
    } else {
      const bounds = L.latLngBounds(cities.map((c) => [c.lat, c.lng]));
      map.flyToBounds(bounds, { padding: [24, 24], animate, duration: 0.8 });
    }
  }, [ready, selectedCity, cities]);

  // Draw the pins. Zoomed out, only featured cities are pinned so the map stays readable.
  useEffect(() => {
    const L = leafletRef.current;
    const layer = markersRef.current;
    if (!ready || !L || !layer || !cities) return;

    // Redrawing replaces every pin, so remember which one had keyboard focus.
    const active = document.activeElement;
    const focusedCity =
      active instanceof HTMLElement &&
      active.classList.contains("leaflet-marker-icon") &&
      mapRef.current?.contains(active)
        ? active.title
        : null;
    let refocused = false;

    layer.clearLayers();

    const showAll = zoom >= SHOW_ALL_ZOOM || !featuredCities;
    const featured = new Set(featuredCities);
    const labelled = selectedCity || highlightedCity;

    cities.forEach((city) => {
      const isMajor =
        city.name === selectedCity || city.name === highlightedCity;
      if (!isMajor && !showAll && !featured.has(city.name)) return;

      const icon = isMajor
        ? L.divIcon({
            className: "",
            html: majorPinHtml(city.name === labelled ? city.name : null),
            iconSize: [20, 20],
            iconAnchor: [10, 10],
          })
        : L.divIcon({
            className: "",
            html: PIN_HTML,
            iconSize: [14, 14],
            iconAnchor: [7, 7],
          });

      const marker = L.marker([city.lat, city.lng], {
        icon,
        title: city.name,
        alt: city.name,
        keyboard: true,
        riseOnHover: true,
        zIndexOffset: isMajor ? (city.name === labelled ? 1000 : 900) : 0,
      })
        .on("click", () => onSelectRef.current?.(city.name))
        .addTo(layer);

      // Leaflet only answers Enter (on keypress). Handle Enter and Space here; preventing
      // keydown also stops that keypress, so a pin never selects twice.
      const pin = marker.getElement();
      pin?.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        onSelectRef.current?.(city.name);
      });
      if (pin && city.name === focusedCity) {
        pin.focus({ preventScroll: true });
        refocused = true;
      }
    });

    // The focused pin is hidden at this zoom: keep focus on the map, not the page.
    if (focusedCity && !refocused) {
      mapRef.current?.focus({ preventScroll: true });
    }
  }, [ready, zoom, cities, selectedCity, highlightedCity, featuredCities]);

  return (
    <div className="h-full w-full">
      <div
        ref={mapRef}
        aria-label={ariaLabel ?? "Map showing our service area"}
        role={interactive ? "region" : "img"}
        className={
          className ?? "relative z-10 h-full min-h-[500px] w-full"
        }
      ></div>
    </div>
  );
}
