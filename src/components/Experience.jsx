import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';
import SectionTitle from './SectionTitle';

const Experience = () => {
  const [activeYear, setActiveYear] = useState('2025');

  const timelineData = {
    '2024': {
      role: "Data Engineer Intern",
      company: "Axis Bank, BIU",
      location: "Mumbai, India",
      duration: "May 2024 - July 2024",
      tagline: "Engineered scalable data processing modules and corporate analytics pipelines.",
      highlights: [
        "Developed reusable ETL components for data validation, normalization, and de-duplication, improving reliability and consistency across enterprise data pipelines.",
        "Optimized SQL-driven data processing workflows, reducing execution time by 30% and supporting scalable processing of large business datasets."
      ],
      tech: ["Python", "SQL", "Informatica", "Data Engineering", "ETL"]
    },
    '2025': {
      role: "Software Engineer",
      company: "BizAcuity Solutions",
      location: "Hyderabad, India",
      duration: "July 2025 - Present",
      tagline: "Architecting multi-tenant SaaS products and high-volume AI pipeline components.",
      highlights: [
        "Designed and implemented a multi-tenant SaaS platform supporting RBAC, Cognito authentication, and tenant isolation, reducing customer onboarding effort by 60%.",
        "Developed asynchronous document ingestion pipelines processing thousands of enterprise documents with real-time status tracking and automated knowledge-base indexing.",
        "Optimized PostgreSQL schemas and indexing strategies, reducing document retrieval latency by 70%."
      ],
      tech: ["FastAPI", "PostgreSQL", "AWS Cognito", "Amazon Bedrock", "Kubernetes", "Redis", "JWT/RBAC"]
    },
    '2026': {
      role: "AI & SaaS Systems Engineer",
      company: "BizAcuity / Active Builds",
      location: "Remote / Hybrid",
      duration: "Current Focus",
      tagline: "Designing next-gen automated intelligence document parsers and scaling cloud resources.",
      highlights: [
        "Integrating advanced agentic workflows using Amazon Bedrock Knowledge Bases and RAG pipelines.",
        "Building distributed queue managers processing large enterprise PDF/Doc sets with zero queue bottlenecks.",
        "Preparing cloud certification credentials (AI-103 / AWS Specialty) to validate technical design standards."
      ],
      tech: ["Agentic RAG", "AWS EKS", "Vector Databases", "Bedrock Agents", "Distributed Queues", "Terraform"]
    }
  };

  const activeData = timelineData[activeYear];

  return (
    <section id="experience" className="relative scroll-mt-24">
      <SectionTitle title="System Engineering Timeline" subtitle="Chronological tracking of roles, scale achievements, and active builds." />
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
        
        {/* Left Interactive Chronology Selector */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 gap-3 border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.05)] md:pr-6 scrollbar-none select-none">
          {['2026', '2025', '2024'].map((year) => {
            const isActive = activeYear === year;
            return (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={`py-3 px-5 md:py-4 rounded-xl text-left code-text text-sm transition-all flex items-center justify-between cursor-none flex-shrink-0 ${
                  isActive 
                    ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20 font-bold shadow-[0_0_20px_rgba(0,255,156,0.05)]' 
                    : 'text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.02)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[var(--color-primary)] animate-pulse' : 'bg-[var(--color-text-muted)]'}`} />
                  <span className="text-base">{year}</span>
                </div>
                <span className="hidden md:inline text-[10px] text-[var(--color-text-muted)] font-normal uppercase tracking-widest pl-4">
                  {year === '2026' ? 'Active' : year === '2025' ? 'BizAcuity' : 'Axis Bank'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Active Timeline Details Panel */}
        <div className="md:col-span-3 min-h-[320px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeYear}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[rgba(255,255,255,0.05)]">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-[var(--color-text-primary)]">
                    {activeData.role}
                  </h3>
                  <p className="code-text text-sm text-[var(--color-primary)] mt-1 flex items-center gap-2">
                    <span>@ {activeData.company}</span>
                    <span className="text-[var(--color-text-muted)]">•</span>
                    <span className="text-[var(--color-text-muted)] flex items-center gap-1">
                      <MapPin size={12} /> {activeData.location}
                    </span>
                  </p>
                </div>
                <div className="code-text text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-card)] px-3.5 py-1.5 rounded-full border border-[rgba(255,255,255,0.05)] h-max flex items-center gap-1.5 flex-shrink-0">
                  <Calendar size={12} />
                  <span>{activeData.duration}</span>
                </div>
              </div>

              <div>
                <p className="body-text text-base italic text-[var(--color-text-primary)]">
                  "{activeData.tagline}"
                </p>
              </div>

              <div className="space-y-3.5">
                <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-text-muted)] code-text">
                  // Core Accomplishments & Scale
                </h4>
                <ul className="space-y-3">
                  {activeData.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start text-[var(--color-text-secondary)] text-sm md:text-base leading-relaxed">
                      <CheckCircle2 size={16} className="text-[var(--color-secondary)] mr-3 mt-1 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex flex-wrap gap-2">
                {activeData.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs code-text font-bold text-[var(--color-secondary)] bg-[var(--color-secondary)]/10 rounded-md border border-[var(--color-secondary)]/15"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Experience;
