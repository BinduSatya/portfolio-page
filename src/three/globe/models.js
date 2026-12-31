import { CylinderGeometry, Path, Shape } from 'three';
import { chip, database } from '../parts';
import { ball, box, cone, cyl, paint, ring, slab } from '../sculpt';
import { seeded } from '../world';

// Scenery. Every model stands on y = 0 and returns a list of painted parts.
// Parts wrapped in lit() glow, like windows and lamps.
export const lit = (g) => {
  g.userData.glow = true;
  return g;
};

const INK = '#26336b';
const CREAM = '#fff4ee';
const PINK = '#f7437a';
const LIME = '#c6f432';
const SUN = '#ffc52e';
const SKY = '#3aa7f0';
const LILAC = '#a58bff';
const LAMP = '#ffd98a';

// A wall with a pointed arch cut through it.
const archWall = (w, h, archW, archH, depth, color, at) => {
  const s = new Shape();
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath();
  const hole = new Path();
  const a = archW / 2;
  hole.moveTo(-a, 0.001); hole.lineTo(-a, archH * 0.55);
  hole.quadraticCurveTo(-a, archH * 0.86, 0, archH);
  hole.quadraticCurveTo(a, archH * 0.86, a, archH * 0.55);
  hole.lineTo(a, 0.001); hole.closePath();
  s.holes.push(hole);
  return slab(s, depth, color, { at: [at[0], at[1], at[2] - depth / 2] });
};

// Charminar, Hyderabad.
export const charminar = () => {
  const wall = '#ecd9b8';
  const trim = '#cdb189';
  return [
    archWall(1.5, 1.25, 0.72, 0.98, 0.24, wall, [0, 0, 0.62]),
    archWall(1.5, 1.25, 0.72, 0.98, 0.24, wall, [0, 0, -0.62]),
    [-1, 1].map((s) => box(0.24, 1.25, 1.2, wall, { at: [s * 0.63, 0.625, 0] }, 0.02)),
    box(1.6, 0.07, 1.6, trim, { at: [0, 1.29, 0] }, 0.02),
    box(1.42, 0.26, 1.42, wall, { at: [0, 1.45, 0] }, 0.02),
    Array.from({ length: 6 }, (_, i) => box(0.12, 0.16, 0.03, INK, { at: [-0.5 + i * 0.2, 1.45, 0.71] }, 0.03)),
    box(1.5, 0.06, 1.5, trim, { at: [0, 1.61, 0] }, 0.02),
    box(1.3, 0.1, 1.3, wall, { at: [0, 1.69, 0] }, 0.02),
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => {
      const p = (y) => [x * 0.72, y, z * 0.72];
      return [
        cyl(0.16, 0.19, 1.6, wall, { at: p(0.8) }, 12),
        [1.3, 1.62, 2.12, 2.56].map((y) => cyl(0.23, 0.18, 0.09, trim, { at: p(y) }, 12)),
        cyl(0.14, 0.16, 1.05, wall, { at: p(2.1) }, 12),
        ball(0.16, wall, { at: p(2.72), scale: [1, 1.15, 1] }, 14),
        cone(0.035, 0.26, SUN, { at: p(3.0) }, 8),
      ];
    }),
  ];
};

// Gateway of India, Mumbai.
export const gateway = () => {
  const stone = '#dcb27e';
  const trim = '#b98c5a';
  return [
    archWall(1.2, 1.75, 0.64, 1.25, 0.6, stone, [0, 0, 0]),
    [-1, 1].map((s) => [
      archWall(0.86, 1.3, 0.24, 0.66, 0.55, stone, [s * 1.03, 0, 0]),
      box(0.95, 0.07, 0.66, trim, { at: [s * 1.03, 1.1, 0] }, 0.02),
      box(0.9, 0.06, 0.6, trim, { at: [s * 1.03, 1.32, 0] }, 0.02),
      [-0.28, 0.28].map((z) => [
        cyl(0.12, 0.14, 1.9, stone, { at: [s * 0.6, 0.95, z] }, 8),
        cyl(0.17, 0.14, 0.08, trim, { at: [s * 0.6, 1.5, z] }, 8),
        cyl(0.17, 0.14, 0.08, trim, { at: [s * 0.6, 1.92, z] }, 8),
        cyl(0.1, 0.1, 0.24, stone, { at: [s * 0.6, 2.06, z] }, 8),
        ball(0.13, trim, { at: [s * 0.6, 2.2, z], scale: [1, 1.1, 1] }, 12),
        cone(0.02, 0.16, trim, { at: [s * 0.6, 2.4, z] }, 6),
      ]),
    ]),
    box(1.3, 0.08, 0.7, trim, { at: [0, 1.42, 0] }, 0.02),
    box(1.26, 0.07, 0.66, trim, { at: [0, 1.78, 0] }, 0.02),
  ];
};

