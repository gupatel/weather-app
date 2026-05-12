import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import ForecastCard from "./components/ForecastCard.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import { getWeatherBackground } from "./utils/weatherHelpers.js";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bg, setBg] = useState("from-sky-400 to-blue-600");

  const fetchWeather = async (lat, lon, cityName) => {
    setLoading(true);
    setError(null);
    try {
      const url = cityName
        ? `${BASE_URL}/weather?q=${cityName}&appid=${API_KEY}&units=metric`
        : `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

      const forecastUrl = cityName
        ? `${BASE_URL}/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
        : `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

      const [weatherRes, forecastRes] = await Promise.all([
        fetch(url),
        fetch(forecastUrl),
      ]);

      if (!weatherRes.ok) throw new Error("City not found. Please try again.");

      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();

      setWeather(weatherData);
      setForecast(forecastData);
      setBg(getWeatherBackground(weatherData.weather[0].id));
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (city) => fetchWeather(null, null, city);

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
      () => setError("Unable to get your location. Please allow location access.")
    );
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bg} transition-all duration-1000`}>
      <div className="min-h-screen px-6 py-16 flex flex-col items-center">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
            🌤️ WeatherNow
          </h1>
          <p className="text-white/60 text-sm">
            Real-time weather for any city in the world
          </p>
        </motion.div>

        {/* Search */}
        <SearchBar onSearch={handleSearch} onLocate={handleLocate} loading={loading} />

        {/* Loading */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-white text-xl font-semibold animate-pulse"
          >
            Fetching weather... ☁️
          </motion.div>
        )}

        {/* Error */}
        {error && <ErrorMessage message={error} />}

        {/* Weather content */}
        <AnimatePresence mode="wait">
          {weather && !loading && (
            <motion.div
              key={weather.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-2xl"
            >
              <WeatherCard data={weather} />
              {forecast && <ForecastCard forecast={forecast} />}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!weather && !loading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mt-20 text-center text-white/50"
          >
            <div className="text-8xl mb-4">🌍</div>
            <p className="text-lg">Search a city or use your location to get started</p>
          </motion.div>
        )}

      </div>
    </div>
  );
}