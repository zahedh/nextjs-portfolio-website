import { fireEvent, render, screen } from '@testing-library/react';
import { AboutPhotoCarousel } from '@/components/ui/sections/AboutPhotoCarousel';
import { aboutPhotos } from '@/data/about';

const [portrait] = aboutPhotos;

it('GIVEN one photo, WHEN the About visual renders, THEN it shows the portrait without navigation', () => {
  render(<AboutPhotoCarousel photos={[portrait]} />);

  expect(screen.getByRole('img', { name: portrait.alt })).toBeVisible();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('GIVEN two photos, WHEN navigating in either direction, THEN it wraps and announces the current photo', () => {
  const talkPhoto = {
    image: portrait.image,
    alt: 'Zahed speaking at a meetup',
    caption: 'Macclesfield, April 2026',
  };

  render(<AboutPhotoCarousel photos={[portrait, talkPhoto]} />);

  fireEvent.click(screen.getByRole('button', { name: 'Previous photo' }));
  expect(screen.getByRole('img', { name: talkPhoto.alt })).toBeVisible();
  expect(
    screen.queryByRole('img', { name: portrait.alt })
  ).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Photo 2 of 2');
  expect(screen.getByText(talkPhoto.caption)).toBeVisible();

  fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
  expect(screen.getByRole('img', { name: portrait.alt })).toBeVisible();
  expect(screen.getByRole('status')).toHaveTextContent('Photo 1 of 2');
});
