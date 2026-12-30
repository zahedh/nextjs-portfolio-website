export type CaseStudyStatus = 'inProgress' | 'complete';

/** One group of dots: how many there are and what each one stands for. */
export interface CaseStudyCount {
  label: string;
  count: number;
}

/** A dated step in a study. `upcoming` marks one that hasn't happened yet. */
export interface CaseStudyStep {
  date: string;
  title: string;
  text: string;
  upcoming?: boolean;
}

/** A practice used in a study, named by its skill, and what it was used for. */
export interface CaseStudyPractice {
  skillId: string;
  text: string;
}

export interface CaseStudyFileLine {
  text: string;
  clashes?: boolean;
}

/** Two files whose lines contradict each other. */
export interface CaseStudyPicture {
  files: [CaseStudyFile, CaseStudyFile];
}

export interface CaseStudyFile {
  name: string;
  lines: CaseStudyFileLine[];
}

/**
 * A case study. Any sentence may use `{{filled}}`, `{{hollow}}` and `{{total}}`,
 * which are replaced from `counts`, so each number is written once.
 */
export interface CaseStudy {
  /** Stable URL segment. Set once and never derived from the title. */
  slug: string;
  /** False keeps the study off the live site. Previews and local runs show it. */
  published: boolean;
  status: CaseStudyStatus;
  /** `YYYY-MM-DD`. */
  lastUpdated: string;
  title: string;
  /** One line under the title. Also the page's description in search results. */
  summary: string;
  /** The question the study asks, for its homepage card. */
  question: string;
  /** The result, as the page's opening line and the card's last one. */
  headline: string;
  counts: { filled: CaseStudyCount; hollow: CaseStudyCount };
  /** What one dot stands for. */
  countsCaption: string;
  background: string;
  timeline: CaseStudyStep[];
  constraints: string[];
  limits: string[];
  /** Skill ids from `data/skills.ts`. */
  tools: string[];
  practices: CaseStudyPractice[];
  /** Shown on the homepage card, which works without one. */
  picture?: CaseStudyPicture;
}
