import { en } from '@/language';
import { cn } from '@/lib/utils';
import { CaseStudy } from '@/types/caseStudy';

/** A study's counts drawn as one dot each, solid for one kind and hollow for the other. */
export function CountDots({ counts }: { counts: CaseStudy['counts'] }) {
  const groups = [
    { ...counts.filled, dot: 'bg-brand-500 dark:bg-brand-100' },
    { ...counts.hollow, dot: 'border-2 border-fg-muted' },
  ].filter(({ count }) => count > 0);

  const label = en.caseStudy.countsAriaLabel
    .replace('{{total}}', String(counts.filled.count + counts.hollow.count))
    .replace(
      '{{groups}}',
      groups.map(({ count, label }) => `${count} ${label}`).join(', ')
    );

  return (
    <div
      role="img"
      aria-label={label}
      className="flex flex-wrap gap-x-7 gap-y-5"
    >
      {groups.map(({ label, count, dot }) => (
        <div key={label} className="flex flex-col gap-2.5">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: count }, (_, index) => (
              <span
                key={index}
                className={cn('size-[30px] rounded-full', dot)}
              />
            ))}
          </div>
          <span className="text-caption text-fg-secondary font-mono">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
