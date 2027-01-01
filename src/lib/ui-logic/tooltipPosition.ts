/** Smallest gap (px) kept between a tooltip and the edges of the viewport. */
export const TOOLTIP_EDGE_PX = 8;

/**
 * A tooltip's horizontal centre: its anchor's own centre, moved inwards only as
 * far as it takes to keep the whole tooltip on screen.
 */
export function getTooltipCentre(
  anchorCentre: number,
  tooltipWidth: number,
  viewportWidth: number
): number {
  const inset = TOOLTIP_EDGE_PX + tooltipWidth / 2;
  return Math.max(inset, Math.min(anchorCentre, viewportWidth - inset));
}
