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

  it('GIVEN an ongoing role, WHEN rendered, THEN its year runs from the start date to now', () => {
    const job = { ...jobExperiences[0], startDate: 'Jul 2026' };

    render(<ExperienceRow job={job} duration="5m" />);

    expect(screen.getByText('2026')).toHaveTextContent('2026 – Now');
  });

  it('GIVEN a past role, WHEN rendered, THEN only its start year is shown', () => {
    const job = {
      ...jobExperiences[0],
      startDate: 'Mar 2023',
      endDate: 'Jul 2026',
    };

    render(<ExperienceRow job={job} duration="3y 5m" />);

    expect(screen.getByText('2023')).toBeInTheDocument();
    expect(screen.queryByText(/Now/)).not.toBeInTheDocument();
  });
});