export const palm = (h = 1.6) => [
  cyl(0.04, 0.075, h, '#8a6a55', { at: [0, h / 2, 0] }, 8),
  Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return ball(0.32, i % 2 ? '#4c8f58' : '#5fa566', { at: [Math.cos(a) * 0.26, h - 0.03, Math.sin(a) * 0.26], rot: [0, -a, -0.5], scale: [1.15, 0.14, 0.32] }, 10);
  }),
];

export const pine = (h, color = '#2f7a5c', snow = false) => [
  cyl(0.06 * h, 0.08 * h, 0.3 * h, '#6b4d44', { at: [0, 0.12 * h, 0] }, 7),
  [0, 1, 2].map((i) => [
    cone((0.42 - i * 0.1) * h, 0.5 * h, color, { at: [0, (0.45 + i * 0.27) * h, 0] }, 9),
    snow ? cone((0.25 - i * 0.05) * h, 0.24 * h, '#eaf1ff', { at: [0, (0.59 + i * 0.27) * h, 0] }, 9) : [],
  ]),
];

export const tower = (w, h, color, seed, lamp = LAMP) => {
  const random = seeded(seed);
  const columns = Math.max(2, Math.round(w / 0.2));
  const floors = Math.floor(h / 0.24);
  return [
    box(w, h, w * 0.8, color, { at: [0, h / 2, 0] }, 0.03),
    box(w * 0.5, 0.12, w * 0.4, color, { at: [0, h + 0.05, 0] }, 0.02),
    Array.from({ length: floors - 1 }, (_, y) =>
      Array.from({ length: columns }, (_, x) =>
        random() > 0.42 ? lit(box(0.085, 0.11, 0.02, lamp, { at: [(x - (columns - 1) / 2) * (w / columns), 0.24 + y * 0.24, w * 0.4 + 0.005] }, 0.01)) : [])),
  ];
};

export const wave = () => [-0.3, 0, 0.3].map((x) => ring(0.16, 0.022, '#a9dcf5', { at: [x, 0.01, 0], scale: [1, 0.55, 1] }, Math.PI));

export const rack = (seed) => {
  const random = seeded(seed);
  return [
    box(0.72, 1.7, 0.6, '#38468f', { at: [0, 0.85, 0] }, 0.04),
    Array.from({ length: 7 }, (_, i) => [
      box(0.6, 0.16, 0.03, '#1a2350', { at: [0, 0.25 + i * 0.21, 0.3] }, 0.01),
      [0, 1, 2].map((k) => lit(box(0.045, 0.045, 0.02, random() > 0.25 ? LIME : PINK, { at: [0.08 + k * 0.08, 0.25 + i * 0.21, 0.32] }, 0.005))),
    ]),
  ];
};

export const peak = (h, seed) => {
  const jag = (r1, r2, height, y, color) => {
    const g = new CylinderGeometry(r1, r2, height, 7, 2);
    const p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const k = 1 + 0.16 * Math.sin(a * 2 + seed) + 0.09 * Math.sin(a * 5 + p.getY(i) * 3);
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    const flat = g.toNonIndexed();
    flat.computeVertexNormals();
    return paint(flat, color, { at: [0, y, 0] });
  };
  return [jag(h * 0.24, h * 0.68, h * 0.62, h * 0.3, '#5a6c9f'), jag(0.02, h * 0.245, h * 0.4, h * 0.805, '#eaf1ff')];
};

