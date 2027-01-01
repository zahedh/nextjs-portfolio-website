import {
  HeroSection,
  SkillsSection,
  ProjectsSection,
  CaseStudiesSection,
  AboutSection,
  ExperienceSection,
  SpeakingSection,
  ContributionsSection,
} from '@/components/ui/sections';
import { getYearsOfExperience } from '@/lib/date';
import { getContributionYears } from '@/lib/ui-logic';

/**
 * The home page. Anything that depends on today's date is read here, on the
 * server, and passed down: a client component reading the clock would disagree
 * with the prerendered HTML and fail hydration.
 */
export default function Home() {
  return (
    <div className="screen-parent">
      <HeroSection yearsOfExperience={getYearsOfExperience()} />
      <ContributionsSection years={getContributionYears()} />
      <SkillsSection />
      <ProjectsSection />
      <CaseStudiesSection />
      <ExperienceSection />
      <SpeakingSection />
      <AboutSection />
    </div>
  );
}
