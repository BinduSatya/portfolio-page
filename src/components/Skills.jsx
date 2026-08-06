import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, Globe, Server, Database, Cloud, Box, BrainCircuit } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { technicalDepth, techStack } from '../data/portfolio';

const Skills = () => {
  // Helper to map string icon keys to Lucide React SVG components
  const resolveIcon = (iconKey) => {
    switch (iconKey) {
      case 'globe': return <Globe className="text-[var(--color-primary)]" size={20} />;
      case 'server': return <Server className="text-[var(--color-secondary)]" size={20} />;
      case 'database': return <Database className="text-[var(--color-accent)]" size={20} />;
      case 'cloud': return <Cloud className="text-[var(--color-success)]" size={20} />;
      case 'box': return <Box className="text-[var(--color-warning)]" size={20} />;
      case 'brain': return <BrainCircuit className="text-[var(--color-primary)]" size={20} />;
      default: return <Cpu size={20} />;
    }
  };

  return (
    <section id="skills" className="relative scroll-mt-24">
      <SectionTitle title="Technical Depth & Stack" subtitle="Architectural focus areas and system execution capabilities." />
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mt-8">
        
        {/* Left Column: What I Build (Technical Depth) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-6"
        >
          <div>
            <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]"></span>
              What I Build
            </h3>
            <p className="body-text text-sm mb-6">
              Focusing on production grade architecture, concurrency, and security.
            </p>
          </div>

          <div className="space-y-4">
            {technicalDepth.map((item, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-4 p-4 rounded-xl border border-[rgba(255,255,255,0.03)] bg-[var(--color-bg-card)]/10 hover:bg-[var(--color-bg-card)]/30 transition-all group"
              >
                <CheckCircle2 className="text-[var(--color-primary)] mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <h4 className="font-heading font-semibold text-sm text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Visual Grouped Tech Stack */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3 space-y-6"
        >
          <div>
            <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-secondary)]"></span>
              Visual Tech Stack
            </h3>
            <p className="body-text text-sm mb-6">
              Grouped dynamically by system components and layers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {techStack.map((stack, idx) => (
              <div 
                key={idx}
                className="skill-card p-5 hover:border-[var(--color-secondary)]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-4 border-b border-[rgba(255,255,255,0.04)] pb-2.5">
                    {resolveIcon(stack.iconKey)}
                    <h4 className="font-heading font-bold text-sm text-[var(--color-text-primary)] uppercase tracking-wider">
                      {stack.category}
                    </h4>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {stack.techs.map((tech, techIdx) => (
                      <span 
                        key={techIdx} 
                        className="px-2 py-1 text-xs code-text bg-[rgba(255,255,255,0.02)] text-[var(--color-text-secondary)] border border-[rgba(255,255,255,0.04)] rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
