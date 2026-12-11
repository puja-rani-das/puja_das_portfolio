import { useState } from 'react';
import { ChevronRight, Github, Layers } from 'lucide-react';
import { PROJECTS_LIST, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="projects"
      className="py-16 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Academic Projects
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Selected machine learning and full-stack web development projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PROJECTS_LIST.map((project) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="h-full flex flex-col justify-between rounded-lg overflow-hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change"
              >
                <div>
                  {!hasFailed ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-44 object-cover border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container"
                    />
                  ) : (
                    <div className="w-full h-44 border-b border-light-outline-variant dark:border-dark-outline-variant bg-gradient-to-br from-light-surface-container-high to-light-surface-container dark:from-dark-surface-container-high dark:to-dark-surface-container flex flex-col items-center justify-center gap-2 px-4 text-center">
                      <Layers
                        className="w-8 h-8 text-light-primary dark:text-dark-primary"
                        aria-hidden="true"
                      />
                      <span className="font-headline text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {project.title}
                      </span>
                    </div>
                  )}

                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <header className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {project.title}
                      </h3>
                      <p className="font-body text-[13px] leading-[20px] text-light-secondary dark:text-dark-secondary">
                        {project.category}
                      </p>
                    </header>

                    <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-gutter-xs">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-gutter-xs font-label text-sm font-semibold text-light-primary dark:text-dark-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary rounded-sm whitespace-nowrap cursor-pointer"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
