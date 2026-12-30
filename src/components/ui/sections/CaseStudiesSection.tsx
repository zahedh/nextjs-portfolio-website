import { Section } from '@/components';
import { CaseStudyCard } from '@/components/ui/cards';
import { caseStudies } from '@/data/caseStudies';
import { en } from '@/language';
import { getVisibleCaseStudies } from '@/lib/ui-logic';

/** One card per case study, or nothing while there is none to show. */
export function CaseStudiesSection() {
  const studies = getVisibleCaseStudies(caseStudies);
  if (studies.length === 0) return null;

  return (
    <Section anchor="case-studies" title={en.sectionHeaders.caseStudies}>
      <div className="flex w-full flex-col gap-4 md:gap-5">
        {studies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>
    </Section>
  );
}
