'use client';

import {
  BodyText,
  Heading,
  PrimaryButton,
  Section,
  TertiaryButton,
} from '@/components';
import { HeroFloatingOrbs, Rocket } from '@/components/ui/animations';
import { en } from '@/language';
import { useTheme } from '@/hooks/utilityHooks';
import { capitalise, spellNumber } from '@/lib/utils';
import { Download } from 'lucide-react';

// Snaps to Projects like every nav link; the section's entrance does the arriving.
function handleProjectsClick(mouseEvent?: React.MouseEvent<HTMLElement>): void {
  mouseEvent?.preventDefault();
  document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
}

/**
 * Props for {@link HeroSection}.
 *
 * - `yearsOfExperience` - for the headline, counted by the server parent so the
 *   prerendered page and the browser agree on it.
 */
interface HeroSectionProps {
  yearsOfExperience: number;
}

/**
 * Hero section introducing the portfolio and primary value proposition.
 * Accepts {@link HeroSectionProps}.
 *
 * The page wrapper already pads past the fixed header. The hero cancels that
 * clearance so it is not carried on top of the section's own padding, which
 * would leave the composition sitting low in its band.
 */
export function HeroSection({ yearsOfExperience }: HeroSectionProps) {
  // The rocket takes the resolved theme rather than reading it itself; it
  // relights the running scene on a change instead of remounting.
  const { isDark } = useTheme();

  return (
    <Section anchor="home" className="-mt-18">
      <div className="hero-composition">
        <HeroFloatingOrbs />

        <Rocket theme={isDark ? 'dark' : 'light'} className="hero-visual" />

        <div className="hero-copy">
          {/* Name and role read as one identity block, tighter than the copy
              column's own rhythm, so the hero opens with a person rather than
              two unrelated preamble lines above the headline. */}
          <div className="hero-identity">
            <p className="hero-name">{en.heroSection.name}</p>
            <p className="hero-eyebrow">{en.heroSection.eyebrow}</p>
          </div>
          <Heading as="h1" className="hero-headline">
            {en.heroSection.headline.replace(
              '{{years}}',
              capitalise(spellNumber(yearsOfExperience))
            )}
          </Heading>
          <BodyText className="hero-supporting-text">
            {en.heroSection.supportingText}
          </BodyText>
          <div className="hero-actions">
            <PrimaryButton
              hyperlink="#projects"
              onClick={handleProjectsClick}
              className="hero-action"
            >
              {en.heroSection.primaryButton}
            </PrimaryButton>
            <TertiaryButton
              hyperlink="/documents/CV.pdf"
              aria-label={en.heroSection.downloadCvAriaLabel}
              icon={<Download aria-hidden className="size-4" />}
              className="hero-action btn-outline"
              target="_blank"
            >
              {en.heroSection.secondaryButton}
            </TertiaryButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
