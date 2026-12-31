import { ball, box, clay, cone, cyl, gloss, join, once, pill } from '../sculpt';
import {
  charminar, dbStack, flag, flower, gateway, library, conveyor, lit, padlock, peak, rack, tenants, trophy,
} from '../globe/models';
import { MeshBasicMaterial } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const INK = '#26336b';
const PINK = '#f7437a';
const LIME = '#c6f432';
const SUN = '#ffc52e';
const SKY = '#3aa7f0';
const LILAC = '#a58bff';

export const glow = new MeshBasicMaterial({ vertexColors: true });

const put = (parts, x, z = 0, y = 0, scale = 1, spin = 0) =>
  parts.flat(Infinity).map((g) => {
    const c = g.clone();
    c.userData = g.userData;
    return c.scale(scale, scale, scale).rotateY(spin).translate(x, y, z);
  });

const workshop = () => [
  box(1.35, 1, 1, '#fff4e6', { at: [0, 0.5, 0] }, 0.02),
  cone(1.12, 0.62, '#e8573f', { at: [0, 1.2, 0], rot: [0, Math.PI / 4, 0] }),
  box(0.32, 0.62, 0.05, '#2f6fde', { at: [-0.33, 0.33, 0.51] }, 0.02),
  lit(box(0.46, 0.4, 0.05, '#ffd98a', { at: [0.28, 0.55, 0.5] })),
  box(1.25, 0.62, 0.08, '#17224d', { at: [0.1, 1.95, 0.28] }, 0.03),
  cyl(0.03, 0.03, 0.7, '#17224d', { at: [0.1, 1.45, 0.25] }, 8),
  [[-0.36, 0.08, -0.9], [-0.36, -0.08, 0.9], [0.36, 0.08, 0.9], [0.36, -0.08, -0.9]].map(([x, y, turn]) =>
    lit(pill(0.03, 0.18, PINK, { at: [x + 0.1, y + 1.95, 0.35], rot: [0, 0, turn] }))),
  lit(pill(0.03, 0.34, LIME, { at: [0.1, 1.95, 0.35], rot: [0, 0, -0.35] })),
];

const lab = () => [
  put(rack(3), -0.95, -0.2, 0, 1, 0.3), put(rack(6), -0.1, -0.4),
  ball(0.42, LILAC, { at: [0.95, 0.95, 0] }, 24),
  [0, 1, 2, 3].map((i) => {
    const a = (i / 4) * Math.PI * 2 + 0.5;
    const p = [0.95 + Math.cos(a) * 0.72, 0.95 + Math.sin(a) * 0.55, 0.1];
    return ball(0.12, [LIME, PINK, SUN, SKY][i], { at: p }, 14);
  }),
  cyl(0.1, 0.24, 0.5, INK, { at: [0.95, 0.25, 0] }, 16),
];

const recipes = {
  workshop,
  meadow: () => [
    put(flower('#ff7fa8'), 0, 0.1, 0, 2.2), put(flower('#fffaf2'), -0.6, -0.1, 0, 1.8), put(flower('#b79cff'), 0.6, -0.15, 0, 1.7),
    put(flower('#ffb347'), 0.25, 0.5, 0, 1.2), put(flower('#fffaf2'), -0.35, 0.5, 0, 1.1),
  ],
  rack: () => [put(rack(5), -0.8), put(rack(6), 0), put(rack(9), 0.8)],
  database: dbStack,
  gateway,
  charminar,
  lab,
  peak: () => [put(peak(2.4, 4), 0), put(peak(1.5, 7), 1.3, 0.3), put(flag(LIME, 0.6), 0, 0, 2.38)],
  trophy,
  flag: () => [put(peak(1.1, 3), 0), put(flag(LIME, 1.3), 0, 0, 1.0)],
  tenants,
  multitenant: tenants,
  pipeline: conveyor,
  novarag: library,
  auth: padlock,
};

const glossy = new Set(['trophy', 'auth']);
const cache = {};

export const hasModel = (id) => id in recipes;
export const stageModel = (id) => {
  cache[id] ??= once(() => {
    const parts = recipes[id]().flat(Infinity);
    const bright = parts.filter((g) => g.userData.glow);
    return {
      // Shared parts are copied, because join() uses up what it is given.
      solid: join(parts.filter((g) => !g.userData.glow).map((g) => g.clone())),
      bright: bright.length ? mergeGeometries(bright) : null,
      material: glossy.has(id) ? gloss : clay,
    };
  });
  return cache[id]();
};
