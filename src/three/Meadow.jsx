import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  MeshLambertMaterial,
  Object3D,
  Quaternion,
  Vector3,
} from 'three';
import { gearBig, gearSmall } from './parts';
import { noRaycast } from './globe/page';
import { Spot } from './globe/Spot';
import { placeOnHill } from './place';
import { ball, clay, cyl, gloss, join, once } from './sculpt';
import { seeded, smooth, world } from './world';

const UP = new Vector3(0, 1, 0);

export function OnHill({ x, z, sink = 0, spin = 0, scale = 1, upright = 0, children }) {
  const ref = useRef();
  useLayoutEffect(() => {
    placeOnHill(ref.current, x, z, sink);
    ref.current.quaternion.slerp(new Quaternion(), upright);
    ref.current.rotateY(spin);
  }, [x, z, sink, spin, upright]);
  return (
    <group ref={ref} scale={scale}>
      {children}
    </group>
  );
}

const wind = { value: 0 };

const grassMaterial = new MeshLambertMaterial({
  fog: false,
  vertexColors: true,
  side: DoubleSide,
});
grassMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.uWind = wind;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nuniform float uWind;')
    .replace(
      '#include <begin_vertex>',
      /* glsl */ `#include <begin_vertex>
      vec3 root = vec3(instanceMatrix[3]);
      float gust = sin(uWind * 1.6 + root.x * 0.9 + root.z * 0.6) + 0.4 * sin(uWind * 3.7 + root.x * 3.0);
      transformed.x += gust * 0.35 * position.y * position.y * 4.0;`,
    )
    // Light every blade like the hill beneath it, which keeps the lawn soft.
    .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);');
};
// Undo the back-face flip so both sides of a blade match.
const compile = grassMaterial.onBeforeCompile;
grassMaterial.onBeforeCompile = (shader) => {
  compile(shader);
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <normal_fragment_begin>',
    '#include <normal_fragment_begin>\nnormal = normalize(vNormal);',
  );
};

