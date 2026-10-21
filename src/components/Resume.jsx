import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Briefcase, Award } from 'lucide-react';
import SectionTitle from './SectionTitle';

const Resume = () => {
  return (
    <section id="resume" className="relative scroll-mt-24">
      <SectionTitle title="Resume" subtitle="Detailed credentials & professional profile." />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="project-card p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <FileText size={180} className="text-[var(--color-primary)]" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-heading font-bold text-[var(--color-text-primary)]">
              Seeking Backend Software Engineering Opportunities
            </h3>
            <p className="body-text text-base leading-relaxed">
              As a dedicated <strong>Backend Engineer</strong> and <strong>Software Engineer</strong>, my primary focus is <strong>SaaS Platform Development</strong>, architecting <strong>Distributed Systems</strong>, and building robust products as an <strong>AI Engineer</strong>. I regularly design scalable microservices as a <strong>Python Developer</strong>, <strong>FastAPI Developer</strong>, <strong>PostgreSQL Engineer</strong>, and <strong>AWS Certified Solutions Architect – Associate</strong>. Download my resume for a comprehensive summary of my qualifications as a <strong>Cloud Engineer</strong>.
            </p>
            
            <div className="flex flex-wrap gap-6 text-sm text-[var(--color-text-secondary)] code-text">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-[var(--color-primary)]" />
                <span>1+ Year Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={16} className="text-[var(--color-secondary)]" />
                <span>NIT Warangal Alumnus</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center lg:items-end justify-center">
            {/* The PDF will be located in public/resume.pdf so it is directly served by Vite */}
            <a
              href="/resume.pdf"
              download="Bindu_Satya_Amarnadh_Resume.pdf"
              className="btn-primary px-8 py-5 flex items-center gap-3 text-base font-semibold shadow-[0_0_30px_rgba(0,255,156,0.2)] hover:shadow-[0_0_40px_rgba(0,255,156,0.4)] transition-all  "
            >
              <Download size={20} />
              Download Resume (PDF)
            </a>
            <span className="text-xs text-[var(--color-text-muted)] mt-3 code-text">
              Updated: October 2026
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Resume;
