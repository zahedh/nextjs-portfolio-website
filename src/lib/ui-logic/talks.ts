import { toMonthIndex } from '@/lib/date';
import { Talk, TalkVenue } from '@/types/talk';

/**
 * Whether a venue is still ahead. Dates are month-only, so the talk's own
 * month counts as upcoming: claiming a talk too early is worse than too late.
 */
export function isVenueUpcoming(date: string, now: Date = new Date()): boolean {
  const venueMonth = toMonthIndex(date, now);
  const currentMonth = now.getFullYear() * 12 + now.getMonth();
  return venueMonth !== null && venueMonth >= currentMonth;
}

/**
 * The video ID in a YouTube watch, short or embed link, or `null` for any
 * other URL, so a recording hosted elsewhere stays a plain link.
 */
export function youTubeId(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, '');
  const id =
    host === 'youtu.be'
      ? parsed.pathname.slice(1)
      : host === 'youtube.com'
        ? (parsed.searchParams.get('v') ??
          parsed.pathname.match(/^\/embed\/([^/]+)/)?.[1])
        : null;

  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

/** The recording a talk card embeds: the latest venue with a YouTube one. */
export function featuredRecording(
  talk: Talk
): { videoId: string; venue: TalkVenue } | null {
  for (const venue of [...talk.venues].reverse()) {
    const videoId = venue.recordingUrl && youTubeId(venue.recordingUrl);
    if (videoId) return { videoId, venue };
  }
  return null;
}
