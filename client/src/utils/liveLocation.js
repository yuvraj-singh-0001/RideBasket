/**
 * Calculate real straight-line road estimate (km) between two GPS coords (Haversine * 1.28 road factor).
 */
export function estimateRoadKm(fromCoords, toCoords) {
  if (!fromCoords || !toCoords) return null;
  const R = 6371;
  const dLat = ((toCoords.lat - fromCoords.lat) * Math.PI) / 180;
  const dLng = ((toCoords.lng - fromCoords.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((fromCoords.lat * Math.PI) / 180) *
      Math.cos((toCoords.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const km = Math.max(0.4, R * c * 1.28);
  return Math.round(km * 10) / 10;
}

/**
 * Live Uber-style place autocomplete search via OpenStreetMap Nominatim.
 * Always prioritizes results near user's live GPS coordinates (India).
 */
export async function searchLivePlaces(query, nearCoords = null, signal = null) {
  const q = query.trim();
  if (q.length < 2) return [];

  const params = new URLSearchParams({
    format: 'jsonv2',
    q,
    addressdetails: '1',
    limit: '7',
    countrycodes: 'in',
  });

  if (nearCoords?.lat && nearCoords?.lng) {
    const d = 0.45;
    params.set(
      'viewbox',
      `${nearCoords.lng - d},${nearCoords.lat + d},${nearCoords.lng + d},${nearCoords.lat - d}`
    );
  }

  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?${params.toString()}`,
    {
      headers: { Accept: 'application/json' },
      signal,
    }
  );
  if (!res.ok) return [];
  const data = await res.json();
  if (!Array.isArray(data)) return [];

  return data.map((item) => {
    const addr = item.address || {};
    const title =
      item.name ||
      addr.neighbourhood ||
      addr.suburb ||
      addr.road ||
      item.display_name.split(',')[0];
    const detail = item.display_name
      .split(',')
      .slice(0, 4)
      .join(',')
      .trim();
    const coords = {
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
    };
    const distKm = nearCoords ? estimateRoadKm(nearCoords, coords) : null;
    return {
      id: `osm-${item.place_id}`,
      title,
      detail,
      coords,
      estKm: distKm,
      km: distKm !== null ? `${distKm} km` : '',
      isLiveResult: true,
    };
  });
}

/**
 * Live browser GPS geolocation + OpenStreetMap Nominatim reverse geocoding.
 * Returns crisp locality text like "Sainik Farm, New Delhi" + full formatted address.
 */
export async function fetchLiveAddress() {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    throw new Error('Geolocation not supported on this device');
  }

  const position = await new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000,
    });
  });

  const { latitude, longitude } = position.coords;

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=16&addressdetails=1`;
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
    });
    if (!res.ok) throw new Error('Reverse geocode unavailable');
    const data = await res.json();
    const addr = data.address || {};

    const locality =
      addr.neighbourhood ||
      addr.suburb ||
      addr.residential ||
      addr.quarter ||
      addr.village ||
      addr.town ||
      addr.city_district ||
      addr.road ||
      '';

    const city =
      addr.city ||
      addr.state_district ||
      addr.county ||
      addr.state ||
      '';

    const short =
      locality && city && locality !== city
        ? `${locality}, ${city}`
        : locality || city || `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`;

    const detail = data.display_name
      ? data.display_name.split(',').slice(0, 4).join(',').trim()
      : short;

    return {
      short,
      title: locality || city || 'Current Location',
      detail,
      coords: { lat: latitude, lng: longitude },
    };
  } catch {
    // Even if reverse geocoding is blocked/offline, still show exact live GPS lock!
    const coordLabel = `Live GPS · ${latitude.toFixed(3)}°N, ${longitude.toFixed(3)}°E`;
    return {
      short: coordLabel,
      title: 'Current Location',
      detail: `Lat ${latitude.toFixed(5)}, Lng ${longitude.toFixed(5)}`,
      coords: { lat: latitude, lng: longitude },
    };
  }
}
