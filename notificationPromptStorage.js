import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'skyfoundry.notificationPromptDismissed';

export async function loadNotificationPromptDismissed() {
  try {
    return (await AsyncStorage.getItem(KEY)) === '1';
  } catch (e) {
    return false;
  }
}

export async function saveNotificationPromptDismissed(dismissed = true) {
  try {
    await AsyncStorage.setItem(KEY, dismissed ? '1' : '0');
  } catch (e) {
    // best-effort only
  }
}
