import { Section } from '@/components';
import { AboutPhotoCarousel } from '@/components/ui/sections/AboutPhotoCarousel';
import { aboutCredentialLines, aboutPhotos } from '@/data/about';
import { en } from '@/language';
import styles from './AboutSection.module.css';

/** Introduces Zahed with a photo, two short paragraphs and a highlights list. */
export function AboutSection() {
  const [narrativeFirst, narrativeSecond] = en.aboutSection.narrativeParagraphs;

  return (
    <Section
      anchor="about"
      title={en.sectionHeaders.about}
      className={styles.section}
    >
      <div
        className={`${styles.visual} mb-10 w-full max-w-88 md:mt-1 md:mb-0 md:max-w-none lg:mt-[5px] lg:w-80 lg:justify-self-center`}
      >
        <AboutPhotoCarousel photos={aboutPhotos} />
      </div>

      <div
        className={`${styles.narrative} text-lead text-fg-secondary max-w-[56ch] space-y-4 lg:max-w-[52ch]`}
      >
        <p>{narrativeFirst}</p>
        <p>{narrativeSecond}</p>
      </div>

      <aside
        aria-labelledby="about-credentials-heading"
        className={`${styles.credentials} mt-4 md:mt-[calc(var(--spacing-block)-var(--spacing-rhythm))]`}
      >
        <h3
          id="about-credentials-heading"
          className="font-display text-title-sm text-fg-strong mb-4 font-bold tracking-tight"
        >
          {en.aboutSection.credentialsHeading}
        </h3>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-[11px] lg:grid-cols-2">
          {aboutCredentialLines.map((line) => (
            <li
              key={line}
              className="border-accent text-body text-fg border-l-2 py-[3px] pl-3.5"
            >
              {line}
            </li>
          ))}
        </ul>
      </aside>
    </Section>
  );
}
