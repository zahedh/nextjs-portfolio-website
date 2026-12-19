import { fireEvent, render, screen } from '@testing-library/react';
import { AboutPhotoCarousel } from '@/components/ui/sections/AboutPhotoCarousel';
import { aboutPhotos } from '@/data/about';

const [portrait, audiencePhoto] = aboutPhotos;
const secondPhoto = {
  ...audiencePhoto,
  image: { ...audiencePhoto.image, src: '/audience.jpg' },
};

it('GIVEN one photo, WHEN the About visual renders, THEN it shows the portrait without navigation', () => {
  render(<AboutPhotoCarousel photos={[portrait]} />);

  expect(screen.getByRole('img', { name: portrait.alt })).toBeVisible();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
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