function bladeGeometry() {
  const g = new BufferGeometry();
  const w = 0.016;
  const position = new Float32Array([-w, 0, 0, w, 0, 0, w * 0.7, 0.1, 0.012, -w, 0, 0, w * 0.7, 0.1, 0.012, -w * 0.7, 0.1, 0.012, -w * 0.7, 0.1, 0.012, w * 0.7, 0.1, 0.012, 0, 0.2, 0.05]);
  const low = [0.62, 0.72, 0.6];
  const mid = [0.85, 0.92, 0.8];
  const tip = [1.15, 1.12, 0.95];
  const color = new Float32Array([low, low, mid, low, mid, mid, mid, mid, tip].flat());
  g.setAttribute('position', new BufferAttribute(position, 3));
  g.setAttribute('color', new BufferAttribute(color, 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(27).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  return g;
}

// Grass for the home hill. The ground itself belongs to the globe.
export function Hill({ blades }) {
  const grass = useRef();
  const geometry = useMemo(() => bladeGeometry(), []);

  useLayoutEffect(() => {
    const random = seeded(42);
    const dummy = new Object3D();
    const color = new Color();
    const a = new Color('#4f9c38');
    const b = new Color('#8fce5b');
    const twist = new Quaternion();
    for (let i = 0; i < blades; i++) {
      // Only the side of the hill that the camera can see.
      const angle = random() * Math.PI * 2;
      const r = Math.sqrt(random());
      const x = Math.cos(angle) * r * 6.9;
      const z = Math.sin(angle) * r * 4.1 + 2.1;
      placeOnHill(dummy, x, z, 0.01);
      twist.setFromAxisAngle(UP, random() * Math.PI * 2);
      dummy.quaternion.multiply(twist);
      // A few tall tufts among a short lawn.
      const patch = Math.sin(x * 2.1 + 1) * Math.cos(z * 2.4) > 0.72 ? 1.9 : 1;
      dummy.scale.set(1, (0.55 + random() * 0.6) * patch * (1 - 0.8 * smooth(5.2, 6.7, Math.abs(x))), 1);
      dummy.updateMatrix();
      grass.current.setMatrixAt(i, dummy.matrix);
      grass.current.setColorAt(i, color.lerpColors(a, b, random() * 0.6 + 0.2 * Math.sin(x + z) + 0.2));
    }
    grass.current.instanceMatrix.needsUpdate = true;
    grass.current.instanceColor.needsUpdate = true;
  }, [blades]);

  useFrame((_, dt) => {
    wind.value += dt;
  });

  return (
    <instancedMesh ref={grass} args={[geometry, grassMaterial, blades]} receiveShadow frustumCulled={false} raycast={noRaycast} />
  );
}

const daisy = (height, petal, heart, lean, shift) =>
  join(
    [
      cyl(0.014, 0.02, height, '#4b9139', { at: [0, height / 2, 0] }, 5),
      join(
        [
          Array.from({ length: 9 }, (_, i) => {
            const a = (i / 9) * Math.PI * 2;
            return ball(0.042, petal, { at: [Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1], rot: [0, -a, 0.18], scale: [1.7, 0.45, 0.85] }, 8);
          }),
          ball(0.062, heart, { at: [0, 0.02, 0], scale: [1, 0.65, 1] }, 12),
        ],
        { at: [0, height, 0], rot: [0.65, 0, 0] },
      ),
    ],
    { at: shift, rot: [0.25, 0, lean] },
  );

const bunches = [
  { x: -5.1, z: 1.9, scale: 1.25 },
  { x: 2.6, z: 1.9, scale: 1.05, petal: '#ff7fa8', heart: '#ffe08a' },
  { x: -2.9, z: 0.6, scale: 0.8, petal: '#ffb347', heart: '#d9480f' },
  { x: 0.1, z: 1.3, scale: 0.7 },
  { x: 4.6, z: 0.9, scale: 1, petal: '#b79cff', heart: '#fff1b8' },
  { x: -6.2, z: 0.3, scale: 1.05, petal: '#ff7fa8', heart: '#ffe08a' },
  { x: 6.2, z: 0.5, scale: 1 },
];

// Every flower on the hill, merged into a single mesh.
const flowerField = once(() => {
  const spot = new Object3D();
  return join(
    bunches.map(({ x, z, scale, petal = '#fffaf2', heart = '#ffb81f' }) => {
      placeOnHill(spot, x, z);
      spot.scale.setScalar(scale);
      spot.updateMatrix();
      return join([
        daisy(0.5, petal, heart, 0, [0, 0, 0]),
        daisy(0.34, petal, heart, -0.25, [0.2, 0, 0.08]),
        daisy(0.38, petal, heart, 0.25, [-0.19, 0, 0.1]),
      ]).applyMatrix4(spot.matrix);
    }),
  );
});

export const Flowers = () => (
  <>
    <mesh geometry={flowerField()} material={clay} castShadow raycast={noRaycast} />
    {bunches.map(({ x, z, scale }) => (
      <OnHill key={x} x={x} z={z} scale={scale}><Spot id="meadow" stop={0} size={[0.7, 0.7, 0.4]} at={[0, 0.35, 0.05]} /></OnHill>
    ))}
  </>
);

// Two meshing gears, half sunk in the lawn: a nod to mechanical engineering.
export function HillGears() {
  const big = useRef();
  const small = useRef();
  useFrame((_, dt) => {
    big.current.rotation.z += dt * 0.35;
    small.current.rotation.z -= dt * 0.35 * 1.5;
  });
  return (
    <OnHill x={-3.9} z={-0.8} spin={0.3} upright={0.5} scale={1.05}>
      <mesh ref={big} position={[0, 0.3, 0]} geometry={gearBig()} material={gloss} castShadow />
      <mesh ref={small} position={[0.9, 0.42, 0]} rotation={[0, 0, 0.2]} geometry={gearSmall()} material={gloss} castShadow />
    </OnHill>
  );
}

const wings = once(() => ['#ff9d2e', '#f7437a'].map((color) => [1, -1].map((side) =>
  join([
    ball(0.08, color, { at: [side * 0.08, 0, -0.03], scale: [1.1, 0.12, 0.9] }, 10),
    ball(0.055, color, { at: [side * 0.06, 0, 0.07], scale: [1, 0.12, 0.8] }, 10),
  ]))));

const flights = [
  { centre: [-1.7, 1.5, 1.2], speed: 0.55, phase: 0 },
  { centre: [2.4, 1.2, 0.8], speed: 0.45, phase: 2 },
];

// Butterflies by day. They fold away at night, when the fireflies come out.
export function Butterflies() {
  const group = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const here = (1 - world.night) * world.day;
    group.current.visible = here > 0.05;
    group.current.children.forEach((b, i) => {
      const f = flights[i];
      const a = t * f.speed + f.phase;
      b.position.set(
        f.centre[0] + Math.sin(a) * 0.9,
        f.centre[1] + Math.sin(a * 2.3) * 0.25,
        f.centre[2] + Math.cos(a * 0.8) * 0.6,
      );
      b.rotation.y = Math.cos(a) * 0.9;
      b.scale.setScalar(here);
      const flap = 0.35 + Math.abs(Math.sin(t * 9 + i)) * 0.95;
      b.children[0].rotation.z = flap;
      b.children[1].rotation.z = -flap;
    });
  });
  return (
    <group ref={group}>
      {flights.map((f, i) => (
        <group key={i}>
          <mesh geometry={wings()[i][0]} material={clay} />
          <mesh geometry={wings()[i][1]} material={clay} />
        </group>
      ))}
    </group>
  );
}
