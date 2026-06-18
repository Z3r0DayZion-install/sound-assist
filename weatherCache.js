import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'skyfoundry.lastKnownWeather';

function parseLegacyTimestamp(value, fallbackHour = '00:00:00') {
  if (!value || typeof value !== 'string') return null;
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? `${value}T${fallbackHour}Z`
    : `${value.replace(' ', 'T')}Z`;
  const parsed = Date.parse(normalized);
  return Number.isNaN(parsed) ? null : Math.floor(parsed / 1000);
}

function normalizeHourlySlot(slot, timezoneOffsetSeconds) {
  if (!slot) return slot;
  return {
    ...slot,
    timestamp: slot.timestamp ?? parseLegacyTimestamp(slot.time),
    timezoneOffsetSeconds: slot.timezoneOffsetSeconds ?? timezoneOffsetSeconds,
  };
}

function normalizeForecastDay(day) {
  if (!day) return day;
  return {
    ...day,
    timestamp: day.timestamp ?? parseLegacyTimestamp(day.date, '12:00:00'),
  };
}

function normalizeCache(payload) {
  if (!payload) return null;
  const timezoneOffsetSeconds = payload.timezoneOffsetSeconds ?? payload.current?.timezone ?? 0;
  return {
    ...payload,
    timezoneOffsetSeconds,
    forecastDays: (payload.forecastDays || []).map(normalizeForecastDay),
    hourlySlots: (payload.hourlySlots || []).map((slot) => normalizeHourlySlot(slot, timezoneOffsetSeconds)),
    timelineSlots: (payload.timelineSlots || []).map((slot) => normalizeHourlySlot(slot, timezoneOffsetSeconds)),
  };
}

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
    return raw ? normalizeCache(JSON.parse(raw)) : null;
  } catch (e) {
    return null;
  }
}
