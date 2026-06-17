import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'weatherapp.unit';

// Persists the user's °C/°F display preference across app launches.
export async function saveUnit(unit) {
  try {
    await AsyncStorage.setItem(KEY, unit);
  } catch (e) {
    // best-effort only
  }
}

export async function loadUnit() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw === 'metric' || raw === 'imperial' ? raw : null;
  } catch (e) {
    return null;
  }
}
