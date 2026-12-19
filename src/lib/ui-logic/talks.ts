import { toMonthIndex } from '@/lib/date';

/**
 * Whether a venue is still ahead. Dates are month-only, so the talk's own
 * month counts as upcoming: claiming a talk too early is worse than too late.
 */
export function isVenueUpcoming(date: string, now: Date = new Date()): boolean {
  const venueMonth = toMonthIndex(date, now);
  const currentMonth = now.getFullYear() * 12 + now.getMonth();
  return venueMonth !== null && venueMonth >= currentMonth;
}
