import sunnyVideo from "./assets/videos/night.mp4";
import "./App.css";
import Logo from "./components/logo";
import SearchBar from "./components/search";
import Location from "./components/locationbutton";
import Currentweather from "./components/CurrentWeather"; 
import WeatherDetails from "./components/WeatherDetails";
import HourlyForcast from "./components/hourlyforcast";
import DayForcast from "./components/DayForcast";
export default function App() {
  return (
 <div className="background-container">
      <video
        className="background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={sunnyVideo} type="video/mp4" />
      </video>

      <div className="background-overlay">
        <div className="weather-container">
          
          <div className="top-layer"> 
            <Logo />
          <SearchBar />
          <Location />
          </div>
          
          <div className="middle-layer">
            <Currentweather />
            <div className="middle-layer2">
              <WeatherDetails />
              <HourlyForcast />
            </div>
           </div>

           <div className="bottom-layer">
            <DayForcast />
            </div> 

          
        </div>
      </div>
      
    </div>

  );
}
