const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;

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

  const lat = location.lat;
  const lon = location.lon;

  return {
    name: location.name,
    state: location.state,
    country: location.country,
    lat,
    lon,
  };
}