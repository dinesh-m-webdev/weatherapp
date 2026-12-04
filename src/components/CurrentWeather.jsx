import "../App.css"
import { getWeatherIcon } from "../utils/weathercondition";
import {MapPin,Droplets,ThermometerSun } from "lucide-react";
import { getWeatherCondition } from "../utils/weathercode";

export default function CurrentWeather({weather,location}){
 console.log(location);
const icon = !weather?"--":getWeatherIcon(
  weather.current.weather_code,
  weather.current.is_day);
   

return(
    <div className="current-weather">

        <div className="cur-top">
        <h1><MapPin size={35} color="#b8cde8"/><span>{!weather?"--":location.name+","+location.state+","+location.country+"."}</span></h1>
         <p>updated a few seconds ago</p>
         </div>  

         <div className="cur-middle">
         <div className="temperature-container">
            <h1>{!weather?"--":weather.current.temperature_2m+"°C"}</h1>
            <h3>{!weather?"--":getWeatherCondition(weather.current.weather_code)}</h3>
            
         </div>
         <h1 className="weather-icon">{icon}</h1>
         </div>
            
         

          <div className="weather-summary">
            <hr className="line" />
            <div className="summary-items">
        <div className="summary-item">
          <ThermometerSun size={20} />
          <div>
            <p>High / Low</p>
            <h4>{!weather?"--":weather.daily.temperature_2m_max[0]+"°C"} / {!weather?"--":weather.daily.temperature_2m_min[0]+"°C"} </h4>
          </div>
        </div>
        <div className="summary-item">
          <Droplets size={20} />
          <div>
            <p>Day/Night</p>
            <h4>{!weather? "--": weather.current.is_day? "Day ☀️" : "Night 🌙"}</h4>
          </div>
          </div>

        </div>

      </div>

    </div>
);

}