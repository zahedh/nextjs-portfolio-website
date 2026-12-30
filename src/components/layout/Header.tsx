import { Navbar } from '@/components/ui';
import { caseStudies } from '@/data/caseStudies';
import { getVisibleCaseStudies } from '@/lib/ui-logic';
import { HeaderShell } from './HeaderShell';

/** Site header containing the primary navigation bar. */
export function Header() {
  return (
    <HeaderShell>
      <Navbar hasCaseStudies={getVisibleCaseStudies(caseStudies).length > 0} />
    </HeaderShell>
  );
}
