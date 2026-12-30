import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LocateFixed, Phone } from 'lucide-react';

function createPickupIcon(pickupLabel, showRadar) {
  const safe = String(pickupLabel || 'Pickup').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return L.divIcon({
    className: 'rb-map-pin',
    iconSize: [200, 200],
    iconAnchor: [100, 100],
    html: `
      <div style="position:relative;width:200px;height:200px;display:flex;align-items:center;justify-content:center;pointer-events:none;">
        ${
          showRadar
            ? `
          <span style="position:absolute;width:186px;height:186px;border-radius:999px;background:rgba(255,86,19,0.08);border:1.5px solid rgba(255,86,19,0.22);animation:rb-radar-expand 2.6s ease-out infinite;"></span>
          <span style="position:absolute;width:132px;height:132px;border-radius:999px;background:rgba(255,86,19,0.12);border:1.5px solid rgba(255,86,19,0.32);animation:rb-radar-expand 2.6s ease-out 0.85s infinite;"></span>
          <span style="position:absolute;width:78px;height:78px;border-radius:999px;background:rgba(255,86,19,0.18);border:1.5px solid rgba(255,86,19,0.45);"></span>
        `
            : `<span style="position:absolute;width:44px;height:44px;border-radius:999px;background:rgba(16,185,129,0.18);animation:vehicle-pulse 1.8s ease-out infinite;"></span>`
        }
        <div style="position:absolute;top:52px;white-space:nowrap;background:#ffffff;color:#0f172a;font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:800;padding:4px 10px;border-radius:999px;box-shadow:0 6px 18px rgba(15,23,42,0.18);border:1px solid rgba(15,23,42,0.06);">
          <span style="color:#059669;">Pickup:</span> ${safe}
        </div>
        <div style="position:relative;width:20px;height:20px;border-radius:999px;background:#10b981;border:3.5px solid #ffffff;box-shadow:0 6px 16px rgba(16,185,129,0.5);"></div>
      </div>
    `,
  });
}

