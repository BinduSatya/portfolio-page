import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, MeshStandardMaterial, SphereGeometry } from 'three';
import { ui } from '../../lib/store';
import { ball, box, clay, cone, cyl, join, once, pill } from '../sculpt';
import { islandBase } from './models';
import { noRaycast, onlyScene } from './page';

const INK = '#26336b';
const PINK = '#f7437a';
const LIME = '#c6f432';
const SUN = '#ffc52e';
const SKY = '#3aa7f0';
const CLOUD = '#fff4ee';

const cylinderStack = (x, z, r, color, light) => [0.16, 0.46, 0.76].map((y) => [
  cyl(r, r, 0.24, color, { at: [x, y, z] }, 26),
  cyl(r * 1.03, r * 1.03, 0.045, light, { at: [x, y + 0.14, z] }, 26),
]);

// UnifyData: four different sources feed one database.
const sources = [[-1.1, 0.45], [-0.75, -0.8], [0.75, -0.8], [1.1, 0.45]];
const unify = once(() =>
  join([
    islandBase(3),
    cylinderStack(0, 0, 0.46, SKY, CLOUD),
    box(0.4, 0.5, 0.1, CLOUD, { at: [-1.1, 0.28, 0.45], rot: [0, 0.5, 0] }),
    [0.38, 0.28, 0.18].map((y) => box(0.26, 0.035, 0.03, INK, { at: [-1.075, y, 0.505], rot: [0, 0.5, 0] }, 0.01)),
    box(0.42, 0.42, 0.42, PINK, { at: [-0.75, 0.22, -0.8], rot: [0, 0.4, 0] }, 0.08),
    cyl(0.23, 0.23, 0.42, LIME, { at: [0.75, 0.22, -0.8] }, 22),
    box(0.42, 0.34, 0.3, SUN, { at: [1.1, 0.18, 0.45], rot: [0, -0.5, 0] }, 0.06),
    ball(0.1, INK, { at: [1.1, 0.38, 0.45] }, 12),
  ]),
);
const packet = new MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: 0.6, roughness: 0.4 });
const packetShape = new SphereGeometry(0.085, 12, 8);
function Packets() {
  const group = useRef();
  useFrame(({ clock }) => {
    group.current.children.forEach((dot, i) => {
      const [x, z] = sources[i % 4];
      const t = (clock.elapsedTime * 0.45 + i * 0.29) % 1;
      dot.position.set(x * (1 - t), 0.5 + Math.sin(t * Math.PI) * 0.6 + t * 0.45, z * (1 - t));
      dot.scale.setScalar(Math.min(1, (1 - t) * 6, t * 6));
    });
  });
  return (
    <group ref={group}>
      {Array.from({ length: 8 }, (_, i) => <mesh key={i} geometry={packetShape} material={packet} raycast={noRaycast} />)}
    </group>
  );
}

// HR assistant: a helpful robot, with one walled-off office per tenant.
const hr = once(() =>
  join([
    islandBase(5),
    box(0.6, 0.5, 0.42, CLOUD, { at: [0, 0.36, 0.45] }, 0.13),
    box(0.74, 0.54, 0.5, CLOUD, { at: [0, 0.94, 0.45] }, 0.18),
    box(0.58, 0.32, 0.06, INK, { at: [0, 0.95, 0.69] }, 0.03),
    [-0.13, 0.13].map((x) => ball(0.055, LIME, { at: [x, 0.97, 0.725] }, 12)),
    pill(0.025, 0.12, INK, { at: [0, 1.28, 0.45] }), ball(0.06, PINK, { at: [0, 1.4, 0.45] }, 12),
    [-0.4, 0.4].map((x) => pill(0.07, 0.2, '#c9d4ee', { at: [x, 0.36, 0.48], rot: [0, 0, x * 0.8] })),
    [[-0.95, PINK], [0, SKY], [0.95, SUN]].map(([x, color]) => [
      box(0.56, 0.72, 0.42, color, { at: [x, 0.36, -0.75] }, 0.04),
      [0.22, 0.5].map((y) => [-0.12, 0.12].map((o) => box(0.12, 0.13, 0.03, CLOUD, { at: [x + o, y, -0.53] }, 0.01))),
    ]),
    [-0.47, 0.47].map((x) => box(0.05, 0.4, 0.8, '#d7deef', { at: [x, 0.2, -0.75] }, 0.01)),
  ]),
);

