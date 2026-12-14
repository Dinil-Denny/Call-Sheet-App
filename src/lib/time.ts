// 24-hour "HH:MM", e.g. "09:30" or "23:05"
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export const isValidTime = (value: string): boolean => TIME_PATTERN.test(value);

// Returns a NEW sorted array. `getTime` tells the function where the time lives,
// because scenes use `time` and cast use `callTime`.
export function sortByTime<T>(items: T[], getTime: (item: T) => string): T[] {
  return [...items].sort((a, b) => getTime(a).localeCompare(getTime(b)));
}
