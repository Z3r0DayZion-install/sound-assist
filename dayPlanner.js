// Scores each upcoming hourly forecast slot for "good to be outside" comfort, using
// data we already fetch (temp, rain chance, wind) — no extra API calls needed.
// This is the app's signature feature: a concrete recommendation instead of raw numbers.
const IDEAL_TEMP_C = 21;

function scoreSlot(slot) {
  const tempPenalty = Math.abs(slot.temp - IDEAL_TEMP_C) * 2;
  const rainPenalty = (slot.pop || 0) * 100;
  const windPenalty = Math.max((slot.wind || 0) - 4, 0) * 4;
  return 100 - tempPenalty - rainPenalty - windPenalty;
}

export function getBestOutdoorWindow(hourlySlots) {
  if (!hourlySlots || !hourlySlots.length) return null;

  let best = hourlySlots[0];
  let bestScore = scoreSlot(best);

  hourlySlots.forEach((slot) => {
    const score = scoreSlot(slot);
    if (score > bestScore) {
      bestScore = score;
      best = slot;
    }
  });

  let reason = 'comfortable temperature and calm conditions';
  if ((best.pop || 0) > 0.3) reason = 'lowest rain chance in the next 24h';
  else if (best.wind > 6) reason = 'calmest winds available';

  return { slot: best, isNow: best === hourlySlots[0], score: Math.round(bestScore), reason };
}
