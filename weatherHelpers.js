// Groups the 3-hour-step OpenWeatherMap forecast list into up to 5 daily summaries
export function groupForecastByDay(forecastList) {
  const days = {};
  forecastList.forEach((entry) => {
    const date = entry.dt_txt.split(' ')[0];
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
      const midday =
        entries.find((e) => e.dt_txt.includes('12:00:00')) || entries[Math.floor(entries.length / 2)];
      return {
        date,
        minTemp: Math.min(...temps),
        maxTemp: Math.max(...temps),
        weather: midday.weather[0],
      };
    });
}

export function formatDay(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

export function roundTemp(temp) {
  return Math.round(temp);
}

// Pulls the next `count` raw 3-hour forecast entries (default 8 = 24h) for an hourly strip
export function getHourlySlots(forecastList, count = 8) {
  return forecastList.slice(0, count).map((entry) => ({
    time: entry.dt_txt,
    temp: entry.main.temp,
    weather: entry.weather[0],
    pop: entry.pop ?? 0,
    wind: entry.wind?.speed ?? 0,
  }));
}

export function formatHour(dateString) {
  const date = new Date(dateString.replace(' ', 'T'));
  return date.toLocaleTimeString(undefined, { hour: 'numeric' });
}

// Formats a Unix-seconds timestamp (e.g. sunrise/sunset) as a local clock time.
export function formatTime(unixSeconds) {
  if (!unixSeconds) return '--';
  return new Date(unixSeconds * 1000).toLocaleTimeString(undefined, {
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
