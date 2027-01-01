import { fireEvent, render, screen } from '@testing-library/react';
import { ContributionsSection } from '@/components/ui/sections/ContributionsSection';
import { buildEmptyYear } from '@/lib/ui-logic';

const years = [2027, 2026, 2025];
const realFetch = globalThis.fetch;

/** Answers for the contributions route: nothing in any year but 2026, which has one busy day. */
const answerContributions = async (input: RequestInfo | URL) => {
  const year = Number(String(input).split('year=')[1]);
  const activities = buildEmptyYear(year);
  if (year === 2026) activities[0] = { ...activities[0], count: 7, level: 3 };
  return { ok: true, json: async () => ({ activities }) } as Response;
};

describe('ContributionsSection', () => {
  beforeAll(() => {
    // jsdom has no ResizeObserver; the calendar's scroll edges need one.
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });

  beforeEach(() => {
    globalThis.fetch = jest.fn(answerContributions);
  });

  afterEach(() => {
    jest.useRealTimers();
    globalThis.fetch = realFetch;
  });

  it('GIVEN three years, WHEN the section loads, THEN it offers all three and opens on the newest', async () => {
    render(<ContributionsSection years={years} />);
    await screen.findByRole('img', { name: '0 contributions in 2027' });

    const pills = screen.getAllByRole('button', { name: /^\d{4}$/ });
    expect(pills.map((pill) => pill.textContent)).toEqual([
      '2027',
      '2026',
      '2025',
    ]);
    expect(
      screen.getByRole('button', { name: '2027', pressed: true })
    ).toBeVisible();
  });

  it('GIVEN a year with no contributions, WHEN it loads, THEN the figure is 0 over a whole year of days', async () => {
    const { container } = render(<ContributionsSection years={years} />);
    await screen.findByRole('img', { name: '0 contributions in 2027' });

    expect(screen.getByText('0')).toBeVisible();
    expect(container.querySelectorAll('[data-date]')).toHaveLength(365);
  });

  it('GIVEN the newest year is showing, WHEN an earlier year is pressed, THEN that year replaces it', async () => {
    render(<ContributionsSection years={years} />);
    await screen.findByRole('img', { name: '0 contributions in 2027' });

    fireEvent.click(screen.getByRole('button', { name: '2026' }));

    expect(
      await screen.findByRole('img', { name: '7 contributions in 2026' })
    ).toBeVisible();
  });

  it('GIVEN New Year’s Day, WHEN hovering the day after, THEN it is still to come', async () => {
    jest
      .useFakeTimers({ advanceTimers: true })
      .setSystemTime(new Date('2027-01-01T12:00:00Z'));
    const { container } = render(<ContributionsSection years={years} />);
    await screen.findByRole('img', { name: '0 contributions in 2027' });

    fireEvent.mouseOver(container.querySelector('[data-date="2027-01-02"]')!);

    expect(screen.getByText('Still to come')).toBeVisible();
    expect(screen.queryByText('No contributions')).not.toBeInTheDocument();
  });
});
