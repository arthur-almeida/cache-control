const MAX_AGE_IN_DAYS = 3;

export function getCacheExpirationDate(timestamp: Date) {
  const maxCacheAge = new Date(timestamp);
  maxCacheAge.setDate(maxCacheAge.getDate() - MAX_AGE_IN_DAYS);
  return maxCacheAge;
}
