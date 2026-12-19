import { ExternalLink } from 'lucide-react';
import { en } from '@/language';
import { cn } from '@/lib/utils';
import { featuredRecording, isVenueUpcoming } from '@/lib/ui-logic';
import { Talk } from '@/types/talk';
import styles from './TalkCard.module.css';
import { VideoFacade } from './VideoFacade';

/**
 * Props for {@link TalkCard}.
 *
 * - `talk` - the talk and the venues it was given at.
 * - `now` - the date venues are judged upcoming against, read once by the
 *   server parent so every card agrees.
 */
interface TalkCardProps {
  talk: Talk;
  now: Date;
}

/**
 * A talk on the cover ramp, with its latest recording beside the summary from
 * lg and beneath it below, and its venues on a timeline beneath, oldest
 * first. Accepts {@link TalkCardProps}.
 */
export function TalkCard({ talk, now }: TalkCardProps) {
  const recording = featuredRecording(talk);

  return (
    <article className="bg-raised overflow-hidden rounded-lg">
      <div className="cover-ramp flex flex-col gap-5 px-5 py-6 md:px-8 md:pt-8 md:pb-7 lg:flex-row lg:items-start lg:gap-10">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-fg-strong text-heading md:text-heading-lg max-w-[20ch] font-extrabold tracking-tight">
            {talk.title}
          </h3>
          <p className="font-display text-fg-secondary text-lead md:text-title-sm mt-1.5 font-medium">
            {talk.subtitle}
          </p>
          <p className="text-fg-secondary text-body-sm md:text-body mt-4 max-w-[58ch]">
            {talk.summary}
          </p>
          {talk.details && (
            <p className="text-fg-secondary text-body mt-3 hidden max-w-[58ch] lg:block">
              {talk.details}
            </p>
          )}
        </div>

        {recording && (
          <figure className="flex w-full max-w-[30rem] flex-col gap-2 lg:shrink-0">
            <VideoFacade
              videoId={recording.videoId}
              title={en.speakingSection.recordingTitle
                .replace('{{title}}', talk.title)
                .replace('{{event}}', recording.venue.event)}
              playLabel={en.speakingSection.playRecordingAriaLabel.replace(
                '{{event}}',
                recording.venue.event
              )}
            />
            <figcaption className="text-caption text-fg-muted font-mono">
              {en.speakingSection.recordingCaption
                .replace('{{event}}', recording.venue.event)
                .replace('{{city}}', recording.venue.city)}
            </figcaption>
          </figure>
        )}
      </div>

      <ol className={cn(styles.track, 'px-5 pt-6 pb-7 md:px-8 md:pb-8')}>
        {talk.venues.map((venue) => {
          const upcoming = isVenueUpcoming(venue.date, now);

          return (
            <li
              key={`${venue.event}-${venue.date}`}
              className={cn(styles.stop, upcoming && styles.upcoming)}
            >
              <span aria-hidden className={styles.dot} />
              <span
                className={cn(
                  'text-caption font-mono',
                  upcoming ? 'text-fg-accent' : 'text-fg-muted'
                )}
              >
                {venue.date}
              </span>
              <span className="text-fg-strong text-body mt-0.5 font-medium">
                {venue.event}
              </span>
              <span className="text-fg-muted text-body-sm">{venue.city}</span>
              {/* The embedded recording already plays above. */}
              {venue.recordingUrl && venue !== recording?.venue && (
                <a
                  href={venue.recordingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={en.speakingSection.watchRecordingAriaLabel.replace(
                    '{{event}}',
                    venue.event
                  )}
                  className="mono-link mono-link-accent"
                >
                  {en.speakingSection.watchRecording}
                  <ExternalLink aria-hidden className="size-3.5 shrink-0" />
                </a>
              )}
              {upcoming && (
                <span className="text-fg-accent text-meta mt-1.5 font-mono font-medium">
                  {en.speakingSection.upcoming}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </article>
  );
}
