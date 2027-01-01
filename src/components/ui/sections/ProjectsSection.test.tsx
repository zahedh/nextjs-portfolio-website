import { fireEvent, render, screen } from '@testing-library/react';
import { ProjectPageStack } from '@/components/ui/cards/ProjectStep';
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

/** The grid's entrance is CSS behind this class, which jsdom cannot play. */
function settlingGrid(container: HTMLElement): Element | null {
  return container.querySelector('.projects-grid-settle');
}

describe('ProjectsSection', () => {
  it('GIVEN a project page was open, WHEN the reader goes back, THEN the cards do not play their entrance', () => {
    const { container, rerender } = render(
      <ProjectPageStack>A project</ProjectPageStack>
    );

    rerender(<ProjectsSection />);

    expect(screen.getAllByRole('link').length).toBeGreaterThan(0);
    expect(settlingGrid(container)).toBeNull();
  });

  it('GIVEN the projects section, WHEN a filter is pressed, THEN the new set plays its entrance', () => {
    const { container } = render(<ProjectsSection />);

    fireEvent.click(screen.getByRole('button', { name: 'Web' }));

    expect(settlingGrid(container)).not.toBeNull();
  });
});
