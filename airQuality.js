// Maps OpenWeatherMap's own 1-5 AQI scale (Good..Very Poor) to a label/color.
// Note: this is OWM's scale, not the US EPA 0-500 scale — labeled clearly in the UI
// so it isn't confused with AQI numbers from other apps.
const LEVELS = {
  1: { label: 'Good', color: '#34d399' },
  2: { label: 'Fair', color: '#a3e635' },
  3: { label: 'Moderate', color: '#fbbf24' },
  4: { label: 'Poor', color: '#fb923c' },
  5: { label: 'Very Poor', color: '#f87171' },
};

export function getAqiInfo(aqi) {
  return LEVELS[aqi] || { label: 'Unknown', color: '#94a3b8' };
}
