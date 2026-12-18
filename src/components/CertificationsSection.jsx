import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-slate-200/70 py-20 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
            04 // Certifications
          </span>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Certifications & Highlights
          </h2>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#38BDF8]/50 dark:border-slate-800 dark:bg-[#111827]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/10 text-[#0284C7] dark:text-[#38BDF8]">
                <Award className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#0284C7] dark:text-[#38BDF8]">
                    {cert.issuer}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {cert.category}
                  </span>
                </div>
                <h3 className="mt-1 font-[var(--font-display)] text-base font-semibold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
