import { fireEvent, render, screen } from '@testing-library/react';
import { ContributionsCalendar } from '@/components/ui/sections/ContributionsCalendar';
import { buildEmptyYear } from '@/lib/ui-logic';

const TOOLTIP_WIDTH = 132;
const TOOLTIP_HEIGHT = 56;
const VIEWPORT_WIDTH = 960;

/** jsdom lays nothing out, so each test says where its day sits on screen. */
function hoverDay(
  container: HTMLElement,
  date: string,
  position: { left: number; top: number }
) {
  const day = container.querySelector(`[data-date="${date}"]`) as HTMLElement;
  day.getBoundingClientRect = () =>
    new DOMRect(position.left, position.top, 16, 16);
  fireEvent.mouseOver(day);
}

/** The fixed element that places the tooltip showing this date. */
function tooltipFor(dateText: string): HTMLElement {
  return screen.getByText(dateText).closest('.fixed') as HTMLElement;
}

describe('ContributionsCalendar tooltip', () => {
  const realResizeObserver = globalThis.ResizeObserver;

  beforeEach(() => {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    jest
      .spyOn(HTMLElement.prototype, 'offsetWidth', 'get')
      .mockReturnValue(TOOLTIP_WIDTH);
    jest
      .spyOn(HTMLElement.prototype, 'offsetHeight', 'get')
      .mockReturnValue(TOOLTIP_HEIGHT);
    jest
      .spyOn(document.documentElement, 'clientWidth', 'get')
      .mockReturnValue(VIEWPORT_WIDTH);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    globalThis.ResizeObserver = realResizeObserver;
  });

  it('GIVEN 1 January at the left edge, WHEN hovered, THEN its tooltip starts 8px inside the screen', () => {
    const { container } = render(
      <ContributionsCalendar activities={buildEmptyYear(2027)} summary="2027" />
    );

    hoverDay(container, '2027-01-01', { left: 22, top: 500 });

    expect(tooltipFor('Fri, 1 Jan 2027').style.left).toBe('74px');
  });

  it('GIVEN a day with room on both sides, WHEN hovered, THEN its tooltip is centred on it', () => {
    const { container } = render(
      <ContributionsCalendar activities={buildEmptyYear(2027)} summary="2027" />
    );

    hoverDay(container, '2027-06-01', { left: 492, top: 500 });

    expect(tooltipFor('Tue, 1 Jun 2027').style.left).toBe('500px');
  });
});
