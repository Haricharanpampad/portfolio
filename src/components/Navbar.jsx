import { useState } from 'react';
import { Download, Menu, Moon, Search, Sun, Terminal, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const navItems = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, theme, onToggleTheme, onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-[#0B0F19]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#0284C7] transition-colors group-hover:border-[#38BDF8] dark:text-[#38BDF8]">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm">
            haricharan<span className="text-[#0284C7] dark:text-[#38BDF8]">.dev</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:border-[#38BDF8]/50 hover:text-slate-900 sm:inline-flex dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400 dark:hover:text-slate-100"
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Quick Search</span>
            <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#38BDF8]/50 hover:text-[#0284C7] dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:text-[#38BDF8]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={profile.resumeUrl}
            download={profile.resumeFilename}
            className="hidden items-center gap-1.5 rounded-lg bg-[#0284C7] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0369A1] sm:inline-flex dark:bg-[#38BDF8] dark:text-[#0B0F19] dark:hover:bg-[#7DD3FC]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 md:hidden dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#0B0F19]">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  activeSection === item.id
                    ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8]'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300"
              >
                <Search className="h-3.5 w-3.5" />
                Search (Ctrl+K)
              </button>
              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0284C7] px-3 py-2 text-xs font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0B0F19]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
