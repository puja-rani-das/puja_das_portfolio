import { BookOpen, Briefcase, Cpu, GraduationCap } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';

const iconMap = {
  briefcase: Briefcase,
  'graduation-cap': GraduationCap,
  'book-open': BookOpen,
  cpu: Cpu,
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            About Me
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            I hold a B.Sc. in Computer Science and Engineering from United International
            University (UIU), Dhaka, Bangladesh, where I developed a strong foundation in
            algorithms, software engineering, and empirical research—graduating with a
            4.00/4.00 thesis grade.
          </p>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Currently, I work as an Executive – Ad Operations at SEBPO, supporting the US
            Data Analytics team in project-based operations, data management, data
            validation, and client coordination. Alongside my industry role, I am deeply
            interested in Data Analytics, Machine Learning, and Artificial Intelligence,
            with peer-reviewed academic publications spanning imbalanced data classification,
            agricultural price forecasting, and deep learning for multimodal emotion
            recognition.
          </p>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            I am motivated to continue growing at the intersection of applied data
            analytics, software development, and scholarly research—collaborating with
            engineering teams, research supervisors, and academic institutions.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {ABOUT_HIGHLIGHTS.map((item) => {
            const Icon = iconMap[item.icon];
            const accentClass =
              item.accent === 'primary'
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-secondary dark:text-dark-secondary';

            return (
              <div
                key={item.id}
                className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs"
              >
                <Icon className={`w-5 h-5 ${accentClass}`} aria-hidden="true" />
                <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.label}
                </span>
                <p className="font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums text-balance">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
