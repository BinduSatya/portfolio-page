import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { about } from '../data/portfolio';

const About = () => {
  return (
    <section id="about" className="relative pt-24 scroll-mt-24">
      <SectionTitle title="About" />
      
      <div className="walk after-title" data-anchor="walk-about" aria-hidden="true" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="body-text panel flex flex-col justify-between"
        >
          <p>{about.summary}</p>
          
          {/* LeetCode & Academic Badges */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="px-3 py-1.5 bg-[var(--color-bg-card)] border border-[var(--line)] rounded-md text-xs font-semibold code-text text-[var(--color-primary)]">
              LeetCode peak: 1658 (700+ solved)
            </span>
            <span className="px-3 py-1.5 bg-[var(--color-bg-card)] border border-[var(--line)] rounded-md text-xs font-semibold code-text text-[var(--color-secondary)]">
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
            className="project-card p-6 flex flex-col items-center justify-center text-center group"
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
            className="project-card p-6 flex flex-col items-center justify-center text-center group  "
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
            className="project-card p-6 flex flex-col items-center justify-center text-center col-span-2 group  "
          >
            <span className="text-4xl font-heading font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
              {about.technologiesUsed}
            </span>
            <span className="code-text text-sm text-[var(--color-text-muted)]">
              Technologies used
            </span>
          </a>
        </motion.div>

        {/* What I know, in four lines */}
        <div className="col-span-1 md:col-span-2 relative room-above">
        <div className="walk on-card" data-anchor="walk-bring" aria-hidden="true" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="project-card p-6 md:p-8 border border-[var(--color-primary)]/30 hover:border-[var(--color-primary)] bg-[var(--color-bg-card)]"
        >
          <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-4">What I bring</h3>

          <div className="space-y-4 text-base leading-relaxed">
            <p className="text-[var(--color-text-secondary)]">
              <span className="font-bold text-[var(--color-text-primary)]">CS Fundamentals:</span> 700+ LeetCode problems solved with a peak rating of 1658.
            </p>
            <p className="text-[var(--color-text-secondary)]">
              <span className="font-bold text-[var(--color-text-primary)]">Data Engineering:</span> Designed PostgreSQL-backed multi-tenant systems with strict tenant isolation and optimized query performance.
            </p>
            <p className="text-[var(--color-text-secondary)]">
              <span className="font-bold text-[var(--color-text-primary)]">ETL Architecture:</span> Built and optimized enterprise data pipelines handling large-scale structured datasets.
            </p>
            <p className="text-[var(--color-text-secondary)]">
              <span className="font-bold text-[var(--color-text-primary)]">Cloud:</span> Experienced with AWS services including RDS, S3, Lambda, DynamoDB, and Kubernetes deployments.
            </p>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
