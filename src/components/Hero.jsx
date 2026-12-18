import { motion } from 'framer-motion';
import { ArrowDownRight, Copy, Download, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { profile } from '../data/portfolioData';

export default function Hero({ onCopyEmail }) {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-80" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#38BDF8]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.statusBadge}
            </div>

            <h1 className="font-[var(--font-display)] text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {profile.name}
            </h1>

            <p className="mt-3 font-mono text-base font-medium text-[#0284C7] sm:text-lg dark:text-[#38BDF8]">
              {profile.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {profile.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <MapPin className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                {profile.location}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0369A1] dark:bg-[#38BDF8] dark:text-[#0B0F19] dark:hover:bg-[#7DD3FC]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#38BDF8] hover:text-[#0284C7] dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={profile.links.githubRepos}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#38BDF8] hover:text-[#0284C7] dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#38BDF8] hover:text-[#0284C7] dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label="Copy email address"
                  title={`Copy ${profile.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#38BDF8] hover:text-[#0284C7] dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                >
                  <Mail className="h-4 w-4" />
                  <span className="hidden font-mono sm:inline">{profile.email}</span>
                  <Copy className="h-3.5 w-3.5 opacity-60" />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-lg backdrop-blur-sm dark:border-slate-800 dark:bg-[#111827]/90">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  engineer_profile.json
                </span>
              </div>

              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <code>{`{
  "name": "Haricharan Pampad",
  "degree": "B.Tech CSE (AI & ML)",
  "cgpa": "8.0 / 10",
  "focus": [
    "Hybrid RAG (Dense + BM25 + RRF)",
    "RAG Eval (Hit Rate@k, MRR@k)",
    "FastAPI + Pydantic Backends",
    "LLM Tool Calling & Fallbacks"
  ],
  "ongoing": "Zippyeats (Startup)"
}`}</code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
