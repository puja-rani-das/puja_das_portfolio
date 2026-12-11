import { ChevronRight, FileText } from 'lucide-react';
import { PUBLICATIONS_LIST, PublicationItem } from '../data/portfolioData';

interface PublicationsSectionProps {
  onSelectPublication: (pub: PublicationItem) => void;
}

export function PublicationsSection({
  onSelectPublication,
}: PublicationsSectionProps) {
  return (
    <section
      id="publications"
      className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Research Publications
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Peer-reviewed conference papers in machine learning, agriculture analytics,
            and deep learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PUBLICATIONS_LIST.map((pub) => (
            <article
              key={pub.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="self-start px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-xs font-medium text-light-secondary dark:text-dark-secondary tabular-nums whitespace-nowrap">
                  {pub.venue}
                </span>
                <h3 className="font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {pub.title}
                </h3>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                <div className="flex items-center gap-gutter-xs text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-xs font-medium">
                  <FileText
                    className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{pub.typeLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPublication(pub)}
                  className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-primary dark:text-dark-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Abstract</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
