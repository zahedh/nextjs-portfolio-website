import { fireEvent, render, screen } from '@testing-library/react';
import { ProjectPageStack } from '@/components/ui/cards/ProjectStep';
import { en } from '@/language';
import { ProjectsSection } from './ProjectsSection';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

beforeEach(() => {
  jest.useFakeTimers();
  window.history.replaceState(null, '', '/');
});

afterEach(() => jest.useRealTimers());

const press = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));

const cards = () => screen.getAllByRole('link');

/** The entrance is CSS behind this class, which jsdom cannot play. */
const settlingCards = () =>
  cards().filter((card) => card.classList.contains('project-card-settle'));

/** Opens a project page, then goes back to the section. */
function returnFromProject() {
  const { rerender } = render(<ProjectPageStack>A project</ProjectPageStack>);
  rerender(<ProjectsSection />);
}

describe('ProjectsSection', () => {
  it('GIVEN a first visit, WHEN the section renders, THEN no card settles in', () => {
    render(<ProjectsSection />);

    expect(settlingCards()).toHaveLength(0);
  });

  it('GIVEN the whole set was open, WHEN the reader goes back, THEN every card settles in', () => {
    window.history.replaceState(null, '', '/?all=1');

    returnFromProject();

    expect(cards().length).toBeGreaterThan(5);
    expect(settlingCards()).toEqual(cards());
  });

  it('GIVEN the whole set was open, WHEN the reader goes back, THEN each card follows the one before it', () => {
    window.history.replaceState(null, '', '/?all=1');

    returnFromProject();

    expect(
      cards().map((card) => card.style.getPropertyValue('--settle-index'))
    ).toEqual(cards().map((_, index) => String(index)));
  });

  it('GIVEN the projects section, WHEN a filter is pressed, THEN every card in the new set settles in', () => {
    render(<ProjectsSection />);

    press(en.projectFilters.web);

    expect(settlingCards()).toEqual(cards());
  });

  it('GIVEN a return to the closed set, WHEN see all is pressed, THEN the added rows do not settle in', () => {
    returnFromProject();
    const shownOnReturn = cards();

    press(en.projectCard.seeAllProjects);

    expect(cards().length).toBeGreaterThan(shownOnReturn.length);
    expect(settlingCards()).toEqual(shownOnReturn);
  });

  it('GIVEN a return to the open set, WHEN it is closed and opened again, THEN the added rows do not settle in', () => {
    window.history.replaceState(null, '', '/?all=1');
    returnFromProject();

    press(en.projectCard.showFewerProjects);
    press(en.projectCard.seeAllProjects);

    expect(settlingCards()).toHaveLength(5);
  });
});
