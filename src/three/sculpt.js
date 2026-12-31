import {
  BufferAttribute,
  CapsuleGeometry,
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  Euler,
  ExtrudeGeometry,
  Matrix4,
  MeshStandardMaterial,
  Quaternion,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Models are built from painted primitives and merged, so each finished object
// costs one draw call no matter how many parts it has.

const matrix = new Matrix4();
const compose = ({ at = [0, 0, 0], rot = [0, 0, 0], scale = 1 }) =>
  matrix.compose(
    new Vector3(...at),
    new Quaternion().setFromEuler(new Euler(...rot)),
    Array.isArray(scale) ? new Vector3(...scale) : new Vector3(scale, scale, scale),
  );

export function paint(source, color, transform = {}) {
  const g = source.index ? source.toNonIndexed() : source.clone();
  source.dispose();
  Object.keys(g.attributes).forEach((name) => {
    if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
  });
  g.morphAttributes = {};
  g.clearGroups();
  const { r, g: green, b } = new Color(color);
  const count = g.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) colors.set([r, green, b], i * 3);
  g.setAttribute('color', new BufferAttribute(colors, 3));
  return g.applyMatrix4(compose(transform));
}

export const box = (w, h, d, color, t, radius = 0.04) =>
  paint(new RoundedBoxGeometry(w, h, d, 2, Math.min(radius, w / 2.1, h / 2.1, d / 2.1)), color, t);
export const ball = (r, color, t, detail = 20) => paint(new SphereGeometry(r, detail, Math.round(detail * 0.7)), color, t);
export const cyl = (top, bottom, h, color, t, sides = 20) => paint(new CylinderGeometry(top, bottom, h, sides), color, t);
export const cone = (r, h, color, t, sides = 4) => paint(new ConeGeometry(r, h, sides), color, t);
export const pill = (r, length, color, t) => paint(new CapsuleGeometry(r, length, 5, 14), color, t);
export const ring = (r, tube, color, t, arc = Math.PI * 2) => paint(new TorusGeometry(r, tube, 8, 30, arc), color, t);
export const slab = (shape, depth, color, t, bevel = 0) =>
  paint(
    new ExtrudeGeometry(shape, {
      depth,
      curveSegments: 14,
      bevelEnabled: bevel > 0,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 2,
    }),
    color,
    t,
  );

// Merge parts (arrays may be nested), then optionally move the whole thing.
export function join(parts, transform) {
  const list = parts.flat(Infinity);
  const merged = mergeGeometries(list);
  list.forEach((g) => g.dispose());
  return transform ? merged.applyMatrix4(compose(transform)) : merged;
}

// Build once, on first use.
export const once = (build) => {
  let value;
  return () => (value ??= build());
};

export const clay = new MeshStandardMaterial({ vertexColors: true, roughness: 0.62, fog: false });
export const gloss = new MeshStandardMaterial({ vertexColors: true, roughness: 0.24, fog: false });

export function textTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  draw(ctx);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export const FONT = "'Schibsted Grotesk', Arial, sans-serif";
