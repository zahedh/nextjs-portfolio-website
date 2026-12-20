import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { AboutPhotoCarousel } from '@/components/ui/sections/AboutPhotoCarousel';
import { aboutPhotos } from '@/data/about';

const [portrait, audiencePhoto] = aboutPhotos;
const secondPhoto = {
  ...audiencePhoto,
  image: { ...audiencePhoto.image, src: '/audience.jpg' },
};

it('GIVEN one photo, WHEN the About visual renders, THEN it shows the portrait with only the expand control', () => {
  render(<AboutPhotoCarousel photos={[portrait]} />);

  expect(screen.getByRole('img', { name: portrait.alt })).toBeVisible();
  expect(
    screen.getAllByRole('button').map((button) => button.ariaLabel)
  ).toEqual(['View photo full screen']);
  expect(
    screen.getByRole('group', { name: 'About photos' })
  ).not.toHaveAttribute('tabindex');
});

it('GIVEN two photos, WHEN choosing a thumbnail, THEN it shows that photo and announces the selection', () => {
  render(<AboutPhotoCarousel photos={[portrait, secondPhoto]} />);

  const thumbnail = screen.getByRole('button', {
    name: /show zahed speaking/i,
  });
  fireEvent.click(thumbnail);

  expect(thumbnail).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('img', { name: secondPhoto.alt })).toBeVisible();
  expect(screen.getByRole('status')).toHaveTextContent('Photo 2 of 2');
});

it('GIVEN the final photo is selected, WHEN pressing either arrow key, THEN it stays at the end or goes back', () => {
  render(<AboutPhotoCarousel photos={[portrait, secondPhoto]} />);

  const frame = screen.getByRole('group', { name: 'About photos' });
  fireEvent.keyDown(frame, { key: 'ArrowRight' });
  fireEvent.keyDown(frame, { key: 'ArrowRight' });
  expect(screen.getByRole('status')).toHaveTextContent('Photo 2 of 2');

  fireEvent.keyDown(frame, { key: 'ArrowLeft' });
  expect(screen.getByRole('img', { name: portrait.alt })).toBeVisible();
});

describe('rotation', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const waitOnePhoto = () => act(() => jest.advanceTimersByTime(4000));
  const shownPhoto = () => screen.getByRole('status').textContent;

  it('GIVEN two photos, WHEN a pointer rests on them, THEN rotation holds until it leaves and wraps to the start', () => {
    const { container } = render(
      <AboutPhotoCarousel photos={[portrait, secondPhoto]} />
    );
    const carousel = container.firstElementChild as HTMLElement;

    waitOnePhoto();
    expect(shownPhoto()).toContain('Photo 2 of 2');

    fireEvent.pointerEnter(carousel);
    waitOnePhoto();
    expect(shownPhoto()).toContain('Photo 2 of 2');

    fireEvent.pointerLeave(carousel);
    waitOnePhoto();
    expect(shownPhoto()).toContain('Photo 1 of 2');
  });

  it('GIVEN a rotating carousel, WHEN paused and then played, THEN it stops and resumes', () => {
    render(<AboutPhotoCarousel photos={[portrait, secondPhoto]} />);

    fireEvent.click(screen.getByRole('button', { name: 'Pause slideshow' }));
    waitOnePhoto();
    expect(shownPhoto()).toContain('Photo 1 of 2');

    fireEvent.click(screen.getByRole('button', { name: 'Play slideshow' }));
    waitOnePhoto();
    expect(shownPhoto()).toContain('Photo 2 of 2');
  });

  it('GIVEN a rotating carousel, WHEN a thumbnail is chosen, THEN that photo gets a full turn before rotation continues', () => {
    render(<AboutPhotoCarousel photos={[portrait, secondPhoto]} />);
    act(() => jest.advanceTimersByTime(3000));

    fireEvent.click(
      screen.getByRole('button', { name: /show zahed speaking/i })
    );
    // The original turn would have ended a second after the click.
    act(() => jest.advanceTimersByTime(3000));
    expect(shownPhoto()).toContain('Photo 2 of 2');

    act(() => jest.advanceTimersByTime(1000));
    expect(shownPhoto()).toContain('Photo 1 of 2');
  });
});

it('GIVEN the portrait, WHEN expanded and closed, THEN a full-screen view opens and closes', () => {
  // jsdom has no modal dialog support.
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.open = false;
    this.dispatchEvent(new Event('close'));
  };

  render(<AboutPhotoCarousel photos={[portrait]} />);

  fireEvent.click(
    screen.getByRole('button', { name: 'View photo full screen' })
  );
  const dialog = screen.getByRole('dialog', { name: portrait.alt });
  expect(within(dialog).getByRole('img', { name: portrait.alt })).toBeVisible();

  fireEvent.click(within(dialog).getByRole('button', { name: 'Close photo' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
