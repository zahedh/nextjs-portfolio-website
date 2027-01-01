import { getTooltipCentre } from './tooltipPosition';

/** Vertical gap (px) between the tooltip's bottom edge and the tile's top. */
export const SKILL_TILE_TOOLTIP_GAP_PX = 4;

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
    x: getTooltipCentre(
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
