import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, Color, MeshStandardMaterial, SpriteMaterial } from 'three';
import { Spot } from './globe/Spot';
import { OnHill } from './Meadow';
import { box, clay, cone, cyl, join, once, pill, textTexture } from './sculpt';
import { seeded, world } from './world';

const glass = new MeshStandardMaterial({ color: '#7fb9dd', emissive: '#ffb84d', roughness: 0.25 });
const pinkTube = new MeshStandardMaterial({ color: '#f7437a', emissive: '#ff2f77', roughness: 0.3 });
const limeTube = new MeshStandardMaterial({ color: '#c6f432', emissive: '#b8ff1f', roughness: 0.3 });
const glassDay = new Color('#7fb9dd');
const glassNight = new Color('#ffd68a');

const hut = once(() =>
  join([
    box(1.35, 1, 1, '#fff4e6', { at: [0, 0.5, 0] }, 0.02),
    cone(1.12, 0.62, '#e8573f', { at: [0, 1.2, 0], rot: [0, Math.PI / 4, 0] }),
    box(0.32, 0.62, 0.05, '#2f6fde', { at: [-0.33, 0.33, 0.51] }, 0.02),
    box(1.25, 0.62, 0.08, '#17224d', { at: [0.1, 1.95, 0.28] }, 0.03),
    cyl(0.03, 0.03, 0.7, '#17224d', { at: [0.1, 1.45, 0.25] }, 8),
  ]),
);
const hutGlass = once(() => join([box(0.46, 0.4, 0.05, '#ffffff', { at: [0.28, 0.55, 0.5] }), box(0.05, 0.4, 0.46, '#ffffff', { at: [0.69, 0.55, 0] })]));
const tube = (x, y, turn, length) => pill(0.03, length, '#ffffff', { at: [x + 0.1, y + 1.95, 0.35], rot: [0, 0, turn] });
const brackets = once(() => join([tube(-0.36, 0.08, -0.9, 0.18), tube(-0.36, -0.08, 0.9, 0.18), tube(0.36, 0.08, 0.9, 0.18), tube(0.36, -0.08, -0.9, 0.18)]));
const slash = once(() => tube(0, 0, -0.35, 0.34));

const glowMaterial = new SpriteMaterial({ color: '#ff9a5c', transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending });

// A little workshop on the hill whose windows and </> sign light up at night.
export function Workshop() {
  const glow = useMemo(
    () => textTexture(64, 64, (ctx) => {
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    }),
    [],
  );
  useFrame(() => {
    const n = world.night;
    glass.emissiveIntensity = n * 1.6;
    glass.color.lerpColors(glassDay, glassNight, n);
    pinkTube.emissiveIntensity = 0.15 + n * 2.2;
    limeTube.emissiveIntensity = 0.1 + n * 1.3;
    glowMaterial.opacity = n * 0.4;
  });

  return (
    <OnHill x={-6.1} z={-1.7} spin={0.45} sink={0.12} upright={0.6} scale={0.95}>
      <Spot id="workshop" stop={0} size={[1.7, 2.3, 1.2]} at={[0, 1.15, 0]} />
      <mesh geometry={hut()} material={clay} castShadow receiveShadow />
      <mesh geometry={hutGlass()} material={glass} />
      <mesh geometry={brackets()} material={pinkTube} />
      <mesh geometry={slash()} material={limeTube} />
      <sprite position={[0.2, 1.1, 0.9]} scale={3.4} material={glowMaterial}>
        <primitive object={glow} attach="material-map" />
      </sprite>
    </OnHill>
  );
}

const fireflyVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  uniform float uScale;
  attribute float aSeed;
  varying float vGlow;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.5 + aSeed * 20.0) * 0.5;
    p.y += sin(uTime * 0.8 + aSeed * 40.0) * 0.25;
    vGlow = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * 2.0 + aSeed * 60.0), 2.0);
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uPixel * uScale * 95.0 / -view.z;
    gl_Position = projectionMatrix * view;
  }
`;
const fireflyFragment = /* glsl */ `
  uniform float uNight;
  varying float vGlow;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = pow(max(0.0, 1.0 - d), 3.0) + step(d, 0.2);
    gl_FragColor = vec4(1.0, 0.87, 0.42, a * vGlow * uNight);
  }
`;

export function Fireflies({ count = 40 }) {
  const material = useRef();
  const points = useRef();
  const { position, seed, uniforms } = useMemo(() => {
    const random = seeded(9);
    const position = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      position.set([(random() - 0.5) * 12, 0.1 + random() * 2.2, (random() - 0.4) * 6], i * 3);
      seed[i] = random();
    }
    return { position, seed, uniforms: { uTime: { value: 0 }, uNight: { value: 0 }, uPixel: { value: 1 }, uScale: { value: 1 } } };
  }, [count]);

  useFrame(({ gl, camera }, dt) => {
    const here = world.night * world.day;
    points.current.visible = here > 0.02;
    const u = material.current.uniforms;
    u.uTime.value += dt;
    u.uNight.value = here;
    u.uPixel.value = gl.getPixelRatio();
    u.uScale.value = camera.position.z / 5.36; // the globe is drawn larger than its own units
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[position, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seed, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={fireflyVertex}
        fragmentShader={fireflyFragment}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
