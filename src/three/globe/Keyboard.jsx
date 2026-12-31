import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { skillRows } from '../../data/skills';
import { ui, useUi } from '../../lib/store';
import { box, clay, cyl, FONT, join, once, textTexture } from '../sculpt';
import { noRaycast, onlyScene } from './page';

const WIDTH = 6; // key units across
const DEPTH = 0.92; // front-to-back pitch of a row
const ROWS = skillRows.length;
const colors = ['#3aa7f0', '#ff6f9c', '#ffc52e', '#fff4ee', '#a58bff'];
const INK = '#17224d';

const cap = (width) => {
  const g = new RoundedBoxGeometry(width - 0.07, 0.46, DEPTH - 0.07, 3, 0.11);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const lift = p.getY(i) / 0.46 + 0.5;
    p.setX(i, p.getX(i) - Math.sign(p.getX(i)) * 0.085 * lift);
    p.setZ(i, p.getZ(i) * (1 - 0.17 * lift));
  }
  g.computeVertexNormals();
  return g;
};

const board = once(() =>
  join([
    box(WIDTH + 0.4, 0.34, ROWS * DEPTH + 0.4, '#2b3a86', { at: [0, -0.26, 0] }, 0.15),
    box(WIDTH + 0.12, 0.1, ROWS * DEPTH + 0.12, '#141d4a', { at: [0, -0.11, 0] }, 0.04),
    // USB cable leaving the back
    cyl(0.07, 0.07, 1.2, '#c6f432', { at: [1.9, -0.26, -ROWS * DEPTH * 0.5 - 0.7], rot: [Math.PI / 2, 0, 0] }, 12),
  ]),
);

const materials = colors.map((color) => new MeshStandardMaterial({ color, roughness: 0.32 }));
const pressedMaterial = new MeshStandardMaterial({ color: '#c6f432', emissive: '#7fa800', emissiveIntensity: 0.55, roughness: 0.3 });

// One texture holds every label, so all twenty keys share a material.
const CELL = [320, 160];
const labelSheet = once(() => {
  const labels = skillRows.flatMap((row) => row.keys.map((k) => k.label));
  const columns = 4;
  const lines = Math.ceil(labels.length / columns);
  const map = textTexture(columns * CELL[0], lines * CELL[1], (ctx) => {
    ctx.fillStyle = INK;
    labels.forEach((label, i) => {
      const x = (i % columns) * CELL[0] + CELL[0] / 2;
      const y = Math.floor(i / columns) * CELL[1] + CELL[1] / 2;
      const words = label === 'HTML CSS' || label === 'AWS Cert' || label === 'Vector DB' ? label.split(' ') : [label];
      // Largest size, up to a limit, at which every word fits its cell.
      const limit = words.length > 1 ? 64 : 84;
      ctx.font = `800 ${limit}px ${FONT}`;
      const widest = Math.max(...words.map((w) => ctx.measureText(w).width));
      ctx.font = `800 ${Math.min(limit, (limit * (CELL[0] - 36)) / widest)}px ${FONT}`;
      words.forEach((w, k) => ctx.fillText(w, x, y + (k - (words.length - 1) / 2) * 64));
    });
  });
  const material = new MeshBasicMaterial({ map, transparent: true, depthWrite: false });
  const planes = labels.map((_, i) => {
    const plane = new PlaneGeometry(1, 0.5);
    const uv = plane.getAttribute('uv');
    for (let v = 0; v < 4; v++) {
      uv.setXY(
        v,
        ((i % columns) + uv.getX(v)) / columns,
        1 - (Math.floor(i / columns) + 1 - uv.getY(v)) / lines,
      );
    }
    return plane;
  });
  return { material, planes };
});

export function Keyboard({ width, height }) {
  const selected = useUi('skill');
  const hovered = useRef(null);
  const group = useRef();
  const keys = useRef();
  const pointer = useThree((s) => s.pointer);

  const caps = useMemo(() => {
    const byWidth = new Map();
    let index = 0;
    return skillRows.flatMap((row, r) => {
      const w = WIDTH / row.keys.length;
      if (!byWidth.has(w)) byWidth.set(w, cap(w));
      return row.keys.map((key, i) => ({
        ...key,
        index: index++,
        geometry: byWidth.get(w),
        material: materials[r],
        x: -WIDTH / 2 + w * (i + 0.5),
        z: (r - (ROWS - 1) / 2) * DEPTH,
        labelSize: Math.min(1.12, (w - 0.24)),
      }));
    });
  }, []);

  useFrame((_, dt) => {
    keys.current.children.forEach((key, i) => {
      const { name } = caps[i];
      const target = name === selected ? -0.17 : hovered.current === name ? -0.07 : 0.1;
      key.position.y = MathUtils.damp(key.position.y, target, 16, dt);
    });
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, -0.1 + pointer.x * 0.1, 4, dt);
  });

  const scale = Math.min(width / (WIDTH + 0.9), height / 5.1);
  return (
    <group ref={group} rotation={[0.98, -0.1, 0]} scale={scale}>
      <mesh geometry={board()} material={clay} raycast={noRaycast} />
      <group ref={keys}>
        {caps.map((key) => (
          <group key={key.name} position={[key.x, 0.1, key.z]}>
            <mesh
              geometry={key.geometry}
              material={key.name === selected ? pressedMaterial : key.material}
              onClick={onlyScene(() => ui.set({ skill: key.name }))}
              onPointerOver={(e) => {
                e.stopPropagation();
                hovered.current = key.name;
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                if (hovered.current === key.name) hovered.current = null;
                document.body.style.cursor = '';
              }}
            />
            <mesh
              geometry={labelSheet().planes[key.index]}
              material={labelSheet().material}
              position={[0, 0.236, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={key.labelSize}
              raycast={noRaycast}
            />
          </group>
        ))}
      </group>
    </group>
  );
}
