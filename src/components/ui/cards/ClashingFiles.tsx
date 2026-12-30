import { cn } from '@/lib/utils';
import { CaseStudyPicture } from '@/types/caseStudy';

/**
 * Two files side by side, with the lines that contradict each other marked.
 * Decorative: the card around it says what the study is about.
 */
export function ClashingFiles({ picture }: { picture: CaseStudyPicture }) {
  return (
    <span aria-hidden className="grid w-full gap-3 sm:grid-cols-2 sm:gap-0">
      {picture.files.map((file, index) => (
        <span
          key={file.name}
          className={cn(
            'bg-raised border-line text-caption lg:text-body-sm flex min-w-0 flex-col rounded-lg border pt-2.5 pb-2 font-mono',
            index === 0
              ? 'sm:rounded-r-none'
              : 'sm:rounded-l-none sm:border-l-0'
          )}
        >
          <span className="text-meta text-fg-muted px-3 pb-1 font-medium lg:px-4">
            {file.name}
          </span>
          {file.lines.map((line) => (
            <span
              key={line.text}
              className={cn(
                'px-3 py-1 lg:px-4 lg:py-1.5',
                line.clashes
                  ? 'bg-brand-500/30 text-fg-strong font-semibold'
                  : 'text-fg-secondary'
              )}
            >
              {line.text}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
