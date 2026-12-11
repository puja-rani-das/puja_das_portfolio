import { Award } from 'lucide-react';
import { CERTIFICATIONS_LIST, EDUCATION_LIST } from '../data/portfolioData';

export function EducationCertificationsSection() {
  return (
    <section
      id="education"
      className="py-16 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Education Vertical Timeline */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Education
          </h2>

          <div className="relative pl-gutter-lg border-l-2 border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-lg">
            {EDUCATION_LIST.map((edu) => {
              const dotColor =
                edu.dotTone === 'primary'
                  ? 'bg-light-primary dark:bg-dark-primary'
                  : edu.dotTone === 'secondary'
                    ? 'bg-light-secondary dark:bg-dark-secondary'
                    : 'bg-light-outline dark:bg-dark-outline';

              return (
                <div
                  key={edu.id}
                  className="relative p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-sm"
                >
                  <span
                    className={`absolute -left-[33px] top-6 w-3.5 h-3.5 rounded-full ${dotColor} ring-4 ring-light-surface dark:ring-dark-surface`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-xs mb-gutter-xs">
                    <h3 className="font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {edu.degree}
                    </h3>
                    {edu.period && (
                      <span className="font-label text-xs font-medium text-light-secondary dark:text-dark-secondary tabular-nums whitespace-nowrap">
                        {edu.period}
                      </span>
                    )}
                  </div>

                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant mb-gutter-sm">
                    {edu.institution}
                  </p>

                  <div className="flex flex-wrap gap-gutter-sm">
                    {edu.metrics.map((metric) => (
                      <span
                        key={metric.label}
                        className={`px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-xs font-medium tabular-nums whitespace-nowrap ${
                          metric.highlight
                            ? 'text-light-primary dark:text-dark-primary'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {metric.label}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div id="certifications" className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Certifications
          </h2>

          <div className="flex flex-col gap-gutter-md">
            {CERTIFICATIONS_LIST.map((cert) => {
              const iconColor =
                cert.accent === 'primary'
                  ? 'text-light-primary dark:text-dark-primary'
                  : 'text-light-secondary dark:text-dark-secondary';

              return (
                <article
                  key={cert.id}
                  className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex items-start gap-gutter-md"
                >
                  <div
                    className={`w-10 h-10 shrink-0 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high flex items-center justify-center ${iconColor}`}
                  >
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {cert.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {cert.issuer}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
