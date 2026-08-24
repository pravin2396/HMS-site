/**
 * OpenStreetMap & Nominatim Geocoding Service
 */

// Search location using OpenStreetMap Nominatim API
export const searchLocation = async (query) => {
  if (!query || query.trim().length < 2) return [];

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&addressdetails=1&limit=5`;
    const response = await fetch(url, {
      headers: {
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });

    if (!response.ok) {
      throw new Error('Geocoding service unavailable');
    }

    const data = await response.json();
    return data.map((item) => ({
      display_name: item.display_name,
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      address: item.address,
      type: item.type,
    }));
  } catch (error) {
    console.warn('Nominatim search failed, using fallback suggestions:', error);
    // Fallback local results for hospital simulation
    const fallbacks = [
      { display_name: `${query}, Chicago, IL, USA`, lat: 41.8781, lng: -87.6298 },
      { display_name: `${query}, Naperville, IL, USA`, lat: 41.7508, lng: -88.1535 },
      { display_name: `${query}, Evanston, IL, USA`, lat: 42.0451, lng: -87.6877 },
      { display_name: `${query}, Springfield, IL, USA`, lat: 39.7817, lng: -89.6501 },
    ];
    return fallbacks;
  }
};

// Reverse geocode coordinates into a human-readable street address
export const reverseGeocode = async (lat, lng) => {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`;
    const response = await fetch(url, {
      headers: {
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });

    if (!response.ok) {
      throw new Error('Reverse geocoding service unavailable');
    }

    const data = await response.json();
    return data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  } catch (error) {
    console.warn('Reverse geocode failed:', error);
    return `${lat.toFixed(4)}, ${lng.toFixed(4)} (Approximate Location)`;
  }
};
