import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color, MeshBasicMaterial, MeshStandardMaterial, Shape } from 'three';
import { Spot } from './globe/Spot';
import { OnHill } from './Meadow';
import { ball, box, clay, cyl, FONT, join, once, slab, textTexture } from './sculpt';
import { world } from './world';

// A toy version of the administration block at NIT Warangal: long windowed
// wings, a tower with a swooping roofline, a blue name panel and a porch.
const WALL = '#eef3fb';
const TOWER = '#a9cbee';

const palm = (x, z, h) => [
  cyl(0.022, 0.04, h, '#8a6a4a', { at: [x, h / 2, z] }, 8),
  Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2;
    return ball(0.16, i % 2 ? '#3f8f3a' : '#56a845', { at: [x + Math.cos(a) * 0.13, h - 0.01, z + Math.sin(a) * 0.13], rot: [0, -a, -0.45], scale: [1.15, 0.16, 0.34] }, 10);
  }),
];

const building = once(() => {
  const tower = new Shape();
  tower.moveTo(-0.52, 0);
  tower.lineTo(0.52, 0);
  tower.lineTo(0.52, 1.86);
  tower.quadraticCurveTo(0.12, 1.42, -0.52, 1.38);
  tower.closePath();
  return join([
    [-1, 1].map((s) => [
      box(1.4, 0.88, 0.7, WALL, { at: [s * 1.2, 0.44, 0] }, 0.02),
      box(1.46, 0.06, 0.78, '#ffffff', { at: [s * 1.2, 0.9, 0] }, 0.02),
      [0.3, 0.6].map((y) => box(1.42, 0.025, 0.74, '#c9d8ec', { at: [s * 1.2, y, 0] }, 0.01)),
      palm(s * 0.86, 1.0, 0.95),
      ball(0.13, '#4f9c38', { at: [s * 1.5, 0.07, 0.75], scale: [1.5, 0.9, 1] }, 12),
    ]),
    slab(tower, 0.55, TOWER, { at: [0, 0, -0.05] }),
    box(0.72, 0.4, 0.05, '#2f63b8', { at: [0, 1.12, 0.52] }, 0.02),
    Array.from({ length: 7 }, (_, i) => box(0.02, 0.17, 0.03, '#ffffff', { at: [-0.27 + i * 0.09, 0.79, 0.525] }, 0.005)),
    box(1.25, 0.13, 0.62, '#ffffff', { at: [0, 0.6, 0.8] }, 0.02),
    [-0.55, -0.2, 0.2, 0.55].map((x) => cyl(0.032, 0.032, 0.56, '#ffffff', { at: [x, 0.28, 1.04] }, 10)),
    [0, 1].map((i) => box(1.3 + i * 0.16, 0.05, 0.6 + i * 0.12, '#efe6d6', { at: [0, 0.055 - i * 0.05, 0.86] }, 0.01)),
    cyl(0.012, 0.012, 0.5, '#d5dbe6', { at: [0.05, 1.7, 0.2] }, 6),
    ['#138808', '#ffffff', '#ff9933'].map((c, i) => box(0.26, 0.055, 0.012, c, { at: [0.19, 1.8 + i * 0.055, 0.2] }, 0.002)),
  ]);
});

// Ground under the building, where the hill curves away.
const footing = once(() => join([box(4.1, 1.8, 1.9, '#5da93f', { at: [0, -0.9, 0.35] })]));

const windows = once(() =>
  join([
    [-1, 1].map((s) =>
      [0.15, 0.45, 0.75].map((y) =>
        Array.from({ length: 6 }, (_, i) => box(0.12, 0.15, 0.03, '#ffffff', { at: [s * 1.2 - 0.56 + i * 0.225, y, 0.35] }, 0.01)))),
    box(0.62, 0.19, 0.03, '#ffffff', { at: [0, 0.79, 0.505] }, 0.01),
    box(0.5, 0.42, 0.03, '#ffffff', { at: [0, 0.27, 0.51] }, 0.01),
  ]),
);

const glass = new MeshStandardMaterial({ color: '#35588c', emissive: '#ffb84d', roughness: 0.3 });
const glassDay = new Color('#35588c');
const glassNight = new Color('#ffd68a');

export function CampusModel() {
  const [panel, strip] = useMemo(() => {
    const name = textTexture(512, 284, (ctx) => {
      ctx.fillStyle = '#ffffff';
      ctx.font = `800 150px ${FONT}`;
      ctx.fillText('NIT', 256, 100);
      ctx.font = `800 74px ${FONT}`;
      ctx.fillText('WARANGAL', 256, 214);
    });
    const full = textTexture(1024, 80, (ctx) => {
      ctx.fillStyle = '#1f4f9e';
      ctx.font = `800 38px ${FONT}`;
      ctx.scale(980 / ctx.measureText('NATIONAL INSTITUTE OF TECHNOLOGY WARANGAL').width, 1);
      ctx.fillText('NATIONAL INSTITUTE OF TECHNOLOGY WARANGAL', 512 / ctx.getTransform().a, 42);
    });
    return [name, full].map((map) => new MeshBasicMaterial({ map, transparent: true }));
  }, []);

  // Windows light up at night, on the hill only.
  useFrame(() => {
    glass.color.lerpColors(glassDay, glassNight, world.night);
    glass.emissiveIntensity = world.night * 1.3;
  });

  return (
    <>
      <mesh geometry={building()} material={clay} castShadow receiveShadow />
      <mesh geometry={windows()} material={glass} />
      <mesh position={[0, 1.12, 0.55]} material={panel}>
        <planeGeometry args={[0.68, 0.377]} />
      </mesh>
      <mesh position={[0, 0.6, 1.115]} material={strip}>
        <planeGeometry args={[1.2, 0.094]} />
      </mesh>
    </>
  );
}

export const Campus = () => (
  <OnHill x={4.1} z={-1.9} spin={-0.35} upright={0.72} scale={1} sink={-0.12}>
    <CampusModel />
    <mesh geometry={footing()} material={clay} receiveShadow />
    <Spot id="nit" stop={0} size={[3.9, 1.7, 1.4]} at={[0, 0.85, 0.3]} />
  </OnHill>
);
