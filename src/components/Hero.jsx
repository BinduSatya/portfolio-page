import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolio';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute animations linked to scroll depth
  const avatarOpacity = Math.max(0, 1 - scrollY / 200);
  const avatarScale = Math.max(0.7, 1 - scrollY / 600);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="bg-radial-hero"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center text-center z-10">
        
        <motion.div
          style={{ opacity: avatarOpacity, scale: avatarScale }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 profile-img-container"
        >
          <motion.img 
            layoutId="avatar"
            src={personalInfo.photo} 
            alt={personalInfo.name} 
            className="profile-img grayscale hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="heading-main gradient-heading mb-4"
        >
          {personalInfo.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-2xl md:text-3xl font-heading text-[var(--color-text-primary)] mb-6 h-12"
        >
          <TypeAnimation
            sequence={[
              personalInfo.roles[0],
              2000,
              personalInfo.roles[1],
              2000,
              personalInfo.roles[2],
              2000,
              personalInfo.roles[3],
              2000
            ]}
            wrapper="span"
            speed={80}
            deletionSpeed={80}
            repeat={Infinity}
            className="highlight-word"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="body-text max-w-2xl mx-auto mb-10"
        >
          {personalInfo.subtitle}
        </motion.p>

        {/* Recruiter Quick Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl mb-10 mt-2"
        >
          {[
            { label: "Role", value: "Backend Engineer", color: "var(--color-primary)" },
            { label: "Experience", value: "1+ Year", color: "var(--color-secondary)" },
            { label: "Domain", value: "SaaS + AI + Cloud", color: "var(--color-accent)" },
            { label: "Stack", value: "Python / FastAPI / PostgreSQL / AWS", color: "var(--color-primary)" }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="bg-[var(--color-bg-card)]/50 border border-[rgba(255,255,255,0.05)] rounded-xl p-4 text-center hover:border-[rgba(255,255,255,0.1)] hover:bg-[var(--color-bg-card)] transition-all group"
            >
              <span className="block text-xs code-text text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                {item.label}
              </span>
              <span className="font-heading font-semibold text-sm md:text-base text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                {item.value}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-12"
        >
          <a href="#projects" className="btn-primary px-8 py-4 w-full sm:w-auto text-center code-text">
            View Projects
          </a>
          <a href="/resume.pdf" download="Bindu_Satya_Amarnadh_Resume.pdf" className="btn-secondary px-8 py-4 w-full sm:w-auto text-center code-text flex items-center justify-center gap-2">
            Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center gap-6"
        >
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:scale-125 hover:rotate-[5deg] transition-all">
            <GithubIcon size={24} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:scale-125 hover:rotate-[5deg] transition-all">
            <LinkedinIcon size={24} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:scale-125 hover:rotate-[5deg] transition-all">
            <Mail size={24} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
