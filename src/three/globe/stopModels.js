import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ball, box, cyl, once } from '../sculpt';
import { charminar, dbStack, gateway, islandBase, lit, palm, rack, tower } from './models';

const shift = (parts, x, z, scale = 1, spin = 0, y = 0) =>
  parts.flat(Infinity).map((g) => {
    const c = g.clone();
    c.scale(scale, scale, scale);
    c.rotateY(spin);
    c.translate(x, y, z);
    return c;
  });

// Each stop is where the work happened, plus a hint of the work itself.
export const stops = [
  // Mumbai, 2024: data pipelines at a bank
  once(() => mergeGeometries([
    islandBase(21), shift(gateway(), -0.25, -0.45, 0.78),
    shift(dbStack(), 1.12, 0.35, 0.5), shift(palm(1.1), -1.4, 0.1, 0.8),
    [0, 1, 2].map((i) => box(0.16, 0.16, 0.16, ['#f7437a', '#c6f432', '#3aa7f0'][i], { at: [0.62 - i * 0.28, 0.08, 0.75] }, 0.03)),
  ].flat(Infinity))),
  // Hyderabad, 2025: a SaaS platform for many tenants
  once(() => mergeGeometries([
    islandBase(33), shift(charminar(), -0.5, -0.35, 0.74),
    shift(tower(0.62, 1.7, '#5663c4', 9), 0.75, -0.65), shift(tower(0.5, 1.15, '#f7437a', 12), 1.2, -0.1),
    shift(palm(0.9), -1.42, 0.35, 0.8),
  ].flat(Infinity))),
  // Now: AI agents and queues
  once(() => mergeGeometries([
    islandBase(45), shift(rack(3), -0.95, -0.5, 0.85, 0.3), shift(rack(6), -0.2, -0.75, 0.85),
    ball(0.42, '#a58bff', { at: [0.8, 0.95, -0.35] }, 24),
    [0, 1, 2, 3].map((i) => {
      const a = (i / 4) * Math.PI * 2 + 0.5;
      return [
        ball(0.12, ['#c6f432', '#f7437a', '#ffc52e', '#3aa7f0'][i], { at: [0.8 + Math.cos(a) * 0.68, 0.95 + Math.sin(a) * 0.55, -0.3] }, 12),
        cyl(0.025, 0.025, 0.6, '#fff4ee', { at: [0.8 + Math.cos(a) * 0.4, 0.95 + Math.sin(a) * 0.33, -0.32], rot: [0, 0, Math.atan2(Math.sin(a) * 0.55, Math.cos(a) * 0.68) - Math.PI / 2] }, 8),
      ];
    }),
    cyl(0.1, 0.24, 0.5, '#26336b', { at: [0.8, 0.25, -0.35] }, 16),
    lit(box(0.3, 0.05, 0.05, '#c6f432', { at: [0.8, 0.12, -0.08] }, 0.01)),
  ].flat(Infinity))),
];
