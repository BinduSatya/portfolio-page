import { BufferAttribute, BufferGeometry } from 'three';
import { MarchingCubes } from 'three/examples/jsm/objects/MarchingCubes.js';

// Melts a list of balls ([x, y, z, radius]) into one smooth clay-like mesh.
// Runs once per shape; the result is a plain static geometry.
export function blobGeometry(balls, resolution = 36) {
  let extent = 0;
  for (const [x, y, z, r] of balls) {
    extent = Math.max(extent, Math.abs(x) + r, Math.abs(y) + r, Math.abs(z) + r);
  }
  extent *= 1.35;

  const field = new MarchingCubes(resolution, null, false, false, 60000);
  field.isolation = 40;
  const subtract = 40; // higher = balls keep more of their own shape
  for (const [x, y, z, r] of balls) {
    const radius = r / (2 * extent);
    // addBall's surface sits where strength / d^2 - subtract = isolation.
    const strength = radius * radius * (field.isolation + subtract);
    field.addBall(
      0.5 + x / (2 * extent),
      0.5 + y / (2 * extent),
      0.5 + z / (2 * extent),
      strength,
      subtract,
    );
  }
  field.update();

  // The buffers are oversized and indexed: keep only the part in use.
  const index = field.geometry.index.array.slice(0, field.geometry.drawRange.count);
  const count = index.reduce((max, i) => Math.max(max, i), -1) + 1;
  const geometry = new BufferGeometry();
  geometry.setIndex(new BufferAttribute(index, 1));
  const position = field.geometry.getAttribute('position').array.slice(0, count * 3);
  const normal = field.geometry.getAttribute('normal').array.slice(0, count * 3);
  geometry.setAttribute('position', new BufferAttribute(position, 3));
  geometry.setAttribute('normal', new BufferAttribute(normal, 3));
  geometry.scale(extent, extent, extent);
  geometry.normalizeNormals();
  field.geometry.dispose();
  return geometry;
}
