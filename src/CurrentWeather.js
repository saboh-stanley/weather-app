import React from 'react';
import './CurrentWeather.css';

function CurrentWeather({ weather, unit, convertTemp }) {
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const getWindDirection = (degrees) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = () => {
    const date = new Date();
    return date.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  };

  return (
    <div className="current-weather">
      <div className="location-info">
        <h1>{weather.cityName}, {weather.country}</h1>
        <p className="date">{formatDate()}</p>
        <p className="time">{formatTime(Date.now() / 1000)}</p>
      </div>

      <div className="weather-main">
        <img 
          src={getWeatherIcon(weather.weather[0].icon)} 
          alt={weather.weather[0].description}
          className="weather-icon"
        />
        <div className="temperature">
          <span className="temp-value">{convertTemp(weather.main.temp)}</span>
          <span className="temp-unit">°{unit}</span>
        </div>
        <p className="weather-status">{weather.weather[0].description}</p>
      </div>

      <div className="weather-details">
        <div className="detail-card">
          <span className="detail-label">🌡️ Feels Like</span>
          <span className="detail-value">{convertTemp(weather.main.feels_like)}°{unit}</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">📈 High/Low</span>
          <span className="detail-value">{convertTemp(weather.main.temp_max)}°{unit} / {convertTemp(weather.main.temp_min)}°{unit}</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">💨 Wind</span>
          <span className="detail-value">{weather.wind.speed} m/s {getWindDirection(weather.wind.deg)}</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">💧 Humidity</span>
          <span className="detail-value">{weather.main.humidity}%</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">👁️ Visibility</span>
          <span className="detail-value">{(weather.visibility / 1000).toFixed(1)} km</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">🔆 Pressure</span>
          <span className="detail-value">{weather.main.pressure} hPa</span>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;