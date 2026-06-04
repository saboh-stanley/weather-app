import React from 'react';
import './DailyForecast.css';

function DailyForecast({ dailyData, unit, convertTemp }) {
  const formatDay = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}.png`;
  };

  return (
    <div className="daily-forecast">
      <h3>5-Day Forecast</h3>
      <div className="daily-grid">
        {dailyData.map((day, index) => (
          <div key={index} className="daily-card">
            <div className="daily-day">{formatDay(day.date)}</div>
            <img 
              src={getWeatherIcon(day.icon)} 
              alt={day.status}
              className="daily-icon"
            />
            <div className="daily-temps">
              <span className="daily-high">{convertTemp(day.high)}°{unit}</span>
              <span className="daily-low">{convertTemp(day.low)}°{unit}</span>
            </div>
            <div className="daily-status">{day.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailyForecast;