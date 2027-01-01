import { getTooltipCentre } from './tooltipPosition';

describe('getTooltipCentre', () => {
  it('GIVEN an anchor with room on both sides, WHEN placing its tooltip, THEN it centres on the anchor', () => {
    expect(getTooltipCentre(200, 160, 390)).toBe(200);
  });

  it('GIVEN an anchor at the left edge, WHEN its label is wider than the anchor, THEN the label starts 8px inside the viewport', () => {
    expect(getTooltipCentre(40, 160, 390)).toBe(88);
  });

  it('GIVEN an anchor at the right edge, WHEN its label is wider than the anchor, THEN the label ends 8px inside the viewport', () => {
    expect(getTooltipCentre(350, 160, 390)).toBe(302);
  });
});
