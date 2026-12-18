import { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { projectCategories, projects } from '../data/portfolioData';

export default function ProjectsSection({
  activeCategory,
  onSelectCategory,
  selectedSkill,
  onClearSkill,
  selectedProject,
  onSelectProject,
}) {
  const matchingProjectIds = useMemo(() => {
    if (!selectedSkill) return new Set();
    const tokens = selectedSkill.matchTokens.map((t) => t.toLowerCase());
    return new Set(
      projects
        .filter((p) =>
          p.techStack.some((tech) =>
            tokens.some((tok) => tech.toLowerCase().includes(tok) || tok.includes(tech.toLowerCase()))
          )
        )
        .map((p) => p.id)
    );
  }, [selectedSkill]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, onSelectProject]);

  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
              01 // Projects
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Engineering Work
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Click any project card to inspect the problem, architecture, outcomes, and tech stack.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#0284C7] text-white shadow-sm dark:bg-[#38BDF8] dark:text-[#0B0F19]'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-[#38BDF8]/60 hover:text-slate-900 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {selectedSkill && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2.5 text-xs">
            <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <Sparkles className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
              <span>
                Highlighting projects using{' '}
                <strong className="font-mono text-[#0284C7] dark:text-[#38BDF8]">
                  {selectedSkill.name}
                </strong>{' '}
                ({matchingProjectIds.size} match{matchingProjectIds.size === 1 ? '' : 'es'})
              </span>
            </div>
            <button
              type="button"
              onClick={onClearSkill}
              className="rounded-md border border-[#38BDF8]/40 px-2.5 py-1 font-medium text-[#0284C7] transition-colors hover:bg-[#38BDF8]/15 dark:text-[#38BDF8]"
            >
              Clear Highlight
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const isHighlighted = selectedSkill ? matchingProjectIds.has(project.id) : false;
            const isDimmed = selectedSkill && !isHighlighted;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => onSelectProject(project)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all ${
                  isHighlighted
                    ? 'border-[#38BDF8] bg-white shadow-lg ring-2 ring-[#38BDF8]/30 dark:bg-[#111827]'
                    : isDimmed
                    ? 'border-slate-200/70 bg-white/60 opacity-50 hover:opacity-90 dark:border-slate-800/60 dark:bg-[#111827]/60'
                    : 'border-slate-200 bg-white hover:-translate-y-1 hover:border-[#38BDF8]/60 hover:shadow-lg dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#38BDF8]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#38BDF8]/10 text-[#0284C7] dark:text-[#38BDF8]">
                      <FolderGit2 className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[var(--font-display)] text-lg font-bold text-slate-900 transition-colors group-hover:text-[#0284C7] dark:text-white dark:group-hover:text-[#38BDF8]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-400">
                        +{project.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-[#0284C7] dark:border-slate-800/80 dark:text-[#38BDF8]">
                    <span>View Architecture & Outcomes</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-[#111827]"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#0284C7] dark:text-[#38BDF8]">
                    {selectedProject.period}
                  </span>
                  <h3 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-slate-900 dark:text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B0F19]">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                    Architecture & Approach
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedProject.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Metrics & Outcomes
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {selectedProject.outcomes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Tech Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1] dark:bg-[#38BDF8] dark:text-[#0B0F19] dark:hover:bg-[#7DD3FC]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>

                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#38BDF8] dark:border-slate-700 dark:text-slate-200"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-xs font-medium text-slate-400 dark:border-slate-700 dark:text-slate-500"
                    title="Live demo URL not listed in resume"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo (URL Placeholder)</span>
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
