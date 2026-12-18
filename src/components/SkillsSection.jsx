import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function SkillsSection({ selectedSkill, onToggleSkill }) {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-slate-200/70 py-20 dark:border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
            02 // Technical Skills
          </span>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills & Tech Stack
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Click any skill pill to highlight the projects above that use that technology.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {skillCategories.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#38BDF8]/40 dark:border-slate-800 dark:bg-[#111827]"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#0284C7] dark:text-[#38BDF8]">
                  <Cpu className="h-4 w-4" />
                </span>
                <h3 className="font-[var(--font-display)] text-base font-bold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => onToggleSkill(skill)}
                      aria-pressed={isSelected}
                      className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-all ${
                        isSelected
                          ? 'border-[#38BDF8] bg-[#38BDF8]/20 font-semibold text-[#0284C7] shadow-sm dark:text-[#38BDF8]'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#38BDF8]/60 hover:text-[#0284C7] dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-300 dark:hover:border-[#38BDF8]/60 dark:hover:text-[#38BDF8]'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
