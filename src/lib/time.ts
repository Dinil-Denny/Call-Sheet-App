// 24-hour "HH:MM", e.g. "09:30" or "23:05"
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export const isValidTime = (value: string): boolean => TIME_PATTERN.test(value);

// Returns a NEW sorted array. `getTime` tells the function where the time lives,
// because scenes use `time` and cast use `callTime`.
export function sortByTime<T>(items: T[], getTime: (item: T) => string): T[] {
  return [...items].sort((a, b) => getTime(a).localeCompare(getTime(b)));
}

// "13:05" -> "1:05 PM"
export function formatTime(value: string): string {
  if (!isValidTime(value)) return value;
  const [hours, minutes] = value.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${period}`;
}

// "2026-12-15" -> "Tue, Dec 15, 2026"
// The "T00:00:00" makes JS read it as LOCAL time. Without it, "2026-12-15" is read as UTC 
// and can show the previous day in some timezones.
export function formatDate(iso: string): string {
  if (!iso) return '';
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
}

// Today's date as "YYYY-MM-DD" in the user's LOCAL timezone.
// Don't use new Date().toISOString().slice(0, 10): that is UTC, so in India
// (UTC+5:30) it returns yesterday's date before 5:30 AM.
export function todayISO(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}
