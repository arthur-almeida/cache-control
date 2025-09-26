export function getCacheExpirationDate(timestamp: Date) {
  const maxCacheAge = new Date(timestamp);
  maxCacheAge.setDate(maxCacheAge.getDate() - 3);
  return maxCacheAge;
}