// DaileeCode: a monitor that plays today's solution, and a clapperboard.
const daily = once(() =>
  join([
    islandBase(8),
    box(1.6, 1.02, 0.12, INK, { at: [0, 0.94, -0.2] }, 0.05),
    box(1.44, 0.86, 0.03, '#5a41c8', { at: [0, 0.94, -0.13] }, 0.01),
    cyl(0.07, 0.07, 0.4, '#8391b0', { at: [0, 0.25, -0.2] }),
    cyl(0.34, 0.38, 0.07, '#8391b0', { at: [0, 0.04, -0.2] }),
    cyl(0.29, 0.29, 0.05, PINK, { at: [0, 0.94, -0.1], rot: [Math.PI / 2, 0, 0] }, 28),
    cone(0.15, 0.05, CLOUD, { at: [0.03, 0.94, -0.06], rot: [0, 0, -Math.PI / 2], scale: [1, 5, 0.3] }, 3),
    box(0.62, 0.4, 0.07, '#33417f', { at: [0.85, 0.24, 0.65], rot: [-0.15, -0.35, 0] }, 0.02),
    Array.from({ length: 4 }, (_, i) => box(0.13, 0.11, 0.08, i % 2 ? '#33417f' : CLOUD, { at: [0.66 + i * 0.13, 0.53 + i * 0.03, 0.55 + i * 0.045], rot: [0, -0.35, 0.22] }, 0.01)),
    [[-0.98, SUN], [-0.72, LIME]].map(([x, color], i) => box(0.2, 0.2, 0.2, color, { at: [x, 0.1, 0.7 - i * 0.05], rot: [0, i + 0.4, 0] }, 0.05)),
  ]),
);

// ZeroTouch: a receipt slides through a scanner and comes out approved.
const zeroTouch = once(() =>
  join([
    islandBase(12),
    box(1.3, 0.3, 0.85, CLOUD, { at: [0, 0.17, 0] }, 0.08),
    [-0.56, 0.56].map((x) => box(0.18, 0.85, 0.5, '#5a41c8', { at: [x, 0.62, 0] }, 0.05)),
    box(1.3, 0.24, 0.5, '#5a41c8', { at: [0, 1.12, 0] }, 0.07),
    box(0.8, 0.035, 0.06, LIME, { at: [0, 0.98, 0.1] }, 0.01),
    ball(0.055, LIME, { at: [0.45, 1.14, 0.26] }, 10),
    [0, 1, 2].map((i) => cyl(0.19, 0.19, 0.075, SUN, { at: [1.12, 0.05 + i * 0.09, 0.7 - i * 0.02] }, 22)),
    cyl(0.19, 0.19, 0.075, '#e9a51c', { at: [0.8, 0.05, 0.98] }, 22),
  ]),
);
const receipt = once(() =>
  join([
    box(0.5, 0.025, 0.8, '#ffffff', {}, 0.01),
    [-0.25, -0.12, 0.01].map((z, i) => box(0.34 - i * 0.06, 0.012, 0.04, INK, { at: [-0.03 * i, 0.017, z] }, 0.005)),
    box(0.2, 0.012, 0.09, PINK, { at: [0.08, 0.017, 0.24] }, 0.005),
  ]),
);
function Receipt() {
  const ref = useRef();
  useFrame(({ clock }) => { ref.current.position.z = Math.sin(clock.elapsedTime * 0.9) * 0.55; });
  return <mesh ref={ref} position={[0, 0.38, 0]} geometry={receipt()} material={clay} raycast={noRaycast} />;
}

