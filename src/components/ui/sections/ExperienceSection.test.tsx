import { render, screen } from '@testing-library/react';
import { ExperienceSection } from '@/components/ui/sections/ExperienceSection';
import { jobExperiences } from '@/data/experience';

describe('ExperienceSection', () => {
  beforeAll(() => {
    // jsdom has no ResizeObserver; the cards' expandable content needs one.
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('GIVEN the newest job is active, WHEN rendered, THEN the line opens at Now, above that job', () => {
    jest.replaceProperty(jobExperiences[0], 'endDate', 'Present');

    render(<ExperienceSection />);

    const firstJob = screen.getByRole('heading', {
      name: jobExperiences[0].title,
    });
    expect(screen.getByText('Now').compareDocumentPosition(firstJob)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING
    );
  });

  it('GIVEN the newest job is active, WHEN read aloud, THEN Now is skipped and the job is announced as current', () => {
    jest.replaceProperty(jobExperiences[0], 'endDate', 'Present');

    render(<ExperienceSection />);

    expect(screen.getByText('Now')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('Current')).not.toHaveAttribute('aria-hidden');
  });

  it('GIVEN the newest job has ended, WHEN rendered, THEN there is no Now', () => {
    jest.replaceProperty(jobExperiences[0], 'endDate', 'Dec 2026');

    render(<ExperienceSection />);

    expect(screen.queryByText('Now')).not.toBeInTheDocument();
  });
});
