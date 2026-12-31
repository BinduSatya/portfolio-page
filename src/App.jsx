import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
// import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Impact from './components/Impact';
import About from './components/About';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import FullLap from './components/FullLap';
import IconCredit from './components/IconCredit';
import { HoverTag, LandmarkButtons, LandmarkDialog } from './components/Landmarks';
import SceneBoundary from './components/SceneBoundary';
import QuickReview from './components/QuickReview';
import { hasWebGL, prefersReducedMotion } from './lib/capabilities';
import { ui } from './lib/store';
import { useDayNight } from './lib/theme';

// The keycap letters are drawn to a canvas, so their font has to be ready first.
const keycapFont = () =>
  Promise.race([
    document.fonts.load("800 190px 'Schibsted Grotesk'").catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ]);

const GlobeCanvas = lazy(async () => {
  const [module] = await Promise.all([import('./three/globe/GlobeCanvas'), keycapFont()]);
  return module;
});

function App() {
  const [theme, toggleTheme] = useDayNight();
  const [scene3d, setScene3d] = useState(hasWebGL);
  const [reduced] = useState(prefersReducedMotion);
  const [introDone, setIntroDone] = useState(false);
  const finishIntro = useCallback(() => setIntroDone(true), []);
  const failScene = useCallback(() => setScene3d(false), []);
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className={`app-shell ${scene3d ? 'has-globe' : ''}`}>
        {scene3d && (
          <div className="under-canvas">
            <SceneBoundary onFail={failScene}>
              <Suspense fallback={null}>
                {/* The rest of the globe is built once the hill has made its entrance. */}
                <GlobeCanvas still={reduced} night={theme === 'night'} settled={introDone || reduced} onIntroEnd={finishIntro} />
              </Suspense>
            </SceneBoundary>
          </div>
        )}

        <div className="relative w-full overflow-clip selection:bg-[var(--color-primary)] selection:text-[var(--color-bg-primary)]">
          <Navbar onRecruiterClick={() => ui.set({ review: true })} night={theme === 'night'} onToggleTheme={toggleTheme} />

          <main className="w-full">
            <Hero
              scene3d={scene3d}
              reduced={reduced}
              introDone={introDone}
              onIntroEnd={finishIntro}
            />
            {scene3d && <LandmarkButtons zone="hill" />}

            {/* Each zone is one stop on the trip around the planet. */}
            <div className="below-hill">
              <div className="max-w-6xl mx-auto px-5 md:px-10 space-y-28 pb-28">
                <div data-anchor="zone-about" className="space-y-28">
                  {scene3d && <LandmarkButtons zone="zone-about" />}
                  <Impact />
                  <About />
                </div>
                <Skills scene3d={scene3d} />
                <div data-anchor="zone-experience">
                  {scene3d && <LandmarkButtons zone="zone-experience" />}
                  <Experience scene3d={scene3d} /></div>
                <Projects scene3d={scene3d} />
                <div data-anchor="zone-stats">
                  {scene3d && <LandmarkButtons zone="zone-stats" />}
                  <Stats /></div>
                <div data-anchor="zone-summit" className="space-y-28">
                  {scene3d && <LandmarkButtons zone="zone-summit" />}
                  <Resume />
                  <Certifications />
                </div>
                <div data-anchor="zone-contact">
                  {scene3d && <LandmarkButtons zone="zone-contact" />}
                  <Contact scene3d={scene3d} /></div>
              </div>
            </div>
          </main>

          {!scene3d && <IconCredit />}
          {scene3d && !reduced && <FullLap />}
        </div>
      </div>

      {scene3d && !reduced && <HoverTag />}
      <LandmarkDialog />
      <QuickReview />
    </>
  );
}

export default App;
