import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo, whyHireMe, productionSystems } from '../data/portfolio';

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
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden">
      <div className="bg-radial-hero" />

      <div className="hero-scene max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center text-center z-10">
        <div className="hero-orbit hero-orbit-1" />
        <div className="hero-orbit hero-orbit-2" />

        <motion.div
          style={{ opacity: avatarOpacity, scale: avatarScale }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hero-visual mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: [0, 4, -4, 0], y: [0, -8, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="profile-img-container"
            >
              <motion.img
                layoutId="avatar"
                src={personalInfo.photo}
                alt={personalInfo.name}
                className="profile-img grayscale-0 hover:grayscale-50 transition-all duration-500"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="hero-social-stack absolute -right-7 top-6 z-10 flex flex-col gap-3"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="social-float-button text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-float-button text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="social-float-button text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </motion.div>
          </div>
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
          className="text-xl md:text-2xl font-heading text-[var(--color-text-primary)] mb-6 h-12"
        >
          <TypeAnimation
            sequence={[
              'Designing Multi-Tenant SaaS Platforms & AI Infrastructure',
              2500,
              'Backend Engineer • AI Systems • Cloud Architecture',
              2500,
              'Data Integration',
              2500,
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
          className="body-text max-w-3xl mx-auto mb-8"
        >
          {personalInfo.subtitle}
        </motion.p>

        {/* Why Hire Me / Production Impact section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="w-full max-w-3xl mb-8 bg-[var(--color-bg-card)]/50 border border-[rgba(255,255,255,0.05)] rounded-2xl p-6 md:p-8 text-left hover:border-[rgba(255,255,255,0.1)] hover:bg-[var(--color-bg-card)] transition-all group"
        >
          <h3 className="text-lg font-heading font-bold text-[var(--color-primary)] mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse"></span>
            Production Impact ("Why Hire Me?")
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {whyHireMe.map((impact, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold text-lg leading-none">✓</span>
                <span className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{impact}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Production Systems Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="w-full max-w-3xl mb-10 overflow-hidden border border-[rgba(255,255,255,0.05)] rounded-xl bg-[var(--color-bg-card)]/20"
        >
          <div className="bg-[rgba(255,255,255,0.02)] px-4 py-2 border-b border-[rgba(255,255,255,0.05)] flex items-center gap-2 text-[10px] code-text text-[var(--color-text-muted)] uppercase tracking-wider font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-secondary)]/30"></span>
            <span>Production Systems Registry</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse code-text text-xs md:text-sm select-text">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.01)] text-[var(--color-text-muted)]">
                  <th className="p-3 pl-4 font-semibold uppercase tracking-wider text-[10px]">System</th>
                  <th className="p-3 font-semibold uppercase tracking-wider text-[10px]">Scale</th>
                  <th className="p-3 pr-4 font-semibold uppercase tracking-wider text-[10px]">Tech Stack</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(255,255,255,0.03)] text-[var(--color-text-secondary)]">
                {productionSystems.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                    <td className="p-3 pl-4 font-bold text-[var(--color-text-primary)]">{row.name}</td>
                    <td className="p-3 text-[var(--color-secondary)]">{row.scale}</td>
                    <td className="p-3 pr-4 text-[var(--color-primary)]">{row.tech}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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

      </div>
    </section>
  );
};

export default Hero;