export const flag = (color, h = 1) => {
  const s = new Shape();
  s.moveTo(0, 0); s.lineTo(0.5, 0.15); s.lineTo(0, 0.32); s.closePath();
  return [cyl(0.02, 0.02, h, CREAM, { at: [0, h / 2, 0] }, 7), slab(s, 0.02, color, { at: [0.02, h - 0.34, 0] })];
};

export const trophy = () => [
  box(0.62, 0.3, 0.5, INK, { at: [0, 0.15, 0] }, 0.04),
  cyl(0.07, 0.17, 0.3, SUN, { at: [0, 0.44, 0] }, 16),
  cyl(0.34, 0.14, 0.5, SUN, { at: [0, 0.82, 0] }, 22),
  cyl(0.36, 0.36, 0.05, '#ffe08a', { at: [0, 1.08, 0] }, 22),
  [-1, 1].map((s) => ring(0.15, 0.035, SUN, { at: [s * 0.36, 0.86, 0] })),
];

export const tree = (color = '#4f9b56') => [
  cyl(0.07, 0.1, 0.7, '#7a5747', { at: [0, 0.35, 0] }, 8),
  ball(0.48, color, { at: [0, 1.02, 0] }, 14),
  ball(0.34, color, { at: [0.32, 0.86, 0.1] }, 12),
  ball(0.32, color, { at: [-0.32, 0.84, 0.05] }, 12),
];

export const flower = (petal) => [
  cyl(0.02, 0.025, 0.4, '#4b9139', { at: [0, 0.2, 0] }, 5),
  Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2;
    return ball(0.07, petal, { at: [Math.cos(a) * 0.11, 0.42 + Math.sin(a) * 0.11, 0.02], scale: [1, 1, 0.5] }, 8);
  }),
  ball(0.065, SUN, { at: [0, 0.42, 0.05] }, 10),
];

// Shared parts from the hero, lifted so that they stand on the ground.
const raised = (model, y, rot = [0, 0, 0], scale = 1) => () => {
  const g = model().clone();
  if (rot[0]) g.rotateX(rot[0]);
  if (rot[2]) g.rotateZ(rot[2]);
  g.scale(scale, scale, scale);
  g.translate(0, y, 0);
  return [g];
};
export const dbStack = raised(database, 0.5);
export const chipTile = raised(chip, 0.62, [1.25, 0, 0], 1.1);

// Grass top over a tapering rock, for anything that floats.
export const islandBase = (seed) => {
  const random = seeded(seed);
  const rock = (r1, r2, h, y, color) => {
    const g = new CylinderGeometry(r1, r2, h, 11, 3);
    const p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      // Jitter by angle and height so shared corners stay together.
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const k = 1 + 0.12 * Math.sin(a * 3 + p.getY(i) * 5 + seed) + 0.06 * Math.sin(a * 5 + seed * 2);
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    const flat = g.toNonIndexed();
    flat.computeVertexNormals();
    return paint(flat, color, { at: [0, y, 0] });
  };
  return [
    cyl(1.72, 1.66, 0.2, '#6dbb48', { at: [0, -0.1, 0] }, 36),
    cyl(1.66, 1.5, 0.16, '#4f9638', { at: [0, -0.26, 0] }, 36),
    rock(1.45, 0.95, 0.6, -0.6, '#8b6a58'),
    rock(0.92, 0.12, 0.85, -1.28, '#6e5147'),
    Array.from({ length: 16 }, () => {
      const a = random() * Math.PI * 2;
      const r = 1.25 + random() * 0.36;
      return cone(0.045, 0.16 + random() * 0.1, random() > 0.5 ? '#86cf58' : '#58a53b', { at: [Math.cos(a) * r, 0.07, Math.sin(a) * r] }, 4);
    }),
  ];
};

