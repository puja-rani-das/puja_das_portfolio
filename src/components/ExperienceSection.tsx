import { Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Professional Experience
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Industry experience in data operations, quality assurance, and client
            coordination.
          </p>
        </div>

        <div className="relative pl-gutter-lg border-l-2 border-light-primary dark:border-dark-primary flex flex-col gap-gutter-lg">
          {EXPERIENCE_LIST.map((exp) => (
            <div key={exp.id} className="relative">
              <span className="absolute -left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-light-primary dark:bg-dark-primary ring-4 ring-light-surface dark:ring-dark-surface" />

              <article className="flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-sm">
                <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {exp.role}
                    </h3>
                    <p className="font-body text-base font-semibold text-light-secondary dark:text-dark-secondary">
                      {exp.company}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-gutter-xs self-start sm:self-center px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums whitespace-nowrap">
                    <Calendar
                      className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    />
                    {exp.period}
                  </span>
                </header>

                <ul className="flex flex-col gap-gutter-sm text-light-on-surface-variant dark:text-dark-on-surface-variant font-body text-[15px] leading-[24px]">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 mt-1 shrink-0 text-light-primary dark:text-dark-primary"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
