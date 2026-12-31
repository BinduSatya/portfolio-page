// Pixel-dissolve mask: a tile of square cells that switch on in a fixed,
// scattered order as `amount` goes from 0 (hidden) to 1 (solid).
const CELLS = 16;
const CELL_PX = 3;
const STEPS = 20;
const cache = new Map();

// Deterministic shuffle, so the same pixels always vanish first.
const order = (() => {
  const list = Array.from({ length: CELLS * CELLS }, (_, i) => i);
  let seed = 7;
  for (let i = list.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
})();

export function ditherMask(amount) {
  const step = Math.round(Math.min(1, Math.max(0, amount)) * STEPS);
  if (step === STEPS) return 'none';
  if (cache.has(step)) return cache.get(step);

  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = CELLS * CELL_PX;
  const ctx = canvas.getContext('2d');
  const lit = Math.floor((step / STEPS) * order.length);
  for (let i = 0; i < lit; i++) {
    const cell = order[i];
    ctx.fillRect((cell % CELLS) * CELL_PX, Math.floor(cell / CELLS) * CELL_PX, CELL_PX, CELL_PX);
  }
  const url = `url(${canvas.toDataURL()})`;
  cache.set(step, url);
  return url;
}

// Draw every pattern ahead of time, so scrolling never has to wait for one.
export const prepareDither = () => {
  for (let step = 0; step < STEPS; step++) ditherMask(step / STEPS);
};

// Shows an element as if it were forming out of pixels: 0 hidden, 1 complete.
export const dissolve = (element, amount) => {
  if (!element) return;
  const mask = ditherMask(amount);
  if (element.dataset.mask === mask) return;
  element.dataset.mask = mask;
  element.style.maskImage = mask;
  element.style.webkitMaskImage = mask;
  element.style.visibility = amount <= 0.01 ? 'hidden' : 'visible';
};
