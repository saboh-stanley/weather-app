import React, { useState, useEffect } from 'react';
import WeatherApp from './WeatherApp';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [darkMode]);

  return (
    <div className="App">
      <WeatherApp darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
  );
}

export default App;