import { CylinderGeometry, MeshStandardMaterial } from 'three';
import { blobGeometry } from './blob';
import { ball, box, cyl, join, once, paint, pill, ring } from './sculpt';

const SKIN = '#b87a50';
const HAIR = '#1d1719';
const DENIM = '#4f8fc0';
const DENIM_DARK = '#356e9c';
const MAROON = '#7d1f26';
const TROUSERS = '#27345c';
const PACK = '#f4b92e';

// Voluminous wavy hair, melted together from overlapping balls.
const hairBalls = [
  [0, 0.42, -0.08, 0.36], [-0.27, 0.4, 0.0, 0.27], [0.27, 0.4, 0.0, 0.27],
  [-0.16, 0.5, 0.2, 0.22], [0.12, 0.54, 0.22, 0.23], [0.32, 0.42, 0.18, 0.18], [-0.35, 0.36, 0.18, 0.17],
  [-0.44, 0.2, -0.05, 0.19], [0.44, 0.2, -0.05, 0.19], [0, 0.18, -0.34, 0.34],
  [-0.26, 0.06, -0.3, 0.26], [0.26, 0.06, -0.3, 0.26], [0, -0.08, -0.34, 0.25], [0.02, 0.66, 0.02, 0.2],
  [-0.24, 0.6, 0.02, 0.17], [0.25, 0.61, 0.04, 0.17],
];

export const headParts = once(() =>
  join([
    ball(0.5, SKIN, { scale: [1, 0.95, 0.92] }, 40),
    [-1, 1].map((s) => [
      ball(0.1, SKIN, { at: [s * 0.5, -0.05, 0], scale: [0.6, 1, 0.9] }),
      pill(0.02, 0.1, HAIR, { at: [s * 0.18, 0.165, 0.435], rot: [0, s * 0.3, Math.PI / 2 + s * 0.1] }),
      pill(0.024, 0.075, HAIR, { at: [s * 0.055, -0.19, 0.452], rot: [0, s * 0.2, Math.PI / 2 - s * 0.24] }),
    ]),
    paint(blobGeometry(hairBalls, 60), HAIR),
    ball(0.055, '#ab6c45', { at: [0, -0.12, 0.47], scale: [1, 0.85, 0.8] }),
    ring(0.085, 0.013, '#6d2a26', { at: [0, -0.225, 0.43], rot: [0.2, 0, Math.PI + 0.55] }, Math.PI - 1.1),
    ball(0.05, '#3a2622', { at: [0, -0.375, 0.32], scale: [1.2, 0.5, 0.5] }),
  ]),
);

export const eyeParts = once(() =>
  join([-0.17, 0.17].map((x) => [
    ball(0.05, '#1a1216', { at: [x, 0, 0.43], scale: [0.85, 1.15, 0.5] }),
    ball(0.012, '#ffffff', { at: [x + 0.016, 0.024, 0.456] }, 8),
  ])),
);

// Thin gold glasses
export const glassesParts = once(() =>
  join([
    [-1, 1].map((s) => [
      ring(0.135, 0.013, '#e8bd6c', { at: [s * 0.18, -0.02, 0.5], rot: [0, s * 0.2, 0], scale: [1.08, 0.95, 1] }),
      cyl(0.011, 0.011, 0.42, '#e8bd6c', { at: [s * 0.415, 0, 0.27], rot: [Math.PI / 2, 0, s * 0.32] }, 8),
    ]),
    pill(0.012, 0.05, '#e8bd6c', { at: [0, 0.005, 0.515], rot: [0, 0, Math.PI / 2] }),
  ]),
);
export const gold = new MeshStandardMaterial({ vertexColors: true, metalness: 0.7, roughness: 0.25 });

// One leg, hanging from the hip so that it can swing.
export const HIP = 0.52;
export const legParts = once(() =>
  join([
    pill(0.125, 0.26, TROUSERS, { at: [0, 0.34 - HIP, 0] }),
    box(0.25, 0.17, 0.4, '#fff6ea', { at: [0, 0.1 - HIP, 0.06] }, 0.08),
    box(0.27, 0.06, 0.43, '#f7437a', { at: [0, 0.03 - HIP, 0.06] }, 0.03),
  ]),
);

// Open denim jacket (a shell with a gap at the front) over a maroon tee.
export const bodyParts = once(() => {
  const shell = (r) => new CylinderGeometry(0.285 * r, 0.335 * r, 0.5, 36, 1, true, 0.5, Math.PI * 2 - 1);
  return join([
    pill(0.27, 0.22, MAROON, { at: [0, 0.8, 0], scale: [1, 1, 0.8] }),
    paint(shell(1), DENIM, { at: [0, 0.8, 0], scale: [1, 1, 0.84] }),
    [-1, 1].map((s) => [
      box(0.055, 0.5, 0.05, DENIM_DARK, { at: [s * 0.152, 0.8, 0.236], rot: [-0.08, s * 0.4, 0] }, 0.02),
      box(0.17, 0.085, 0.06, DENIM, { at: [s * 0.13, 1.045, 0.2], rot: [-0.35, s * 0.35, s * 0.55] }, 0.025),
      box(0.12, 0.1, 0.03, DENIM_DARK, { at: [s * 0.235, 0.86, 0.19], rot: [-0.08, s * 0.85, 0] }, 0.014),
      ring(0.24, 0.032, PACK, { at: [s * 0.2, 0.93, 0.03], rot: [0, Math.PI / 2, 0], scale: [1.05, 1, 1] }, Math.PI),
    ]),
    box(0.56, 0.62, 0.28, PACK, { at: [0, 0.82, -0.38] }, 0.12),
    box(0.4, 0.26, 0.1, '#e09a18', { at: [0, 0.7, -0.54] }, 0.045),
    box(0.44, 0.4, 0.045, '#cfd6e4', { at: [0.16, 1.12, -0.36], rot: [0, 0, -0.22] }, 0.02),
    cyl(0.11, 0.13, 0.14, SKIN, { at: [0, 1.13, 0] }),
  ]);
});

export const armParts = once(() =>
  join([
    pill(0.105, 0.24, DENIM, { at: [0, -0.18, 0] }),
    cyl(0.118, 0.118, 0.08, DENIM_DARK, { at: [0, -0.34, 0] }),
    ball(0.095, SKIN, { at: [0, -0.43, 0] }),
  ]),
);
