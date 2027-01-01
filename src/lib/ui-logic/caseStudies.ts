import { CaseStudy } from '@/types/caseStudy';

type DeployEnv = Record<string, string | undefined>;

/**
 * Whether unpublished studies may show: on a local run or a Vercel preview.
 * Any other Vercel build counts as live, including one that doesn't say.
 */
function showsUnpublished(env: DeployEnv): boolean {
  return env.VERCEL !== '1' || env.VERCEL_ENV === 'preview';
}

/** The studies this build may show. Server only: a browser has no `env`. */
export function getVisibleCaseStudies(
  studies: CaseStudy[],
  env: DeployEnv = process.env
): CaseStudy[] {
  if (showsUnpublished(env)) return studies;
  return studies.filter((study) => study.published);
}

/** Replaces the count tokens in a study's text with its own numbers. */
export function fillCounts(
  text: string,
  { filled, hollow }: CaseStudy['counts']
): string {
  return text
    .replaceAll('{{filled}}', String(filled.count))
    .replaceAll('{{hollow}}', String(hollow.count))
    .replaceAll('{{total}}', String(filled.count + hollow.count));
}
