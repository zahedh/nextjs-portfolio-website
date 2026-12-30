'use client';

import { useCallback, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { en } from '@/language';
import { ThemeSwitch } from '@/components/ui/buttons';
import { useActiveSection } from '@/hooks/useActiveSection';
import { getNavSections } from '@/lib/ui-logic';
import { MobileMenu } from './MobileMenu';

/**
 * Props for {@link Navbar}.
 *
 * - `hasCaseStudies` - whether the menu links to Case Studies. Passed down
 *   because only the server knows which studies this build may show.
 */
interface NavbarProps {
  hasCaseStudies: boolean;
}

/** Top navigation bar for the site's sections. Accepts {@link NavbarProps}. */
export function Navbar({ hasCaseStudies }: NavbarProps) {
  const sections = getNavSections(hasCaseStudies);
  const sectionIds = useMemo(() => sections.map(({ id }) => id), [sections]);
  const pathname = usePathname();
  const isHome = pathname === '/';
  // Before the first section reaches the line the reader is in the hero.
  const [active, pinSection] = useActiveSection(sectionIds, isHome);
  const currentSection = isHome ? (active ?? 'home') : null;
  const links = sections.map(({ id, label }) => ({
    id,
    label,
    href: id === 'home' ? '/' : isHome ? `#${id}` : `/#${id}`,
  }));

  // Every nav link snaps to its section rather than scrolling there: the phone
  // sheet fades over the jump, and on desktop the section's entrance carries it.
  const scrollToSection = useCallback(
    (id: string) => {
      if (id === 'home') window.scrollTo({ top: 0, behavior: 'instant' });
      else document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      pinSection(id);
    },
    [pinSection]
  );

  const handleNavClick = (
    mouseEvent: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (!isHome) return;
    mouseEvent.preventDefault();
    scrollToSection(id);
  };

  return (
    <nav className="h-header flex items-center justify-between">
      <Link
        href="/"
        onClick={(mouseEvent) => handleNavClick(mouseEvent, 'home')}
        className="nav-mark"
        aria-label={en.home}
      >
        {en.initials}
      </Link>

      <div className="hidden items-center gap-[26px] md:flex">
        <ul className="nav-links">
          {links.map(({ id, label, href }) => (
            <li key={id}>
              <Link
                href={href}
                className="nav-link"
                aria-current={currentSection === id ? 'location' : undefined}
                onClick={(mouseEvent) => handleNavClick(mouseEvent, id)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ThemeSwitch />
      </div>

      <MobileMenu
        links={links}
        activeSection={currentSection}
        onNavigate={isHome ? scrollToSection : undefined}
      />
    </nav>
  );
}
