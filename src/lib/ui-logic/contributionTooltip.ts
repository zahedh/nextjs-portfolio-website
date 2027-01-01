import { TOOLTIP_EDGE_PX, getTooltipCentre } from './tooltipPosition';

/** Vertical gap (px) between the tooltip and the day it describes. */
const CONTRIBUTION_TOOLTIP_GAP_PX = 10;

/** Closest the arrow's centre may sit to the box's side, clear of its rounded corner. */
const ARROW_INSET_PX = 14;

/** Where a contribution tooltip sits: its bottom centre, and its arrow's offset from that centre. */
export type ContributionTooltipPosition = {
  x: number;
  y: number;
  arrowOffset: number;
};

/**
 * Places a tooltip above a day, held inside the viewport. When the box has to
 * move sideways, the arrow moves back by as much so it still points at the day.
 */
export function getContributionTooltipPosition(
  day: { centre: number; top: number },
  tooltip: { width: number; height: number },
  viewportWidth: number
): ContributionTooltipPosition {
  const x = getTooltipCentre(day.centre, tooltip.width, viewportWidth);
  const arrowLimit = tooltip.width / 2 - ARROW_INSET_PX;

  return {
    x,
    y: Math.max(
      day.top - CONTRIBUTION_TOOLTIP_GAP_PX,
      tooltip.height + TOOLTIP_EDGE_PX
    ),
    arrowOffset: Math.max(-arrowLimit, Math.min(day.centre - x, arrowLimit)),
  };
}
