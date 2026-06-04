import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CityWeather.css';

function CityWeather({ city, country, onSelect, unit, convertTemp, apiKey }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCityWeather();
  }, [city]);

  const fetchCityWeather = async () => {
    setLoading(true);
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${apiKey}&units=metric`;
      const response = await axios.get(url);
      setWeather(response.data);
    } catch (error) {
      console.error(`Error fetching weather for ${city}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}.png`;
  };

  if (loading) {
    return (
      <div className="city-card loading-card">
        <div className="city-loader"></div>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  return (
    <div className="city-card" onClick={() => onSelect(city)}>
      <h4>{city}</h4>
      <img src={getWeatherIcon(weather.weather[0].icon)} alt={weather.weather[0].description} />
      <div className="city-temp">{convertTemp(weather.main.temp)}°{unit}</div>
      <div className="city-status">{weather.weather[0].description}</div>
      <div className="city-highlow">
        ↑{convertTemp(weather.main.temp_max)}° ↓{convertTemp(weather.main.temp_min)}°
      </div>
    </div>
  );
}

export default CityWeather;