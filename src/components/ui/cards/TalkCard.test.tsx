import { render, screen } from '@testing-library/react';
import { en } from '@/language';
import { TalkCard } from '@/components/ui/cards/TalkCard';
import { Talk } from '@/types/talk';

const talk: Talk = {
  id: 'talk',
  title: 'A Talk',
  subtitle: 'Its subtitle',
  summary: 'What it argues.',
  venues: [
    {
      event: 'Past Conf',
      city: 'Leeds',
      date: 'Oct 2026',
      recordingUrl: 'https://example.com/recording',
    },
    { event: 'Future Conf', city: 'York', date: 'Mar 2027' },
  ],
};

const now = new Date(2026, 11, 19);

describe('TalkCard', () => {
  it('GIVEN a venue still ahead WHEN rendered THEN only that venue reads as upcoming', () => {
    render(<TalkCard talk={talk} now={now} />);

    const upcoming = screen.getAllByText(en.speakingSection.upcoming);
    expect(upcoming).toHaveLength(1);
    expect(upcoming[0].closest('li')).toHaveTextContent('Future Conf');
  });

  it('GIVEN a venue with a recording WHEN rendered THEN the link names its event', () => {
    render(<TalkCard talk={talk} now={now} />);

    expect(
      screen.getByRole('link', { name: 'Watch recording from Past Conf' })
    ).toHaveAttribute('href', 'https://example.com/recording');
  });

  it('GIVEN a venue whose recording is embedded WHEN rendered THEN it has no separate link', () => {
    const embedded: Talk = {
      ...talk,
      venues: [
        {
          event: 'Video Conf',
          city: 'Hull',
          date: 'Nov 2026',
          recordingUrl: 'https://youtu.be/noNpYEpgb5g',
        },
      ],
    };
    render(<TalkCard talk={embedded} now={now} />);

    expect(
      screen.queryByRole('link', { name: 'Watch recording from Video Conf' })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Play the recording from Video Conf' })
    ).toBeInTheDocument();
  });
});
