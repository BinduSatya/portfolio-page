import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color, MathUtils, Matrix4, Object3D, Quaternion, Vector3 } from 'three';
import { Campus } from '../Campus';
import { angleAt, dayAt, journey, LAST, WALK } from '../journey';
import { Keycaps } from '../Keycaps';
import { Butterflies, Flowers, Hill, HillGears } from '../Meadow';
import { Fireflies, Workshop } from '../NightLife';
import { Clouds, Sky } from '../Sky';
import { GLOBE, INTRO, smooth, world } from '../world';
import { hillSpot } from './route';
import { Ground, Places, PlaceSky } from './Planet';

// The page camera never moves, because page content is pinned to it. Instead
// the whole globe is placed as if a second camera were flying around it.
const views = {
  wide: {
    far: { from: [0, 2.1, 15.8], look: [0, 1.95, 0] },
    near: { from: [0, 1.75, 8.35], look: [-0.3, 1.15, 0] },
    travel: { from: [0, 1.39, 7.85], look: [0, 1.39, 0] },
  },
  tall: {
    far: { from: [0, 2.1, 17.1], look: [0, 1.95, 0] },
    near: { from: [0, 1.75, 10.1], look: [0, 2.0, 0] },
    travel: { from: [0, 1.6, 9.93], look: [0, 1.6, 0] },
  },
};
Object.values(views).forEach((set) => Object.values(set).forEach((v) => {
  v.from = new Vector3(...v.from);
  v.look = new Vector3(...v.look);
}));
const skyFrom = new Vector3(0, 7, 17.7);
const skyLook = new Vector3(0, 6.75, 0);

const eye = new Object3D();
const from = new Vector3();
const look = new Vector3();
const one = new Vector3();
const facing = new Matrix4();
const none = new Quaternion();
const UP = new Vector3(0, 1, 0);

// How much larger than its own units the globe is drawn, so that it sits
// behind the page content.
const scaleOf = (camera) => camera.position.z / 5.36;

const sunDay = new Color('#fff0d6');
const sunNight = new Color('#b9bfff');
const sunAway = new Color('#fff3e0');
const skyDay = new Color('#cfeeff');
const skyNight = new Color('#4a4fa8');
const skyAway = new Color('#dfeaff');
const grassLight = new Color('#6fae52');
const awayDay = new Color('#d8c9c0');
const awayLight = new Color('#6b5fae');

function Lights({ shadowSize }) {
  const sun = useRef();
  const fill = useRef();
  const tick = useRef(0);
  const target = useMemo(() => new Object3D(), []);

  useFrame(({ scene, gl, camera }) => {
    const n = world.night;
    const d = world.day;
    // Only the home hill has shadows. They move slowly, so every third frame will do.
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = d > 0 && (tick.current++ % 3 === 0 || tick.current < 6);
    sun.current.color.lerpColors(sunDay, sunNight, n).lerp(sunAway, 1 - d);
    sun.current.intensity = MathUtils.lerp(MathUtils.lerp(2.2, 1.9, n), MathUtils.lerp(2.7, 2.1, n), d);
    fill.current.color.lerpColors(skyDay, skyNight, n).lerp(skyAway, 1 - d);
    fill.current.groundColor.lerpColors(awayDay, awayLight, n).lerp(grassLight, d);
    fill.current.intensity = MathUtils.lerp(MathUtils.lerp(1.15, 1.25, n), MathUtils.lerp(1.1, 1.5, n), d);
    scene.environmentIntensity = MathUtils.lerp(1, MathUtils.lerp(0.55, 0.3, n), d);

    const s = scaleOf(camera);
    const view = sun.current.shadow.camera;
    if (view.right !== 7 * s) {
      Object.assign(view, { left: -7 * s, right: 7 * s, top: 6 * s, bottom: -6 * s, near: s, far: 24 * s });
      view.updateProjectionMatrix();
      sun.current.shadow.normalBias = 0.03 * s;
    }
  });

  return (
    <>
      <hemisphereLight ref={fill} />
      <primitive object={target} />
      <directionalLight
        ref={sun}
        position={[4.5, 8, 6]}
        target={target}
        castShadow
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-bias={-0.0004}
        shadow-radius={5}
      />
    </>
  );
}

// Objects made for the top of the globe, turned to another spot on it.
const Slice = ({ degrees, children }) => (
  <group rotation={[0, 0, -MathUtils.degToRad(degrees)]}>
    <group position={[0, GLOBE, 0]}>{children}</group>
  </group>
);

