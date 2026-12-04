import getCity from "./geoapifyService";
import { GetLocationName } from "./geoapifyService";

// Common weather API
async function fetchWeather(lat, lon) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,surface_pressure&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`
  );

  if (!response.ok) {
    throw new Error("Weather API failed");
  }
   
  

  return response.json();
}

// Search location using Geoapify
export async function GetWeather(city) {
  const { lat, lon, location } = await getCity(city);

  const weather = await fetchWeather(lat, lon);
  console.log("iam work");

  return { weather, location };
}

// Current location using browser
export async function GetCurrentLocationWeather() {
  const position = await new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });

  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
   
  const location = await GetLocationName(lat, lon);
  const weather = await fetchWeather(lat, lon);
  console.log(weather);

  return { weather,location };
}