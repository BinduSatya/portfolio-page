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
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);


  return (
    <>
      {/* <Cursor /> */}
      {/* Scroll Progress Bar at the top of the viewport */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)] z-[9999] origin-left shadow-[0_0_10px_rgba(0,255,156,0.5)]" 
        style={{ scaleX }} 
      />
      <div className="bg-grid"></div>
      
      <div className="relative w-full overflow-hidden selection:bg-[var(--color-primary)] selection:text-[var(--color-bg-primary)]">
        <Navbar onRecruiterClick={() => setIsRecruiterOpen(true)} />
        
        <main className="max-w-5xl mx-auto px-6 md:px-12 w-full">
          <Hero />
          
          <div className="space-y-32 pb-32">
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

      <RecruiterShortcut isOpen={isRecruiterOpen} onClose={() => setIsRecruiterOpen(false)} />
    </>
  );
}

export default App;
