// Weather data is always fetched from the API in metric (°C, m/s) so the existing
// comfort-score logic (dayPlanner.js, weatherOutfit.js, dayTimeline.js — all calibrated
// in Celsius) never has to know about units. This file converts metric values to the
// user's preferred display unit at render time only.

export function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function msToMph(metersPerSecond) {
  return metersPerSecond * 2.23694;
}

export function displayTemp(tempC, unit) {
  if (tempC == null) return null;
  return Math.round(unit === 'imperial' ? celsiusToFahrenheit(tempC) : tempC);
}

export function displayWind(speedMs, unit) {
  if (speedMs == null) return null;
  return Math.round(unit === 'imperial' ? msToMph(speedMs) : speedMs);
}

export function windUnitLabel(unit) {
  return unit === 'imperial' ? 'mph' : 'm/s';
}

export function unitSymbol(unit) {
  return unit === 'imperial' ? 'F' : 'C';
}
