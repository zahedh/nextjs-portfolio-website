import { getSkillTileTooltipCentre } from './skillTileTooltip';

describe('getSkillTileTooltipCentre', () => {
  it('GIVEN a tile with room on both sides, WHEN placing its tooltip, THEN it centres on the tile', () => {
    expect(getSkillTileTooltipCentre(200, 160, 390)).toBe(200);
  });

  it('GIVEN a tile at the left edge, WHEN its label is wider than the tile, THEN the label starts 8px inside the viewport', () => {
    expect(getSkillTileTooltipCentre(40, 160, 390)).toBe(88);
  });

  it('GIVEN a tile at the right edge, WHEN its label is wider than the tile, THEN the label ends 8px inside the viewport', () => {
    expect(getSkillTileTooltipCentre(350, 160, 390)).toBe(302);
  });
});
