import sunnyVideo from "./assets/videos/sunny.mp4";
import rainyVideo from "./assets/videos/rainy.mp4";
import cloudyVideo from "./assets/videos/cloudy.mp4";
import partlyCloudyVideo from "./assets/videos/Partlycloudy.mp4";

import clearNightVideo from "./assets/videos/clearnight.mp4";
import cloudyNightVideo from "./assets/videos/Cloudynight.mp4";
import partlyCloudyNightVideo from "./assets/videos/Partlycloudynight.mp4";
import rainyNightVideo from "./assets/videos/rainynight.mp4";
import thunderstormVideo from "./assets/videos/Thunderstorm.mp4";
import thunderstormNightVideo from "./assets/videos/Thunderstormnight.mp4";

import "./App.css";
import { useEffect, useState } from "react";

import Logo from "./components/logo";
import SearchBar from "./components/search";
import Location from "./components/locationbutton";
import Currentweather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import HourlyForcast from "./components/hourlyforcast";
import DayForcast from "./components/DayForcast";
import {
  GetWeather,
  GetCurrentLocationWeather,
} from "./services/weatherService";
import { getWeatherBackground } from "./utils/backgroundimage";

export default function App() {
  const [search, setSearch] = useState("");
  const [coordinates, setCoordinates] = useState(null);
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState(null);
  const[backgroundvideo,setBackgroundvideo]=useState(null);
  const videos = {
  sunny: sunnyVideo,
  rainy: rainyVideo,
  cloudy: cloudyVideo,
  partlyCloudy: partlyCloudyVideo,
  clearNight: clearNightVideo,
  cloudyNight: cloudyNightVideo,
  partlyCloudyNight: partlyCloudyNightVideo,
  rainyNight: rainyNightVideo,
  thunderstorm: thunderstormVideo,
  thunderstormNight: thunderstormNightVideo,
};
const backgroundName = weather
  ? getWeatherBackground(
      weather.current.weather_code,
      weather.current.is_day
    )
  : "sunny";
  console.log(backgroundName);
  
 

const backgroundVideo = videos[backgroundName];
     
    

 useEffect(() => {
  const fetchWeather = async () => {
    try {
      let data;

      if (coordinates) {
       
        data = await GetCurrentLocationWeather();
        setSearch("");
        
      } else if (search.trim()) {
        
        data = await GetWeather(search);
        
      } else {
        return;
      }
      
      console.log(data.location);
      setWeather(data.weather);
      setLocation(data.location || null);

    } catch (error) {
      console.error("Weather Error:", error.message);
    }
  };

  fetchWeather();
}, [search, coordinates]);

  return (
    <div className="background-container">

      <video
  key={backgroundVideo}
  className="background-video"
  src={backgroundVideo}
  autoPlay
  muted
  loop
  playsInline
  onLoadedData={() => console.log("Video loaded successfully")}
  onError={(e) => console.log("Video error:", e.target.error)}
/>
         
      

      <div className="background-overlay">
        <div className="weather-container">

          <div className="top-layer">
            <Logo />
            <div className="search-but">
            <SearchBar onSearch={(city) => {
    setCoordinates(null);
    setSearch(city);
  }} />
            <Location onLocation={setCoordinates}/>
          </div>
          </div>

          <div className="middle-layer">
            <Currentweather weather={weather} location={location} />
 
            <div className="middle-layer2">
              <WeatherDetails weather={weather} />
              <HourlyForcast weather={weather} />
            </div>
          </div>

          <div className="bottom-layer">
            <DayForcast weather={weather} />
          </div>
          

           
        </div>
      </div>
    </div>
  );
}
