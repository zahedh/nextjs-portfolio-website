/** Vertical gap (px) between the tooltip's bottom edge and the tile's top. */
export const SKILL_TILE_TOOLTIP_GAP_PX = 4;

/** Smallest gap (px) kept between the tooltip and either side of the viewport. */
export const SKILL_TILE_TOOLTIP_EDGE_PX = 8;

/**
 * The tooltip's horizontal centre: the tile's own centre, moved inwards only as
 * far as it takes to keep the whole label on screen.
 */
export function getSkillTileTooltipCentre(
  tileCentre: number,
  tooltipWidth: number,
  viewportWidth: number
): number {
  const inset = SKILL_TILE_TOOLTIP_EDGE_PX + tooltipWidth / 2;
  return Math.max(inset, Math.min(tileCentre, viewportWidth - inset));
}

/**
 * Anchor point for a fixed tooltip above a tile: the top edge of the tile, and
 * its horizontal centre unless that would push the label off screen.
 */
export function getSkillTileTooltipAnchor(
  tile: HTMLElement | null,
  tooltip: HTMLElement | null
): {
  x: number;
  y: number;
} {
  if (!tile || !tooltip) {
    return { x: 0, y: 0 };
  }
  const rect = tile.getBoundingClientRect();
  return {
    x: getSkillTileTooltipCentre(
      rect.left + rect.width / 2,
      tooltip.offsetWidth,
      document.documentElement.clientWidth
    ),
    y: rect.top,
  };
}

/** CSS transform to center the tooltip horizontally and sit it above the anchor. */
export function getSkillTileTooltipTransform(): string {
  return `translate(-50%, calc(-100% - ${SKILL_TILE_TOOLTIP_GAP_PX}px))`;
}
