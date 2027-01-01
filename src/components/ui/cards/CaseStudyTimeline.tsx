import { cn } from '@/lib/utils';
import { CaseStudyStep } from '@/types/caseStudy';
import styles from './CaseStudyTimeline.module.css';

/** A study's steps in order, with a hollow dot for one still to come. */
export function CaseStudyTimeline({ steps }: { steps: CaseStudyStep[] }) {
  return (
    <ol className="gap-stack flex flex-col">
      {steps.map((step) => (
        <li
          key={`${step.date}-${step.title}`}
          className={cn(
            'relative flex flex-col gap-0.5 pl-8',
            styles.stop,
            step.upcoming && styles.upcoming
          )}
        >
          <span
            aria-hidden
            className={cn(
              'absolute top-[3px] left-0 size-3.5 rounded-full',
              step.upcoming ? 'border-accent bg-page border-2' : 'bg-accent'
            )}
          />
          <p className="text-caption text-fg-muted font-mono">{step.date}</p>
          <h3 className="font-heading text-lead text-fg-strong font-semibold">
            {step.title}
          </h3>
          <p className="page-prose text-pretty">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
