import { useCallback, useEffect, useRef } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import HeroFace from './HeroFace';
import { dissolve } from '../lib/dither';

// The globe has turned all the way round, so this is the first view again. As
// soon as it fills the window, the page moves to the real first view. Both look
// the same, so scrolling seems to go on forever.
const FullLap = () => {
  const section = useRef(null);
  const words = useRef(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start 0.32', 'start 0.03'] });

  // The words form only once the character is out of their way.
  const apply = useCallback((v) => dissolve(words.current, v), []);
  useMotionValueEvent(scrollYProgress, 'change', apply);
  useEffect(() => apply(scrollYProgress.get()), [apply, scrollYProgress]);

  useEffect(() => {
    const wrap = () => {
      const past = -section.current.getBoundingClientRect().top;
      if (past < 0) return;
      window.scrollTo({ top: past, behavior: 'instant' });
      window.dispatchEvent(new Event('lap')); // the first view redraws its words at once
    };
    window.addEventListener('scroll', wrap, { passive: true });
    document.documentElement.classList.add('is-endless');
    return () => {
      window.removeEventListener('scroll', wrap);
      document.documentElement.classList.remove('is-endless');
    };
  }, []);

  return (
    <div ref={section} className="full-lap" data-anchor="zone-home" aria-hidden="true">
      <div className="hill-stage">
        <HeroFace copy introRef={words} />
      </div>
    </div>
  );
};

export default FullLap;
