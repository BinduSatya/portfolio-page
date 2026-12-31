import { motion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { achievements, certifications } from '../data/portfolio';

const Certifications = () => {
  return (
    <section id="certifications" className="relative scroll-mt-24">
      <SectionTitle title="Achievements & Certifications" subtitle="What I have won, solved and passed." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
        
        {/* Achievements Column */}
        <div>
          <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
            <Trophy size={20} className="text-[var(--color-primary)]" />
            <span>Achievements</span>
          </h3>
          
          <div className="relative space-y-4">
            <div className="walk on-card beside-heading" data-anchor="walk-prizes" aria-hidden="true" />
            {achievements.map((ach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="skill-card p-5 flex items-start gap-4 hover:border-[var(--color-primary)]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--line)] flex items-center justify-center text-[var(--color-primary)] flex-shrink-0">
                  <Trophy size={18} />
                </div>
                <div>
                  <h4 className="text-base font-heading font-semibold text-[var(--color-text-primary)]">
                    {ach.title}
                  </h4>
                  <p className="body-text text-sm mt-0.5">
                    {ach.provider} • <span className="text-[var(--color-primary)] code-text text-xs">{ach.year}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Column */}
        <div>
          <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
            <Award size={20} className="text-[var(--color-secondary)]" />
            <span>Certifications</span>
          </h3>
          
          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="skill-card p-5 flex items-start gap-4 hover:border-[var(--color-secondary)]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--line)] flex items-center justify-center text-[var(--color-secondary)] flex-shrink-0">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="text-base font-heading font-semibold text-[var(--color-text-primary)]">
                    {cert.title}
                  </h4>
                  <p className="body-text text-sm mt-0.5">
                    {cert.provider} • <span className="text-[var(--color-secondary)] code-text text-xs">{cert.year}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Certifications;