function createVehicleImgIcon(vehicleImage, label, highlight = false) {
  const safe = String(label || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return L.divIcon({
    className: 'rb-vehicle-marker',
    iconSize: [110, 62],
    iconAnchor: [55, 42],
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;gap:3px;pointer-events:none;">
        <div style="background:${highlight ? '#ffffff' : '#ffffff'};color:#0f172a;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:10px;padding:3px 9px;border-radius:999px;box-shadow:0 6px 16px rgba(15,23,42,0.18);white-space:nowrap;border:${highlight ? '1.5px solid #FF5613' : '1px solid rgba(15,23,42,0.06)'};">
          ${safe}
        </div>
        <div style="width:42px;height:42px;border-radius:999px;background:#ffffff;border:${highlight ? '2.5px solid #FF5613' : '1.5px solid #e2e8f0'};padding:4px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(${highlight ? '255,86,19,0.32' : '15,23,42,0.16'});overflow:hidden;">
          <img src="${vehicleImage}" alt="" style="width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply;" />
        </div>
      </div>
    `,
  });
}

const PARTNER_OFFSETS = [
  { dLat: 0.0052, dLng: -0.0068, eta: '2 min' },
  { dLat: 0.0058, dLng: 0.0074, eta: '3 min' },
  { dLat: -0.0056, dLng: 0.0071, eta: '4 min' },
  { dLat: -0.0062, dLng: -0.0065, eta: '5 min' },
];

export default function MatchingRadarMap({
  pickupCoords,
  pickupLabel = 'Sainik Farm',
  vehicleImage = '/veh-ev.jpg',
  driverName = 'Vikram',
  driverPhone = '+919845022109',
  isMatched = false,
  matchedPartnerIdx = 0,
  liveEtaMin = 3,
  liveMeters = 520,
  onProgressUpdate,
  className = '',
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const stateRef = useRef({
    pickupMarker: null,
    partners: [],
    glowLine: null,
    routeLine: null,
    moveRaf: null,
  });

  const center = pickupCoords?.lat ? pickupCoords : { lat: 28.5105, lng: 77.2098 };

  // 1. Initialize Leaflet map + stationary nearby partners (using EXACT booked vehicle image!)
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      attributionControl: false,
      center: [center.lat, center.lng],
      zoom: 14,
    });

    const voyager = L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      { subdomains: 'abcd', maxZoom: 19 }
    );
    let fellBack = false;
    voyager.on('tileerror', () => {
      if (fellBack) return;
      fellBack = true;
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
    });
    voyager.addTo(map);

    const pickupMarker = L.marker([center.lat, center.lng], {
      icon: createPickupIcon(pickupLabel, true),
      zIndexOffset: 200,
    }).addTo(map);

    // 4 nearby partners STAY at their real spots while searching (do NOT rush toward user!)
    const partners = PARTNER_OFFSETS.map((off) =>
      L.marker([center.lat + off.dLat, center.lng + off.dLng], {
        icon: createVehicleImgIcon(vehicleImage, off.eta, false),
        zIndexOffset: 400,
      }).addTo(map)
    );

    stateRef.current = { pickupMarker, partners, glowLine: null, routeLine: null, moveRaf: null };
    const resizeTimer = setTimeout(() => map.invalidateSize(), 180);
    mapRef.current = map;

    return () => {
      clearTimeout(resizeTimer);
      cancelAnimationFrame(stateRef.current.moveRaf);
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [center.lat, center.lng]);

  // 2. When ONE partner accepts -> hide the other 3, fetch REAL road route from driver -> pickup, draw route & track live meters!
  useEffect(() => {
    const map = mapRef.current;
    const st = stateRef.current;
    if (!map || !isMatched || !st.partners.length) return undefined;

    const controller = new AbortController();
    const chosenOff = PARTNER_OFFSETS[matchedPartnerIdx] || PARTNER_OFFSETS[0];
    const driverStart = {
      lat: center.lat + chosenOff.dLat,
      lng: center.lng + chosenOff.dLng,
    };

    // Hide the other 3 partners cleanly
    st.partners.forEach((m, idx) => {
      if (idx !== matchedPartnerIdx) {
        map.removeLayer(m);
      }
    });

    // Replace radar rings with clean live pickup pin
    st.pickupMarker?.setIcon(createPickupIcon(pickupLabel, false));

    const activeDriverMarker = st.partners[matchedPartnerIdx];
    const shortDriver = (driverName || 'Partner').split(' ')[0];
    activeDriverMarker.setIcon(
      createVehicleImgIcon(vehicleImage, `${shortDriver} (${liveEtaMin} min)`, true)
    );

    const startTrackingAlongRoad = (latLngs, totalMeters) => {
      const bounds = L.latLngBounds(latLngs);
      map.flyToBounds(bounds, {
        paddingTopLeft: [56, 92],
        paddingBottomRight: [56, 72],
        maxZoom: 16,
        duration: 0.7,
      });

      const glowLine = L.polyline(latLngs, {
        color: '#FF5613',
        weight: 10,
        opacity: 0.22,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);

      const routeLine = L.polyline(latLngs, {
        color: '#FF5613',
        weight: 4.5,
        opacity: 1,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);

      st.glowLine = glowLine;
      st.routeLine = routeLine;

      // Realistic approach pace: ~1 real minute per 500 m (minimum 60 seconds, max 3 minutes)
      const totalDurationMs = Math.min(180000, Math.max(60000, Math.round((totalMeters / 500) * 60000)));
      const startTime = performance.now();
      let lastReportSec = -1;

      const stepFrame = (now) => {
        const progress = Math.min(1, (now - startTime) / totalDurationMs);
        const exactIdx = progress * (latLngs.length - 1);
        const i0 = Math.floor(exactIdx);
        const i1 = Math.min(latLngs.length - 1, i0 + 1);
        const frac = exactIdx - i0;
        const lat = latLngs[i0][0] + (latLngs[i1][0] - latLngs[i0][0]) * frac;
        const lng = latLngs[i0][1] + (latLngs[i1][1] - latLngs[i0][1]) * frac;

        activeDriverMarker.setLatLng([lat, lng]);

        // Shrink remaining orange route line behind driver smoothly
        const remaining = [[lat, lng], ...latLngs.slice(i1)];
        glowLine.setLatLngs(remaining);
        routeLine.setLatLngs(remaining);

        // Report smoothly every ~1 second so meters & real countdown tick calmly like Uber/Porter
        const secBucket = Math.floor((now - startTime) / 1000);
        if (secBucket !== lastReportSec || progress >= 1) {
          lastReportSec = secBucket;
          const remainMeters = Math.max(0, Math.round(totalMeters * (1 - progress)));
          const remainSec = Math.max(0, Math.round((totalDurationMs * (1 - progress)) / 1000));
          const remainMin = remainSec <= 5 ? 0 : Math.ceil(remainSec / 60);
          const labelTxt =
            remainMeters <= 20
              ? `${shortDriver} • Arrived!`
              : `${shortDriver} (${remainMeters} m • ${remainMin} min)`;
          activeDriverMarker.setIcon(createVehicleImgIcon(vehicleImage, labelTxt, true));
          onProgressUpdate?.({ meters: remainMeters, etaMin: remainMin, remainSec });
        }

        if (progress < 1) {
          st.moveRaf = requestAnimationFrame(stepFrame);
        }
      };

      st.moveRaf = requestAnimationFrame(stepFrame);
    };

    const loadDriverRoute = async () => {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${driverStart.lng},${driverStart.lat};${center.lng},${center.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error('OSRM error');
        const data = await res.json();
        const route = data?.routes?.[0];
        if (!route?.geometry?.coordinates?.length) throw new Error('No path');
        const latLngs = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
        const realMeters = Math.max(180, Math.min(1800, Math.round(route.distance)));
        startTrackingAlongRoad(latLngs, realMeters);
      } catch (err) {
        if (err?.name === 'AbortError') return;
        const pts = [];
        for (let i = 0; i <= 24; i += 1) {
          const p = i / 24;
          const bend = Math.sin(p * Math.PI) * 0.0018;
          pts.push([
            driverStart.lat + (center.lat - driverStart.lat) * p + bend,
            driverStart.lng + (center.lng - driverStart.lng) * p,
          ]);
        }
        startTrackingAlongRoad(pts, 650);
      }
    };

    loadDriverRoute();
    return () => {
      controller.abort();
      cancelAnimationFrame(st.moveRaf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMatched, matchedPartnerIdx]);

  const handleRecenter = () => {
    const map = mapRef.current;
    if (!map) return;
    if (stateRef.current.routeLine) {
      map.flyToBounds(stateRef.current.routeLine.getBounds(), {
        paddingTopLeft: [56, 92],
        paddingBottomRight: [56, 72],
        maxZoom: 16,
        duration: 0.6,
      });
    } else {
      map.flyTo([center.lat, center.lng], 14, { duration: 0.6 });
    }
  };

  return (
    <div className={`relative overflow-hidden bg-[#f2efe9] ${className}`}>
      <div ref={containerRef} className="h-full w-full z-0" />

      {/* Right Floating Action Buttons (Call + Locate GPS — exact mockup!) */}
      <div className="absolute right-4 bottom-8 z-[400] flex flex-col gap-2.5">
        {isMatched && (
          <a
            href={`tel:${driverPhone}`}
            aria-label="Call partner"
            className="tap-scale flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_6px_18px_rgba(15,23,42,0.18)]"
          >
            <Phone className="h-4.5 w-4.5" />
          </a>
        )}
        <button
          type="button"
          onClick={handleRecenter}
          aria-label="Center map"
          className="tap-scale flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_6px_18px_rgba(15,23,42,0.18)]"
        >
          <LocateFixed className="h-4.5 w-4.5" />
        </button>
      </div>
    </div>
  );
}
