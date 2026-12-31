import { useEffect, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { NeutralToneMapping } from 'three';
import { projects } from '../../data/portfolio';
import { measureAnchors } from '../../lib/store';
import { Governor, Reflections } from '../Studio';
import { useSteps } from '../../lib/useSteps';
import { Avatar } from './Avatar';
import { INTRO, world } from '../world';
import { Anchored } from './Anchored';
import { Globe } from './Globe';
import { Island } from './Islands';
import { Keyboard } from './Keyboard';
import { Mailbox } from './Mailbox';
import { PX } from './page';
import { Trail } from './Trail';

const FOV = 30;

// At depth 0, one scene unit is exactly PX page pixels.
function PageCamera() {
  useFrame(({ camera, size }) => {
    const z = size.height / PX / 2 / Math.tan((FOV * Math.PI) / 360);
    if (camera.position.z === z) return;
    camera.position.z = z;
    camera.near = z * 0.05;
    camera.far = z * 18;
    camera.updateProjectionMatrix();
  }, -1);
  return null;
}

const EVENTS = ['scroll', 'pointermove', 'pointerdown', 'keyup', 'resize'];

// Draws every frame on the hill, while scrolling or while pointing, and every
// other frame at rest. Draws nothing behind an open pop-up.
function Clockwork({ still, night, settled }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let frame;
    let count = 0;
    let busyUntil = performance.now() + 1200;
    const wake = () => { busyUntil = performance.now() + 400; };
    const step = (now) => {
      frame = requestAnimationFrame(step);
      count += 1;
      if (document.querySelector('dialog[open]')) return;
      const busy = now < busyUntil || (!still && (world.intro < INTRO.end || world.day > 0.5));
      if (busy || (!still && count % 2 === 0)) invalidate();
    };
    frame = requestAnimationFrame(step);
    EVENTS.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      EVENTS.forEach((e) => window.removeEventListener(e, wake));
    };
  }, [invalidate, still, night, settled]);
  return null;
}

const isPhone = () => window.innerWidth < 768;

// The one 3D scene of the page: the globe, plus objects pinned to page content.
const GlobeCanvas = ({ still, night, settled, onIntroEnd }) => {
  const [phone, setPhone] = useState(isPhone);
  // Added one at a time, after the globe itself.
  const pinned = [
    <Anchored key="keyboard" name="keyboard">{(w, h) => <Keyboard width={w} height={h} />}</Anchored>,
    <Anchored key="trail" name="trail">{() => <Trail />}</Anchored>,
    ...projects.map((p, i) => (
      <Anchored key={p.id} name={`island-${p.id}`}>
        {(w, h) => <Island id={p.id} order={i} width={w} height={h} />}
      </Anchored>
    )),
    <Anchored key="mailbox" name="mailbox">{(w, h) => <Mailbox width={w} height={h} />}</Anchored>,
  ];
  const count = useSteps(settled, pinned.length, 150);
  const small = useMemo(() => isPhone() || navigator.hardwareConcurrency <= 4, []);

  useEffect(() => {
    const update = () => {
      setPhone(isPhone());
      measureAnchors();
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    // Cards can change height without the page doing so, and he stands on them.
    document.querySelectorAll('.walk.on-card').forEach((e) => observer.observe(e.parentElement));
    return () => observer.disconnect();
  }, []);

  useEffect(() => { world.nightTarget = night ? 1 : 0; }, [night]);

  useEffect(() => {
    if (still) {
      world.intro = 99;
      return undefined;
    }
    const move = (e) => {
      if (e.pointerType === 'touch') return;
      world.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      world.pointerY = 1 - (e.clientY / window.innerHeight) * 2;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [still]);

  return (
    <Canvas
      frameloop="demand"
      shadows="percentage"
      dpr={[1, 1.25]}
      camera={{ fov: FOV, near: 1, far: 300, position: [0, 0, 15] }}
      gl={{ antialias: true, toneMapping: NeutralToneMapping, powerPreference: 'high-performance' }}
      // Checking every shader for errors stalls the first load, so only do it while developing.
      onCreated={({ gl }) => { gl.debug.checkShaderErrors = import.meta.env.DEV; }}
      eventSource={document.getElementById('root')}
      eventPrefix="client"
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <PageCamera />
      <Clockwork still={still} night={night} settled={settled} />
      {!still && <Governor />}
      <Reflections />
      <Globe phone={phone} small={small} still={still} settled={settled} onIntroEnd={onIntroEnd} />
      <Avatar still={still} />
      {pinned.slice(0, count)}
    </Canvas>
  );
};

export default GlobeCanvas;
