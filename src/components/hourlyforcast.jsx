import "../App.css";
// import { ChevronRight } from "lucide-react";

export default function HourlyForcast({ weather }) {

  if (!weather?.hourly) 
    return (  <div className="hour-forcast">

      <div className="hour-forcast-heading">
        <h4>Hourly Forecast</h4>
         
      </div>
      <div className="hour-forcast-containers">
        <div className="hourly-list">
             <h1 style={{color:'white'}}>--</h1>
        </div>
      </div>
    </div>
  );
      
    

const selectedHours = [0, 3, 6, 9, 12, 15, 18, 21];

const hours = !weather?"--":weather.hourly.time
  .filter((time) =>
    selectedHours.includes(Number(time.slice(11, 13)))
  )
  .slice(0, 8);
  return (
    <div className="hour-forcast">

      <div className="hour-forcast-heading">
        <h4>Hourly Forecast</h4>

        <div>
          {/* <span>Next 24 Hours</span>
          <ChevronRight size={16} /> */}
        </div>
      </div>

      <div className="hour-forcast-containers">

        <div className="hourly-list">

          {hours.map((time, index) => (

            <div className="hour-card" key={time}>

              <p>
                {new Date(time).toLocaleTimeString("en-US", {
                  hour: "numeric",
                  hour12: true,
                  timeZone:!weather?"--": weather.timezone
                })}
              </p>

              <span>
                {getWeatherIcon(!weather?"--": weather.hourly.weather_code[index])}
              </span>

              <h4>
                {!weather?"--": weather.hourly.temperature_2m[index]}°C
              </h4>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";

  return "🌤️";
} 