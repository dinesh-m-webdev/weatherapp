import "../App.css"
import {Wind,Droplets,Thermometer,Gauge} from "lucide-react";

export default function CurrentWeather(){
 
    return(
      <div className="weather-details">
        <div className="details-container">
         <Wind size={28} color="#aac8d5"/>
         <div className="details-text">
         <h6>Wind Speed</h6>
         <h3>19 km/h</h3>
         </div>
      
        </div>

         <div className="details-container">
        <Droplets size={28} color="#22D3EE" />
        <div className="details-text">
        <h6>Humidity</h6>
         <h3>72%</h3>
         </div>
        </div>

         <div className="details-container">
        <Thermometer size={28} color="#FB923C"/> 
        <div className="details-text">
        <h6>Feels Like</h6>
         <h3>31°C</h3>
         </div>
        </div>

         <div className="details-container">
        <Gauge size={28} color="#A78BFA" />
        <div className="details-text">
         <h6>pressure</h6>
         <h3>1012 hPa</h3>
         </div>
        </div>

      </div>

    );

}