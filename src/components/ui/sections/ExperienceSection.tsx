import { Section } from '@/components';
import { ExperienceRow } from '@/components/ui/cards';
import { jobExperiences } from '@/data';
import { isJobActive } from '@/data/experience';
import { formatRoleDuration } from '@/lib/date';
import { groupJobsByCompany } from '@/lib/ui-logic';
import { en } from '@/language';

/**
 * Professional experience as a timeline, grouped by employer. The line opens at
 * "Now" while the newest role is still running.
 */
export function ExperienceSection() {
  const groups = groupJobsByCompany(jobExperiences);
  const [newestJob] = jobExperiences;
  const opensAtNow = newestJob !== undefined && isJobActive(newestJob);

  return (
    <Section anchor="experience" title={en.sectionHeaders.experience}>
      <div className="experience-rail">
        {groups.map((group, index) => (
          <section className="experience-group" key={group.company}>
            <header className="experience-group-header">
              {/* Each margin, width and gap cancel out, so the label sits in
                  the year column without moving the company name. Hidden from
                  screen readers, which hear "Current" on the role itself. */}
              {index === 0 && opensAtNow && (
                <span
                  aria-hidden="true"
                  className="text-caption text-fg-muted -ml-[68px] w-14 font-mono lg:-ml-[100px] lg:w-[88px]"
                >
                  {en.jobDisplay.now}
                </span>
              )}
              <h3 className="experience-group-company">{group.company}</h3>
              <p className="experience-group-meta">
                {group.location} <span aria-hidden="true">·</span> {group.span}
              </p>
            </header>

            <div className="experience-group-roles">
              {group.jobs.map((job) => (
                <ExperienceRow
                  key={job.id}
                  job={job}
                  duration={formatRoleDuration(job.startDate, job.endDate)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
