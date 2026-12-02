const FORECAST_URL =
  import.meta.env.VITE_FORECAST_API_URL || "https://api.open-meteo.com/v1/forecast";
const GEOCODING_URL =
  import.meta.env.VITE_GEOCODING_API_URL || "https://geocoding-api.open-meteo.com/v1/search";
const REVERSE_URL =
  import.meta.env.VITE_REVERSE_GEOCODING_API_URL ||
  "https://api.bigdatacloud.net/data/reverse-geocode-client";

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (${res.status}). Please try again.`);
  return res.json();
}

/** "Dhaka" -> { name, country, latitude, longitude } */
export async function geocodeCity(name) {
  const params = new URLSearchParams({ name, count: 1, language: "en" });
  const data = await getJSON(`${GEOCODING_URL}?${params}`);
  const hit = data.results?.[0];
  if (!hit) throw new Error(`No city found for “${name}”.`);
  return {
    name: hit.name,
    country: hit.country || "",
    latitude: hit.latitude,
    longitude: hit.longitude,
  };
}

/** Coordinates -> place name. Falls back to a generic label if lookup fails. */
export async function reverseGeocode(latitude, longitude) {
  try {
    const params = new URLSearchParams({ latitude, longitude, localityLanguage: "en" });
    const d = await getJSON(`${REVERSE_URL}?${params}`);
    return {
      name: d.city || d.locality || "Your location",
      country: d.countryName || "",
      latitude,
      longitude,
    };
  } catch {
    return { name: "Your location", country: "", latitude, longitude };
  }
}

/** Raw current + hourly + 7-day data for a place. */
export function fetchForecast({ latitude, longitude }) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "weather_code",
      "surface_pressure",
      "wind_speed_10m",
      "visibility",
      "is_day",
    ].join(","),
    hourly: "temperature_2m,weather_code,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: 7,
  });
  return getJSON(`${FORECAST_URL}?${params}`);
}
