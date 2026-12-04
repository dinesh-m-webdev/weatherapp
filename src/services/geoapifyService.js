const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;

export async function GetLocationName(lat, lon) {
  const response = await fetch(
    `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&format=json&apiKey=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch location name");
  }

  const data = await response.json();

  const place = data.results?.[0];

  if (!place) {
    throw new Error("Location not found");
  }

  return {
    name: place.city || place.town || place.village || place.name,
    state: place.state,
    country: place.country,
  };
}

export default async function getCity(city) {
  const response = await fetch(
    `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(city)}&format=geojson&apiKey=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch location");
  }

  const data = await response.json();

  if (!data.features?.length) {
    throw new Error("City not found");
  }

  const location = data.features[0].properties;

  return {
    lat: location.lat,
    lon: location.lon,
    location: {
      name: location.name,
      state: location.state,
      country: location.country,
    },
  };
}