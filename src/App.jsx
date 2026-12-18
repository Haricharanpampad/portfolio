import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import TimelineSection from './components/TimelineSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import { profile } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark';
    }
    return 'dark';
  });
  const [activeSection, setActiveSection] = useState('projects');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ['projects', 'skills', 'timeline', 'certifications', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast(`Copied ${profile.email} to clipboard`);
    } catch {
      showToast(`Email: ${profile.email}`);
    }
  }, [showToast]);

  const handleToggleSkill = useCallback((skill) => {
    setSelectedSkill((prev) => {
      const next = prev?.name === skill.name ? null : skill;
      if (next) {
        setActiveCategory('All');
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return next;
    });
  }, []);

  const handleSelectProjectFromPalette = useCallback((project) => {
    setActiveCategory('All');
    setSelectedProject(project);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#0B0F19] dark:text-slate-100">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main>
          <Hero onCopyEmail={handleCopyEmail} />
          <ProjectsSection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            selectedSkill={selectedSkill}
            onClearSkill={() => setSelectedSkill(null)}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <SkillsSection selectedSkill={selectedSkill} onToggleSkill={handleToggleSkill} />
          <TimelineSection />
          <CertificationsSection />
          <ContactSection onCopyEmail={handleCopyEmail} />
        </main>

        <footer className="border-t border-slate-200/80 py-8 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
            <span className="font-mono">
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span className="font-mono text-[11px]">
              Press <kbd className="rounded border border-slate-300 px-1.5 py-0.5 dark:border-slate-700">Ctrl K</kbd> to quick-search
            </span>
          </div>
        </footer>

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={handleSelectProjectFromPalette}
          onCopyEmail={handleCopyEmail}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />

        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-white px-4 py-2.5 text-xs font-medium text-slate-900 shadow-lg dark:bg-[#111827] dark:text-slate-100"
              role="status"
              aria-live="polite"
            >
              <Check className="h-4 w-4 text-emerald-500" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
