'use client';

import { useState } from 'react';
import { JobCard } from '@/components/ui/cards/JobCard';
import { JobStack } from '@/components/ui/cards/JobStack';
import { startYear } from '@/lib/date';
import { isJobActive } from '@/data/experience';
import { cn } from '@/lib/utils';
import { en } from '@/language';
import { JobExperience } from '@/types/experience';

/**
 * Props for {@link ExperienceRow}.
 *
 * - `job` - the role shown on this row.
 * - `duration` - how long the role ran, worked out by the server parent. An
 *   ongoing role counts to today, so reading the clock here would disagree
 *   with the prerendered page and fail hydration.
 */
interface ExperienceRowProps {
  job: JobExperience;
  duration: string;
}

/**
 * One role on the rail. Owns the expanded state because the card and the stack
 * beside it are siblings that reveal together from a single control. Accepts
 * {@link ExperienceRowProps}.
 */
export function ExperienceRow({ job, duration }: ExperienceRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const active = isJobActive(job);

  return (
    <div className="experience-rail-row">
      <div
        className={cn('experience-year', active && 'experience-year-active')}
      >
        <span
          aria-hidden="true"
          className={cn('experience-dot', active && 'experience-dot-active')}
        />
        {startYear(job.startDate)}
        {active && (
          <>
            {' '}
            <span className="whitespace-nowrap">{en.jobDisplay.toNow}</span>
          </>
        )}
        <span
          className={cn(
            'experience-duration',
            active && 'experience-duration-active'
          )}
        >
          {duration}
        </span>
      </div>
      <JobCard job={job} onToggle={() => setIsExpanded((open) => !open)} />
      <JobStack skillIds={job.skills} expanded={isExpanded} />
    </div>
  );
}
