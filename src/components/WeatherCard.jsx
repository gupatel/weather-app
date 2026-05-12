import { motion } from "framer-motion";
import { getWeatherEmoji } from "../utils/weatherHelpers";

export default function WeatherCard({ data }) {
  const emoji = getWeatherEmoji(data.weather[0].id);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center text-white mt-8"
    >
      {/* City name */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-5xl font-bold mb-1"
      >
        {data.name}, {data.sys.country}
      </motion.h1>

      {/* Weather emoji */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="text-9xl my-6"
      >
        {emoji}
      </motion.div>

      {/* Temperature */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-8xl font-extrabold mb-2"
      >
        {Math.round(data.main.temp)}°C
      </motion.div>

      {/* Description */}
      <p className="text-2xl text-white/80 capitalize mb-8">
        {data.weather[0].description}
      </p>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
      >
        {[
          { label: "Feels Like", value: `${Math.round(data.main.feels_like)}°C` },
          { label: "Humidity", value: `${data.main.humidity}%` },
          { label: "Wind", value: `${Math.round(data.wind.speed)} m/s` },
          { label: "Visibility", value: `${(data.visibility / 1000).toFixed(1)} km` },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white/15 backdrop-blur rounded-2xl p-4 border border-white/20"
          >
            <div className="text-white/60 text-sm mb-1">{stat.label}</div>
            <div className="text-white text-xl font-bold">{stat.value}</div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}