// Where the character stands on the hill. While the globe turns, he walks to
// stay on top of it. He himself is drawn by Avatar.jsx.
function HillSpot() {
  const place = useRef();
  const last = useRef(null);
  useFrame((_, dt) => {
    const lap = world.trip > LAST / 2;
    const degrees = lap ? 360 - WALK : MathUtils.clamp(angleAt(world.trip), -WALK, WALK);
    const moved = last.current === null || Math.abs(degrees - last.current) > 90 ? 0 : degrees - last.current;
    last.current = degrees;
    hillSpot.pace = MathUtils.damp(hillSpot.pace, MathUtils.clamp((moved / Math.max(dt, 0.001)) * 0.25, -1, 1), 9, dt);
    place.current.rotation.z = -MathUtils.degToRad(degrees);
  }, -0.4);
  return (
    <group ref={place}>
      <group ref={(object) => { hillSpot.object = object; }} position={[0, GLOBE, 0]} />
    </group>
  );
}

export function Globe({ phone, small, still, settled, onIntroEnd }) {
  const frame = useRef();
  const globe = useRef();
  const hill = useRef();
  const done = useRef(false);
  const fresh = useRef(true);

  useFrame(({ camera, size, scene }, rawDt) => {
    const dt = Math.min(rawDt, 0.1);
    if (world.intro < INTRO.end) world.intro += dt * world.introSpeed;
    if (!done.current && world.intro >= INTRO.end - 0.2) {
      done.current = true;
      onIntroEnd();
    }
    world.night = still ? world.nightTarget : MathUtils.damp(world.night, world.nightTarget, 3.2, dt);

    const goal = journey(window.scrollY, size.height);
    // With reduced motion the globe changes in steps.
    if (still) world.trip = Math.round(goal) === 0 ? -1 : Math.round(goal);
    else if (fresh.current) world.trip = goal;
    else {
      // The end of a lap is the start of the next: LAST and -1 are the same
      // spot, so always turn the short way and let the motion carry on.
      const lap = LAST + 1;
      let at = world.trip;
      if (goal - at > lap / 2 + 3) at += lap;
      else if (at - goal > lap / 2 + 3) at -= lap;
      at = MathUtils.damp(at, goal, 7, dt);
      world.trip = at < -1 ? at + lap : at > LAST ? at - lap : at;
    }
    fresh.current = false;
    const t = world.trip;
    world.day = still ? Math.round(dayAt(t)) : dayAt(t);

    const set = size.width / size.height < 0.85 ? views.tall : views.wide;
    const arrive = smooth(-1, 0, t);
    const away = t < LAST / 2 ? smooth(0, 0.8, t) : 1 - smooth(LAST - 0.9, LAST, t);
    from.lerpVectors(set.far.from, set.near.from, arrive);
    look.lerpVectors(set.far.look, set.near.look, arrive);
    if (t > LAST / 2) { from.copy(set.far.from); look.copy(set.far.look); }
    from.lerp(set.travel.from, away);
    look.lerp(set.travel.look, away);

    const reveal = smooth(INTRO.leave - 0.1, INTRO.end, world.intro);
    from.lerpVectors(skyFrom, from, reveal);
    look.lerpVectors(skyLook, look, reveal);
    if (!still) {
      from.x += world.pointerX * 0.35 * world.day;
      from.y += world.pointerY * 0.12 * world.day;
    }

    // Undo the flying camera, then scale out from the page camera.
    const s = scaleOf(camera);
    facing.lookAt(from, look, UP);
    eye.matrix.copy(facing).setPosition(from).invert();
    frame.current.matrix.compose(camera.position, none, one.set(s, s, s)).multiply(eye.matrix);
    frame.current.matrixWorldNeedsUpdate = true;

    globe.current.rotation.z = MathUtils.degToRad(angleAt(t));
    hill.current.visible = t < 1.3 || t > LAST - 1.2;

    const clear = Math.min(1, world.day * 3);
    scene.fog.near = s * MathUtils.lerp(set.travel.from.z * MathUtils.lerp(0.98, 0.85, world.night), 60, clear);
    scene.fog.far = s * MathUtils.lerp(set.travel.from.z * MathUtils.lerp(1.9, 1.42, world.night), 140, clear);
  }, -0.5);

  return (
    <>
      <fog attach="fog" args={['#8c3f66', 200, 400]} />
      <PlaceSky still={still} />
      <group ref={frame} matrixAutoUpdate={false}>
        <Lights shadowSize={small ? 512 : 1024} />
        <Sky />
        <Clouds />
        {!still && <Butterflies />}
        <Fireflies count={small ? 24 : 44} />
        <group position={[0, -GLOBE, 0]}>
          <group ref={globe}>
            <Ground />
            <group ref={hill}>
              <group position={[0, GLOBE, 0]}>
                <Hill blades={small ? 9000 : 19000} />
                <Flowers />
                <Workshop />
                <Campus />
                <HillGears />
              </group>
              <Slice degrees={-WALK}><Keycaps /></Slice>
              <HillSpot />
            </group>
            <Places phone={phone} settled={settled} />
          </group>
        </group>
      </group>
    </>
  );
}
