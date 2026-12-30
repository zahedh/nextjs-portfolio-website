import { CaseStudy } from '@/types/caseStudy';

/**
 * Rendered in this order. Read them through `getVisibleCaseStudies`, which
 * leaves unpublished ones off the live site. Kept out of `data/index.ts`
 * because client components import that file.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'placeholder-study',
    published: false,
    status: 'inProgress',
    lastUpdated: '2026-01-01',
    title: 'Placeholder Study',
    summary: 'Placeholder summary, one short line about this study.',
    question:
      'Placeholder question about the problem. Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do?',
    headline:
      'Placeholder headline: {{filled}} of one thing, with {{hollow}} of another',
    counts: {
      filled: { label: 'Placeholder one', count: 11 },
      hollow: { label: 'Placeholder two', count: 5 },
    },
    countsCaption: 'Placeholder caption. Lorem ipsum dolor sit all {{total}}.',
    background:
      'Placeholder background. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. Ut enim ad minim veniam quis nostrud.',
    timeline: [
      {
        date: '1 Jan',
        title: 'Placeholder first step',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
      },
      {
        date: '2 Jan',
        title: 'Placeholder second step',
        text: 'Lorem ipsum dolor sit amet consectetur. The {{total}} above are placeholders too.',
      },
      {
        date: '3 Jan',
        title: 'Placeholder third step, a longer one',
        text: 'Lorem ipsum dolor sit amet.',
      },
      {
        date: '3 Jan',
        title: 'Placeholder fourth step',
        text: 'Lorem ipsum dolor sit amet elit.',
      },
      {
        date: 'Next',
        title: 'Placeholder upcoming step',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing.',
        upcoming: true,
      },
    ],
    constraints: [
      'Placeholder constraint. Lorem ipsum dolor sit amet elit.',
      'Placeholder constraint. Lorem ipsum dolor sit amet, consectetur elit.',
    ],
    limits: [
      'Placeholder limit. Lorem ipsum dolor sit amet, consectetur elit.',
      'Placeholder limit. Lorem ipsum dolor sit amet, consectetur elit sed.',
    ],
    tools: ['claude-code'],
    practices: [
      { skillId: 'evaluations', text: 'Placeholder use. Lorem ipsum dolor.' },
      {
        skillId: 'context-engineering',
        text: 'Placeholder use. Lorem ipsum dolor sit amet.',
      },
    ],
    picture: {
      files: [
        {
          name: 'one.md',
          lines: [
            { text: 'Placeholder line one.' },
            { text: 'Placeholder that clashes.', clashes: true },
            { text: 'Placeholder line three.' },
          ],
        },
        {
          name: 'two.md',
          lines: [
            { text: 'Placeholder line one.' },
            { text: 'Its clashing opposite.', clashes: true },
            { text: 'Placeholder line three.' },
          ],
        },
      ],
    },
  },
];
