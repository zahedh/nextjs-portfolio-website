import { getNavSections } from './navSections';

const labels = (hasCaseStudies: boolean) =>
  getNavSections(hasCaseStudies).map(({ label }) => label);

describe('getNavSections', () => {
  it('GIVEN a case study to show WHEN listing the menu THEN Case Studies follows Projects and Skills is gone', () => {
    expect(labels(true)).toEqual([
      'Home',
      'Projects',
      'Case Studies',
      'Experience',
      'Speaking',
      'About',
      'Contact',
    ]);
  });

  it('GIVEN no case study to show WHEN listing the menu THEN it keeps Skills and has no Case Studies', () => {
    expect(labels(false)).toEqual([
      'Home',
      'Skills',
      'Projects',
      'Experience',
      'Speaking',
      'About',
      'Contact',
    ]);
  });
});
