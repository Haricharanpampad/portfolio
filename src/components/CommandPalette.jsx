import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { profile, projects } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onCopyEmail,
  theme,
  onToggleTheme,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const commands = useMemo(() => {
    const sections = [
      { id: 'sec-projects', group: 'Navigate', label: 'Go to Projects', icon: Hash, target: 'projects' },
      { id: 'sec-skills', group: 'Navigate', label: 'Go to Skills & Tech Stack', icon: Hash, target: 'skills' },
      { id: 'sec-timeline', group: 'Navigate', label: 'Go to Experience & Education', icon: Hash, target: 'timeline' },
      { id: 'sec-certs', group: 'Navigate', label: 'Go to Certifications', icon: Hash, target: 'certifications' },
      { id: 'sec-contact', group: 'Navigate', label: 'Go to Contact', icon: Hash, target: 'contact' },
    ].map((item) => ({
      ...item,
      keywords: item.label.toLowerCase(),
      action: () => {
        document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const projectItems = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects',
      label: proj.title,
      subtitle: proj.techStack.slice(0, 4).join(' · '),
      icon: FolderGit2,
      keywords: `${proj.title} ${proj.techStack.join(' ')} ${proj.categories.join(' ')}`.toLowerCase(),
      action: () => {
        onSelectProject(proj);
        onClose();
      },
    }));

    const actions = [
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${profile.email})`,
        icon: Copy,
        keywords: `copy email mail contact ${profile.email}`.toLowerCase(),
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        icon: ExternalLink,
        keywords: 'github repositories code profile'.toLowerCase(),
        action: () => {
          window.open(profile.links.githubRepos, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        icon: ExternalLink,
        keywords: 'linkedin profile social'.toLowerCase(),
        action: () => {
          window.open(profile.links.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (.docx)',
        icon: Download,
        keywords: 'download resume cv'.toLowerCase(),
        action: () => {
          const link = document.createElement('a');
          link.href = profile.resumeUrl;
          link.download = profile.resumeFilename;
          link.click();
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        icon: theme === 'dark' ? Sun : Moon,
        keywords: 'theme dark light mode toggle'.toLowerCase(),
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const all = [...projectItems, ...sections, ...actions];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((item) => item.label.toLowerCase().includes(q) || item.keywords.includes(q));
  }, [query, onClose, onCopyEmail, onSelectProject, onToggleTheme, theme]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (commands.length ? (prev + 1) % commands.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (commands.length ? (prev - 1 + commands.length) % commands.length : 0));
      } else if (e.key === 'Enter' && commands[activeIndex]) {
        e.preventDefault();
        commands[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, commands, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#111827]"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, filter projects, copy email, open links..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-slate-100"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {commands.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching commands or projects found.
                </div>
              ) : (
                commands.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8]'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 opacity-80" />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{item.label}</div>
                          {item.subtitle && (
                            <div className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                              {item.subtitle}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="ml-3 flex shrink-0 items-center gap-2">
                        <span className="rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:text-slate-400">
                          {item.group}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-[#0B0F19]/60 dark:text-slate-400">
              <span>↑↓ Navigate · Enter Select</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
