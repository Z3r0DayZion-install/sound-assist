// Buckets the next ~24h of forecast slots into parts of the day and produces a short,
// plain-language suggestion for each — "predictions throughout the day" instead of a
// single number. Built entirely from data already fetched for the hourly strip.
const SEGMENTS = [
  { label: 'Morning', startHour: 5, endHour: 11 },
  { label: 'Afternoon', startHour: 11, endHour: 17 },
  { label: 'Evening', startHour: 17, endHour: 21 },
  { label: 'Night', startHour: 21, endHour: 29 }, // wraps past midnight
];

function hourOf(slot) {
  if (typeof slot?.timestamp !== 'number') return 0;
  return new Date((slot.timestamp + (slot.timezoneOffsetSeconds || 0)) * 1000).getUTCHours();
}

function dominantCondition(slots) {
  const counts = {};
  slots.forEach((s) => {
    const main = s.weather.main;
    counts[main] = (counts[main] || 0) + 1;
  });
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
}

function suggestionFor(condition, avgTemp, maxPop, maxWind) {
  if (maxPop > 0.4) return 'Rain likely — keep an umbrella handy';
  if (condition === 'Thunderstorm') return 'Storms possible — plan to stay indoors';
  if (condition === 'Snow') return 'Snow expected — watch for slick roads';
  if (maxWind > 8) return 'Breezy — secure loose items outside';
  if (avgTemp >= 27) return "Warm — stay hydrated if you're outside";
  if (avgTemp <= 5) return 'Cold — bundle up before heading out';
  return 'Comfortable conditions';
}

export function getDayTimeline(hourlySlots) {
  if (!hourlySlots || !hourlySlots.length) return [];

  return SEGMENTS.map((seg) => {
    const slots = hourlySlots.filter((s) => {
      const h = hourOf(s);
      const adjusted = h < seg.startHour && seg.endHour > 24 ? h + 24 : h;
      return adjusted >= seg.startHour && adjusted < seg.endHour;
    });
    if (!slots.length) return null;

    const avgTemp = slots.reduce((sum, s) => sum + s.temp, 0) / slots.length;
    const maxPop = Math.max(...slots.map((s) => s.pop || 0));
    const maxWind = Math.max(...slots.map((s) => s.wind || 0));
    const condition = dominantCondition(slots);

    return {
      label: seg.label,
      avgTemp,
      condition,
      suggestion: suggestionFor(condition, avgTemp, maxPop, maxWind),
    };
  }).filter(Boolean);
}
