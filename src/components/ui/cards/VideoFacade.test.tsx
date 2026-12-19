import { fireEvent, render, screen } from '@testing-library/react';
import { VideoFacade } from '@/components/ui/cards/VideoFacade';

describe('VideoFacade', () => {
  it('GIVEN the poster WHEN played THEN the privacy-enhanced player replaces it, with focus', () => {
    render(
      <VideoFacade
        videoId="noNpYEpgb5g"
        title="Recording"
        playLabel="Play it"
      />
    );
    expect(screen.queryByTitle('Recording')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Play it' }));

    const player = screen.getByTitle('Recording');
    expect(player).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/noNpYEpgb5g?autoplay=1'
    );
    expect(player).toHaveFocus();
  });
});
