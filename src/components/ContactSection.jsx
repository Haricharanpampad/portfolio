import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { profile } from '../data/portfolioData';

export default function ContactSection({ onCopyEmail }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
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
            05 // Contact
          </span>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Get in Touch
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Open to AI/ML, Python, and Full-Stack Engineering internships. Reach out directly or send a message below.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
              <h3 className="font-[var(--font-display)] text-base font-bold text-slate-900 dark:text-white">
                Direct Contact
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-[#0B0F19]">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
                    <span className="truncate font-mono text-xs text-slate-700 dark:text-slate-300">
                      {profile.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-[#38BDF8] hover:text-[#0284C7] dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300 dark:hover:text-[#38BDF8]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </button>
                </div>

                <div className="flex items-center gap-2.5 px-1 text-slate-600 dark:text-slate-300">
                  <Phone className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  <span className="font-mono text-xs">{profile.phone}</span>
                </div>

                <div className="flex items-center gap-2.5 px-1 text-slate-600 dark:text-slate-300">
                  <MapPin className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  <span className="text-xs">{profile.location}</span>
                </div>
              </div>

              <div className="mt-6 flex gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <a
                  href={profile.links.githubRepos}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#38BDF8] hover:text-[#0284C7] dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-200 dark:hover:text-[#38BDF8]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#38BDF8] hover:text-[#0284C7] dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-200 dark:hover:text-[#38BDF8]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-[var(--font-display)] text-lg font-bold text-slate-900 dark:text-white">
                    Message Ready
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
                    Thanks, {form.name}. Your message has been validated. You can also send it directly via your email client to{' '}
                    <span className="font-mono text-[#0284C7] dark:text-[#38BDF8]">
                      {profile.email}
                    </span>
                    .
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry from ${form.name}`
                      )}&body=${encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`)}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-4 py-2.5 text-xs font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0B0F19]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', message: '' });
                      }}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#38BDF8] dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-100"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#38BDF8] dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-100"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about the role, project, or opportunity..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#38BDF8] dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-100"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0369A1] dark:bg-[#38BDF8] dark:text-[#0B0F19] dark:hover:bg-[#7DD3FC]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
