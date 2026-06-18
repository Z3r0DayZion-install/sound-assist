import AsyncStorage from '@react-native-async-storage/async-storage';

const MIGRATIONS = [
  ['weatherapp.lastKnownWeather', 'skyfoundry.lastKnownWeather'],
  ['weatherapp.widgetSnapshot',   'skyfoundry.widgetSnapshot'],
  ['weatherapp.unit',             'skyfoundry.unit'],
  ['weatherapp.uiTheme',          'skyfoundry.uiTheme'],
  ['weatherapp.recentCities',     'skyfoundry.recentCities'],
  ['weatherapp.notificationPromptDismissed', 'skyfoundry.notificationPromptDismissed'],
];

// One-time migration: copies each old weatherapp.* key to its skyfoundry.* equivalent,
// but only if the new key does not already exist (never overwrites live data).
// Safe to call on every boot — it becomes a no-op once all new keys are populated.
export async function migrateStorageKeys() {
  try {
    const oldKeys = MIGRATIONS.map(([old]) => old);
    const newKeys = MIGRATIONS.map(([, next]) => next);

    const [oldValues, newValues] = await Promise.all([
      AsyncStorage.multiGet(oldKeys),
      AsyncStorage.multiGet(newKeys),
    ]);

    const newValueMap = Object.fromEntries(newValues.map(([k, v]) => [k, v]));

    const pairs = [];
    const oldKeysToRemove = [];

    for (const [oldKey, newKey] of MIGRATIONS) {
      const oldVal = oldValues.find(([k]) => k === oldKey)?.[1];
      const newVal = newValueMap[newKey];

      if (oldVal != null && newVal == null) {
        pairs.push([newKey, oldVal]);
        oldKeysToRemove.push(oldKey);
      }
    }

    if (pairs.length) {
      await AsyncStorage.multiSet(pairs);
      await AsyncStorage.multiRemove(oldKeysToRemove);
    }
  } catch (e) {
    // best-effort — a failed migration is not fatal, the app still works
  }
}