// Gopuram: named after a temple tower, so that is what stands here.
const gopuram = once(() => {
  const tiers = [SUN, PINK, SKY, SUN, PINK];
  return join([
    islandBase(17),
    box(1.5, 0.46, 0.86, '#e9d3b0', { at: [0, 0.23, -0.15] }, 0.03),
    box(0.36, 0.38, 0.06, INK, { at: [0, 0.19, 0.29] }, 0.02),
    tiers.map((color, i) => {
      const w = 1.32 - i * 0.2;
      const y = 0.58 + i * 0.25;
      return [
        box(w, 0.19, 0.76 - i * 0.09, color, { at: [0, y, -0.15] }, 0.03),
        box(w + 0.09, 0.05, 0.84 - i * 0.09, CLOUD, { at: [0, y + 0.12, -0.15] }, 0.01),
        Array.from({ length: 5 - i }, (_, k) => box(0.09, 0.12, 0.05, CLOUD, { at: [(k - (4 - i) / 2) * 0.22, y, 0.24 - i * 0.045] }, 0.02)),
      ];
    }),
    cyl(0.19, 0.19, 0.5, '#e08a12', { at: [0, 1.83, -0.15], rot: [0, 0, Math.PI / 2] }, 18),
    [-0.15, 0, 0.15].map((x) => cone(0.045, 0.2, SUN, { at: [x, 2.1, -0.15] }, 10)),
  ]);
});
const bubble = (color) =>
  join([
    box(0.52, 0.34, 0.14, color, {}, 0.07),
    cone(0.08, 0.16, color, { at: [-0.12, -0.22, 0], rot: [Math.PI, 0, 0.3] }, 8),
    [-0.12, 0, 0.12].map((x) => ball(0.034, INK, { at: [x, 0, 0.075] }, 8)),
  ]);
const bubbles = once(() => [bubble(LIME), bubble(CLOUD)]);
function Bubbles({ spots }) {
  const group = useRef();
  useFrame(({ clock }) => {
    group.current.children.forEach((b, i) => { b.position.y = spots[i][1] + Math.sin(clock.elapsedTime * 1.5 + i * 2) * 0.08; });
  });
  return (
    <group ref={group}>
      {spots.map((at, i) => <mesh key={i} position={at} geometry={bubbles()[i % 2]} material={clay} raycast={noRaycast} />)}
    </group>
  );
}

// The bare model, for the pop-up.
export function IslandModel({ id }) {
  const { model, Extra } = scenes[id];
  return (
    <>
      <mesh geometry={model()} material={clay} />
      {Extra && <Extra />}
    </>
  );
}

const scenes = {
  unifydata: { model: unify, Extra: Packets },
  'hr-assistant': { model: hr, Extra: () => <Bubbles spots={[[0.82, 1.15, 0.5], [-0.85, 1.35, 0.3]]} /> },
  daileecode: { model: daily },
  zerotouch: { model: zeroTouch, Extra: Receipt },
  gopuram: { model: gopuram, Extra: () => <Bubbles spots={[[1.08, 0.95, 0.55], [-1.1, 1.25, 0.45]]} /> },
};

export function Island({ id, order, width, height }) {
  const ref = useRef();
  const hover = useRef(0);
  const { model, Extra } = scenes[id];
  const geometry = useMemo(() => model(), [model]);
  const base = order % 2 ? 0.35 : -0.35; // face the text beside it

  useFrame(({ clock, pointer }, dt) => {
    const t = clock.elapsedTime;
    const island = ref.current;
    island.position.y = Math.sin(t * 0.9 + order * 1.7) * 0.09;
    island.rotation.y = MathUtils.damp(island.rotation.y, base + pointer.x * 0.25 + hover.current * 0.35, 4, dt);
    const s = MathUtils.damp(island.scale.x, 1 + hover.current * 0.06, 9, dt);
    island.scale.setScalar(s);
  });

  const fit = Math.min(width / 3.9, height / 4.1);
  return (
    <group scale={fit} position={[0, -0.12 * fit, 0]} rotation={[0.42, 0, 0]}>
      <group ref={ref} rotation={[0, base, 0]}>
        <mesh
          geometry={geometry}
          material={clay}
          onClick={onlyScene(() => ui.set({ project: id }))}
          onPointerOver={() => { hover.current = 1; document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { hover.current = 0; document.body.style.cursor = ''; }}
        />
        {Extra && <Extra />}
      </group>
    </group>
  );
}
