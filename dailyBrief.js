import { getBestOutdoorWindow } from './dayPlanner';
import { displayTemp } from './unitConversion';
import { formatHour } from './weatherHelpers';

function withPeriod(timeLabel) {
  return timeLabel ? `around ${timeLabel}` : 'later';
}

export function getDailyBrief(current, todayForecast, hourlySlots, unit = 'metric', timezoneOffsetSeconds = 0) {
  if (!current || !todayForecast) return null;

  const currentTemp = current.main?.temp ?? 0;
  const feelsLike = current.main?.feels_like ?? currentTemp;
  const humidity = current.main?.humidity ?? 0;
  const wind = current.wind?.speed ?? 0;
  const condition = current.weather?.[0]?.main || 'Clear';
  const slots = hourlySlots || [];
  const maxPop = Math.max(0, ...slots.map((slot) => slot.pop || 0));
  const bestWindow = getBestOutdoorWindow(slots);
  const bestLabel = bestWindow
    ? bestWindow.isNow
      ? 'right now'
      : withPeriod(formatHour(bestWindow.slot.timestamp, timezoneOffsetSeconds))
    : 'later';

  if (maxPop >= 0.55 && !['Rain', 'Drizzle', 'Thunderstorm'].includes(condition)) {
    return {
      headline: 'Dry at first, then wetter later.',
      detail: `The easiest outside window is ${bestLabel}. Rain chances climb to ${Math.round(maxPop * 100)}% after that.`,
    };
  }

  if (condition === 'Thunderstorm' || condition === 'Rain' || condition === 'Drizzle') {
    return {
      headline: 'Today works better with a little flexibility.',
      detail: `Showers are part of the shape of the day, so the smoother outside stretch is ${bestLabel}.`,
    };
  }

  if (wind >= 8 || feelsLike <= currentTemp - 3) {
    return {
      headline: 'Cooler and sharper than the number suggests.',
      detail: `Wind is doing part of the talking today, especially ${bestLabel === 'right now' ? 'right now' : bestLabel}.`,
    };
  }

  if (currentTemp >= 27 && humidity >= 65) {
    return {
      headline: 'Warm weather, with a heavier feel than the thermometer shows.',
      detail: 'Humidity will make lighter fabrics and shade feel more useful than the raw temperature suggests.',
    };
  }

  if (condition === 'Clear' && maxPop < 0.2) {
    return {
      headline: bestWindow?.isNow ? 'Easy weather right now.' : `The day gets easier ${bestLabel}.`,
      detail: bestWindow?.isNow
        ? 'This is a good stretch for errands, walking, or getting outside without much friction.'
        : `If you want the cleanest outdoor window, aim ${bestLabel}.`,
    };
  }

  if (condition === 'Clouds' || condition === 'Mist' || condition === 'Fog' || condition === 'Haze') {
    return {
      headline: 'A softer, steadier day than a bright clear one.',
      detail: `The weather should stay fairly even, with the nicest outside stretch ${bestLabel}.`,
    };
  }

  return {
    headline: 'Not much drama today, which is a gift.',
    detail: `High near ${displayTemp(todayForecast.maxTemp, unit)}°, low near ${displayTemp(todayForecast.minTemp, unit)}°, and the best outside window is ${bestLabel}.`,
  };
}
