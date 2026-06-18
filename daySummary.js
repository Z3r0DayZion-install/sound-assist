// Synthesizes a short, plain-language narrative for today from data that's already
// fetched (current conditions + today's grouped forecast + the hourly strip) — no
// extra API calls. AccuWeather shows raw numbers; this turns them into one sentence.

import { displayTemp } from './unitConversion';

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

export function getDaySummary(current, todayForecast, hourlySlots, unit = 'metric') {
  if (!current || !todayForecast) return null;

  const condition = current.weather[0];
  const high = displayTemp(todayForecast.maxTemp, unit);
  const low = displayTemp(todayForecast.minTemp, unit);
  const slots = hourlySlots || [];

  const maxPop = Math.max(0, ...slots.map((h) => h.pop || 0));
  const maxWind = Math.max(current.wind?.speed || 0, ...slots.map((h) => h.wind || 0));

  const sentences = [`${capitalize(condition.description)}, with a high of ${high}° and a low of ${low}°.`];

  if (maxPop >= 0.5) {
    sentences.push(`Rain is likely later (${Math.round(maxPop * 100)}% chance) — keep an umbrella handy.`);
  } else if (maxPop >= 0.2) {
    sentences.push(`Small chance of rain (${Math.round(maxPop * 100)}%).`);
  }

  if (maxWind >= 10) {
    sentences.push('Expect it to be quite windy at times.');
  } else if (maxWind >= 6) {
    sentences.push('A bit breezy at times.');
  }

  return sentences.join(' ');
}
