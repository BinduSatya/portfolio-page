import { useCallback, useEffect, useRef } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { GithubIcon } from './BrandIcons';
import HeroFace from './HeroFace';
import PixelIcon from './PixelIcon';
import { personalInfo } from '../data/portfolio';
import { dissolve, prepareDither } from '../lib/dither';
import { ui } from '../lib/store';
import { smooth, world } from '../three/world';

const Hero = ({ scene3d, reduced, introDone, onIntroEnd }) => {
  const still = reduced || !scene3d;
  const ready = still || introDone;

  const section = useRef(null);
  const intro = useRef(null);
  const closeup = useRef(null);

  useEffect(prepareDither, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });

  const applyScroll = useCallback(
    (progress) => {
      if (still) return;
      world.scroll = smooth(0.08, 0.72, progress);
      dissolve(intro.current, 1 - smooth(0.04, 0.3, progress));
      dissolve(closeup.current, smooth(0.5, 0.74, progress));
    },
    [still],
  );
  useMotionValueEvent(scrollYProgress, 'change', applyScroll);

  // Coming round from the end of the page: show the first view without a gap.
  useEffect(() => {
    const again = () => applyScroll(window.scrollY / (section.current.offsetHeight - window.innerHeight));
    window.addEventListener('lap', again);
    return () => window.removeEventListener('lap', again);
  }, [applyScroll]);

  // The name and the buttons are there from the start, also while the camera
  // is still flying in, so nobody has to wait to see whose page this is.
  useEffect(() => {
    if (still) {
      world.scroll = 0;
      world.intro = 99;
      dissolve(intro.current, 1);
      dissolve(closeup.current, 1);
    } else applyScroll(scrollYProgress.get());
  }, [still, introDone, scrollYProgress, applyScroll]);

  // Any sign of impatience fast-forwards the intro.
  useEffect(() => {
    if (ready) return undefined;
    const skip = () => { world.introSpeed = 6; };
    // Visitors who have seen the intro, or came for the review, get a short one.
    try {
      if (localStorage.getItem('intro-seen') || ui.get().review) world.introSpeed = 3;
      localStorage.setItem('intro-seen', '1');
    } catch { /* storage can be blocked */ }
    const events = ['wheel', 'touchmove', 'keydown'];
    events.forEach((name) => window.addEventListener(name, skip, { passive: true }));
    const timer = setTimeout(onIntroEnd, 9000);
    return () => {
      events.forEach((name) => window.removeEventListener(name, skip));
      clearTimeout(timer);
    };
  }, [ready, onIntroEnd]);

  return (
    <section ref={section} data-anchor="hill" className={`hill-hero ${still ? 'is-still' : ''}`} aria-label="Introduction">
      <div className="hill-stage">
        {!scene3d && (
          <div className="flat-hill">
            <img src={personalInfo.photo} alt="" />
          </div>
        )}

        <HeroFace introRef={intro} />

        <div ref={closeup} className="hill-closeup">
          <h2 className="hill-hello">Hey, I&rsquo;m Amarnadh</h2>
          <p>
            I&rsquo;m a software engineer at BizAcuity in Hyderabad. I build backends: tenant isolation,
            PostgreSQL tuning and document pipelines.
          </p>
          <div className="hill-links">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon size={20} /></a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><PixelIcon name="linkedin" size={22} /></a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email"><PixelIcon name="mail" size={22} /></a>
            <a href="#about" className="hill-more">More about me</a>
          </div>
        </div>

        {!ready && (
          <button type="button" className="toy-button toy-white hill-skip" onClick={() => { world.introSpeed = 6; }}>
            Skip intro
          </button>
        )}
      </div>
    </section>
  );
};

export default Hero;
