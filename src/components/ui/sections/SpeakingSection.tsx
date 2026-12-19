import { ExternalLink } from 'lucide-react';
import { Section } from '@/components';
import { TalkCard } from '@/components/ui/cards';
import { SESSIONIZE_URL, talks } from '@/data';
import { en } from '@/language';

/** Talks given, one card each, linking out to the Sessionize profile. */
export function SpeakingSection() {
  const now = new Date();

  return (
    <Section
      anchor="speaking"
      title={en.sectionHeaders.speaking}
      rightChildren={
        <a
          href={SESSIONIZE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mono-link mono-link-accent"
        >
          {en.speakingSection.sessionizeLink}
          <ExternalLink aria-hidden className="size-3.5 shrink-0" />
        </a>
      }
    >
      <div className="flex w-full flex-col gap-4 md:gap-5">
        {talks.map((talk) => (
          <TalkCard key={talk.id} talk={talk} now={now} />
        ))}
      </div>
    </Section>
  );
}
