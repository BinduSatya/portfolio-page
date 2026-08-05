import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { experience } from '../data/portfolio';

const Experience = () => {
  return (
    <section id="experience" className="relative scroll-mt-24">
      <SectionTitle title="Experience" />
      
      <div className="relative mt-12 space-y-16">
        {experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline Line (starts from dot, goes down to next item) */}
            {index !== experience.length - 1 && (
              <div className="timeline-line" style={{ left: '5px' }}></div>
            )}
            
            {/* Timeline Dot */}
            <div className="timeline-dot" style={{ left: '0px' }}></div>
            
            <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-2">
              <div>
                <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)]">
                  {exp.role}
                </h3>
                <p className="code-text text-sm text-[var(--color-primary)] mt-1">
                  @ {exp.company} <span className="text-[var(--color-text-muted)]">• {exp.location}</span>
                </p>
              </div>
              <div className="code-text text-sm text-[var(--color-text-muted)] bg-[var(--color-bg-card)] px-3 py-1 rounded-full border border-[rgba(255,255,255,0.05)] h-max">
                {exp.duration}
              </div>
            </div>
            
            <p className="body-text mb-6">
              {exp.description}
            </p>
            
            <ul className="space-y-3">
              {exp.achievements.map((achievement, idx) => (
                <li key={idx} className="flex items-start text-[var(--color-text-secondary)] text-sm md:text-base">
                  <span className="mr-3 text-[var(--color-secondary)] mt-1 flex-shrink-0">✦</span>
                  <span className="leading-relaxed">{achievement}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
