import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'skyfoundry.recentCities';
export const MAX_RECENT_CITIES = 5;

function normalizeCity(place) {
  if (!place?.name || place.lat == null || place.lon == null) return null;
  return {
    name: String(place.name),
    state: place.state ? String(place.state) : '',
    country: place.country ? String(place.country) : '',
    lat: Number(place.lat),
    lon: Number(place.lon),
  };
}

function sameCity(a, b) {
  return a?.lat === b?.lat && a?.lon === b?.lon;
}

export async function loadRecentCities() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(normalizeCity).filter(Boolean).slice(0, MAX_RECENT_CITIES) : [];
  } catch (e) {
    return [];
  }
}

export async function saveRecentCity(place) {
  const normalized = normalizeCity(place);
  if (!normalized) return loadRecentCities();

  const existing = await loadRecentCities();
  const next = [normalized, ...existing.filter((city) => !sameCity(city, normalized))].slice(0, MAX_RECENT_CITIES);

  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  } catch (e) {
    // best-effort only
  }

  return next;
}
