import { getBestOutdoorWindow } from '../dayPlanner';

describe('getBestOutdoorWindow', () => {
  test('selects the most comfortable time slot', () => {
    const slots = [
      { timestamp: 100, temp: 10, pop: 0.7, wind: 9 },
      { timestamp: 200, temp: 21, pop: 0.05, wind: 2 },
      { timestamp: 300, temp: 24, pop: 0.1, wind: 3 },
    ];

    const best = getBestOutdoorWindow(slots);

    expect(best.slot).toBe(slots[1]);
    expect(best.isNow).toBe(false);
    expect(best.score).toBeGreaterThan(90);
    expect(best.reason).toBe('comfortable temperature and calm conditions');
  });

  test('returns a rain-specific reason when the best available slot is still wet', () => {
    const slots = [
      { timestamp: 100, temp: 19, pop: 0.8, wind: 3 },
      { timestamp: 200, temp: 19, pop: 0.35, wind: 3 },
      { timestamp: 300, temp: 19, pop: 0.6, wind: 3 },
    ];

    const best = getBestOutdoorWindow(slots);

    expect(best.slot).toBe(slots[1]);
    expect(best.reason).toBe('lowest rain chance in the next 24h');
  });

  test('returns null for empty input', () => {
    expect(getBestOutdoorWindow([])).toBeNull();
    expect(getBestOutdoorWindow(null)).toBeNull();
  });
});
