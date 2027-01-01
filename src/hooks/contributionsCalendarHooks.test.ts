import { getContributionText } from './contributionsCalendarHooks';

const now = new Date('2027-01-01T12:00:00Z');

describe('getContributionText', () => {
  it('GIVEN a day after today, WHEN described, THEN it is still to come', () => {
    expect(getContributionText(0, '2027-01-02', now)).toBe('Still to come');
  });

  it('GIVEN an empty today, WHEN described, THEN it has no contributions', () => {
    expect(getContributionText(0, '2027-01-01', now)).toBe('No contributions');
  });

  it('GIVEN an empty day in the past, WHEN described, THEN it has no contributions', () => {
    expect(getContributionText(0, '2026-12-31', now)).toBe('No contributions');
  });

  it('GIVEN a counted day ahead of the UTC clock, WHEN described, THEN it shows its count', () => {
    expect(getContributionText(2, '2027-01-02', now)).toBe('2 contributions');
  });
});
