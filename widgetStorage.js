import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'skyfoundry.widgetSnapshot';

// Last-known weather, persisted so the home-screen widget has something to show
// even when Android wakes it up in the background (no React state available then).
export async function saveWidgetSnapshot(snapshot) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(snapshot));
  } catch (e) {
    // best-effort only — widget will just keep showing the last good render
  }
}

export async function loadWidgetSnapshot() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}
