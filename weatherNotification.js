import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// True always-on-display/lock-screen hooks are OEM-only (Samsung Good Lock, Sony's
// now-discontinued Xperia ambient plugins) — there's no public Android API a regular
// app can plug into. A persistent, swipe-proof notification is the closest real
// equivalent: it sits in the notification shade and shows on the lock screen.

const CHANNEL_ID = 'weather-current';
const NOTIFICATION_ID = 'weather-current-conditions';

const ICONS = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Fog: '🌫️',
  Haze: '🌫️',
};

export async function setupWeatherNotificationChannel() {
  if (Platform.OS !== 'android') return;
  try {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Current weather',
      importance: Notifications.AndroidImportance.LOW, // quiet: no sound, no heads-up popup
    });
  } catch (e) {
    // not available in this environment (e.g. Expo Go without a dev build) — ignore
  }
}

export async function requestNotificationPermission() {
  try {
    const { status } = await Notifications.getPermissionsAsync();
    if (status === 'granted') return true;
    const { status: asked } = await Notifications.requestPermissionsAsync();
    return asked === 'granted';
  } catch (e) {
    return false;
  }
}

export async function hasNotificationPermission() {
  try {
    const { status } = await Notifications.getPermissionsAsync();
    return status === 'granted';
  } catch (e) {
    return false;
  }
}

// Pushes (or updates in place, via the shared identifier) a sticky notification with
// the current temp. Re-using the same identifier means each call replaces the existing
// notification instead of stacking new ones.
export async function updateWeatherNotification({ temp, condition, locationLabel, unitSymbol }) {
  if (Platform.OS !== 'android') return;
  try {
    const icon = ICONS[condition] || '🌡️';
    await Notifications.scheduleNotificationAsync({
      identifier: NOTIFICATION_ID,
      content: {
        title: `${icon} ${Math.round(temp)}°${unitSymbol || 'C'}  ${condition || ''}`.trim(),
        body: locationLabel || 'Current conditions',
        sticky: true,
        autoDismiss: false,
        priority: 'low',
        color: '#00D1B2', // Proof Teal — keeps the notification on the Proof Foundry shell
      },
      trigger: { channelId: CHANNEL_ID },
    });
  } catch (e) {
    // notifications not available in this environment — ignore
  }
}
