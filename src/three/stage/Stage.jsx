import { useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box3, MeshStandardMaterial, NeutralToneMapping, Vector3 } from 'three';
import { landmarks } from '../../data/landmarks';
import { prefersReducedMotion } from '../../lib/capabilities';
import { CampusModel } from '../Campus';
import { Character } from '../Character';
import { IslandModel } from '../globe/Islands';
import { places } from '../globe/places';
import { Reflections } from '../Studio';
import { glow, hasModel, stageModel } from './models';

function Model({ id }) {
  if (id === 'me') return <Character />;
  if (id === 'nit') return <CampusModel />;
  if (!hasModel(id)) return <IslandModel id={id} />;
  const { solid, bright, material } = stageModel(id);
  return (
    <>
      <mesh geometry={solid} material={material} castShadow receiveShadow />
      {bright && <mesh geometry={bright} material={glow} />}
    </>
  );
}

const isIsland = (id) => !hasModel(id) && !landmarks[id];
const SIZE = 3; // every model is shown at about the same size
const plate = new MeshStandardMaterial({ color: '#fff8f4', roughness: 0.6 });
const rim = new MeshStandardMaterial({ color: '#c6f432', roughness: 0.4 });

function Turntable({ id, dragRef, still }) {
  const island = isIsland(id); // islands bring their own ground
  const spin = useRef();
  const fit = useRef();
  const pop = useRef(still ? 1 : 0);

  // Centre the model on the plate and scale it to fit.
  useLayoutEffect(() => {
    const group = fit.current;
    group.scale.setScalar(1);
    group.position.set(0, 0, 0);
    spin.current.rotation.y = 0;
    spin.current.scale.setScalar(1);
    spin.current.updateWorldMatrix(true, true);
    const box = new Box3().setFromObject(group);
    // From world height to height above the plate.
    box.translate(new Vector3(0, -spin.current.getWorldPosition(new Vector3()).y, 0));
    const size = box.getSize(new Vector3());
    const middle = box.getCenter(new Vector3());
    const scale = island ? 2.5 / size.y : Math.min(SIZE / Math.hypot(size.x, size.z), 2.35 / size.y);
    group.scale.setScalar(scale);
    group.position.set(-middle.x * scale, -box.min.y * scale, -middle.z * scale);
  }, [id, island]);

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const d = dragRef.current;
    if (!d.held) {
      d.speed += ((still ? 0 : 0.35) - d.speed) * Math.min(1, dt * 1.6);
      d.angle += d.speed * dt;
    }
    pop.current = Math.min(1, pop.current + dt * 1.7);
    const t = pop.current;
    // Springs up a little past its size, then settles.
    const size = t === 1 ? 1 : 1 - Math.cos(t * Math.PI * 2.5) * Math.exp(-t * 5);
    spin.current.scale.setScalar(Math.max(0.001, size));
    spin.current.rotation.y = d.angle + (1 - t) * -2.5;
    spin.current.position.y = still ? 0 : Math.sin(clock.elapsedTime * 1.4) * 0.03;
  });

  return (
    <group position={[0, island ? -1.42 : -1.12, 0]}>
      {!island && (
        <>
          <mesh position={[0, -0.09, 0]} material={plate} receiveShadow><cylinderGeometry args={[1.75, 1.75, 0.16, 56]} /></mesh>
          <mesh position={[0, -0.24, 0]} material={rim}><cylinderGeometry args={[1.75, 1.68, 0.14, 56]} /></mesh>
        </>
      )}
      <group ref={spin}>
        <group ref={fit}><Model id={id} /></group>
      </group>
    </group>
  );
}

const day = ['#4aa9e6', '#bfe6f7'];

// A turntable with the clicked model on it. Drag to turn it.
const Stage = ({ id, zone }) => {
  const [still] = useState(prefersReducedMotion);
  const drag = useRef({ angle: -0.45, speed: 0.35, held: false, x: 0 });
  const place = places.find((p) => p.zone === (zone ?? landmarks[id]?.zone));
  const [top, low] = place ? place[document.documentElement.dataset.theme] : day;

  return (
    <div
      className="stage"
      style={{ background: `linear-gradient(180deg, ${top}, ${low})` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        Object.assign(drag.current, { held: true, x: e.clientX, speed: 0 });
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d.held) return;
        const step = (e.clientX - d.x) * 0.011;
        d.angle += step;
        d.speed = step * 40;
        d.x = e.clientX;
      }}
      onPointerUp={() => { drag.current.held = false; }}
      onPointerCancel={() => { drag.current.held = false; }}
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 1.5]}
        resize={{ offsetSize: true }} // the pop-up is still swinging up when this is measured
        camera={{ fov: 32, position: [0, 1.5, 7.4], near: 1, far: 30 }}
        onCreated={({ camera }) => camera.lookAt(0, 0.02, 0)}
        gl={{ antialias: true, alpha: true, toneMapping: NeutralToneMapping }}
        aria-hidden="true"
      >
        <Reflections />
        <hemisphereLight color="#dfeaff" groundColor="#8b7fc0" intensity={1.1} />
        <directionalLight position={[3, 6, 5]} color="#fff3e0" intensity={2.1} castShadow shadow-mapSize={[512, 512]} shadow-camera-left={-3} shadow-camera-right={3} shadow-camera-top={3} shadow-camera-bottom={-3} shadow-normalBias={0.03} />
        <Turntable key={id} id={id} dragRef={drag} still={still} />
      </Canvas>
    </div>
  );
};

export default Stage;
