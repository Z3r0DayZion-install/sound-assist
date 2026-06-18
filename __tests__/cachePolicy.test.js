import {
  CACHE_MAX_AGE_MS,
  CACHE_WARNING_MS,
  formatPlaceLabel,
  getCacheFreshness,
  isUsableCachedWeather,
} from '../cachePolicy';

describe('cachePolicy', () => {
  test('formats place labels consistently', () => {
    expect(formatPlaceLabel({ name: 'Victoria', state: 'BC', country: 'CA' })).toBe('Victoria, BC, CA');
    expect(formatPlaceLabel({ name: 'Paris', country: 'FR' })).toBe('Paris, FR');
  });

  test('classifies cache age as recent, stale, or expired', () => {
    const now = 1_000_000;

    expect(getCacheFreshness(now - (CACHE_WARNING_MS - 1), now)).toBe('recent');
    expect(getCacheFreshness(now - (CACHE_WARNING_MS + 1), now)).toBe('stale');
    expect(getCacheFreshness(now - (CACHE_MAX_AGE_MS + 1), now)).toBe('expired');
    expect(getCacheFreshness(null, now)).toBe('stale');
  });

  test('detects whether cached weather is usable', () => {
    expect(
      isUsableCachedWeather({
        current: {
          coord: { lat: 1, lon: 2 },
          main: { temp: 20 },
          weather: [{ main: 'Clear' }],
        },
      })
    ).toBe(true);

    expect(isUsableCachedWeather({ current: { main: { temp: 20 } } })).toBe(false);
    expect(isUsableCachedWeather(null)).toBe(false);
  });
});
