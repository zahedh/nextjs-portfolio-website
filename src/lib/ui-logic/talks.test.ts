import { featuredRecording, isVenueUpcoming, youTubeId } from './talks';
import { existsSync } from 'fs';
import { join } from 'path';
import { talks } from '@/data';
import { Talk } from '@/types/talk';

const now = new Date(2026, 11, 19);

describe('isVenueUpcoming', () => {
  it('GIVEN a venue in an earlier month WHEN checked THEN it is not upcoming', () => {
    expect(isVenueUpcoming('Nov 2026', now)).toBe(false);
  });

  it('GIVEN a venue in the current month WHEN checked THEN it is upcoming', () => {
    expect(isVenueUpcoming('Dec 2026', now)).toBe(true);
  });

  it('GIVEN a venue in a later year WHEN checked THEN it is upcoming', () => {
    expect(isVenueUpcoming('Mar 2027', now)).toBe(true);
  });

  it('GIVEN a date that does not parse WHEN checked THEN it is not upcoming', () => {
    expect(isVenueUpcoming('Spring', now)).toBe(false);
  });
});

describe('youTubeId', () => {
  it.each([
    'https://www.youtube.com/watch?v=noNpYEpgb5g',
    'https://youtu.be/noNpYEpgb5g',
    'https://www.youtube.com/embed/noNpYEpgb5g',
  ])('GIVEN %s WHEN parsed THEN it yields the video ID', (url) => {
    expect(youTubeId(url)).toBe('noNpYEpgb5g');
  });

  it.each(['https://vimeo.com/12345', 'not a url', 'https://youtu.be/short'])(
    'GIVEN %s WHEN parsed THEN it yields null',
    (url) => {
      expect(youTubeId(url)).toBeNull();
    }
  );
});

describe('featuredRecording', () => {
  const talk: Talk = {
    id: 'talk',
    title: 'A Talk',
    subtitle: '',
    summary: '',
    venues: [
      {
        event: 'First',
        city: 'Leeds',
        date: 'Jan 2026',
        recordingUrl: 'https://youtu.be/aaaaaaaaaaa',
      },
      {
        event: 'Second',
        city: 'York',
        date: 'Feb 2026',
        recordingUrl: 'https://youtu.be/bbbbbbbbbbb',
      },
      {
        event: 'Third',
        city: 'Hull',
        date: 'Mar 2026',
        recordingUrl: 'https://vimeo.com/1',
      },
    ],
  };

  it('GIVEN several recordings WHEN featured THEN the latest YouTube one wins', () => {
    expect(featuredRecording(talk)).toEqual({
      videoId: 'bbbbbbbbbbb',
      venue: talk.venues[1],
    });
  });

  it('GIVEN no YouTube recording WHEN featured THEN there is none', () => {
    expect(featuredRecording({ ...talk, venues: [talk.venues[2]] })).toBeNull();
  });

  it('GIVEN the talks data WHEN a recording is featured THEN its poster is in public', () => {
    for (const talk of talks) {
      const recording = featuredRecording(talk);
      if (!recording) continue;
      const poster = join(
        process.cwd(),
        'public/images/talks',
        `${recording.videoId}.jpg`
      );
      expect(existsSync(poster)).toBe(true);
    }
  });
});
