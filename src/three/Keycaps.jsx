import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CanvasTexture, MathUtils, Object3D, SRGBColorSpace } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { noRaycast, overScene } from './globe/page';
import { placeOnHill } from './place';
import { FONT } from './sculpt';
import { INTRO, smooth, world } from './world';

const WORD = 'AMARNADH';
const looks = [
  { color: '#3aa7f0', ink: '#ffffff', glass: true },
  { color: '#fff8f0', ink: '#f7437a' },
  { color: '#c6f432', ink: '#17224d' },
  { color: '#f7437a', ink: '#ffffff' },
  { color: '#e6f3ff', ink: '#6b3fe0', glass: true },
  { color: '#6b3fe0', ink: '#ffffff' },
  { color: '#ff66a3', ink: '#ffffff', glass: true },
  { color: '#ffc52e', ink: '#17224d' },
];

function keycapGeometry() {
  const g = new RoundedBoxGeometry(1, 0.72, 1, 4, 0.17);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const k = 1 - 0.24 * (y / 0.72 + 0.5); // narrower at the top
    p.setXYZ(i, x * k, y, z * k);
  }
  g.computeVertexNormals();
  return g;
}

function letterTexture(letter, ink) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = ink;
  ctx.font = `800 190px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(letter, 128, 196);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function Keycaps() {
  const group = useRef();
  const pressed = useRef(WORD.split('').map(() => 0));
  const size = useThree((s) => s.size);
  const aspect = size.width / size.height;
  const portrait = aspect < 0.85;

  const geometry = useMemo(() => keycapGeometry(), []);
  const dish = useMemo(() => new RoundedBoxGeometry(0.62, 0.05, 0.62, 5, 0.024), []);
  const letters = useMemo(() => WORD.split('').map((l, i) => letterTexture(l, looks[i].ink)), []);

  // Where each key lines up in the sky, and where it lands in the grass.
  const spots = useMemo(() => {
    const dummy = new Object3D();
    return WORD.split('').map((_, i) => {
      const column = portrait ? (i % 4) - 1.5 : i - 3.5;
      const row = portrait ? Math.floor(i / 4) : 0;
      const u = i - 3.5;
      const spread = portrait ? 0.37 : MathUtils.clamp(aspect * 0.56, 0.5, 0.92);
      const x = u * spread;
      const z = (portrait ? 3.1 : 2.85) - Math.abs(u) * 0.09 + (i % 2) * 0.14;
      placeOnHill(dummy, x, z, -0.13);
      dummy.rotateY(Math.sin(i * 5.3) * 0.28);
      dummy.rotateX(0.62); // lean back into view
      dummy.rotateZ(Math.sin(i * 2.7) * 0.14);
      return {
        sky: [column * (portrait ? 0.86 : 1.32), 7.2 - row * 1.05 + Math.sin(i * 1.9) * 0.08, portrait ? 2.5 : 2],
        tilt: Math.sin(i * 2.1) * 0.11,
        ground: dummy.position.toArray(),
        rest: dummy.rotation.toArray(),
        skySize: portrait ? 0.72 : 1.12,
        restSize: portrait ? 0.3 : 0.52,
      };
    });
  }, [aspect, portrait]);

  useFrame(({ clock }, dt) => {
    const t = world.intro;
    group.current.children.forEach((key, i) => {
      const s = spots[i];
      const inAt = INTRO.drop + i * 0.06;
      const drop = smooth(inAt, inAt + 0.55, t);
      const bounce = Math.sin(drop * Math.PI) * 0.25 * (1 - drop);
      const hit = Math.max(0, 1 - Math.abs(t - (INTRO.press + i * 0.08)) / 0.12);
      const land = smooth(INTRO.leave + i * 0.05, INTRO.leave + 0.95 + i * 0.05, t);
      const mix = (a, b) => MathUtils.lerp(a, b, land);

      pressed.current[i] = MathUtils.damp(pressed.current[i], 0, 5, dt);
      const push = pressed.current[i];
      const float = Math.sin(clock.elapsedTime * 1.6 + i) * 0.05 * (1 - land);

      key.position.set(
        mix(s.sky[0], s.ground[0]),
        mix(s.sky[1] + (1 - drop) * 5 + bounce + float, s.ground[1]) - push * 0.09,
        mix(s.sky[2], s.ground[2]) - hit * 0.3,
      );
      key.rotation.set(
        mix(1.32, s.rest[0]) + (1 - drop) * 2.5 + Math.sin(land * Math.PI) * 2,
        mix(0, s.rest[1]),
        mix(s.tilt, s.rest[2]),
      );
      key.scale.setScalar(mix(s.skySize, s.restSize) * (1 - hit * 0.08));
      key.visible = drop > 0;
    });
  });

  return (
    <group ref={group}>
      {WORD.split('').map((letter, i) => {
        const look = looks[i];
        return (
          <group
            key={i}
            onClick={(e) => {
              if (!overScene(e)) return;
              e.stopPropagation();
              pressed.current[i] = 1;
            }}
          >
            <mesh geometry={geometry} castShadow>
              <meshStandardMaterial
                color={look.color}
                roughness={look.glass ? 0.06 : 0.28}
                transparent={Boolean(look.glass)}
                opacity={look.glass ? 0.72 : 1}
                envMapIntensity={look.glass ? 1.6 : 1}
              />
            </mesh>
            {/* Lighter dish on top, so the letter sits on a clear face */}
            <mesh geometry={dish} position={[0, 0.35, 0]} raycast={noRaycast}>
              <meshStandardMaterial color={look.color} roughness={0.42} emissive={look.color} emissiveIntensity={0.14} />
            </mesh>
            <mesh position={[0, 0.378, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2} raycast={noRaycast}>
              <planeGeometry args={[0.5, 0.5]} />
              <meshBasicMaterial map={letters[i]} transparent depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
