// Maps a weather condition ("Clear", "Rain", ...) to a background + accent color
// so the whole UI shifts tone with the current weather.
const THEMES = {
  Clear: { bg: '#1e3a8a', accent: '#fbbf24' },
  Clouds: { bg: '#334155', accent: '#cbd5e1' },
  Rain: { bg: '#0c4a6e', accent: '#38bdf8' },
  Drizzle: { bg: '#155e75', accent: '#67e8f9' },
  Thunderstorm: { bg: '#1e1b4b', accent: '#a78bfa' },
  Snow: { bg: '#1e293b', accent: '#e2e8f0' },
  Mist: { bg: '#334155', accent: '#cbd5e1' },
  Fog: { bg: '#334155', accent: '#cbd5e1' },
  Haze: { bg: '#334155', accent: '#cbd5e1' },
};

const DEFAULT_THEME = { bg: '#0f172a', accent: '#3b82f6' };

export function getTheme(condition) {
  return THEMES[condition] || DEFAULT_THEME;
}
