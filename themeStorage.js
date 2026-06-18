import AsyncStorage from '@react-native-async-storage/async-storage';
import { THEME_MAP } from './uiThemes';

const KEY = 'skyfoundry.uiTheme';

// Persists the user's chosen UI skin (Classic, 80s Weather, Terminal, Newspaper)
// across app launches, same pattern as unitStorage.js.
export async function saveThemeId(themeId) {
  try {
    await AsyncStorage.setItem(KEY, themeId);
  } catch (e) {
    // best-effort only
  }
}

export async function loadThemeId() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw && THEME_MAP[raw] ? raw : null;
  } catch (e) {
    return null;
  }
}
