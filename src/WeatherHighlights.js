import React from 'react';
import './WeatherHighlights.css';

function WeatherHighlights({ weather, unit, convertTemp }) {
  // Calculate simulated UV Index based on time of day and weather
  const getUVIndex = () => {
    const hour = new Date().getHours();
    if (weather.weather[0].main === 'Clear') {
      if (hour > 10 && hour < 16) return '7 (High)';
      if (hour > 8 && hour < 18) return '5 (Moderate)';
      return '2 (Low)';
    } else if (weather.weather[0].main === 'Clouds') {
      return '3 (Low)';
    }
    return '2 (Low)';
  };

  // Simulate air quality based on weather
  const getAirQuality = () => {
    const weatherMain = weather.weather[0].main;
    if (weatherMain === 'Clear') return 'Good 🟢';
    if (weatherMain === 'Clouds') return 'Moderate 🟡';
    if (weatherMain === 'Rain' || weatherMain === 'Drizzle') return 'Fair 🟠';
    return 'Moderate 🟡';
  };

  // Calculate rain chance based on weather
  const getRainChance = () => {
    const weatherMain = weather.weather[0].main;
    if (weatherMain === 'Rain') return '85%';
    if (weatherMain === 'Drizzle') return '60%';
    if (weatherMain === 'Clouds') return '30%';
    return '10%';
  };

  // Format sunrise/sunset time
  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="weather-highlights">
      <h3>Weather Highlights</h3>
      <div className="highlights-grid">
        <div className="highlight-card">
          <span className="highlight-icon">🌅</span>
          <span className="highlight-label">Sunrise</span>
          <span className="highlight-value">{formatTime(weather.sys.sunrise)}</span>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">🌇</span>
          <span className="highlight-label">Sunset</span>
          <span className="highlight-value">{formatTime(weather.sys.sunset)}</span>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">☀️</span>
          <span className="highlight-label">UV Index</span>
          <span className="highlight-value">{getUVIndex()}</span>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">🌬️</span>
          <span className="highlight-label">Air Quality</span>
          <span className="highlight-value">{getAirQuality()}</span>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">☔</span>
          <span className="highlight-label">Rain Chance</span>
          <span className="highlight-value">{getRainChance()}</span>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">💨</span>
          <span className="highlight-label">Wind Gust</span>
          <span className="highlight-value">{weather.wind.gust ? `${weather.wind.gust} m/s` : 'N/A'}</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherHighlights;