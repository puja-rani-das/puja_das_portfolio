import { useState } from 'react';
import {
  ArrowDownRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCvModal: () => void;
}

export function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden bg-light-surface dark:bg-dark-surface py-12 md:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
            <MapPin
              className="w-3.5 h-3.5 text-light-secondary dark:text-dark-secondary shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {PORTFOLIO_OWNER.locationTag}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.5px] md:text-[48px] md:leading-[56px] md:tracking-[-0.75px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              {PORTFOLIO_OWNER.name}
            </h1>

            <p className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary dark:text-dark-primary text-balance">
              {PORTFOLIO_OWNER.headlineRole}
            </p>
          </div>

          <p className="font-body text-[15px] leading-[24px] md:text-[18px] md:leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {PORTFOLIO_OWNER.heroBio}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-sm font-semibold hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download CV</span>
            </button>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary font-label text-sm font-semibold hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary whitespace-nowrap shrink-0"
            >
              <span>View My Projects</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href={PORTFOLIO_OWNER.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-xs font-medium whitespace-nowrap"
            >
              <Linkedin
                className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <span>{PORTFOLIO_OWNER.linkedinHandle}</span>
            </a>

            <a
              href={PORTFOLIO_OWNER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-xs font-medium whitespace-nowrap"
            >
              <Github
                className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <span>{PORTFOLIO_OWNER.githubHandle}</span>
            </a>

            <a
              href="#publications"
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-state-change font-label text-xs font-medium whitespace-nowrap"
            >
              <GraduationCap
                className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0"
                aria-hidden="true"
              />
              <span>Google Scholar</span>
            </a>

            <a
              href={`mailto:${PORTFOLIO_OWNER.email}`}
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-xs font-medium whitespace-nowrap"
            >
              <Mail
                className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <span>{PORTFOLIO_OWNER.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 p-1.5 rounded-xl bg-gradient-to-br from-light-primary via-light-secondary to-light-primary-container dark:from-dark-primary dark:via-dark-secondary dark:to-dark-primary-container shadow-md">
            {!imgError ? (
              <img
                src={PORTFOLIO_OWNER.portraitUrl}
                alt={`Portrait of ${PORTFOLIO_OWNER.name}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-[50%_62%] rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container"
              />
            ) : (
              <div className="w-full h-full rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-light-primary to-light-secondary dark:from-dark-primary dark:to-dark-secondary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-headline text-3xl font-bold">
                  {PORTFOLIO_OWNER.initial}
                </div>
                <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {PORTFOLIO_OWNER.name}
                </p>
                <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Data Analytics &amp; ML Researcher
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
