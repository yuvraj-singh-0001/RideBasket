import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LocateFixed, Loader2 } from 'lucide-react';

function createPinIcon(color, label, isPulse = false) {
  const safeLabel = String(label || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return L.divIcon({
    className: 'rb-map-pin',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    html: `
      <div style="position:relative;display:flex;flex-direction:column;align-items:center;">
        <div style="position:relative;width:24px;height:24px;display:flex;align-items:center;justify-content:center;">
          ${isPulse ? `<span style="position:absolute;inset:-4px;border-radius:999px;background:${color};opacity:0.28;animation:vehicle-pulse 1.8s ease-out infinite;"></span>` : ''}
          <span style="width:16px;height:16px;border-radius:999px;background:${color};border:3px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,0.28);"></span>
        </div>
        ${
          safeLabel
            ? `<div style="margin-top:4px;white-space:nowrap;background:#ffffff;color:#0f172a;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:10px;padding:2px 8px;border-radius:8px;box-shadow:0 4px 12px rgba(15,23,42,0.16);border:1px solid rgba(15,23,42,0.06);">${safeLabel}</div>`
            : ''
        }
      </div>
    `,
  });
}

function createVehicleIcon(emoji, etaMin) {
  return L.divIcon({
    className: 'rb-vehicle-marker',
    iconSize: [42, 42],
    iconAnchor: [21, 21],
    html: `
      <div style="position:relative;display:flex;flex-direction:column;align-items:center;">
        <div style="position:relative;top:-6px;background:#ffffff;color:#0f172a;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:10px;padding:2px 8px;border-radius:999px;box-shadow:0 4px 12px rgba(15,23,42,0.18);white-space:nowrap;border:1px solid rgba(255,86,19,0.25);">
          ${etaMin} min
        </div>
        <div style="width:36px;height:36px;border-radius:999px;background:#ffffff;border:2.5px solid #FF5613;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 6px 18px rgba(255,86,19,0.35);">
          ${emoji}
        </div>
      </div>
    `,
  });
}

/**
 * Real interactive Leaflet map using FREE OpenStreetMap / CartoDB Voyager tiles
 * + FREE OSRM driving route API + smooth animated route draw & moving vehicle marker!
 */
export default function RealRouteMap({
  pickupCoords,
  dropCoords,
  pickupLabel = 'Pickup',
  dropLabel = 'Drop',
  vehicleEmoji = '🛵',
  vehicleEtaMin = 6,
  onRouteCalculated,
  className = '',
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layersRef = useRef({
    pickupMarker: null,
    dropMarker: null,
    glowLine: null,
    routeLine: null,
    vehicleMarker: null,
    bounds: null,
  });
  const animRef = useRef({ drawRaf: null, moveRaf: null });
  const [isLoadingRoute, setIsLoadingRoute] = useState(true);

  const from = pickupCoords?.lat ? pickupCoords : { lat: 28.5105, lng: 77.2098 };
  const to = dropCoords?.lat ? dropCoords : { lat: 28.6315, lng: 77.2167 };

  // 1. Initialize interactive Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      attributionControl: false,
      center: [from.lat, from.lng],
      zoom: 12,
    });

    // Primary clean Voyager tiles (matches soft cream/yellow/blue mockup!)
    const voyager = L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        subdomains: 'abcd',
        maxZoom: 19,
      }
    );

    // Fallback standard OpenStreetMap tiles if CartoDB ever errors
    let switchedFallback = false;
    voyager.on('tileerror', () => {
      if (switchedFallback) return;
      switchedFallback = true;
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
      }).addTo(map);
    });

    voyager.addTo(map);
    mapRef.current = map;

    // Ensure map measures correctly after curved sheet mount
    const resizeTimer = setTimeout(() => map.invalidateSize(), 200);

    return () => {
      clearTimeout(resizeTimer);
      cancelAnimationFrame(animRef.current.drawRaf);
      cancelAnimationFrame(animRef.current.moveRaf);
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. Fetch real OSRM driving route + animate glowing route draw + moving vehicle marker!
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return undefined;

    const controller = new AbortController();
    cancelAnimationFrame(animRef.current.drawRaf);
    cancelAnimationFrame(animRef.current.moveRaf);

    // Remove previous route layers
    ['pickupMarker', 'dropMarker', 'glowLine', 'routeLine', 'vehicleMarker'].forEach((key) => {
      if (layersRef.current[key]) {
        map.removeLayer(layersRef.current[key]);
        layersRef.current[key] = null;
      }
    });

    setIsLoadingRoute(true);

    // Add real Pickup & Drop pins
    const pickupMarker = L.marker([from.lat, from.lng], {
      icon: createPinIcon('#10b981', pickupLabel, true),
      zIndexOffset: 300,
    }).addTo(map);

    const dropMarker = L.marker([to.lat, to.lng], {
      icon: createPinIcon('#FF5613', dropLabel, false),
      zIndexOffset: 300,
    }).addTo(map);

    layersRef.current.pickupMarker = pickupMarker;
    layersRef.current.dropMarker = dropMarker;

    const startRouteAnimation = (latLngs) => {
      const bounds = L.latLngBounds(latLngs);
      layersRef.current.bounds = bounds;
      map.fitBounds(bounds, {
        paddingTopLeft: [48, 86],
        paddingBottomRight: [48, 60],
        maxZoom: 15,
        animate: true,
        duration: 0.75,
      });

      const glowLine = L.polyline([], {
        color: '#FF5613',
        weight: 10,
        opacity: 0.22,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);

      const routeLine = L.polyline([], {
        color: '#FF5613',
        weight: 4.5,
        opacity: 1,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);

      const vehicleMarker = L.marker(latLngs[0], {
        icon: createVehicleIcon(vehicleEmoji, vehicleEtaMin),
        zIndexOffset: 500,
      }).addTo(map);

      layersRef.current.glowLine = glowLine;
      layersRef.current.routeLine = routeLine;
      layersRef.current.vehicleMarker = vehicleMarker;

      // Smoothly draw the real road line from Pickup -> Drop over ~1.1s
      const drawDuration = 1100;
      const drawStart = performance.now();

      const drawFrame = (now) => {
        const t = Math.min(1, (now - drawStart) / drawDuration);
        const eased = 1 - Math.pow(1 - t, 3);
        const endIdx = Math.max(2, Math.floor(eased * latLngs.length));
        const slice = latLngs.slice(0, endIdx);
        glowLine.setLatLngs(slice);
        routeLine.setLatLngs(slice);

        if (t < 1) {
          animRef.current.drawRaf = requestAnimationFrame(drawFrame);
        } else {
          // Once route is drawn, glide the vehicle smoothly along the real road!
          const moveDuration = 7000;
          const moveStart = performance.now();
          const moveFrame = (mNow) => {
            const progress = ((mNow - moveStart) % moveDuration) / moveDuration;
            const exactIdx = progress * (latLngs.length - 1);
            const i0 = Math.floor(exactIdx);
            const i1 = Math.min(latLngs.length - 1, i0 + 1);
            const frac = exactIdx - i0;
            const lat = latLngs[i0][0] + (latLngs[i1][0] - latLngs[i0][0]) * frac;
            const lng = latLngs[i0][1] + (latLngs[i1][1] - latLngs[i0][1]) * frac;
            vehicleMarker.setLatLng([lat, lng]);
            animRef.current.moveRaf = requestAnimationFrame(moveFrame);
          };
          animRef.current.moveRaf = requestAnimationFrame(moveFrame);
        }
      };

      animRef.current.drawRaf = requestAnimationFrame(drawFrame);
    };

    const loadRoute = async () => {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error('OSRM failed');
        const data = await res.json();
        const route = data?.routes?.[0];
        if (!route?.geometry?.coordinates?.length) throw new Error('No coords');
        const latLngs = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
        const km = Math.max(0.8, Math.round((route.distance / 1000) * 10) / 10);
        const durationMin = Math.max(5, Math.round(route.duration / 60));
        onRouteCalculated?.({ km, durationMin });
        setIsLoadingRoute(false);
        startRouteAnimation(latLngs);
      } catch (err) {
        if (err?.name === 'AbortError') return;
        // Graceful Haversine curve fallback if OSRM is temporarily unreachable
        const R = 6371;
        const dLat = ((to.lat - from.lat) * Math.PI) / 180;
        const dLng = ((to.lng - from.lng) * Math.PI) / 180;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos((from.lat * Math.PI) / 180) *
            Math.cos((to.lat * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
        const km = Math.max(
          1.2,
          Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.32 * 10) / 10
        );
        const durationMin = Math.max(7, Math.round(km * 2.4));
        onRouteCalculated?.({ km, durationMin });

        const curve = [];
        for (let i = 0; i <= 30; i += 1) {
          const p = i / 30;
          const arc = Math.sin(p * Math.PI) * 0.008;
          curve.push([
            from.lat + (to.lat - from.lat) * p + arc,
            from.lng + (to.lng - from.lng) * p - arc * 0.6,
          ]);
        }
        setIsLoadingRoute(false);
        startRouteAnimation(curve);
      }
    };

    loadRoute();
    return () => {
      controller.abort();
      cancelAnimationFrame(animRef.current.drawRaf);
      cancelAnimationFrame(animRef.current.moveRaf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from.lat, from.lng, to.lat, to.lng, pickupLabel, dropLabel]);

  // 3. Update moving vehicle icon cleanly whenever user selects a different vehicle!
  useEffect(() => {
    if (layersRef.current.vehicleMarker) {
      layersRef.current.vehicleMarker.setIcon(createVehicleIcon(vehicleEmoji, vehicleEtaMin));
    }
  }, [vehicleEmoji, vehicleEtaMin]);

  const handleRecenter = () => {
    const map = mapRef.current;
    const bounds = layersRef.current.bounds;
    if (map && bounds) {
      map.flyToBounds(bounds, {
        paddingTopLeft: [48, 86],
        paddingBottomRight: [48, 60],
        maxZoom: 15,
        duration: 0.7,
      });
    }
  };

  return (
    <div className={`relative overflow-hidden bg-[#f2efe9] ${className}`}>
      <div ref={containerRef} className="h-full w-full z-0" />

      {isLoadingRoute && (
        <div className="pointer-events-none absolute bottom-10 left-1/2 z-[400] flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-slate-700 shadow-md">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FF5613]" />
          Finding fastest route...
        </div>
      )}

      {/* Re-center / Fit Route GPS Button */}
      <button
        type="button"
        onClick={handleRecenter}
        aria-label="Recenter route"
        className="tap-scale absolute right-4 bottom-8 z-[400] flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_6px_18px_rgba(15,23,42,0.18)] hover:bg-slate-50"
      >
        <LocateFixed className="h-4.5 w-4.5" />
      </button>
    </div>
  );
}
