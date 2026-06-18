import { getDailyBrief } from '../dailyBrief';

describe('getDailyBrief', () => {
  const current = {
    main: { temp: 23, feels_like: 23, humidity: 52 },
    wind: { speed: 3 },
    weather: [{ main: 'Clear' }],
  };

  const todayForecast = {
    minTemp: 15,
    maxTemp: 27,
  };

  test('calls out later rain when the current condition is still dry', () => {
    const brief = getDailyBrief(
      current,
      todayForecast,
      [
        { timestamp: 100, temp: 22, pop: 0.1, wind: 2 },
        { timestamp: 200, temp: 21, pop: 0.65, wind: 2 },
      ],
      'metric',
      0
    );

    expect(brief.headline).toBe('Dry at first, then wetter later.');
    expect(brief.detail).toContain('65%');
  });

  test('uses the best outdoor window when conditions stay pleasant', () => {
    const brief = getDailyBrief(
      current,
      todayForecast,
      [
        { timestamp: 100, temp: 21, pop: 0.05, wind: 2 },
        { timestamp: 200, temp: 26, pop: 0.1, wind: 4 },
      ],
      'metric',
      0
    );

    expect(brief.headline).toBe('Easy weather right now.');
  });

  test('returns null without current conditions or forecast context', () => {
    expect(getDailyBrief(null, todayForecast, [])).toBeNull();
    expect(getDailyBrief(current, null, [])).toBeNull();
  });
});
