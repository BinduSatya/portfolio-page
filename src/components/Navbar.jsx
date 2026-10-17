import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data/portfolio';

const Navbar = ({ onRecruiterClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Check if scrolled past hero
      setIsScrolled(window.scrollY > 300);
      
      // Check if reached bottom of page
      const threshold = 50; // pixels from bottom
      const reachedBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - threshold);
      setIsAtBottom(reachedBottom);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Spy Observer
  useEffect(() => {
    const sections = navLinks.map(link => document.querySelector(link.href));
    
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -45% 0px', // More balanced margin for bottom dock
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <>
      <motion.div
        animate={{
          y: isScrolled ? 0 : -2,
          opacity: isScrolled ? 1 : 0.96,
          scale: isScrolled ? 1 : 0.99,
        }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="fixed inset-x-0 top-0 z-40 px-4 pt-5 md:px-8"
      >
        <div className="mx-auto max-w-6xl flex items-center justify-between gap-4">
          <AnimatePresence>
            {isScrolled && (
              <motion.button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -18, y: -12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: -18, y: -12 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="glass-panel sticky-pill flex items-center gap-3 px-4 py-2.5 rounded-full"
              >
                <motion.img
                  layoutId="avatar"
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="w-8 h-8 rounded-full border border-[var(--color-primary)] object-cover shadow-[0_0_12px_rgba(78,242,255,0.35)]"
                />
                <span className="text-sm font-heading font-bold text-[var(--color-text-primary)] whitespace-nowrap code-text">
                  BSAmarnadh
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          <motion.button
            onClick={onRecruiterClick}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="glass-panel ml-auto flex items-center gap-2 rounded-full border border-[var(--color-primary)]/40 px-3 py-2 text-[10px] sm:px-4 sm:py-2.5 sm:text-xs font-heading font-bold text-[var(--color-primary)] code-text uppercase tracking-[0.18em] sm:tracking-[0.22em] transition-all"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)] animate-pulse shadow-[0_0_10px_rgba(78,242,255,0.9)]" />
            <span className="whitespace-nowrap">For Recruiters ⚡</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Floating Bottom Navigation Dock */}
      <motion.div
        initial={{ y: 100, x: "-50%", opacity: 0 }}
        animate={{ 
          y: isAtBottom ? 28 : 0,
          x: "-50%",
          opacity: 1
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-1rem)] max-w-md md:max-w-lg bg-[var(--color-bg-card)]/90 backdrop-blur-md border border-[rgba(255,255,255,0.08)] px-2 py-2.5 md:px-4 md:py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-between gap-2"
        style={{
          boxShadow: "0 0 30px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)"
        }}
      >
        <div className="flex items-center justify-around w-full gap-1 md:gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className="relative py-1.5 px-2 md:px-3 flex flex-col items-center justify-center group transition-all"
              >
                <span className={`code-text text-[10px] md:text-xs font-semibold uppercase tracking-wider relative z-10 transition-colors duration-300 ${
                  isActive ? 'text-[var(--color-primary)] font-bold' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                }`}>
                  {link.name}
                </span>
                
                {/* Active Indicator Glow Underline */}
                {isActive && (
                  <motion.div 
                    layoutId="activeDockUnderline"
                    className="absolute -bottom-1 w-1.5 h-1.5 bg-[var(--color-primary)] rounded-full shadow-[0_0_10px_rgba(0,255,156,0.8)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>
      </motion.div>

      {/* Custom Desktop Right Scroll Tracker (Visual Reference) */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4 z-40">
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.slice(1);
          return (
            <a 
              key={link.name} 
              href={link.href}
              className="group flex items-center justify-end gap-3  "
            >
              <span className={`text-[10px] code-text opacity-0 group-hover:opacity-100 transition-opacity uppercase font-bold tracking-wider ${
                isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'
              }`}>
                {link.name}
              </span>
              <div className={`w-2 h-2 border transition-all duration-300 rounded-full ${
                isActive 
                  ? 'bg-[var(--color-primary)] border-[var(--color-primary)] scale-125 shadow-[0_0_8px_rgba(0,255,156,0.8)]' 
                  : 'border-[var(--color-text-muted)] hover:border-[var(--color-primary)]'
              }`} />
            </a>
          );
        })}
      </div>
    </>
  );
};

export default Navbar;