// Three walled-off houses behind one front desk.
export const tenants = () => [
  [[-1.15, PINK], [0, SKY], [1.15, SUN]].map(([x, color]) => [
    box(0.8, 0.95, 0.6, color, { at: [x, 0.475, -0.55] }, 0.05),
    box(0.88, 0.09, 0.68, CREAM, { at: [x, 0.98, -0.55] }, 0.03),
    [0.32, 0.66].map((y) => [-0.18, 0.18].map((o) => box(0.16, 0.18, 0.03, CREAM, { at: [x + o, y, -0.24] }, 0.01))),
  ]),
  [-0.575, 0.575].map((x) => box(0.06, 0.6, 1.0, '#d7deef', { at: [x, 0.3, -0.55] }, 0.02)),
  box(0.9, 0.42, 0.4, '#5a41c8', { at: [0, 0.21, 0.75] }, 0.07),
  box(1.0, 0.07, 0.48, CREAM, { at: [0, 0.44, 0.75] }, 0.03),
  lit(ball(0.07, LIME, { at: [0.3, 0.53, 0.8] }, 12)),
  [-1.15, 0, 1.15].map((x) => [0.2, 0.45, 0.7].map((t) => ball(0.05, LIME, { at: [x * t, 0.06, 0.5 - t * 0.7] }, 8))),
];

// Pages ride a belt into the scanner and come out as text.
export const conveyor = () => [
  box(3.3, 0.16, 0.8, INK, { at: [0, 0.42, 0] }, 0.07),
  [-1.4, -0.7, 0, 0.7, 1.4].map((x) => cyl(0.1, 0.1, 0.84, '#8391b0', { at: [x, 0.33, 0], rot: [Math.PI / 2, 0, 0] }, 14)),
  [-1.3, 1.3].map((x) => box(0.14, 0.3, 0.6, '#8391b0', { at: [x, 0.15, 0] }, 0.03)),
  box(0.95, 0.95, 1.0, '#5a41c8', { at: [0.1, 0.98, 0] }, 0.1),
  box(0.6, 0.16, 0.03, '#1a2350', { at: [0.1, 1.2, 0.5] }, 0.02),
  [0, 1, 2].map((k) => lit(box(0.09, 0.07, 0.02, [LIME, SUN, PINK][k], { at: [-0.07 + k * 0.17, 1.2, 0.525] }, 0.01))),
  [-1.35, -0.8].map((x) => [
    box(0.42, 0.04, 0.55, '#ffffff', { at: [x, 0.53, 0] }, 0.01),
    [-0.15, 0, 0.15].map((z) => box(0.28, 0.015, 0.05, INK, { at: [x, 0.555, z] }, 0.005)),
  ]),
  [0.95, 1.35].map((x, i) => box(0.28, 0.28, 0.28, i ? LIME : SKY, { at: [x, 0.65, 0] }, 0.05)),
];

// A shelf of documents, the chosen page lit up, and the model that reads it.
export const library = () => [
  box(1.7, 0.1, 0.55, INK, { at: [-0.75, 0.05, 0] }, 0.03),
  [PINK, SKY, SUN, '#5a41c8', LIME, PINK, SKY].map((c, i) => box(0.18, 0.75 + (i % 3) * 0.12, 0.45, c, { at: [-1.42 + i * 0.22, 0.48 + (i % 3) * 0.06, 0] }, 0.03)),
  lit(box(0.5, 0.62, 0.03, '#fffbe0', { at: [0.35, 0.95, 0.25], rot: [0, -0.3, 0.1] }, 0.02)),
  [0.12, 0, -0.12].map((y) => box(0.32, 0.04, 0.02, INK, { at: [0.35, 0.95 + y, 0.28], rot: [0, -0.3, 0.1] }, 0.005)),
  ball(0.42, LILAC, { at: [1.3, 0.75, 0] }, 26),
  [-0.13, 0.13].map((x) => ball(0.05, INK, { at: [1.3 + x, 0.8, 0.39] }, 10)),
  cyl(0.16, 0.3, 0.32, INK, { at: [1.3, 0.16, 0] }, 20),
];

