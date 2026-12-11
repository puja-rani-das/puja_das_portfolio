import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Printer,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PORTFOLIO_OWNER,
  PROJECTS_LIST,
  PUBLICATIONS_LIST,
  ProjectItem,
  PublicationItem,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export type ModalState =
  | { type: 'closed' }
  | { type: 'project'; project: ProjectItem }
  | { type: 'publication'; publication: PublicationItem }
  | { type: 'cv' };

interface DetailModalProps {
  modalState: ModalState;
  onClose: () => void;
}

export function DetailModal({ modalState, onClose }: DetailModalProps) {
  const [copiedBibtex, setCopiedBibtex] = useState(false);

  useEffect(() => {
    if (modalState.type === 'closed') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalState.type, onClose]);

  useEffect(() => {
    setCopiedBibtex(false);
  }, [modalState]);

  if (modalState.type === 'closed') {
    return null;
  }

  const handleCopyBibtex = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBibtex(true);
      setTimeout(() => setCopiedBibtex(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadTextCv = () => {
    const lines = [
      `${PORTFOLIO_OWNER.name}`,
      `${PORTFOLIO_OWNER.headlineRole}`,
      `Location: ${PORTFOLIO_OWNER.location} | Email: ${PORTFOLIO_OWNER.email}`,
      `LinkedIn: ${PORTFOLIO_OWNER.linkedinUrl} | GitHub: ${PORTFOLIO_OWNER.githubUrl}`,
      '',
      'PROFILE SUMMARY',
      PORTFOLIO_OWNER.heroBio,
      '',
      'PROFESSIONAL EXPERIENCE',
      ...EXPERIENCE_LIST.flatMap((exp) => [
        `${exp.role} — ${exp.company} (${exp.period})`,
        ...exp.bullets.map((b) => `  • ${b}`),
      ]),
      '',
      'EDUCATION',
      ...EDUCATION_LIST.map(
        (edu) =>
          `${edu.degree} — ${edu.institution}${
            edu.period ? ` (${edu.period})` : ''
          } | ${edu.metrics.map((m) => m.label).join(', ')}`
      ),
      '',
      'RESEARCH PUBLICATIONS',
      ...PUBLICATIONS_LIST.map((pub) => `[${pub.venue}] ${pub.title}`),
      '',
      'SELECTED PROJECTS',
      ...PROJECTS_LIST.map((proj) => `${proj.title} (${proj.category}): ${proj.summary}`),
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map(
        (cat) => `${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`
      ),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS_LIST.map((cert) => `${cert.title} — ${cert.issuer}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Puja_Rani_Das_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-on-surface/50 dark:bg-dark-surface-container-lowest/80 backdrop-blur-[2px] flex items-center justify-center p-gutter-md overflow-y-auto"
    >
      <div
        className={`w-full ${
          modalState.type === 'cv' ? 'max-w-2xl' : 'max-w-lg'
        } rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg shadow-lg flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto`}
      >
        {modalState.type === 'project' && (
          <>
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <p className="font-label text-xs font-medium text-light-secondary dark:text-dark-secondary">
                  {modalState.project.category}
                </p>
                <h3
                  id="modal-title"
                  className="font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  {modalState.project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 shrink-0 rounded-md flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {modalState.project.detailedOverview}
            </p>

            <ul className="flex flex-col gap-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {modalState.project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 mt-0.5 shrink-0 text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-gutter-xs">
              {modalState.project.modalTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <a
                href={modalState.project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-xs font-semibold text-light-primary dark:text-dark-primary hover:underline"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-lg py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </>
        )}

        {modalState.type === 'publication' && (
          <>
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-xs font-medium text-light-secondary dark:text-dark-secondary">
                  {modalState.publication.venue}
                </span>
                <h3
                  id="modal-title"
                  className="font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  {modalState.publication.title}
                </h3>
                <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {modalState.publication.authors} · {modalState.publication.typeLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 shrink-0 rounded-md flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <h4 className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                Abstract
              </h4>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {modalState.publication.abstract}
              </p>
            </div>

            <div className="flex flex-wrap gap-gutter-xs">
              {modalState.publication.keywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  {kw}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  BibTeX Citation
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyBibtex(modalState.publication.bibtex)}
                  className="inline-flex items-center gap-1 font-label text-xs font-medium text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
                >
                  {copiedBibtex ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy BibTeX</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant overflow-x-auto">
                {modalState.publication.bibtex}
              </pre>
            </div>

            <div className="flex justify-end pt-gutter-xs">
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-lg py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </>
        )}

        {modalState.type === 'cv' && (
          <>
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <h3
                  id="modal-title"
                  className="font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  Curriculum Vitae — {PORTFOLIO_OWNER.name}
                </h3>
                <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Print or save as PDF, or download a plain-text resume copy.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 shrink-0 rounded-md flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              id="cv-print-area"
              className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low flex flex-col gap-4 text-sm"
            >
              <div className="border-b border-light-outline-variant dark:border-dark-outline-variant pb-3">
                <h4 className="font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface">
                  {PORTFOLIO_OWNER.name}
                </h4>
                <p className="font-body text-xs font-medium text-light-primary dark:text-dark-primary">
                  {PORTFOLIO_OWNER.headlineRole}
                </p>
                <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  {PORTFOLIO_OWNER.location} · {PORTFOLIO_OWNER.email} · linkedin.com/in/
                  {PORTFOLIO_OWNER.linkedinHandle}
                </p>
              </div>

              <div>
                <h5 className="font-headline text-xs font-bold uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-1.5">
                  Experience
                </h5>
                {EXPERIENCE_LIST.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between font-semibold text-light-on-surface dark:text-dark-on-surface">
                      <span>
                        {exp.role} — {exp.company}
                      </span>
                      <span className="text-xs tabular-nums">{exp.period}</span>
                    </div>
                    <ul className="list-disc pl-4 mt-1 space-y-0.5 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h5 className="font-headline text-xs font-bold uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-1.5">
                  Education
                </h5>
                <div className="space-y-1.5 text-xs">
                  {EDUCATION_LIST.map((edu) => (
                    <div key={edu.id} className="flex justify-between gap-2">
                      <div>
                        <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {edu.degree}
                        </span>
                        <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {' '}
                          — {edu.institution}
                        </span>
                      </div>
                      <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums whitespace-nowrap">
                        {edu.metrics.map((m) => m.label).join(' · ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-headline text-xs font-bold uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-1.5">
                  Publications
                </h5>
                <ul className="list-disc pl-4 space-y-1 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {PUBLICATIONS_LIST.map((pub) => (
                    <li key={pub.id}>
                      <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                        [{pub.venue}]
                      </span>{' '}
                      {pub.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={handleDownloadTextCv}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-xs font-semibold hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download TXT</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-xs font-semibold hover:bg-light-primary-container dark:hover:bg-dark-primary-container cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
