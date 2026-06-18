function getShiftedDate(unixSeconds, timezoneOffsetSeconds = 0) {
  if (typeof unixSeconds !== 'number') return null;
  return new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
}

function getDateKey(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = getShiftedDate(unixSeconds, timezoneOffsetSeconds);
  if (!date) return 'unknown';
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getLocalHour(unixSeconds, timezoneOffsetSeconds = 0) {
  return getShiftedDate(unixSeconds, timezoneOffsetSeconds)?.getUTCHours() ?? 0;
}

// Groups the 3-hour-step OpenWeatherMap forecast list into up to 5 daily summaries,
// using the forecast city's local timezone rather than the phone's timezone.
export function groupForecastByDay(forecastList, timezoneOffsetSeconds = 0) {
  if (!forecastList?.length) return [];

  const days = {};
  forecastList.forEach((entry) => {
    const date = getDateKey(entry.dt, timezoneOffsetSeconds);
    if (!days[date]) {
      days[date] = { temps: [], entries: [] };
    }
    days[date].temps.push(entry.main.temp);
    days[date].entries.push(entry);
  });

  return Object.keys(days)
    .slice(0, 5)
    .map((date) => {
      const { temps, entries } = days[date];
      const midday = entries.reduce((closest, entry) => {
        if (!closest) return entry;
        const closestDistance = Math.abs(getLocalHour(closest.dt, timezoneOffsetSeconds) - 12);
        const entryDistance = Math.abs(getLocalHour(entry.dt, timezoneOffsetSeconds) - 12);
        return entryDistance < closestDistance ? entry : closest;
      }, null);

      return {
        date,
        timestamp: entries[0].dt,
        minTemp: Math.min(...temps),
        maxTemp: Math.max(...temps),
        weather: midday.weather[0],
      };
    });
}

export function formatDay(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = getShiftedDate(unixSeconds, timezoneOffsetSeconds);
  if (!date) return '--';
  return date.toLocaleDateString(undefined, {
    timeZone: 'UTC',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function roundTemp(temp) {
  return Math.round(temp);
}

// Pulls the next `count` raw 3-hour forecast entries (default 8 = 24h) for an hourly strip
export function getHourlySlots(forecastList, count = 8, timezoneOffsetSeconds = 0) {
  return forecastList.slice(0, count).map((entry) => ({
    timestamp: entry.dt,
    timezoneOffsetSeconds,
    temp: entry.main.temp,
    weather: entry.weather[0],
    pop: entry.pop ?? 0,
    wind: entry.wind?.speed ?? 0,
  }));
}

export function formatHour(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = getShiftedDate(unixSeconds, timezoneOffsetSeconds);
  if (!date) return '--';
  return date.toLocaleTimeString(undefined, {
    timeZone: 'UTC',
    hour: 'numeric',
  });
}

// Formats a Unix-seconds timestamp (e.g. sunrise/sunset) in the weather city's local time.
export function formatTime(unixSeconds, timezoneOffsetSeconds = 0) {
  if (!unixSeconds) return '--';
  const date = getShiftedDate(unixSeconds, timezoneOffsetSeconds);
  if (!date) return '--';
  return date.toLocaleTimeString(undefined, {
    timeZone: 'UTC',
    hour: 'numeric',
    minute: '2-digit',
  });
}

// "3 min ago", "2 hr ago", etc. — used for the offline/last-known-weather banner.
export function formatRelativeTime(timestampMs) {
  if (!timestampMs) return 'a while ago';
  const minutes = Math.max(0, Math.round((Date.now() - timestampMs) / 60000));
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}
