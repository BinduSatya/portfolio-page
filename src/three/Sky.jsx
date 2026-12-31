import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BackSide, Color, DataTexture, LinearFilter, MeshStandardMaterial, RedFormat, RepeatWrapping } from 'three';
import { blobGeometry } from './blob';
import { once } from './sculpt';
import { INTRO, smooth, world } from './world';

const vertexShader = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uNight;
  uniform float uFade;
  uniform float uTime;
  uniform vec3 uDayTop, uDayLow, uNightTop, uNightLow, uBlush;
  varying vec3 vDir;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  uniform sampler2D uWisps;

  void main() {
    vec3 d = normalize(vDir);
    float h = smoothstep(-0.12, 0.55, d.y);
    vec3 day = mix(uDayLow, uDayTop, h);
    vec3 night = mix(uNightLow, uNightTop, h);

    // Soft painted wisps drifting behind the solid clouds.
    float wisp = texture2D(uWisps, vec2(d.x * 0.42 + d.y * 0.15 + uTime * 0.0012, d.y * 0.85)).r;
    day = mix(day, mix(vec3(1.0), uBlush, smoothstep(0.35, 0.0, d.y)), wisp * 0.75);
    night = mix(night, night * 1.7 + vec3(0.03, 0.01, 0.05), wisp * 0.5);

    // Square stars, to match the pixel icons.
    vec2 g = d.xy * 95.0;
    vec2 cell = floor(g), f = abs(fract(g) - 0.5);
    float pick = step(0.982, hash(cell));
    float size = 0.08 + 0.12 * hash(cell + 3.0);
    float star = pick * step(max(f.x, f.y), size);
    star *= 0.55 + 0.45 * sin(uTime * 1.5 + hash(cell + 9.0) * 30.0);
    night += star * smoothstep(-0.05, 0.25, d.y);

    gl_FragColor = vec4(mix(day, night, uNight), uFade);
    #include <colorspace_fragment>
  }
`;

// The wispy noise is computed once into a small repeating texture. Working it
// out per pixel, per frame was the most expensive part of the sky.
const wispTexture = once(() => {
  const size = 256;
  const hash = (x, y) => {
    const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const noise = (x, y, period) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = (x - ix) ** 2 * (3 - 2 * (x - ix));
    const fy = (y - iy) ** 2 * (3 - 2 * (y - iy));
    const at = (a, b) => hash(((a % period) + period) % period, ((b % period) + period) % period);
    const top = at(ix, iy) + (at(ix + 1, iy) - at(ix, iy)) * fx;
    const low = at(ix, iy + 1) + (at(ix + 1, iy + 1) - at(ix, iy + 1)) * fx;
    return top + (low - top) * fy;
  };
  const fbm = (u, v) => {
    let sum = 0;
    for (let o = 0, f = 4, a = 0.5; o < 5; o++, f *= 2, a /= 2) sum += a * noise(u * f, v * f, f);
    return sum;
  };
  const data = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const warp = fbm(u, v) * 0.35;
      data[y * size + x] = smooth(0.46, 0.78, fbm(u + warp, v + warp)) * 255;
    }
  }
  const texture = new DataTexture(data, size, size, RedFormat);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
});

const cloudShapes = [
  [[-1.5, 0, 0, 0.7], [-0.6, 0.45, 0.1, 0.95], [0.5, 0.6, 0, 1.05], [1.5, 0.1, 0.1, 0.8], [2.3, -0.15, 0, 0.5], [0.2, -0.2, 0.3, 0.9], [-2.2, -0.2, 0, 0.45]],
  [[-1.1, 0, 0, 0.75], [0, 0.55, 0, 1], [1, 0.05, 0.2, 0.8], [1.8, -0.1, 0, 0.5], [-0.1, -0.2, 0.3, 0.8]],
];

const clouds = [
  { shape: 0, at: [-8.2, 3.4, -5], size: 1.0, drift: 0.35 },
  { shape: 1, at: [8.8, 4.5, -5.5], size: 1.25, drift: -0.3 },
  { shape: 1, at: [-3.8, 1.1, -11], size: 0.8, drift: 0.5 },
  { shape: 0, at: [6.2, 0.6, -12], size: 1.05, drift: -0.45 },
  { shape: 0, at: [-13, 0.2, -9], size: 1.6, drift: 0.2 },
  { shape: 1, at: [13, -0.4, -8], size: 1.7, drift: -0.2 },
];

// These two cover the view during the intro and slide apart.
const curtains = [
  { shape: 0, at: [-3.9, 6.1, -1.5], size: 1.75, side: -1 },
  { shape: 1, at: [4.3, 6, -1.2], size: 1.95, side: 1 },
];

export function Sky() {
  const uniforms = useMemo(
    () => ({
      uNight: { value: 0 },
      uFade: { value: 1 },
      uTime: { value: 0 },
      uWisps: { value: wispTexture() },
      uDayTop: { value: new Color('#2f97dc') },
      uDayLow: { value: new Color('#a5dcf5') },
      uNightTop: { value: new Color('#0d1440') },
      uNightLow: { value: new Color('#4a2f78') },
      uBlush: { value: new Color('#ffd3cf') },
    }),
    [],
  );
  const material = useRef();
  const dome = useRef();

  useFrame((_, dt) => {
    dome.current.visible = world.day > 0.004;
    material.current.uniforms.uFade.value = world.day;
    material.current.uniforms.uNight.value = world.night;
    material.current.uniforms.uTime.value += dt;
  });

  return (
    // Drawn after solid objects, so hidden sky costs nothing, but before
    // see-through ones. It fades to reveal the sky of the next place.
    <mesh ref={dome} scale={60} renderOrder={-1}>
      <sphereGeometry args={[1, 32, 20]} />
      <shaderMaterial
        ref={material}
        side={BackSide}
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

const cloudDay = new Color('#fff1ee');
const cloudNight = new Color('#a79bd6');
const cloudMaterial = new MeshStandardMaterial({ roughness: 0.5 });

export function Clouds() {
  const shapes = useMemo(() => cloudShapes.map((s) => blobGeometry(s, 44)), []);
  const drifting = useRef();
  const parting = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    cloudMaterial.color.lerpColors(cloudDay, cloudNight, world.night);
    // Clouds lift away as the reader leaves the hill.
    const lift = (1 - world.day) * 13;
    drifting.current.visible = world.day > 0.02;
    drifting.current.children.forEach((mesh, i) => {
      const c = clouds[i];
      mesh.position.x = c.at[0] + Math.sin(t * 0.08 + i) * c.drift * 2;
      mesh.position.y = c.at[1] + Math.sin(t * 0.25 + i * 2) * 0.12 + lift;
    });
    const open = smooth(INTRO.leave - 0.1, INTRO.end - 0.4, world.intro);
    parting.current.visible = open < 1;
    parting.current.children.forEach((mesh, i) => {
      const c = curtains[i];
      mesh.position.x = c.at[0] + c.side * open * 11;
    });
  });

  const toMesh = (c, i) => (
    <mesh key={i} geometry={shapes[c.shape]} material={cloudMaterial} position={c.at} scale={c.size} />
  );

  return (
    <>
      <group ref={drifting}>{clouds.map(toMesh)}</group>
      <group ref={parting}>{curtains.map(toMesh)}</group>
    </>
  );
}
