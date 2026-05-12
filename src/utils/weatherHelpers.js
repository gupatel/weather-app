export function getWeatherBackground(weatherCode) {
  if (weatherCode >= 200 && weatherCode < 300) return 'from-gray-800 to-gray-600'; // thunderstorm
  if (weatherCode >= 300 && weatherCode < 400) return 'from-blue-700 to-blue-500'; // drizzle
  if (weatherCode >= 500 && weatherCode < 600) return 'from-blue-900 to-blue-700'; // rain
  if (weatherCode >= 600 && weatherCode < 700) return 'from-blue-100 to-white';     // snow
  if (weatherCode >= 700 && weatherCode < 800) return 'from-gray-400 to-gray-300'; // atmosphere
  if (weatherCode === 800) return 'from-sky-400 to-blue-500';                       // clear
  if (weatherCode > 800) return 'from-blue-300 to-gray-400';                        // clouds
  return 'from-sky-400 to-blue-500';
}

export function getWeatherEmoji(weatherCode) {
  if (weatherCode >= 200 && weatherCode < 300) return '⛈️';
  if (weatherCode >= 300 && weatherCode < 400) return '🌦️';
  if (weatherCode >= 500 && weatherCode < 600) return '🌧️';
  if (weatherCode >= 600 && weatherCode < 700) return '❄️';
  if (weatherCode >= 700 && weatherCode < 800) return '🌫️';
  if (weatherCode === 800) return '☀️';
  if (weatherCode > 800) return '☁️';
  return '🌤️';
}

export function formatTime(timestamp, timezone) {
  return new Date((timestamp + timezone) * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  });
}

export function formatDay(timestamp) {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', { weekday: 'short' });
}