import {
  formatRelativeTime,
  getHourlySlots,
  groupForecastByDay,
} from '../weatherHelpers';

describe('weatherHelpers', () => {
  test('groups forecast entries by the searched city timezone and picks the closest midday weather', () => {
    const timezoneOffsetSeconds = 6 * 60 * 60;
    const forecastList = [
      {
        dt: 1718791200, // 2024-06-19 06:00 UTC -> 12:00 local
        main: { temp: 20 },
        weather: [{ main: 'Clear', description: 'clear sky' }],
      },
      {
        dt: 1718812800, // 2024-06-19 12:00 UTC -> 18:00 local
        main: { temp: 28 },
        weather: [{ main: 'Clouds', description: 'few clouds' }],
      },
      {
        dt: 1718841600, // 2024-06-19 20:00 UTC -> 02:00 local next day
        main: { temp: 16 },
        weather: [{ main: 'Rain', description: 'light rain' }],
      },
    ];

    const days = groupForecastByDay(forecastList, timezoneOffsetSeconds);

    expect(days).toHaveLength(2);
    expect(days[0].date).toBe('2024-06-19');
    expect(days[0].weather.main).toBe('Clear');
    expect(days[1].date).toBe('2024-06-20');
  });

  test('builds hourly slots with timestamps and timezone offsets', () => {
    const slots = getHourlySlots(
      [
        {
          dt: 1718791200,
          main: { temp: 20 },
          weather: [{ main: 'Clear' }],
          pop: 0.25,
          wind: { speed: 4.5 },
        },
      ],
      8,
      3600
    );

    expect(slots).toEqual([
      {
        timestamp: 1718791200,
        timezoneOffsetSeconds: 3600,
        temp: 20,
        weather: { main: 'Clear' },
        pop: 0.25,
        wind: 4.5,
      },
    ]);
  });

  test('formats relative timestamps into user-friendly buckets', () => {
    const nowSpy = jest.spyOn(Date, 'now').mockReturnValue(1_000_000);

    expect(formatRelativeTime(1_000_000)).toBe('just now');
    expect(formatRelativeTime(940_000)).toBe('1 min ago');
    expect(formatRelativeTime(1_000_000 - 3 * 60 * 60 * 1000)).toBe('3 hr ago');
    expect(formatRelativeTime(1_000_000 - 2 * 24 * 60 * 60 * 1000)).toBe('2 days ago');

    nowSpy.mockRestore();
  });
});
