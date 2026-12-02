import { useCallback, useEffect, useState } from "react";
import { fetchForecast, geocodeCity } from "../services/weatherService";
import { formatWeather } from "../utils/weatherHelpers";

export default function useWeather(initialPlace) {
  const [place, setPlace] = useState(initialPlace);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the forecast whenever the place changes
  useEffect(() => {
    let ignore = false;
    setLoading(true);

    fetchForecast(place)
      .then((raw) => {
        if (ignore) return;
        setWeather(formatWeather(raw, place));
        setError("");
      })
      .catch((e) => !ignore && setError(e.message))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [place]);

  // Search by city name; keeps the current weather on screen if the search fails
  const searchCity = useCallback(async (name) => {
    const query = name.trim();
    if (!query) return;
    setError("");
    try {
      setPlace(await geocodeCity(query));
    } catch (e) {
      setError(e.message);
    }
  }, []);

  return { weather, loading, error, setPlace, searchCity };
}
