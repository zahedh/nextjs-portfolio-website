import { isVenueUpcoming } from './talks';

const now = new Date(2026, 11, 19);

describe('isVenueUpcoming', () => {
  it('GIVEN a venue in an earlier month WHEN checked THEN it is not upcoming', () => {
    expect(isVenueUpcoming('Nov 2026', now)).toBe(false);
  });

  it('GIVEN a venue in the current month WHEN checked THEN it is upcoming', () => {
    expect(isVenueUpcoming('Dec 2026', now)).toBe(true);
  });

  it('GIVEN a venue in a later year WHEN checked THEN it is upcoming', () => {
    expect(isVenueUpcoming('Mar 2027', now)).toBe(true);
  });

  it('GIVEN a date that does not parse WHEN checked THEN it is not upcoming', () => {
    expect(isVenueUpcoming('Spring', now)).toBe(false);
  });
});
