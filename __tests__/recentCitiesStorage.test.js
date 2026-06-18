const store = {};

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(async (key) => (key in store ? store[key] : null)),
  setItem: jest.fn(async (key, value) => {
    store[key] = value;
  }),
}));

import { loadRecentCities, saveRecentCity } from '../recentCitiesStorage';

describe('recentCitiesStorage', () => {
  beforeEach(() => {
    Object.keys(store).forEach((key) => delete store[key]);
  });

  test('returns an empty list when nothing has been saved', async () => {
    await expect(loadRecentCities()).resolves.toEqual([]);
  });

  test('saves cities in most-recent-first order without duplicates', async () => {
    await saveRecentCity({ name: 'Victoria', state: 'BC', country: 'CA', lat: 48.43, lon: -123.37 });
    await saveRecentCity({ name: 'Seattle', state: 'WA', country: 'US', lat: 47.61, lon: -122.33 });
    const cities = await saveRecentCity({ name: 'Victoria', state: 'BC', country: 'CA', lat: 48.43, lon: -123.37 });

    expect(cities).toEqual([
      { name: 'Victoria', state: 'BC', country: 'CA', lat: 48.43, lon: -123.37 },
      { name: 'Seattle', state: 'WA', country: 'US', lat: 47.61, lon: -122.33 },
    ]);
  });

  test('filters out invalid stored data', async () => {
    store['skyfoundry.recentCities'] = JSON.stringify([
      { name: 'Paris', country: 'FR', lat: 48.85, lon: 2.35 },
      { name: '', country: 'US', lat: 0, lon: 0 },
      { country: 'CA' },
    ]);

    await expect(loadRecentCities()).resolves.toEqual([
      { name: 'Paris', state: '', country: 'FR', lat: 48.85, lon: 2.35 },
    ]);
  });
});
