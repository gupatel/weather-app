import { useState } from "react";
import { motion } from "framer-motion";

export default function SearchBar({ onSearch, onLocate, loading }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row gap-3 w-full max-w-xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="flex flex-1 gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search any city..."
          className="flex-1 px-5 py-3 rounded-full bg-white/20 backdrop-blur text-white placeholder-white/60 border border-white/30 focus:outline-none focus:border-white/70 transition"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-full border border-white/30 transition disabled:opacity-50"
        >
          {loading ? "..." : "Search"}
        </button>
      </form>
      <button
        onClick={onLocate}
        disabled={loading}
        className="px-5 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-full border border-white/30 transition disabled:opacity-50 whitespace-nowrap"
      >
        📍 My Location
      </button>
    </motion.div>
  );
}