export const padlock = () => [
  ring(0.42, 0.11, '#aab6cf', { at: [0, 1.15, 0] }, Math.PI),
  [-0.42, 0.42].map((x) => cyl(0.11, 0.11, 0.35, '#aab6cf', { at: [x, 1.0, 0] }, 16)),
  box(1.3, 0.95, 0.5, SUN, { at: [0, 0.48, 0] }, 0.14),
  cyl(0.13, 0.13, 0.06, INK, { at: [0, 0.56, 0.25], rot: [Math.PI / 2, 0, 0] }, 20),
  box(0.1, 0.28, 0.05, INK, { at: [0, 0.4, 0.26] }, 0.02),
  ring(0.2, 0.06, PINK, { at: [1.15, 0.8, 0.2] }),
  box(0.09, 0.62, 0.09, PINK, { at: [1.15, 0.32, 0.2] }, 0.02),
  [0.08, 0.24].map((y) => box(0.2, 0.08, 0.09, PINK, { at: [1.25, y, 0.2] }, 0.02)),
];

// --- What each section is about ---

// Where the engineering started: a college block with a mortarboard on top.
export const college = () => [
  box(2.6, 0.95, 0.8, CREAM, { at: [0, 0.475, 0] }, 0.03),
  box(0.8, 1.25, 0.95, '#b9d4ee', { at: [0, 0.625, 0.02] }, 0.03),
  [-1.05, -0.65, 0.65, 1.05].map((x) => [0.3, 0.66].map((y) => lit(box(0.22, 0.2, 0.03, '#8fc6ee', { at: [x, y, 0.41] }, 0.01)))),
  box(0.26, 0.45, 0.04, '#2f6fde', { at: [0, 0.23, 0.5] }, 0.01),
  mortarboard().map((g) => g.scale(0.85, 0.85, 0.85).translate(0, 1.2, 0)),
];
export const mortarboard = () => [
  cyl(0.34, 0.38, 0.3, INK, { at: [0, 0.2, 0] }, 22),
  box(1.05, 0.07, 1.05, INK, { at: [0, 0.39, 0], rot: [0, Math.PI / 4, 0] }, 0.02),
  ball(0.05, SUN, { at: [0, 0.45, 0] }, 10),
  cyl(0.015, 0.015, 0.4, SUN, { at: [0.52, 0.24, 0.2] }, 6), ball(0.05, SUN, { at: [0.52, 0.04, 0.2], scale: [1, 1.6, 1] }, 8),
];
export const cloud = () => [
  [[-0.7, 0, 0.42], [0, 0.22, 0.6], [0.65, 0.02, 0.45], [0.1, -0.08, 0.5], [-0.35, -0.08, 0.42]].map(([x, y, r]) => ball(r, '#ffffff', { at: [x, 2.1 + y, 0], scale: [1, 0.85, 0.8] }, 16)),
  // Servers hang from it on wires.
  [-0.55, 0, 0.55].map((x, i) => [
    cyl(0.02, 0.02, 0.9, '#aab6cf', { at: [x, 1.35, 0] }, 6),
    box(0.4, 0.34, 0.34, [PINK, SKY, SUN][i], { at: [x, 0.8, 0] }, 0.05),
    lit(box(0.22, 0.05, 0.02, LIME, { at: [x, 0.84, 0.18] }, 0.01)),
  ]),
];

