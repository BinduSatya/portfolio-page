import { Path, Shape } from 'three';
import { ball, box, cyl, join, once, ring, slab } from './sculpt';

// Shared models: mechanical parts, computer hardware and system-design symbols.
const INK = '#26336b';
const STEEL = '#aab6cf';
const LIME = '#c6f432';
const SUN = '#ffc52e';
const SKY = '#3aa7f0';
const CLOUD = '#fff4ee';

const gearShape = (teeth, outer, inner, hole) => {
  const shape = new Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    [[0, inner], [0.2, inner], [0.3, outer], [0.6, outer], [0.7, inner]].forEach(([f, r], k) => {
      const p = [Math.cos(a + f * step) * r, Math.sin(a + f * step) * r];
      if (i === 0 && k === 0) shape.moveTo(...p);
      else shape.lineTo(...p);
    });
  }
  shape.closePath();
  shape.holes.push(new Path().absarc(0, 0, hole, 0, Math.PI * 2, true));
  return shape;
};

const gear = (teeth, r, color, hub) =>
  join([
    slab(gearShape(teeth, r, r * 0.8, r * 0.3), 0.16, color, { at: [0, 0, -0.08] }, 0.02),
    ring(r * 0.34, r * 0.09, hub, { at: [0, 0, 0.08] }),
  ]);

export const gearBig = once(() => gear(12, 0.62, SUN, '#e08a12'));
export const gearSmall = once(() => gear(8, 0.42, SKY, '#1c6fb5'));

export const chip = once(() =>
  join([
    box(1.05, 0.12, 1.05, '#1f7a58', {}, 0.03),
    box(0.66, 0.1, 0.66, STEEL, { at: [0, 0.1, 0] }, 0.03),
    box(0.3, 0.03, 0.05, INK, { at: [-0.1, 0.16, -0.12] }, 0.01),
    box(0.42, 0.03, 0.05, INK, { at: [-0.04, 0.16, 0] }, 0.01),
    Array.from({ length: 6 }, (_, i) => -0.4 + i * 0.16).map((o) =>
      [-1, 1].map((s) => [
        box(0.07, 0.05, 0.16, SUN, { at: [o, -0.02, s * 0.57] }, 0.01),
        box(0.16, 0.05, 0.07, SUN, { at: [s * 0.57, -0.02, o] }, 0.01),
      ])),
  ]),
);

const disk = (y, color) => [
  cyl(0.46, 0.46, 0.27, color, { at: [0, y, 0] }, 30),
  cyl(0.47, 0.47, 0.045, CLOUD, { at: [0, y + 0.15, 0] }, 30),
  ball(0.03, LIME, { at: [0.2, y - 0.01, 0.42] }, 8),
  ball(0.03, LIME, { at: [0.1, y - 0.01, 0.45] }, 8),
];
export const database = once(() => join([disk(-0.34, '#2b86d9'), disk(0, SKY), disk(0.34, '#6cc3fa')]));
