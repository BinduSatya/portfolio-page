import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { certifications } from '../data/portfolio';

const Certifications = () => {
  return (
    <section id="certifications" className="relative scroll-mt-24">
      <SectionTitle title="Certifications" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="skill-card p-6 flex items-start gap-5 group"
          >
            <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
              <Award size={24} />
            </div>
            <div>
              <h3 className="text-lg font-heading font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                {cert.title}
              </h3>
              <p className="body-text text-sm mt-1">
                {cert.provider} • <span className="text-[var(--color-primary)]">{cert.year}</span>
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
