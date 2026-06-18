import { getTonightForecast } from '../tonight';

describe('getTonightForecast', () => {
  const current = {
    dt: 1000,
    main: { temp: 22 },
  };

  test('flags a rainy evening when precipitation risk rises', () => {
    const tonight = getTonightForecast(
      current,
      [
        { timestamp: 2000, temp: 20, pop: 0.2, wind: 2, weather: { main: 'Clouds' } },
        { timestamp: 3000, temp: 19, pop: 0.7, wind: 3, weather: { main: 'Rain' } },
      ],
      'metric',
      0
    );

    expect(tonight.title).toBe('Tonight stays unsettled.');
    expect(tonight.detail).toContain('70%');
  });

  test('describes a fast cool-down when temperatures fall off', () => {
    const tonight = getTonightForecast(
      current,
      [
        { timestamp: 2000, temp: 14, pop: 0.1, wind: 2, weather: { main: 'Clear' } },
        { timestamp: 3000, temp: 13, pop: 0.1, wind: 2, weather: { main: 'Clear' } },
      ],
      'metric',
      0
    );

    expect(tonight.title).toBe('Tonight cools off quickly.');
  });

  test('returns null when there is no timeline context', () => {
    expect(getTonightForecast(current, [], 'metric', 0)).toBeNull();
    expect(getTonightForecast(null, [{ timestamp: 2000, temp: 14, pop: 0 }], 'metric', 0)).toBeNull();
  });
});
