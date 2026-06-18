import { getConditionInsight } from '../conditionInsights';

describe('getConditionInsight', () => {
  test('prioritizes humidity insight for warm sticky weather', () => {
    const insight = getConditionInsight({
      main: { humidity: 82, temp: 28 },
      wind: { speed: 2 },
      weather: [{ main: 'Clouds', description: 'broken clouds' }],
    });

    expect(insight.title).toBe('Why it feels heavier');
  });

  test('explains fog conditions using the description', () => {
    const insight = getConditionInsight({
      main: { humidity: 98, temp: 12 },
      wind: { speed: 1 },
      weather: [{ main: 'Fog', description: 'fog' }],
    });

    expect(insight.title).toBe('What fog usually means');
  });

  test('returns a clear-sky fallback when no stronger case applies', () => {
    const insight = getConditionInsight({
      main: { humidity: 45, temp: 20 },
      wind: { speed: 2 },
      weather: [{ main: 'Clear', description: 'clear sky' }],
    });

    expect(insight.title).toBe('Why clear weather still changes fast');
  });
});
