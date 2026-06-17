import { OPENWEATHER_API_KEY } from './config';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

async function handleResponse(response) {
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `Request failed with status ${response.status}`);
  }
  return response.json();
}

// Turns a city name into { lat, lon, name, country, state }
export async function geocodeCity(city) {
  const url = `${GEO_URL}/direct?q=${encodeURIComponent(city)}&limit=1&appid=${OPENWEATHER_API_KEY}`;
  const results = await handleResponse(await fetch(url));
  if (!results.length) {
    throw new Error(`No location found for "${city}"`);
  }
  const { lat, lon, name, country, state } = results[0];
  return { lat, lon, name, country, state };
}

// Always fetched in metric — display-unit conversion happens client-side
// (see unitConversion.js) so the comfort-score/outfit logic stays Celsius-calibrated.
export async function getCurrentWeather(lat, lon) {
  const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`;
  return handleResponse(await fetch(url));
}

// Returns a 5-day / 3-hour-step forecast (OpenWeatherMap free tier endpoint)
export async function getForecast(lat, lon) {
  const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`;
  return handleResponse(await fetch(url));
}

// Air Quality Index + pollutant concentrations (free tier, same key — no separate
// subscription needed, unlike OpenWeatherMap's premium One Call 3.0).
export async function getAirQuality(lat, lon) {
  const url = `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}`;
  return handleResponse(await fetch(url));
}
