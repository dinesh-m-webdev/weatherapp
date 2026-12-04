export function getWeatherBackground(code, isDay) {
   
  if ([95, 96, 99].includes(code)) {
    return isDay ? "thunderstorm" : "thunderstormNight";
  }

  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return isDay ? "rainy" : "rainyNight";
  }

  if ([45, 48, 3].includes(code)) {
    return isDay ? "cloudy" : "cloudyNight";
  }

 if ([1, 2].includes(code)) {
  return isDay === 1
    ? "partlyCloudy"
    : "partlyCloudyNight";
}
  if (code === 0) {
    return isDay ? "sunny" : "clearNight";
  }

  return isDay ? "cloudy" : "cloudyNight";
}