// A screen full of code.
export const monitor = (seed = 3) => {
  const random = seeded(seed);
  return [
    cyl(0.32, 0.36, 0.05, '#aab6cf', { at: [0, 0.03, 0] }, 20), box(0.1, 0.4, 0.08, '#aab6cf', { at: [0, 0.22, 0] }, 0.02),
    box(1.6, 1.02, 0.09, INK, { at: [0, 0.92, 0] }, 0.05),
    Array.from({ length: 6 }, (_, i) => {
      const indent = [0, 1, 2, 2, 1, 0][i] * 0.13;
      const w = 0.3 + random() * 0.55;
      return [lit(box(0.13, 0.065, 0.02, [PINK, SKY, LIME][i % 3], { at: [-0.62 + indent, 1.27 - i * 0.14, 0.05] }, 0.01)), lit(box(w, 0.065, 0.02, [CREAM, SUN, LILAC][(i + seed) % 3], { at: [-0.5 + indent + w / 2, 1.27 - i * 0.14, 0.05] }, 0.01))];
    }),
  ];
};
export const keycap = (color = PINK) => [box(0.8, 0.5, 0.8, color, { at: [0, 0.25, 0] }, 0.14), box(0.56, 0.06, 0.56, CREAM, { at: [0, 0.5, 0] }, 0.03)];
// A model with its connections, for the AI side.
export const network = () => [
  cyl(0.1, 0.26, 0.45, INK, { at: [0, 0.22, 0] }, 16), ball(0.42, LILAC, { at: [0, 1.05, 0] }, 22),
  Array.from({ length: 5 }, (_, i) => {
    const t = (i / 5) * Math.PI * 2 + 0.3;
    const [x, y] = [Math.cos(t), Math.sin(t)];
    return [
      ball(0.13, [LIME, PINK, SUN, SKY, CREAM][i], { at: [x * 0.82, 1.05 + y * 0.72, 0.05] }, 14),
      cyl(0.025, 0.025, 0.55, CREAM, { at: [x * 0.55, 1.05 + y * 0.48, 0], rot: [0, 0, Math.atan2(y * 0.72, x * 0.82) - Math.PI / 2] }, 6),
    ];
  }),
];

export const bank = () => [
  [0, 1, 2].map((i) => box(2.5 - i * 0.18, 0.1, 1.2 - i * 0.12, '#cfd6e4', { at: [0, 0.05 + i * 0.1, 0] }, 0.01)),
  box(1.9, 1, 0.7, CREAM, { at: [0, 0.8, -0.08] }, 0.02),
  [-0.84, -0.42, 0.42, 0.84].map((x) => cyl(0.09, 0.1, 1, '#ffffff', { at: [x, 0.8, 0.38] }, 14)),
  box(0.36, 0.66, 0.04, INK, { at: [0, 0.63, 0.29] }, 0.01),
  box(2.25, 0.14, 1.05, '#cfd6e4', { at: [0, 1.36, 0] }, 0.02),
  cone(1.28, 0.5, '#b8486a', { at: [0, 1.68, 0], rot: [0, Math.PI / 4, 0], scale: [1.22, 1, 0.5] }),
  cyl(0.15, 0.15, 0.06, SUN, { at: [0, 1.58, 0.47], rot: [Math.PI / 2, 0, 0] }, 18),
];
// Tables of data going through a pipe and coming out tidy.
export const pipeline = () => [
  cyl(0.28, 0.28, 1.8, SKY, { at: [0, 0.7, 0], rot: [0, 0, Math.PI / 2] }, 20),
  [-0.9, 0, 0.9].map((x) => cyl(0.34, 0.34, 0.12, INK, { at: [x, 0.7, 0], rot: [0, 0, Math.PI / 2] }, 20)),
  [-0.6, 0.6].map((x) => box(0.14, 0.45, 0.3, '#8391b0', { at: [x, 0.22, 0] }, 0.02)),
  [[-1.3, 0.62, 0.3], [-1.55, 0.95, -0.4], [-1.65, 0.5, 0.9]].map(([x, y, t], i) => box(0.24, 0.24, 0.24, [PINK, SUN, LILAC][i], { at: [x, y, 0], rot: [t, t, t] }, 0.04)),
  [1.25, 1.55, 1.85].map((x) => box(0.24, 0.24, 0.24, LIME, { at: [x, 0.7, 0] }, 0.04)),
];
export const papers = () => [
  Array.from({ length: 7 }, (_, i) => box(0.72, 0.07, 0.92, i % 3 ? '#ffffff' : '#d9e2f5', { at: [Math.sin(i * 2.1) * 0.05, 0.05 + i * 0.08, 0], rot: [0, Math.sin(i * 3) * 0.2, 0] }, 0.01)),
  box(0.6, 0.78, 0.04, '#ffffff', { at: [0, 1.0, 0], rot: [-0.12, 0, 0.06] }, 0.02),
  [0.2, 0.06, -0.08].map((y, i) => box(0.42, 0.05, 0.02, [PINK, INK, INK][i], { at: [0, 1.0 + y, 0.045], rot: [-0.12, 0, 0.06] }, 0.005)),
];

