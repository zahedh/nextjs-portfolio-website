import { caseStudies } from '@/data/caseStudies';
import { skillsData } from '@/data/skills';
import { getSkillsByIds } from '@/lib/utils';
import { CaseStudy } from '@/types/caseStudy';
import { fillCounts, getVisibleCaseStudies } from './caseStudies';

const draft: CaseStudy = {
  ...caseStudies[0],
  slug: 'draft',
  published: false,
};
const live: CaseStudy = { ...caseStudies[0], slug: 'live', published: true };
const slugs = (env: Record<string, string>) =>
  getVisibleCaseStudies([draft, live], env).map(({ slug }) => slug);

describe('getVisibleCaseStudies', () => {
  it('GIVEN the live site WHEN reading studies THEN only published ones show', () => {
    expect(slugs({ VERCEL: '1', VERCEL_ENV: 'production' })).toEqual(['live']);
  });

  it('GIVEN a Vercel build that does not name its environment WHEN reading studies THEN drafts stay hidden', () => {
    expect(slugs({ VERCEL: '1' })).toEqual(['live']);
  });

  it('GIVEN a Vercel preview WHEN reading studies THEN drafts show', () => {
    expect(slugs({ VERCEL: '1', VERCEL_ENV: 'preview' })).toEqual([
      'draft',
      'live',
    ]);
  });

  it('GIVEN a local run WHEN reading studies THEN drafts show', () => {
    expect(slugs({})).toEqual(['draft', 'live']);
  });
});

describe('fillCounts', () => {
  it('GIVEN count tokens WHEN filled THEN each takes its number and the total adds up', () => {
    const counts = {
      filled: { label: 'Kept', count: 7 },
      hollow: { label: 'Dropped', count: 2 },
    };

    expect(
      fillCounts(
        '{{filled}} kept, {{hollow}} dropped, {{total}} in all',
        counts
      )
    ).toBe('7 kept, 2 dropped, 9 in all');
  });
});

describe('case study data', () => {
  it('GIVEN every headline WHEN checked THEN its numbers come from the counts, not typed digits', () => {
    for (const study of caseStudies) {
      expect(study.headline).not.toMatch(/\d/);
    }
  });

  it('GIVEN every study WHEN its counts are filled in THEN no token is left over', () => {
    for (const study of caseStudies) {
      expect(fillCounts(JSON.stringify(study), study.counts)).not.toContain(
        '{{'
      );
    }
  });

  it('GIVEN every tool and practice WHEN looked up THEN it is a known skill', () => {
    for (const study of caseStudies) {
      const ids = [
        ...study.tools,
        ...study.practices.map(({ skillId }) => skillId),
      ];
      expect(getSkillsByIds(ids, skillsData)).toHaveLength(ids.length);
    }
  });
});
