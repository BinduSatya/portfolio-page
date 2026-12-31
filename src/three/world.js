// Per-frame state shared between the page and the 3D scene. It is deliberately
// outside React: it changes every frame and must not trigger renders.
export const world = {
  scroll: 0, // 0 = far view of the hill, 1 = close to the character
  trip: -1, // where the reader is on the globe, see journey.js
  day: 1, // 1 on the home hill, 0 at the other places
  night: 0, // eased 0..1
  nightTarget: 0,
  intro: 0, // seconds into the intro
  introSpeed: 1,
  pointerX: 0,
  pointerY: 0,
};

export const INTRO = { drop: 0.05, press: 0.85, leave: 1.6, end: 2.9 };

export const GLOBE = 11; // radius of the globe

export const hillY = (x, z) => Math.sqrt(Math.max(0, GLOBE ** 2 - x * x - z * z)) - GLOBE;

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// Small seeded generator so the meadow looks the same on every visit.
export const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
