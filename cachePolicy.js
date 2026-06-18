export const CACHE_WARNING_MS = 6 * 60 * 60 * 1000;
export const CACHE_MAX_AGE_MS = 36 * 60 * 60 * 1000;

export function formatPlaceLabel(place) {
  return [place?.name, place?.state, place?.country].filter(Boolean).join(', ');
}

export function getCacheFreshness(cachedAt, now = Date.now()) {
  if (!cachedAt) return 'stale';
  const ageMs = now - cachedAt;
  if (ageMs > CACHE_MAX_AGE_MS) return 'expired';
  if (ageMs > CACHE_WARNING_MS) return 'stale';
  return 'recent';
}

export function isUsableCachedWeather(cached) {
  return Boolean(cached?.current?.coord && cached?.current?.main && cached?.current?.weather?.[0]);
}
