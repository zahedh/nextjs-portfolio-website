import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { CaseStudyTimeline } from '@/components/ui/cards/CaseStudyTimeline';
import { CountDots } from '@/components/ui/cards/CountDots';
import { FeatureList } from '@/components/ui/cards/FeatureList';
import { TechStack } from '@/components/ui/cards/TechStack';
import { caseStudies } from '@/data/caseStudies';
import { skillsData } from '@/data/skills';
import { en } from '@/language';
import { formatDay } from '@/lib/date';
import { socialShareImageMeta } from '@/lib/meta';
import { fillCounts, getVisibleCaseStudies } from '@/lib/ui-logic';
import { cn, getSkillsByIds } from '@/lib/utils';

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

/** Only the studies this build may show exist. Any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleCaseStudies(caseStudies).map(({ slug }) => ({ slug }));
}

function findStudy(slug: string) {
  return getVisibleCaseStudies(caseStudies).find(
    (study) => study.slug === slug
  );
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = findStudy(slug);
  if (!study) return {};

  const title = en.siteMetadata.pageTitle.replace('{{page}}', study.title);
  const description = fillCounts(study.summary, study.counts);
  const url = `/case-studies/${study.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      images: [socialShareImageMeta],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialShareImageMeta],
    },
  };
}

function StudySection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="gap-rhythm flex flex-col">
      <h2 className="page-heading">{heading}</h2>
      {children}
    </section>
  );
}

/** A case study, opening with its result. */
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = findStudy(slug);
  if (!study) notFound();

  const fill = (text: string) => fillCounts(text, study.counts);

  return (
    <div className="screen-parent">
      {/* Cancels the shell's header offset, as a project page does. */}
      <section className="screen-section -mt-18">
        <div className="section-inner">
          <article className="gap-section-end mx-auto flex w-full max-w-[43rem] flex-col">
            <div className="gap-block flex flex-col">
              <div className="flex flex-col items-start gap-3">
                <Link
                  href="/#case-studies"
                  className="project-back-link min-h-11"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
                  {en.caseStudy.backToCaseStudies}
                </Link>
                {/* The result is the largest type here, so the title steps
                    down. project-page-title receives the card's title. */}
                <h1 className="font-display text-title text-fg-strong project-page-title font-extrabold tracking-[-0.02em] text-balance">
                  {study.title}
                </h1>
                <p className="page-summary -mt-1 text-balance">
                  {fill(study.summary)}
                </p>
                <p className="page-meta">
                  <span
                    className={cn(
                      study.status === 'inProgress' &&
                        'project-page-meta-active'
                    )}
                  >
                    {en.caseStudy.status[study.status]}
                  </span>
                  <span
                    className="text-neutral-300 dark:text-neutral-600"
                    aria-hidden
                  >
                    ·
                  </span>
                  <span>
                    {en.caseStudy.lastUpdated}{' '}
                    <time dateTime={study.lastUpdated}>
                      {formatDay(study.lastUpdated)}
                    </time>
                  </span>
                </p>
              </div>

              <figure className="flex flex-col gap-6 lg:gap-8">
                <p className="font-display text-heading-lg lg:text-display-md text-fg-strong leading-[1.12] font-extrabold tracking-[-0.03em] text-balance lg:leading-[1.06]">
                  {fill(study.headline)}.
                </p>
                <CountDots counts={study.counts} />
                <figcaption className="text-body-sm text-fg-muted max-w-[60ch] text-pretty">
                  {fill(study.countsCaption)}
                </figcaption>
              </figure>
            </div>

            <p className="page-prose text-pretty">{fill(study.background)}</p>

            {study.timeline.length > 0 && (
              <StudySection heading={en.caseStudy.timelineHeading}>
                <CaseStudyTimeline
                  steps={study.timeline.map((step) => ({
                    ...step,
                    text: fill(step.text),
                  }))}
                />
              </StudySection>
            )}

            {study.constraints.length > 0 && (
              <StudySection heading={en.caseStudy.constraintsHeading}>
                <FeatureList lines={study.constraints.map(fill)} />
              </StudySection>
            )}

            {study.limits.length > 0 && (
              <StudySection heading={en.caseStudy.limitsHeading}>
                <FeatureList lines={study.limits.map(fill)} />
              </StudySection>
            )}

            <StudySection heading={en.caseStudy.skillsHeading}>
              <dl className="gap-block flex flex-col">
                {study.tools.length > 0 && (
                  <div className="grid gap-3 sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-6">
                    <dt className="project-page-label">{en.caseStudy.tools}</dt>
                    <dd>
                      <TechStack
                        skills={getSkillsByIds(study.tools, skillsData)}
                      />
                    </dd>
                  </div>
                )}
                {study.practices.length > 0 && (
                  <div className="grid gap-3 sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-6">
                    <dt className="project-page-label">
                      {en.caseStudy.practices}
                    </dt>
                    <dd className="gap-rhythm grid sm:grid-cols-[max-content_1fr] sm:gap-x-4 sm:gap-y-5">
                      {study.practices.map((practice) => (
                        <div
                          key={practice.skillId}
                          className="grid gap-2 sm:col-span-2 sm:grid-cols-subgrid sm:items-baseline sm:gap-x-4"
                        >
                          <TechStack
                            skills={getSkillsByIds(
                              [practice.skillId],
                              skillsData
                            )}
                          />
                          <p className="text-body-sm text-fg-secondary">
                            {fill(practice.text)}
                          </p>
                        </div>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </StudySection>
          </article>
        </div>
      </section>
    </div>
  );
}
