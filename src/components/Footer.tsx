import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_OWNER } from '../data/portfolioData';

export function Footer() {
  const footerLinks = NAV_LINKS.filter((item) => item.href !== '#education');

  return (
    <footer className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-t border-light-outline-variant dark:border-dark-outline-variant py-12">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            {PORTFOLIO_OWNER.name}
          </p>
          <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {PORTFOLIO_OWNER.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-gutter-md"
        >
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href={PORTFOLIO_OWNER.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-md border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_OWNER.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-md border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PORTFOLIO_OWNER.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-md border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg mt-gutter-lg pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant">
        <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          © 2026 {PORTFOLIO_OWNER.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
