import Link from 'next/link';
import { en } from '@/language';
import { SESSIONIZE_URL } from '@/data';
import { BodyText, SubHeading } from '@/components/text';
import { CopyEmailButton, TertiaryButton } from '@/components/ui';
import { Download } from 'lucide-react';

/** Site footer: closing pitch and contact actions, with secondary navigation alongside. */
export function Footer() {
  return (
    <footer className="footer scroll-mt-header" id="contact">
      <div className="footer-container">
        <div className="footer-primary">
          <div className="footer-pitch">
            <SubHeading as="h2" className="footer-heading">
              {en.footerSection.heading}
            </SubHeading>
            <BodyText className="footer-copy">
              {en.footerSection.supportingText}
            </BodyText>

            <div className="footer-actions">
              <div className="footer-email">
                <CopyEmailButton className="footer-action" />
              </div>
              <TertiaryButton
                hyperlink="/documents/CV.pdf"
                target="_blank"
                className="footer-action btn-outline"
                icon={<Download aria-hidden className="size-4" />}
              >
                {en.footerSection.downloadCVLabel}
              </TertiaryButton>
            </div>
          </div>

          <nav
            className="footer-social-links"
            aria-label={en.footerSection.socialLinksAriaLabel}
          >
            <a
              href="https://www.linkedin.com/in/zahed-heidari-56602b183/"
              target="_blank"
              rel="noopener noreferrer"
              className="mono-link"
            >
              {en.footerSection.linkedInLabel}
            </a>
            <a
              href="https://github.com/zahedh"
              target="_blank"
              rel="noopener noreferrer"
              className="mono-link"
            >
              {en.footerSection.gitHubLabel}
            </a>
            <a
              href={SESSIONIZE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-link"
            >
              {en.footerSection.sessionizeLabel}
            </a>
          </nav>
        </div>

        <div className="footer-meta">
          <span>
            {en.footerSection.copyrightText.replace(
              '{{year}}',
              String(new Date().getFullYear())
            )}
          </span>
          <Link href="/privacy" className="link-accent">
            {en.footerSection.privacyLinkLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}
