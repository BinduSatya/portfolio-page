import { useSyncExternalStore } from 'react';

// Tiny shared state, readable from both the page and the 3D scenes.
const createStore = (state) => {
  const listeners = new Set();
  return {
    get: () => state,
    set: (patch) => {
      state = { ...state, ...patch };
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

export const ui = createStore({ skill: 'Python', project: null, mail: 'idle', look: null, hover: null, review: window.location.hash === '#review' });
export const useUi = (key) => useSyncExternalStore(ui.subscribe, () => ui.get()[key]);

// Page positions of elements that 3D objects attach to (data-anchor="name").
// Measured only when the layout changes, never while scrolling.
export const layout = createStore({});
export const useAnchor = (name) => useSyncExternalStore(layout.subscribe, () => layout.get()[name]);

export const measureAnchors = () => {
  const next = {};
  const previous = layout.get();
  document.querySelectorAll('[data-anchor]').forEach((element) => {
    const r = element.getBoundingClientRect();
    const box = { x: r.left + r.width / 2, y: r.top + window.scrollY + r.height / 2, w: r.width, h: r.height };
    const old = previous[element.dataset.anchor];
    const same = old && ['x', 'y', 'w', 'h'].every((k) => Math.abs(old[k] - box[k]) < 0.5);
    next[element.dataset.anchor] = same ? old : box;
  });
  layout.set(next);
};
