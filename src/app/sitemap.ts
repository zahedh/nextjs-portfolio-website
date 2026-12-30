import type { MetadataRoute } from 'next';
import { caseStudies } from '@/data/caseStudies';
import { projects } from '@/data/projects';
import { SITE_URL } from '@/lib/meta';
import { getVisibleCaseStudies } from '@/lib/ui-logic';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...getVisibleCaseStudies(caseStudies).map((study) => ({
      url: `${SITE_URL}/case-studies/${study.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
