import { migrateStorageKeys } from '../storageMigration';

const store = {};

jest.mock('@react-native-async-storage/async-storage', () => ({
  multiGet: jest.fn(async (keys) => keys.map((k) => [k, store[k] ?? null])),
  multiSet: jest.fn(async (pairs) => { pairs.forEach(([k, v]) => { store[k] = v; }); }),
  multiRemove: jest.fn(async (keys) => { keys.forEach((k) => { delete store[k]; }); }),
}));

beforeEach(() => {
  Object.keys(store).forEach((k) => delete store[k]);
  jest.clearAllMocks();
});

const OLD_KEYS = [
  'weatherapp.lastKnownWeather',
  'weatherapp.widgetSnapshot',
  'weatherapp.unit',
  'weatherapp.uiTheme',
  'weatherapp.recentCities',
  'weatherapp.notificationPromptDismissed',
];
const NEW_KEYS = [
  'skyfoundry.lastKnownWeather',
  'skyfoundry.widgetSnapshot',
  'skyfoundry.unit',
  'skyfoundry.uiTheme',
  'skyfoundry.recentCities',
  'skyfoundry.notificationPromptDismissed',
];

test('copies all old keys to new keys when new keys are absent', async () => {
  OLD_KEYS.forEach((k, i) => { store[k] = `value-${i}`; });

  await migrateStorageKeys();

  NEW_KEYS.forEach((k, i) => {
    expect(store[k]).toBe(`value-${i}`);
  });
});

test('removes old keys after migration', async () => {
  OLD_KEYS.forEach((k, i) => { store[k] = `value-${i}`; });

  await migrateStorageKeys();

  OLD_KEYS.forEach((k) => {
    expect(store[k]).toBeUndefined();
  });
});

test('does not overwrite an existing new key with old key value', async () => {
  store['weatherapp.unit'] = 'imperial';
  store['skyfoundry.unit'] = 'metric';

  await migrateStorageKeys();

  expect(store['skyfoundry.unit']).toBe('metric');
});

test('old key is left untouched when new key already exists', async () => {
  store['weatherapp.unit'] = 'imperial';
  store['skyfoundry.unit'] = 'metric';

  await migrateStorageKeys();

  expect(store['weatherapp.unit']).toBe('imperial');
});

test('missing old keys are handled safely without throwing', async () => {
  await expect(migrateStorageKeys()).resolves.toBeUndefined();
  NEW_KEYS.forEach((k) => {
    expect(store[k]).toBeUndefined();
  });
});

test('is idempotent — safe to run again after migration', async () => {
  OLD_KEYS.forEach((k, i) => { store[k] = `value-${i}`; });
  await migrateStorageKeys();
  await expect(migrateStorageKeys()).resolves.toBeUndefined();
  NEW_KEYS.forEach((k, i) => {
    expect(store[k]).toBe(`value-${i}`);
  });
});

test('partial migration: only migrates keys that are old-only', async () => {
  store['weatherapp.unit'] = 'imperial';
  store['skyfoundry.recentCities'] = '[]';

  await migrateStorageKeys();

  expect(store['skyfoundry.unit']).toBe('imperial');
  expect(store['skyfoundry.recentCities']).toBe('[]');
  expect(store['weatherapp.recentCities']).toBeUndefined();
});