// Software that ships: containers, a crane and the ship that takes them out.
const crate = (color, x, y, z = 0) => [
  box(1.1, 0.46, 0.46, color, { at: [x, y + 0.23, z] }, 0.025),
  [-0.4, -0.2, 0, 0.2, 0.4].map((o) => box(0.05, 0.36, 0.02, '#ffffff', { at: [x + o, y + 0.23, z + 0.235] }, 0.005)),
];
export const containers = () => [
  box(2.7, 0.16, 1.1, '#8391b0', { at: [0, 0.02, 0] }, 0.03),
  crate(PINK, -0.6, 0.1), crate(SKY, 0.6, 0.1), crate(SUN, -0.55, 0.57), crate('#6b57d6', 0.62, 0.57), crate('#3fae6a', 0.05, 1.04),
];
export const crane = () => [
  box(0.9, 0.16, 0.9, '#8391b0', { at: [0, 0.05, 0] }, 0.03),
  box(0.2, 2.7, 0.2, SUN, { at: [0, 1.4, 0] }, 0.02), box(2.5, 0.16, 0.18, SUN, { at: [0.55, 2.7, 0] }, 0.02),
  box(0.4, 0.36, 0.36, INK, { at: [-0.5, 2.6, 0] }, 0.04), box(0.36, 0.36, 0.34, CREAM, { at: [0.12, 2.4, 0.1] }, 0.04),
  cyl(0.015, 0.015, 0.85, INK, { at: [1.45, 2.22, 0] }, 6), crate(LIME, 1.45, 1.35),
];
export const cargoShip = () => {
  const hull = new Shape();
  hull.moveTo(-1.5, 0.5); hull.lineTo(1.8, 0.62); hull.quadraticCurveTo(1.45, 0.05, 1.2, 0); hull.lineTo(-1.35, 0); hull.closePath();
  return [
    slab(hull, 0.7, '#c9334f', { at: [0, 0, -0.35] }), box(3, 0.06, 0.72, CREAM, { at: [0, 0.53, 0] }, 0.01),
    box(0.55, 0.85, 0.6, '#ffffff', { at: [-1.05, 0.95, 0] }, 0.04), lit(box(0.42, 0.13, 0.02, '#8fc6ee', { at: [-1.05, 1.15, 0.31] }, 0.01)), cyl(0.1, 0.12, 0.35, INK, { at: [-1.1, 1.5, 0] }, 12),
    crate(SKY, -0.1, 0.55), crate(SUN, 1.0, 0.55), crate('#3fae6a', 0.4, 1.02),
  ];
};

// Growing bars with an arrow over them.
export const growth = (count = 5, top = 2.6) => {
  const h = (i) => 0.5 + (top - 0.5) * (i / (count - 1)) ** 1.3;
  const x = (i) => (i - (count - 1) / 2) * 0.52;
  const [dx, dy] = [x(count - 1) - x(0), h(count - 1) - h(0)];
  const turn = Math.atan2(dy, dx);
  return [
    Array.from({ length: count }, (_, i) => box(0.4, h(i), 0.4, [SKY, '#6b57d6', PINK, SUN, '#3fae6a'][i % 5], { at: [x(i), h(i) / 2, 0] }, 0.05)),
    cyl(0.045, 0.045, Math.hypot(dx, dy), CREAM, { at: [-0.12, (h(0) + h(count - 1)) / 2 + 0.5, 0.1], rot: [0, 0, turn - Math.PI / 2] }, 8),
    cone(0.15, 0.3, CREAM, { at: [-0.12 + dx / 2, h(count - 1) + 0.5, 0.1], rot: [0, 0, turn - Math.PI / 2] }, 14),
  ];
};
// { } : problems solved in code.
export const braces = (color = LIME) => [-1, 1].map((s) => [
  ring(0.3, 0.09, color, { at: [s * 0.5, 1.55, 0], rot: [0, 0, s > 0 ? 0 : Math.PI / 2] }, Math.PI / 2),
  ring(0.3, 0.09, color, { at: [s * 0.5, 0.35, 0], rot: [0, 0, s > 0 ? -Math.PI / 2 : Math.PI] }, Math.PI / 2),
  [0.55, 1.35].map((y) => cyl(0.09, 0.09, 0.42, color, { at: [s * 0.8, y, 0] }, 12)),
  ball(0.13, color, { at: [s * 0.92, 0.95, 0] }, 12),
]);

