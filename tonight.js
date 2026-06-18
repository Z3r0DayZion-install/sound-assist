import { displayTemp } from './unitConversion';

function localDate(unixSeconds, timezoneOffsetSeconds = 0) {
  return new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
}

function dominantCondition(slots) {
  const counts = {};
  slots.forEach((slot) => {
    const key = slot.weather?.main || 'Clear';
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || 'Clear';
}

function describeCondition(condition) {
  switch (condition) {
    case 'Clouds':
      return 'more cloud cover';
    case 'Rain':
    case 'Drizzle':
      return 'on-and-off rain';
    case 'Thunderstorm':
      return 'storm risk';
    case 'Snow':
      return 'snow in the air';
    case 'Mist':
    case 'Fog':
    case 'Haze':
      return 'lower visibility';
    default:
      return 'fairly clear conditions';
  }
}

export function getTonightForecast(current, timelineSlots = [], unit = 'metric', timezoneOffsetSeconds = 0) {
  if (!current || !timelineSlots.length) return null;

  const currentUnix = current.dt || Math.floor(Date.now() / 1000);
  const currentLocalMs = localDate(currentUnix, timezoneOffsetSeconds).getTime();
  const nextTwelveHours = timelineSlots.filter((slot) => {
    const slotMs = localDate(slot.timestamp, timezoneOffsetSeconds).getTime();
    return slotMs > currentLocalMs && slotMs <= currentLocalMs + 12 * 60 * 60 * 1000;
  });

  const slots = nextTwelveHours.length ? nextTwelveHours : timelineSlots.slice(0, 4);
  if (!slots.length) return null;

  const avgTempC = slots.reduce((sum, slot) => sum + slot.temp, 0) / slots.length;
  const maxPop = Math.max(...slots.map((slot) => slot.pop || 0));
  const maxWind = Math.max(...slots.map((slot) => slot.wind || 0));
  const condition = dominantCondition(slots);
  const displayAverage = displayTemp(avgTempC, unit);
  const currentDisplay = displayTemp(current.main?.temp, unit);

  if (maxPop >= 0.55) {
    return {
      title: 'Tonight stays unsettled.',
      detail: `Rain chances rise to ${Math.round(maxPop * 100)}%, with the air sitting around ${displayAverage}°.`,
    };
  }

  if (displayAverage <= currentDisplay - 5) {
    return {
      title: 'Tonight cools off quickly.',
      detail: `Expect it to settle near ${displayAverage}°, with ${describeCondition(condition)} after sunset.`,
    };
  }

  if (maxWind >= 8) {
    return {
      title: 'Tonight stays a bit breezy.',
      detail: `The air levels out near ${displayAverage}°, but the wind keeps it from feeling fully settled.`,
    };
  }

  return {
    title: 'Tonight looks calmer than the daytime story.',
    detail: `Expect around ${displayAverage}° with ${describeCondition(condition)} and less weather friction.`,
  };
}
