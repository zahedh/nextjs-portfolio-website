'use client';

import Link from 'next/link';
import { useTitleMorph } from '@/hooks/useTitleMorph';
import { en } from '@/language';
import { formatDay } from '@/lib/date';
import { fillCounts } from '@/lib/ui-logic';
import { CaseStudy } from '@/types/caseStudy';
import { ClashingFiles } from './ClashingFiles';

/**
 * Links to a case study: what it asks, what it found and how current it is,
 * beside its picture where it has one.
 */
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const href = `/case-studies/${study.slug}`;
  const headline = fillCounts(study.headline, study.counts);
  const { titleRef, openPage } = useTitleMorph(href);

  return (
    <Link
      href={href}
      className="project-card-feature"
      aria-label={en.caseStudy.readAriaLabel
        .replace('{{title}}', study.title)
        .replace('{{headline}}', headline)}
      onClick={openPage}
    >
      <span className="flex flex-col lg:flex-row">
        {study.picture && (
          <span className="cover-ramp flex items-center p-5 lg:w-[52%] lg:shrink-0 lg:p-8">
            <ClashingFiles picture={study.picture} />
          </span>
        )}
        <span className="flex min-w-0 flex-col justify-center gap-2 p-5 lg:p-7">
          <span className="project-card-feature-meta">
            {en.caseStudy.status[study.status]} <span aria-hidden>·</span>{' '}
            {en.caseStudy.lastUpdated} {formatDay(study.lastUpdated)}
          </span>
          <span
            ref={titleRef}
            className="project-card-feature-title"
            role="heading"
            aria-level={3}
          >
            {study.title}
          </span>
          <span className="text-body-sm text-fg-secondary max-w-[58ch]">
            {fillCounts(study.question, study.counts)}
          </span>
          <span className="font-heading text-body text-fg-strong mt-1 font-semibold text-pretty">
            {headline}.
          </span>
        </span>
      </span>
    </Link>
  );
}
