import { Skill, SkillCategory, SkillGroup } from '@/types/skill';

// AI tooling leads: the specialism the page argues for. Position carries it; the label stays neutral.
export const skillGroupOrder: SkillGroup[] = [
  'aiTooling',
  'aiPractice',
  'languages',
  'frameworks',
  'design',
  'toolingAndPractice',
  'collaboration',
];

const skillGroupByCategory: Record<SkillCategory, SkillGroup> = {
  languages: 'languages',
  'web-fundamentals': 'languages',
  legacy: 'languages',
  database: 'languages',
  frameworks: 'frameworks',
  microsoft: 'frameworks',
  testing: 'frameworks',
  api: 'toolingAndPractice',
  design: 'design',
  ai: 'aiTooling',
  'ai-practice': 'aiPractice',
  'dev-tools': 'toolingAndPractice',
  collaboration: 'collaboration',
  os: 'toolingAndPractice',
  methodologies: 'collaboration',
};

/** Groups skills without discarding their more specific categories. */
export function groupSkills(skills: Skill[]): Record<SkillGroup, Skill[]> {
  const groups: Record<SkillGroup, Skill[]> = {
    languages: [],
    frameworks: [],
    design: [],
    aiTooling: [],
    aiPractice: [],
    toolingAndPractice: [],
    collaboration: [],
  };

  for (const skill of skills) {
    groups[skillGroupByCategory[skill.category]].push(skill);
  }

  return groups;
}
