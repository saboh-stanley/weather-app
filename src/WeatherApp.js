import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CurrentWeather from './CurrentWeather';
import HourlyForecast from './HourlyForecast';
import DailyForecast from './DailyForecast';
import CityWeather from './CityWeather';
import WeatherHighlights from './WeatherHighlights';
import './WeatherApp.css';


function WeatherApp({ darkMode, setDarkMode }) {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [hourlyData, setHourlyData] = useState([]);
  const [dailyData, setDailyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [temperatureUnit, setTemperatureUnit] = useState('C');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('London');
  const [error, setError] = useState('');
  

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  const cities = [
  { name: 'New York', country: 'US' },
  { name: 'Tokyo', country: 'JP' },
  { name: 'Paris', country: 'FR' },
  { name: 'Buea', country: 'CM' }
];

  // Get user's current location
  const getCurrentLocation = () => {
    setLoading(true);
    setError('');
    
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        await fetchWeatherByCoords(latitude, longitude);
      },
      (error) => {
        console.error('Location error:', error);
        setError('Unable to get your location. Please check permissions.');
        setLoading(false);
      }
    );
  };

  // Fetch weather by coordinates
  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError('');
    
    try {
      // Get city name from coordinates (reverse geocoding)
      const reverseGeoUrl = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`;
      const geoResponse = await axios.get(reverseGeoUrl);
      
      let cityName = 'Your Location';
      let countryCode = '';
      
      if (geoResponse.data.length > 0) {
        cityName = geoResponse.data[0].name;
        countryCode = geoResponse.data[0].country;
      }
      
      // Get current weather
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      const weatherResponse = await axios.get(weatherUrl);
      
      // Get forecast
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      const forecastResponse = await axios.get(forecastUrl);
      
      setCurrentWeather({
        ...weatherResponse.data,
        cityName: cityName,
        country: countryCode
      });
      
      // Process hourly data
      const next24Hours = forecastResponse.data.list.slice(0, 8);
      setHourlyData(next24Hours);
      
      // Process daily data
      const dailyForecast = [];
      const days = {};
      
      forecastResponse.data.list.forEach(item => {
        const date = item.dt_txt.split(' ')[0];
        if (!days[date]) {
          days[date] = [];
        }
        days[date].push(item);
      });
      
      const dates = Object.keys(days).slice(0, 5);
      dates.forEach(date => {
        const dayData = days[date];
        const temps = dayData.map(d => d.main.temp);
        const weatherStatus = dayData[0].weather[0];
        
        dailyForecast.push({
          date: date,
          high: Math.max(...temps),
          low: Math.min(...temps),
          status: weatherStatus.main,
          icon: weatherStatus.icon,
          description: weatherStatus.description
        });
      });
      
      setDailyData(dailyForecast);
      
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError('Failed to fetch weather data for your location.');
    } finally {
      setLoading(false);
    }
  };


  // Fetch weather data when selectedCity changes
  useEffect(() => {
    fetchWeatherData(selectedCity);
  }, [selectedCity]);

  const fetchWeatherData = async (city) => {
    setLoading(true);
    setError('');
    
    try {
      // Get coordinates first
      const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`;
      const geoResponse = await axios.get(geoUrl);
      
      if (geoResponse.data.length === 0) {
        setError('City not found. Please try again.');
        setLoading(false);
        return;
      }
      
      const { lat, lon, name, country } = geoResponse.data[0];
      
      // Get current weather
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      const weatherResponse = await axios.get(weatherUrl);
      
      // Get forecast (5 days with 3-hour intervals)
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      const forecastResponse = await axios.get(forecastUrl);
      
      setCurrentWeather({
        ...weatherResponse.data,
        cityName: name,
        country: country
      });
      
      // Process hourly data (next 24 hours, 3-hour intervals = 8 items)
      const next24Hours = forecastResponse.data.list.slice(0, 8);
      setHourlyData(next24Hours);
      
      // Process daily data (one per day for 5 days)
      const dailyForecast = [];
      const days = {};
      
      forecastResponse.data.list.forEach(item => {
        const date = item.dt_txt.split(' ')[0];
        if (!days[date]) {
          days[date] = [];
        }
        days[date].push(item);
      });
      
      const dates = Object.keys(days).slice(0, 5);
      dates.forEach(date => {
        const dayData = days[date];
        const temps = dayData.map(d => d.main.temp);
        const weatherStatus = dayData[0].weather[0];
        
        dailyForecast.push({
          date: date,
          high: Math.max(...temps),
          low: Math.min(...temps),
          status: weatherStatus.main,
          icon: weatherStatus.icon,
          description: weatherStatus.description
        });
      });
      
      setDailyData(dailyForecast);
      
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setSelectedCity(searchQuery.trim());
      setSearchQuery('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const convertTemp = (celsius) => {
    if (temperatureUnit === 'F') {
      return ((celsius * 9/5) + 32).toFixed(1);
    }
    return celsius.toFixed(1);
  };

  if (loading && !currentWeather) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading weather data...</p>
      </div>
    );
  }

      return (
    <div className="weather-app">
      {/* Header with search, location button, unit toggle, and theme toggle */}
      <div className="header">
        <div className="search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search for a city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            <button onClick={handleSearch} className="search-button">
              🔍
            </button>
          </div>
          
          <button onClick={getCurrentLocation} className="location-button">
            <span className="location-icon">📍</span>
            <span>Use My Location</span>
          </button>
        </div>
        
        <div className="header-right">
          <div className="unit-toggle">
            <button 
              className={temperatureUnit === 'C' ? 'active' : ''} 
              onClick={() => setTemperatureUnit('C')}
            >
              °C
            </button>
            <button 
              className={temperatureUnit === 'F' ? 'active' : ''} 
              onClick={() => setTemperatureUnit('F')}
            >
              °F
            </button>
          </div>
          
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="theme-toggle"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Main content */}
      <div className="main-grid">
        {currentWeather && (
          <CurrentWeather 
            weather={currentWeather} 
            unit={temperatureUnit}
            convertTemp={convertTemp}
          />
        )}
        
        {hourlyData.length > 0 && (
          <HourlyForecast 
            hourlyData={hourlyData} 
            unit={temperatureUnit}
            convertTemp={convertTemp}
          />
        )}
      </div>

      {dailyData.length > 0 && (
        <DailyForecast 
          dailyData={dailyData} 
          unit={temperatureUnit}
          convertTemp={convertTemp}
        />
      )}
      
             {currentWeather && (
        <WeatherHighlights 
          weather={currentWeather}
          unit={temperatureUnit}
          convertTemp={convertTemp}
        />
      )}

      <div className="cities-section">
        <h2>Major Cities</h2>
        <div className="cities-grid">
          {cities.map(city => (
            <CityWeather 
              key={city.name}
              city={city.name}
              country={city.country}
              onSelect={setSelectedCity}
              unit={temperatureUnit}
              convertTemp={convertTemp}
              apiKey={API_KEY}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default WeatherApp;