/** WMO weather code -> { label, icon }. Icon names match WeatherIcon in Icons.jsx. */
export function describeWeather(code, isDay = 1) {
  let label = "Cloudy";
  let icon = "cloud";

  if (code === 0) [label, icon] = ["Clear Sky", "sun"];
  else if (code === 1) [label, icon] = ["Mostly Clear", "sun"];
  else if (code === 2) [label, icon] = ["Partly Cloudy", "partly"];
  else if (code === 3) [label, icon] = ["Overcast", "cloud"];
  else if (code === 45 || code === 48) [label, icon] = ["Foggy", "fog"];
  else if (code >= 51 && code <= 57) [label, icon] = ["Drizzle", "rain"];
  else if (code >= 61 && code <= 67) [label, icon] = ["Rain", "rain"];
  else if (code >= 71 && code <= 77) [label, icon] = ["Snow", "snow"];
  else if (code >= 80 && code <= 82) [label, icon] = ["Rain Showers", "rain"];
  else if (code === 85 || code === 86) [label, icon] = ["Snow Showers", "snow"];
  else if (code >= 95) [label, icon] = ["Thunderstorm", "storm"];

  if (!isDay && icon === "sun") icon = "moon";
  return { label, icon };
}

const formatHour = (h) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;

function formatToday(timeString) {
  const date = new Date(timeString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  return `Today, ${date}`;
}

function buildToday(raw) {
  const day = raw.current.time.slice(0, 10);
  return [12, 15, 18, 21]
    .map((hour) => {
      const key = `${day}T${String(hour).padStart(2, "0")}:00`;
      const i = raw.hourly.time.indexOf(key);
      if (i === -1) return null;
      const { icon } = describeWeather(raw.hourly.weather_code[i], raw.hourly.is_day[i]);
      return { time: formatHour(hour), icon, temp: Math.round(raw.hourly.temperature_2m[i]) };
    })
    .filter(Boolean);
}

function buildWeek(raw) {
  return raw.daily.time.map((date, i) => ({
    day: new Date(`${date}T00:00`).toLocaleDateString("en-US", { weekday: "short" }),
    icon: describeWeather(raw.daily.weather_code[i], 1).icon,
    hi: Math.round(raw.daily.temperature_2m_max[i]),
    lo: Math.round(raw.daily.temperature_2m_min[i]),
  }));
}

/** Raw API response + place -> the shape the UI components use. */
export function formatWeather(raw, place) {
  const c = raw.current;
  const { label, icon } = describeWeather(c.weather_code, c.is_day);

  return {
    city: place.name,
    country: place.country,
    date: formatToday(c.time),
    temp: Math.round(c.temperature_2m),
    condition: label,
    icon,
    details: [
      { key: "humidity", label: "Humidity", value: `${Math.round(c.relative_humidity_2m)}%` },
      { key: "wind", label: "Wind", value: `${Math.round(c.wind_speed_10m)} km/h` },
      { key: "pressure", label: "Pressure", value: `${Math.round(c.surface_pressure)} hPa` },
      { key: "visibility", label: "Visibility", value: `${Math.round(c.visibility / 1000)} km` },
    ],
    today: buildToday(raw),
    week: buildWeek(raw),
  };
}
