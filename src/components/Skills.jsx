import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { skills } from '../data/portfolio';

const Skills = () => {
  return (
    <section id="skills" className="relative scroll-mt-24">
      <SectionTitle title="Technical Arsenal" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {skills.map((skillGroup, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="skill-card p-6"
          >
            <h3 className="text-lg font-heading font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></span>
              {skillGroup.category}
            </h3>
            
            <div className="flex flex-col gap-3">
              {skillGroup.items.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="flex items-center gap-3 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors group cursor-default"
                >
                  <span className="text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors">
                    {skill.icon}
                  </span>
                  <span className="code-text text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
