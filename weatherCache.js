import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'weatherapp.lastKnownWeather';

// Full last-known weather payload (current + forecast + hourly + timeline + AQI),
// separate from widgetStorage.js's small snapshot. Lets the app show real content
// instead of a bare error screen when a refresh fails (no network, API hiccup, etc).
export async function saveWeatherCache(payload) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...payload, cachedAt: Date.now() }));
  } catch (e) {
    // best-effort only
  }
}

export async function loadWeatherCache() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}
