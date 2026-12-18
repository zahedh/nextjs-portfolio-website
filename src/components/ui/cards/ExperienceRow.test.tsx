import { render, screen } from '@testing-library/react';
import { ExperienceRow } from '@/components/ui/cards/ExperienceRow';
import { jobExperiences } from '@/data/experience';

describe('ExperienceRow', () => {
  beforeAll(() => {
    // jsdom has no ResizeObserver; the card's expandable content needs one.
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('GIVEN an ongoing role and a later clock WHEN rendered THEN the duration from its parent is shown', () => {
    jest.useFakeTimers().setSystemTime(new Date('2030-01-15'));

    render(<ExperienceRow job={jobExperiences[0]} duration="5m" />);

    expect(screen.getByText('5m')).toBeInTheDocument();
  });
});
