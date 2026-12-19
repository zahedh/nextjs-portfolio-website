import { Talk } from '@/types/talk';

export const SESSIONIZE_URL = 'https://sessionize.com/zahedheidari/';

/** Rendered in this order: add a new talk at the top. */
export const talks: Talk[] = [
  {
    id: 'second-brain',
    title: 'Developers Now Have a Second Brain',
    subtitle: 'Learning to Think With AI',
    summary:
      'AI as a reasoning partner rather than a faster way to type, and the mental models that keep a developer in control of their craft.',
    details:
      'AI tools are often presented as a way to write code faster, but their real value may lie in how they help developers think. I share practical examples from everyday development work: debugging complex issues, navigating unfamiliar systems, and structuring technical decisions when evaluating new approaches.',
    venues: [
      { event: 'Macc Tech', city: 'Macclesfield', date: 'Apr 2026' },
      { event: 'Practically AI', city: 'Manchester', date: 'May 2026' },
      {
        event: 'next.app devCon',
        city: 'Berlin',
        date: 'Oct 2026',
        recordingUrl: 'https://www.youtube.com/watch?v=noNpYEpgb5g',
      },
      { event: 'Stoke On Tech', city: 'Stoke-on-Trent', date: 'Nov 2026' },
    ],
  },
];
