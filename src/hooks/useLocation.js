import { useCallback, useState } from "react";
import { reverseGeocode } from "../services/weatherService";

/** Resolves the browser's position to a place. `locate()` returns the place, or null on failure. */
export default function useLocation() {
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");

  const locate = useCallback(
    () =>
      new Promise((resolve) => {
        if (!navigator.geolocation) {
          setError("This browser doesn’t support location.");
          resolve(null);
          return;
        }
        setLocating(true);
        setError("");

        navigator.geolocation.getCurrentPosition(
          async ({ coords }) => {
            const place = await reverseGeocode(coords.latitude, coords.longitude);
            setLocating(false);
            resolve(place);
          },
          () => {
            setLocating(false);
            setError("Location access was blocked. Allow it in your browser, or search for a city.");
            resolve(null);
          },
          { timeout: 10000 }
        );
      }),
    []
  );

  return { locate, locating, error };
}
