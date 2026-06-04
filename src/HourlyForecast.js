import React from 'react';
import './HourlyForecast.css';

function HourlyForecast({ hourlyData, unit, convertTemp }) {
  const formatHour = (dt_txt) => {
    const date = new Date(dt_txt);
    return date.toLocaleTimeString([], { hour: '2-digit', hour12: false });
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}.png`;
  };

  return (
    <div className="hourly-forecast">
      <h3>24-Hour Forecast (3-hour intervals)</h3>
      <div className="hourly-scroll">
        {hourlyData.map((item, index) => (
          <div key={index} className="hourly-card">
            <div className="hour-time">{formatHour(item.dt_txt)}</div>
            <img 
              src={getWeatherIcon(item.weather[0].icon)} 
              alt={item.weather[0].description}
              className="hourly-icon"
            />
            <div className="hourly-temp">{convertTemp(item.main.temp)}°{unit}</div>
            <div className="hourly-status">{item.weather[0].description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HourlyForecast;