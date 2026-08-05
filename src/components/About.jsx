import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { about } from '../data/portfolio';

const About = () => {
  return (
    <section id="about" className="relative pt-24 scroll-mt-24">
      <SectionTitle title="About" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="body-text flex flex-col justify-between"
        >
          <p>{about.summary}</p>
          
          {/* LeetCode & Academic Badges */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="px-3 py-1.5 bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)] rounded-md text-xs font-semibold code-text text-[var(--color-primary)]">
              LeetCode Max: 1650 (700+ solved)
            </span>
            <span className="px-3 py-1.5 bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)] rounded-md text-xs font-semibold code-text text-[var(--color-secondary)]">
              NIT Warangal Graduate
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          <a 
            href="#experience" 
            className="project-card p-6 flex flex-col items-center justify-center text-center group cursor-none"
          >
            <span className="text-4xl font-heading font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">
              {about.yearsExperience}
            </span>
            <span className="code-text text-sm text-[var(--color-text-muted)]">
              Years Exp.
            </span>
          </a>
          
          <a 
            href="#projects" 
            className="project-card p-6 flex flex-col items-center justify-center text-center group cursor-none"
          >
            <span className="text-4xl font-heading font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-secondary)] transition-colors">
              {about.projectsCompleted}
            </span>
            <span className="code-text text-sm text-[var(--color-text-muted)]">
              Projects
            </span>
          </a>
          
          <a 
            href="#skills" 
            className="project-card p-6 flex flex-col items-center justify-center text-center col-span-2 group cursor-none"
          >
            <span className="text-4xl font-heading font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
              {about.technologiesUsed}
            </span>
            <span className="code-text text-sm text-[var(--color-text-muted)]">
              Technologies Mastered
            </span>
          </a>
        </motion.div>

        {/* Funny-Formal Operator log for Recruiter/Hiring Manager Appeal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="col-span-1 md:col-span-2 project-card p-6 md:p-8 border border-[var(--color-primary)]/30 hover:border-[var(--color-primary)] bg-[var(--color-bg-card)] mt-4"
        >
          <div className="flex items-center justify-between mb-4 border-b border-[rgba(255,255,255,0.05)] pb-3">
            <span className="code-text text-sm text-[var(--color-primary)] font-bold">// SYSTEM_OPERATOR_LOGS.log</span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] code-text">
              <span className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse"></span>
              LIVE ACCESS GRANTED
            </span>
          </div>
          
          <div className="space-y-4 code-text text-sm md:text-base leading-relaxed">
            <p className="text-[var(--color-text-secondary)]">
              <span className="text-[var(--color-accent)]">&gt;</span> <span className="font-bold text-[var(--color-text-primary)]">CS Fundamentals:</span> Solved <span className="text-[var(--color-primary)] font-semibold">700+ problems on LeetCode</span> (Rating: 1650+). Means I can invert a binary tree in my sleep, though I still double-check StackOverflow for basic date string parsing.
            </p>
            <p className="text-[var(--color-text-secondary)]">
              <span className="text-[var(--color-accent)]">&gt;</span> <span className="font-bold text-[var(--color-text-primary)]">Data Reliability:</span> Built PostgreSQL-backed multi-tenant services. Rest assured, tenant data will remain strictly segregated, and indexing queries is my love language.
            </p>
            <p className="text-[var(--color-text-secondary)]">
              <span className="text-[var(--color-accent)]">&gt;</span> <span className="font-bold text-[var(--color-text-primary)]">ETL Architecture:</span> Optimized distributed pipelines at Axis Bank. Cleaned, transformed, and mapped massive datasets with zero memory leaks (mostly).
            </p>
            <p className="text-[var(--color-text-secondary)]">
              <span className="text-[var(--color-accent)]">&gt;</span> <span className="font-bold text-[var(--color-text-primary)]">Cloud Architecture:</span> Build, scale, and automate using AWS and Azure infrastructure. I respect IAM roles and promise never to leave an open S3 bucket.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
