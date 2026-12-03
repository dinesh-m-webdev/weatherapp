
import getCity from "./geoapifyService";

export async function GetWeather(city) {
  // Get coordinates from Geoapify
  const { lat, lon,name,state,country } = await getCity(city);
  const locationName={name,state,country};

  // Fetch weather from Open-Meteo
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,surface_pressure&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch weather data");
  }

  const data = await response.json();
  console.log(data);

  return {data,locationName};
}
