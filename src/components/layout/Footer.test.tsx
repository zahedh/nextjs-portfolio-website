import { render, screen } from '@testing-library/react';
import { Footer } from '@/components/layout/Footer';

describe('Footer', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('GIVEN a server running since last year, WHEN the footer renders after midnight, THEN it shows the new year', () => {
    jest.useFakeTimers().setSystemTime(new Date(2026, 11, 31, 23, 59, 59));
    const { rerender } = render(<Footer />);
    expect(screen.getByText('© 2026 Zahed Heidari')).toBeVisible();

    jest.setSystemTime(new Date(2027, 0, 1));
    rerender(<Footer />);

    expect(screen.getByText('© 2027 Zahed Heidari')).toBeVisible();
  });
});
