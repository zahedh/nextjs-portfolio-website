/**
 * Calculate years of experience since a start date
 * @param startDate - The start date as a Date object or date string
 * @returns The number of complete years since the start date
 */
export function getYearsOfExperience(
  startDate: Date | string = '2020-05-01'
): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const today = new Date();
  const years = today.getFullYear() - start.getFullYear();
  const monthDiff = today.getMonth() - start.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < start.getDate())) {
    return years - 1;
  }

  return years;
}

/** An ISO day as the site writes it: `2026-03-09` becomes `9 Mar 2026`. */
export function formatDay(isoDay: string): string {
  return new Date(isoDay).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
