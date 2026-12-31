import { ball, box, cone, cyl, join, once } from '../sculpt';
import { flower, islandBase } from './models';

const RED = '#e2383f';
const DARK = '#8f1d2c';

// A red pillar letter box, like the ones on Indian streets.
export const pillar = once(() =>
  join([
    cyl(0.5, 0.54, 0.2, '#26283f', { at: [0, 0.1, 0] }, 30),
    cyl(0.42, 0.42, 1.5, RED, { at: [0, 0.95, 0] }, 34),
    cyl(0.49, 0.49, 0.1, RED, { at: [0, 1.72, 0] }, 34),
    ball(0.47, RED, { at: [0, 1.76, 0], scale: [1, 0.42, 1] }, 28),
    cone(0.07, 0.14, DARK, { at: [0, 2.0, 0] }, 14),
    box(0.5, 0.1, 0.1, '#1a1c33', { at: [0, 1.46, 0.38] }, 0.03),
    box(0.58, 0.05, 0.14, DARK, { at: [0, 1.55, 0.4] }, 0.02),
    box(0.4, 0.3, 0.05, '#fff4ee', { at: [0, 1.1, 0.41] }, 0.02),
    [1.16, 1.09, 1.02].map((y) => box(0.26, 0.022, 0.02, '#26336b', { at: [0, y, 0.44] }, 0.005)),
    box(0.44, 0.4, 0.04, DARK, { at: [0, 0.58, 0.41] }, 0.02),
    ball(0.035, '#ffc52e', { at: [0.13, 0.58, 0.45] }, 10),
  ]),
);
export const lawn = once(() =>
  join([
    islandBase(61),
    [[-1.1, 0.7, '#ff7fa8'], [-0.8, 1.0, '#fffaf2'], [1.05, 0.75, '#ffb347'], [1.3, 0.2, '#fffaf2'], [-1.35, 0, '#b79cff']].map(([x, z, c]) =>
      flower(c).flat(Infinity).map((g) => g.translate(x, 0, z))),
  ]),
);
export const envelope = once(() =>
  join([
    box(0.72, 0.46, 0.035, '#fffaf2', {}, 0.015),
    [-1, 1].map((s) => box(0.41, 0.022, 0.012, '#c9bfd0', { at: [s * 0.17, 0.09, 0.02], rot: [0, 0, s * 0.62] }, 0.004)),
    cyl(0.065, 0.065, 0.03, '#f7437a', { at: [0, -0.02, 0.022], rot: [Math.PI / 2, 0, 0] }, 18),
  ]),
);
