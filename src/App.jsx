import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
// import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import RecruiterShortcut from './components/RecruiterShortcut';

function App() {
  const [isRecruiterOpen, setIsRecruiterOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] z-[9999] origin-left shadow-[0_0_18px_rgba(83,220,255,0.8)]"
        style={{ scaleX, background: 'linear-gradient(90deg, #00f5ff 0%, #8b5cf6 50%, #ff4ecd 100%)' }}
      />

      <div className="app-shell">
        <div className="orb orb-cyan" />
        <div className="orb orb-violet" />
        <div className="orb orb-pink" />
        <div className="bg-grid" />

        <div className="relative w-full overflow-hidden selection:bg-[var(--color-primary)] selection:text-[var(--color-bg-primary)]">
          <Navbar onRecruiterClick={() => setIsRecruiterOpen(true)} />

          <main className="max-w-6xl mx-auto px-5 md:px-10 w-full pb-28 md:pb-32">
            <Hero />

            <div className="space-y-28 pb-28">
              <About />
              <Stats />
              <Skills />
              <Experience />
              <Projects />
              <Resume />
              <Certifications />
              <Contact />
            </div>
          </main>

          <Footer />
        </div>
      </div>

      <RecruiterShortcut isOpen={isRecruiterOpen} onClose={() => setIsRecruiterOpen(false)} />
    </>
  );
}

export default App;
