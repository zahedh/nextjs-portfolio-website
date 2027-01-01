import { getContributionTooltipPosition } from './contributionTooltip';

const tooltip = { width: 132, height: 56 };

describe('getContributionTooltipPosition', () => {
  it('GIVEN a day with room all round, WHEN placing its tooltip, THEN it sits centred 10px above the day', () => {
    expect(
      getContributionTooltipPosition({ centre: 500, top: 400 }, tooltip, 960)
    ).toEqual({ x: 500, y: 390, arrowOffset: 0 });
  });

  it('GIVEN a day at the left edge, WHEN the box moves inwards, THEN the arrow still points at the day', () => {
    const { x, arrowOffset } = getContributionTooltipPosition(
      { centre: 30, top: 400 },
      tooltip,
      960
    );
    expect(x + arrowOffset).toBe(30);
  });

  it('GIVEN a day at the right edge, WHEN the box moves inwards, THEN the arrow still points at the day', () => {
    const { x, arrowOffset } = getContributionTooltipPosition(
      { centre: 930, top: 400 },
      tooltip,
      960
    );
    expect(x + arrowOffset).toBe(930);
  });

  it('GIVEN a day scrolled partly out of view, WHEN placing its tooltip, THEN the arrow stays clear of the rounded corner', () => {
    expect(
      getContributionTooltipPosition({ centre: 12, top: 400 }, tooltip, 960)
        .arrowOffset
    ).toBe(-52);
  });

  it('GIVEN a day near the top of the screen, WHEN placing its tooltip, THEN the box stays 8px below the top edge', () => {
    expect(
      getContributionTooltipPosition({ centre: 500, top: 60 }, tooltip, 960).y
    ).toBe(64);
  });
});
