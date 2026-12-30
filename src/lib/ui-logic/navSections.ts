import { en } from '@/language';

export type NavSection = { id: string; label: string };

const HOME: NavSection = { id: 'home', label: en.home };
const PROJECTS: NavSection = { id: 'projects', label: en.projects };
const AFTER_PROJECTS: NavSection[] = [
  { id: 'experience', label: en.experience },
  { id: 'speaking', label: en.speaking },
  { id: 'about', label: en.about },
  { id: 'contact', label: en.contact },
];

const WITH_CASE_STUDIES: readonly NavSection[] = [
  HOME,
  PROJECTS,
  { id: 'case-studies', label: en.caseStudies },
  ...AFTER_PROJECTS,
];

const WITHOUT_CASE_STUDIES: readonly NavSection[] = [
  HOME,
  { id: 'skills', label: en.skills },
  PROJECTS,
  ...AFTER_PROJECTS,
];

/**
 * The menu's links, for desktop and phone alike. Case Studies takes the place
 * of Skills once there is a study to show, so the bar still fits a tablet.
 */
export function getNavSections(hasCaseStudies: boolean): readonly NavSection[] {
  return hasCaseStudies ? WITH_CASE_STUDIES : WITHOUT_CASE_STUDIES;
}
