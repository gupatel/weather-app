import { motion } from "framer-motion";
import { getWeatherEmoji, formatDay } from "../utils/weatherHelpers";

export default function ForecastCard({ forecast }) {
  // Get one entry per day (every 8th item = 24h apart in 3h intervals)
  const daily = forecast.list.filter((_, i) => i % 8 === 0).slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mt-8 max-w-2xl mx-auto"
    >
      <h2 className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-4 text-center">
        5-Day Forecast
      </h2>
      <div className="grid grid-cols-5 gap-3">
        {daily.map((day, i) => (
          <motion.div
            key={day.dt}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="bg-white/15 backdrop-blur rounded-2xl p-3 text-center border border-white/20"
          >
            <div className="text-white/60 text-xs mb-2">{formatDay(day.dt)}</div>
            <div className="text-3xl mb-2">{getWeatherEmoji(day.weather[0].id)}</div>
            <div className="text-white font-bold">{Math.round(day.main.temp)}°C</div>
            <div className="text-white/50 text-xs mt-1 capitalize">
              {day.weather[0].main}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}