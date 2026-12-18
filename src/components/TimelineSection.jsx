import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { timelineItems } from '../data/portfolioData';

export default function TimelineSection() {
  const [filter, setFilter] = useState('all');

  const visibleItems = timelineItems.filter((item) =>
    filter === 'all' ? true : item.type === filter
  );

  return (
    <section id="timeline" className="scroll-mt-20 border-t border-slate-200/70 py-20 dark:border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
              03 // Experience & Education
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Journey & Milestones
            </h2>
          </div>

          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'experience', label: 'Experience' },
              { id: 'education', label: 'Education' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  filter === tab.id
                    ? 'bg-[#0284C7] text-white dark:bg-[#38BDF8] dark:text-[#0B0F19]'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-[#38BDF8]/50 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="relative mt-10 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-slate-200 sm:before:left-6 dark:before:bg-slate-800">
          {visibleItems.map((item, idx) => {
            const Icon = item.type === 'experience' ? Briefcase : GraduationCap;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative pl-12 sm:pl-16"
              >
                <span className="absolute top-1.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-white text-[#0284C7] shadow-sm sm:left-2 dark:bg-[#111827] dark:text-[#38BDF8]">
                  <Icon className="h-4 w-4" />
                </span>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#38BDF8]/40 dark:border-slate-800 dark:bg-[#111827]">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-[var(--font-display)] text-lg font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        {item.organization}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0284C7] dark:text-[#38BDF8]">
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
