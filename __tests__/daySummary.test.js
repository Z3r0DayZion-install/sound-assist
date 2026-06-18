import { getDaySummary } from '../daySummary';

describe('getDaySummary', () => {
  const current = {
    weather: [{ description: 'clear sky' }],
    wind: { speed: 10.5 },
  };

  const todayForecast = {
    minTemp: 10,
    maxTemp: 25,
  };

  const hourlySlots = [
    { pop: 0.15, wind: 4 },
    { pop: 0.52, wind: 7 },
  ];

  test('uses the requested display unit', () => {
    const summary = getDaySummary(current, todayForecast, hourlySlots, 'imperial');

    expect(summary).toContain('high of 77°');
    expect(summary).toContain('low of 50°');
  });

  test('includes rain and wind guidance when thresholds are met', () => {
    const summary = getDaySummary(current, todayForecast, hourlySlots, 'metric');

    expect(summary).toContain('Rain is likely later (52% chance)');
    expect(summary).toContain('Expect it to be quite windy at times.');
  });

  test('returns null when core weather data is missing', () => {
    expect(getDaySummary(null, todayForecast, hourlySlots)).toBeNull();
    expect(getDaySummary(current, null, hourlySlots)).toBeNull();
  });
});
