import rainyVideo from "./assets/videos/rainy.mp4";
import "./App.css";
import { useEffect, useState } from "react";

import Logo from "./components/logo";
import SearchBar from "./components/search";
import Location from "./components/locationbutton";
import Currentweather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import HourlyForcast from "./components/hourlyforcast";
import DayForcast from "./components/DayForcast";
import { GetWeather } from "./services/weatherService";

export default function App() {
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState("");
  const [location,setLocation]=useState("");

  // Fetch weather whenever search changes
  useEffect(() => {
    if (!search.trim()) return;

    const fetchWeather = async () => {
      try {
        const {data,locationName} = await GetWeather(search);

        setWeather(data);
        setLocation(locationName)

        console.log("location:", locationName);
      } catch (error) {
        console.error("Weather API Error:", error);
      }
    };

    fetchWeather();
  }, [search]);

  return (
    <div className="background-container">

      <video
        className="background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={rainyVideo} type="video/mp4" />
      </video>

      <div className="background-overlay">
        <div className="weather-container">

          <div className="top-layer">
            <Logo />
            <SearchBar onSearch={setSearch} />
            <Location />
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

          <h1>{search}</h1>

        </div>
      </div>
    </div>
  );
}
