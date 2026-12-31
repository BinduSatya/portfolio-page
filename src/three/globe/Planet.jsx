import { useSteps } from '../../lib/useSteps';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box3, BufferAttribute, Color, Euler, MathUtils, Matrix4, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, Quaternion, SphereGeometry, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { landAt, placeAngle } from '../journey';
import { gearBig, gearSmall } from '../parts';
import { GLOBE, world } from '../world';
import { places } from './places';
import { noRaycast } from './page';
import { Spot } from './Spot';

// Places are laid out on a street 31 units from the centre, then shrunk to fit.
const STREET = 31;
const K = GLOBE / STREET;

// These sit in the haze; everything in front of the page content does not.
const solid = new MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
const glow = new MeshBasicMaterial({ vertexColors: true });
const ground = new MeshLambertMaterial({ vertexColors: true });

// Matrix that stands something on the ground, x units along from a place's centre.
const standing = (place, x, { back = 0, scale = 1, spin = 0 } = {}) =>
  new Matrix4()
    .makeRotationZ(-(MathUtils.degToRad(placeAngle(place)) + x / STREET))
    .multiply(new Matrix4().makeRotationX(-back / STREET))
    .multiply(new Matrix4().compose(
      new Vector3(0, GLOBE - 0.03 * K, 0),
      new Quaternion().setFromEuler(new Euler(0, spin, 0)),
      new Vector3(scale, scale, scale).multiplyScalar(K),
    ));

const buildPlace = (place, index, spread) => {
  const groups = { solid: [], glow: [] };
  const spots = [];
  place.things.forEach(([model, x, options]) => {
    const matrix = standing(index, x * spread, options);
    const bounds = new Box3();
    model().flat(Infinity).forEach((g) => {
      g.computeBoundingBox();
      bounds.union(g.boundingBox);
      const target = g.userData.glow ? groups.glow : groups.solid;
      target.push(g.clone().applyMatrix4(matrix));
    });
    if (options?.info) spots.push({ id: options.info, matrix, size: bounds.getSize(new Vector3()).toArray(), at: bounds.getCenter(new Vector3()).toArray() });
  });
  return {
    spots,
    solid: mergeGeometries(groups.solid),
    glow: groups.glow.length ? mergeGeometries(groups.glow) : null,
  };
};

const lawn = ['#59a63c', '#64b145'];
const planetGeometry = () => {
  const g = new SphereGeometry(GLOBE, 360, 90);
  g.rotateX(Math.PI / 2); // poles to front and back, so the visible band is even
  const p = g.getAttribute('position');
  // One set of colours per mode. The places keep a dimmer ground than the sunny lawn.
  const paint = (mode, dim) => {
    const colors = new Float32Array(p.count * 3);
    const palette = places.map((l) => l[mode].slice(2).map((c) => new Color(c).multiplyScalar(dim)));
    palette[-1] = lawn.map((c) => new Color(c));
    const a = new Color();
    const b = new Color();
    for (let i = 0; i < p.count; i++) {
      const angle = MathUtils.radToDeg(Math.atan2(p.getX(i), p.getY(i)));
      const z = p.getZ(i) * (STREET / GLOBE);
      const [here, there, mix] = landAt(angle);
      const mottle = 0.5 + 0.5 * Math.sin(angle * 0.7 + z * 1.7) * Math.sin(z * 2.9 + angle * 0.2);
      a.lerpColors(...palette[here], mottle);
      b.lerpColors(...palette[there], mottle);
      a.lerp(b, mix).toArray(colors, i * 3);
    }
    return colors;
  };
  const day = paint('day', 0.8);
  const night = paint('night', 0.62);
  g.setAttribute('color', new BufferAttribute(day.slice(), 3));
  return { geometry: g, day, night };
};

const skyVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.99999, 1.0); }
`;
const skyFragment = /* glsl */ `
  uniform vec3 uTop, uLow;
  uniform float uStars, uAurora, uTime, uAspect, uTurn;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    vec3 c = mix(uLow, uTop, smoothstep(0.12, 0.85, vUv.y));
    vec2 g = vec2(vUv.x * uAspect + uTurn * 0.35, vUv.y) * 46.0;
    vec2 cell = floor(g), f = abs(fract(g) - 0.5);
    float s = step(0.975, hash(cell)) * step(max(f.x, f.y), 0.03 + 0.05 * hash(cell + 3.0));
    c += s * uStars * smoothstep(0.35, 0.7, vUv.y) * 0.8;
    float x = vUv.x * uAspect * 2.2;
    float band = 0.72 + 0.07 * sin(x + uTime * 0.12) + 0.03 * sin(x * 2.7 - uTime * 0.17);
    float d = vUv.y - band;
    float curtain = smoothstep(0.0, 0.02, d) * exp(-d * 9.0) * (0.65 + 0.35 * sin(x * 9.0 + sin(uTime * 0.3 + x) * 2.0));
    c += uAurora * curtain * mix(vec3(0.12, 0.5, 0.34), vec3(0.3, 0.15, 0.5), clamp(d * 5.0, 0.0, 1.0)) * 0.55;
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }
`;

const dark = new Color();
const shades = (mode) => places.map((p) => p[mode].slice(0, 2).map((c) => new Color(c)));
const skies = { day: shades('day'), night: shades('night') };

function Gears({ index, spread, sets }) {
  const refs = useRef([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.25;
    refs.current.forEach((m, i) => { if (m) m.rotation.z = i % 2 ? 0.2 - t * 1.5 : t; });
  });
  return sets.map(([x, scale], k) => (
    <group key={x} matrixAutoUpdate={false} matrix={standing(index, x * spread, { back: 0.7, scale })}>
      {[gearBig(), gearSmall()].map((geometry, j) => (
        <mesh
          key={j}
          ref={(m) => { refs.current[k * 2 + j] = m; }}
          position={j ? [0.76, 0.9, 0] : [0, 0.38, 0]}
          geometry={geometry}
          material={solid}
          raycast={noRaycast}
        />
      ))}
    </group>
  ));
}

// The sky of whichever place is nearest, drawn behind everything.
export function PlaceSky({ still }) {
  const quad = useRef();
  const uniforms = useMemo(
    () => ({
      uTop: { value: new Color() }, uLow: { value: new Color() },
      uStars: { value: 0 }, uAurora: { value: 0 }, uTime: { value: 0 }, uAspect: { value: 1 }, uTurn: { value: 0 },
    }),
    [],
  );
  const material = useRef();

  useFrame(({ size, scene, clock }) => {
    quad.current.visible = world.day < 0.996;
    const now = MathUtils.clamp(world.trip, 1, places.length) - 1;
    const i = Math.floor(now);
    const next = Math.min(i + 1, places.length - 1);
    const mix = now - i;
    const u = material.current.uniforms;
    const n = world.night;
    // By place first, then between light and dark mode.
    [u.uTop, u.uLow].forEach(({ value }, k) => {
      value.lerpColors(skies.day[i][k], skies.day[next][k], mix);
      value.lerp(dark.lerpColors(skies.night[i][k], skies.night[next][k], mix), n);
    });
    u.uStars.value = MathUtils.lerp(places[i].stars, places[next].stars, mix) * n;
    u.uAurora.value = MathUtils.lerp(places[i].aurora ?? 0, places[next].aurora ?? 0, mix) * n;
    u.uTime.value = still ? 0 : clock.elapsedTime;
    u.uAspect.value = size.width / size.height;
    u.uTurn.value = now;
    scene.fog.color.copy(u.uLow.value);
  });

  return (
    <mesh ref={quad} frustumCulled={false} renderOrder={1} raycast={noRaycast}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={skyVertex} fragmentShader={skyFragment} depthWrite={false} />
    </mesh>
  );
}

export function Ground() {
  const { geometry, day, night } = useMemo(() => planetGeometry(), []);
  const shown = useRef(0);
  useFrame(() => {
    // Repainted only while the mode is changing.
    const n = world.night < 0.004 ? 0 : world.night > 0.996 ? 1 : world.night;
    if (shown.current === n) return;
    shown.current = n;
    const color = geometry.getAttribute('color');
    for (let i = 0; i < color.array.length; i++) color.array[i] = day[i] + (night[i] - day[i]) * n;
    color.needsUpdate = true;
  });
  return <mesh geometry={geometry} material={ground} receiveShadow raycast={noRaycast} />;
}

function Place({ place, index, spread }) {
  const built = useMemo(() => buildPlace(place, index, spread), [place, index, spread]);
  return (
    <group>
      <mesh geometry={built.solid} material={solid} raycast={noRaycast} />
      {built.glow && <mesh geometry={built.glow} material={glow} raycast={noRaycast} />}
      {built.spots.map(({ matrix, ...spot }, k) => (
        <group key={k} matrixAutoUpdate={false} matrix={matrix}><Spot stop={index + 1} {...spot} /></group>
      ))}
      {place.gears && <Gears index={index} spread={spread} sets={place.gears} />}
    </group>
  );
}

export function Places({ phone, settled }) {
  const spread = phone ? 0.52 : 0.86;
  const scenery = useRef();
  const count = useSteps(settled, places.length);

  useFrame(() => {
    scenery.current.children.forEach((group, i) => { group.visible = Math.abs(world.trip - i - 1) < 1.25; });
  });

  return (
    <group ref={scenery}>
      {places.slice(0, count).map((place, i) => (
        <Place key={place.zone} place={place} index={i} spread={spread} />
      ))}
    </group>
  );
}
