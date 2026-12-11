import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DetailModal, ModalState } from './components/DetailModal';
import { EducationCertificationsSection } from './components/EducationCertificationsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { SkillsSection } from './components/SkillsSection';
import { NAV_LINKS } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState<string>('about');
  const [modalState, setModalState] = useState<ModalState>({ type: 'closed' });

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('portfolio-theme', nextDark ? 'dark' : 'light');
    } catch {
      // Storage unavailable
    }
  };

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased">
      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
      />

      <main id="top">
        <HeroSection onOpenCvModal={() => setModalState({ type: 'cv' })} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection
          onSelectProject={(project) =>
            setModalState({ type: 'project', project })
          }
        />
        <PublicationsSection
          onSelectPublication={(publication) =>
            setModalState({ type: 'publication', publication })
          }
        />
        <EducationCertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      <DetailModal
        modalState={modalState}
        onClose={() => setModalState({ type: 'closed' })}
      />
    </div>
  );
}
