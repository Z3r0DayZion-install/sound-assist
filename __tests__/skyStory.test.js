import { getSkyStory } from '../skyStory';

describe('getSkyStory', () => {
  test('uses exact-date weather history when a curated entry exists', () => {
    const story = getSkyStory(
      {
        dt: Date.UTC(2026, 5, 17) / 1000,
        main: { temp: 24, humidity: 55 },
        wind: { speed: 3 },
        weather: [{ main: 'Clear' }],
      },
      0
    );

    expect(story.badge).toBe('ON THIS DATE');
    expect(story.body).toContain('48 tornadoes');
  });

  test('falls back to a condition story when the date has no exact match', () => {
    const story = getSkyStory(
      {
        dt: Date.UTC(2026, 1, 6) / 1000,
        main: { temp: 10, humidity: 94 },
        wind: { speed: 1 },
        weather: [{ main: 'Fog' }],
      },
      0
    );

    expect(story.badge).toBe('SKY NOTE');
    expect(story.title).toBe('Fog is a cloud that decided to reach the ground.');
  });

  test('uses a seasonal story for calmer days without a special date match', () => {
    const story = getSkyStory(
      {
        dt: Date.UTC(2026, 9, 6) / 1000,
        main: { temp: 18, humidity: 48 },
        wind: { speed: 2 },
        weather: [{ main: 'Clear' }],
      },
      0
    );

    expect(story.badge).toBe('SEASON SIGNAL');
    expect(story.title).toContain('October');
  });

  test('uses local timezone when choosing the same-date history key', () => {
    const story = getSkyStory(
      {
        dt: Date.UTC(2026, 5, 16, 23, 30) / 1000,
        main: { temp: 24, humidity: 55 },
        wind: { speed: 3 },
        weather: [{ main: 'Clear' }],
      },
      3600
    );

    expect(story.body).toContain('48 tornadoes');
  });
});
