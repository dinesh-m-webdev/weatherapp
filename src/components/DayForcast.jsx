
import "../App.css";
// import { ArrowRight } from "lucide-react";

export default function DayForcast({ weather }) {

  if (!weather?.daily?.time) 
    return(
         <section className="weekly-container">
      <div className="weekly-header">
        <h3>🌤️ 7-Day Forecast</h3>

        {/* <button className="see-more">
          See More <ArrowRight size={16} />
        </button> */}
      </div>

      <div className="weekly-list-none">
         <h1>--</h1>

          
        
      </div>
    </section>  
    );

  const days = weather.daily.time.slice(0, 7);

  return (
    <section className="weekly-container">
      <div className="weekly-header">
        <h3>🌤️ 7-Day Forecast</h3>

        {/* <button className="see-more">
          See More <ArrowRight size={16} />
        </button> */}
      </div>

      <div className="weekly-list">
        {days.map((day, index) => {
          const code = weather.daily.weather_code[index];
          const date = new Date(day + "T12:00:00");

          return (
            <div className="day-card" key={day}>
              <h4>
                {index === 0
                  ? "Today"
                  : date.toLocaleDateString("en-US", {
                      weekday: "short",
                    })}
              </h4>

              <p className="forecast-date">
                {date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </p>

              <span className="day-weather-icon">
                {getWeatherIcon(code)}
              </span>

              <p className="day-temperature">
                {Math.round(weather.daily.temperature_2m_max[index])}°C /
                {Math.round(weather.daily.temperature_2m_min[index])}°C
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "☁️";
  if ([51, 53, 55, 56, 57].includes(code)) return "🌦️";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";

  return "🌤️";
}
