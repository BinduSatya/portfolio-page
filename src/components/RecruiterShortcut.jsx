import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Download, Mail, Award, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolio';

const RecruiterShortcut = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-end font-sans">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-none"
          />

          {/* Slide-over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-lg h-full bg-[#111827] border-l border-[rgba(255,255,255,0.08)] shadow-[0_0_50px_rgba(0,0,0,0.8)] p-6 md:p-8 flex flex-col justify-between overflow-y-auto select-text"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-none p-1.5 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]"
            >
              <X size={20} />
            </button>

            <div className="space-y-6">
              {/* Header */}
              <div>
                <span className="px-2.5 py-1 text-[10px] code-text font-bold text-[var(--color-primary)] bg-[var(--color-primary)]/10 rounded-md border border-[var(--color-primary)]/15 uppercase tracking-wider">
                  Recruiter Shortcut Link
                </span>
                <h2 className="text-2xl font-heading font-bold text-[var(--color-text-primary)] mt-3">
                  Bindu Satya Amarnadh
                </h2>
                <p className="code-text text-sm text-[var(--color-secondary)]">
                  Backend Software Engineer
                </p>
              </div>

              {/* At a Glance Specs */}
              <div className="grid grid-cols-2 gap-4 bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)] rounded-xl p-4">
                <div>
                  <span className="text-[10px] code-text text-[var(--color-text-muted)] uppercase tracking-wider block">
                    Experience
                  </span>
                  <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                    1+ Year Industry
                  </span>
                </div>
                <div>
                  <span className="text-[10px] code-text text-[var(--color-text-muted)] uppercase tracking-wider block">
                    Education
                  </span>
                  <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                    NIT Warangal
                  </span>
                </div>
                <div className="col-span-2 pt-2 border-t border-[rgba(255,255,255,0.03)]">
                  <span className="text-[10px] code-text text-[var(--color-text-muted)] uppercase tracking-wider block">
                    Core Stack
                  </span>
                  <span className="text-xs code-text font-semibold text-[var(--color-primary)]">
                    Python / FastAPI / PostgreSQL / AWS
                  </span>
                </div>
              </div>

              {/* Professional Highlights */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-bold text-[var(--color-text-muted)] code-text">
                  // Production Accomplishments
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "Designed multi-tenant SaaS platform on AWS reducing onboarding effort by 60%.",
                    "Optimized PostgreSQL queries and schemas, reducing retrieval latency by 70%.",
                    "Engineered asynchronous data ingestion pipelines with real-time status indexing.",
                    "700+ LeetCode problems solved with 1658 peak competitive rating."
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]">
                      <CheckCircle2 size={16} className="text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="space-y-4 pt-6 border-t border-[rgba(255,255,255,0.05)] mt-8">
              <a
                href="/resume.pdf"
                download="Bindu_Satya_Amarnadh_Resume.pdf"
                className="btn-primary w-full py-4 flex items-center justify-center gap-3 text-base font-semibold shadow-[0_0_30px_rgba(0,255,156,0.15)] cursor-none"
              >
                <Download size={18} />
                Download Resume (PDF)
              </a>

              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="btn-secondary py-3 flex items-center justify-center gap-2 text-xs code-text cursor-none"
                >
                  <Mail size={14} />
                  <span>Email</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary py-3 flex items-center justify-center gap-2 text-xs code-text cursor-none"
                >
                  <LinkedinIcon size={14} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary py-3 flex items-center justify-center gap-2 text-xs code-text cursor-none"
                >
                  <GithubIcon size={14} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default RecruiterShortcut;
