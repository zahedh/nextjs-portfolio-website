'use client';
import { cn } from '@/lib/utils';
import { IconType } from 'react-icons';
import { createPortal } from 'react-dom';
import { useSkillTilePortalTooltip } from '@/hooks/skillTilePortalTooltip';
import { getSkillTileTooltipTransform } from '@/lib';

type SkillTileProps = {
  icon: IconType;
  label: string;
  className?: string;
};

/** Circular icon tile representing a single skill with tooltip. */
export function SkillTile({ icon: Icon, label, className }: SkillTileProps) {
  const {
    tileRef,
    tooltipRef,
    mounted,
    tooltipVisible,
    tooltipPos,
    onTileMouseEnter,
    onTileMouseLeave,
  } = useSkillTilePortalTooltip();

  const tooltipNode =
    mounted &&
    typeof document !== 'undefined' &&
    createPortal(
      // Visual echo of the tile's own aria-label, so hidden from the tree.
      <div
        ref={tooltipRef}
        aria-hidden
        className={cn(
          'skill-tile-tooltip',
          tooltipVisible ? 'opacity-100' : 'opacity-0'
        )}
        style={{
          left: tooltipPos.x,
          top: tooltipPos.y,
          transform: getSkillTileTooltipTransform(),
        }}
      >
        {label}
      </div>,
      document.body
    );

  return (
    <>
      <div
        ref={tileRef}
        role="img"
        aria-label={label}
        onMouseEnter={onTileMouseEnter}
        onMouseLeave={onTileMouseLeave}
        className={cn(
          'relative inline-flex h-12 w-12 items-center justify-center lg:h-14 lg:w-14',
          'rounded-full',
          // Dark mirrors light's weight: a tint at rest, the solid fill on hover.
          'border-brand-500 border',
          'bg-brand-200 dark:bg-brand-500/15',
          'text-fg',
          'hover:bg-brand-400 dark:hover:bg-brand-600',
          'shadow-sm transition-transform duration-150 hover:scale-110 active:scale-90',
          'cursor-default',
          className
        )}
      >
        <Icon aria-hidden className="h-6 w-6 lg:h-7 lg:w-7" />
      </div>
      {tooltipNode}
    </>
  );
}