export const medal = (color = SUN) => [
  [-1, 1].map((s) => box(0.2, 0.8, 0.05, s > 0 ? PINK : SKY, { at: [s * 0.17, 1.3, 0], rot: [0, 0, -s * 0.36] }, 0.01)),
  cyl(0.44, 0.44, 0.12, color, { at: [0, 0.62, 0.04], rot: [Math.PI / 2, 0, 0] }, 28), cyl(0.33, 0.33, 0.14, '#ffe08a', { at: [0, 0.62, 0.05], rot: [Math.PI / 2, 0, 0] }, 28),
  box(0.5, 0.18, 0.3, INK, { at: [0, 0.09, 0] }, 0.03),
];
export const certificate = () => [
  [-0.5, 0.5].map((x) => cyl(0.04, 0.05, 0.7, '#aab6cf', { at: [x, 0.35, 0] }, 8)),
  box(1.7, 1.15, 0.08, SUN, { at: [0, 1.15, 0] }, 0.04), box(1.52, 0.98, 0.1, '#ffffff', { at: [0, 1.15, 0.01] }, 0.02),
  box(0.8, 0.1, 0.02, INK, { at: [0, 1.42, 0.07] }, 0.01), [1.24, 1.1].map((y) => box(1.1, 0.05, 0.02, '#8d95b8', { at: [0, y, 0.07] }, 0.01)),
  cyl(0.13, 0.13, 0.04, PINK, { at: [0.48, 0.88, 0.08], rot: [Math.PI / 2, 0, 0] }, 18),
];

export const letter = (seal = PINK) => [
  box(1.25, 0.84, 0.08, '#ffffff', { at: [0, 0.5, 0], rot: [0, 0, 0.08] }, 0.03),
  [-1, 1].map((s) => box(0.72, 0.035, 0.02, '#aab6cf', { at: [s * 0.3 - 0.02, 0.7, 0.05], rot: [0, 0, s * 0.55 + 0.08] }, 0.005)),
  cyl(0.11, 0.11, 0.05, seal, { at: [0, 0.54, 0.05], rot: [Math.PI / 2, 0, 0] }, 18),
];
export const paperPlane = (y = 2) => {
  const wing = new Shape();
  wing.moveTo(0.8, 0); wing.lineTo(-0.6, 0.5); wing.lineTo(-0.35, 0); wing.closePath();
  return [
    slab(wing, 0.02, '#ffffff', { at: [0, y, 0], rot: [-0.9, 0, 0.25] }), slab(wing, 0.02, '#dbe4f7', { at: [0, y, 0], rot: [Math.PI + 0.9, 0, 0.25] }),
    [1, 2, 3, 4].map((i) => ball(0.035, CREAM, { at: [-0.55 - i * 0.24, y - 0.16 - i * 0.03 - i * i * 0.02, 0] }, 6)),
  ];
};
export const postbox = () => [
  cyl(0.34, 0.38, 0.14, INK, { at: [0, 0.07, 0] }, 24), cyl(0.3, 0.3, 1.3, '#e23b45', { at: [0, 0.78, 0] }, 24),
  cyl(0.36, 0.36, 0.08, '#c22a37', { at: [0, 1.42, 0] }, 24), ball(0.33, '#e23b45', { at: [0, 1.45, 0], scale: [1, 0.5, 1] }, 20), box(0.3, 0.06, 0.05, INK, { at: [0, 1.2, 0.29] }, 0.01),
];
