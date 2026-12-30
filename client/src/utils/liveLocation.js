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
