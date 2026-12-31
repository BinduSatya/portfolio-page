import { ball, box, cyl, join, once } from '../sculpt';
import { envelope } from './mailModels';
import { trophy } from './models';

// What the character holds while he does something.
const laptop = once(() => join([
  box(0.62, 0.04, 0.4, '#cfd6e4', {}, 0.02),
  box(0.52, 0.02, 0.2, '#38426e', { at: [0, 0.025, 0.03] }, 0.01),
  box(0.62, 0.42, 0.035, '#cfd6e4', { at: [0, 0.2, 0.24], rot: [0.3, 0, 0] }, 0.02),
  ball(0.05, '#c6f432', { at: [0, 0.21, 0.265], scale: [1, 1, 0.3] }),
]));
const server = once(() => join([
  box(0.72, 0.42, 0.4, '#2f3a82', { at: [0, 0.14, 0.05] }, 0.05),
  [0.04, 0.23].map((y) => [
    box(0.6, 0.12, 0.03, '#17224d', { at: [0, y, 0.25] }, 0.01),
    ball(0.028, '#c6f432', { at: [-0.22, y, 0.27] }, 8), ball(0.028, '#4fd8f5', { at: [-0.13, y, 0.27] }, 8),
  ]),
]));
const paper = once(() => join([
  box(0.5, 0.64, 0.025, '#fff9f1', { at: [0, 0.12, 0.06], rot: [-0.35, 0, 0] }, 0.01),
  box(0.3, 0.05, 0.01, '#f7437a', { at: [-0.04, 0.32, 0.005], rot: [-0.35, 0, 0] }, 0.004),
  [0.2, 0.1, 0].map((y) => box(0.36, 0.03, 0.01, '#8d95b8', { at: [0, y, 0.05], rot: [-0.35, 0, 0] }, 0.004)),
]));
const hammer = once(() => join([
  cyl(0.032, 0.038, 0.6, '#b9793f', { at: [0, 0, 0.2], rot: [Math.PI / 2, 0, 0] }, 10),
  box(0.17, 0.36, 0.17, '#5c668f', { at: [0, 0, 0.5] }, 0.04),
]));
const cup = once(() => join(trophy(), { scale: 0.62, at: [0, -0.05, 0] }));
const post = once(() => join([envelope().clone()], { scale: 0.75, at: [0, 0.2, 0.05] }));

const puff = once(() => join([[-0.55, 0, 0.26], [-0.2, 0.02, 0.33], [0.2, 0, 0.34], [0.56, -0.02, 0.25], [0, -0.1, 0.33]].map(([x, y, r]) => ball(r, '#ffffff', { at: [x, y - 0.24, 0], scale: [1, 0.8, 1.1] }, 18))));
export const props = { cloud: puff, type: laptop, carry: server, read: paper, build: hammer, trophy: cup, letter: post };
export const inBothHands = new Set(['type', 'carry', 'read']);
export const held = new Set(['build', 'trophy', 'letter']);
