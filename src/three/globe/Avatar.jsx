import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, Quaternion, Vector3 } from 'three';
import { layout } from '../../lib/store';
import { Head } from '../Character';
import { armParts, bodyParts, HIP, legParts } from '../characterParts';
import { LAST } from '../journey';
import { clay } from '../sculpt';
import { seeded, world } from '../world';
import { noRaycast, PX } from './page';
import { held, inBothHands, props } from './props';
import { hillSpot, trail } from './route';
import { Spot } from './Spot';
import { walks } from './walks';

// The one character of the page. He starts on the home hill, then goes along
// with the reader: he leaps from card to card, walks the experience trail, and
// lands on the hill again at the end of the lap. When there is no card edge in
// view, he rides a small cloud beside the content, so he is never left behind.
const SIZE = 0.42; // on a card
const SPEED = 0.62; // units a second
const EYE = 0.5; // he likes to stand at this height of the window

const upright = new Quaternion();
const spot = new Vector3();
const away = new Vector3();

// A place to stand: on one of the cards, never above the gap between two.
const standing = (name, width, random) => {
  const reach = Math.max(0.05, width / PX / 2 - 0.42);
  const strip = document.querySelector(`[data-anchor="${name}"]`);
  const row = strip?.nextElementSibling;
  if (!row || strip.classList.contains('on-card') || getComputedStyle(row).display !== 'grid') return (random() * 2 - 1) * reach;
  const card = row.children[Math.floor(random() * row.children.length)].getBoundingClientRect();
  const all = strip.getBoundingClientRect();
  const centre = card.left + card.width / 2 - (all.left + all.width / 2);
  return MathUtils.clamp((centre + (random() - 0.5) * Math.max(0, card.width - 90)) / PX, -reach, reach);
};

// Where he should be for this reading position.
const choose = (now, { width, height }, camera) => {
  const phone = width < 768;
  if (world.trip < 0.5 || world.trip > LAST - 0.35) {
    // On the hill for as long as his place there is in view.
    hillSpot.object.updateWorldMatrix(true, false);
    spot.setFromMatrixPosition(hillSpot.object.matrixWorld).project(camera);
    if (Math.abs(spot.x) < (now === 'hill' ? 0.98 : 0.85) && spot.y > -1.05) return 'hill';
  }
  const boxes = layout.get();
  const path = boxes.trail;
  const eye = window.scrollY + height * 0.52;
  if (trail.samples && path && eye > path.y - path.h / 2 && eye < path.y + path.h / 2) return 'trail';

  let best = null;
  let bestScore = Infinity;
  let nowScore = Infinity;
  walks.forEach(([name]) => {
    const box = boxes[name];
    if (!box) return;
    const edge = box.y + box.h / 2 - window.scrollY;
    if (edge < 185 || edge > height - (phone ? 95 : 30)) return;
    const score = Math.abs(edge / height - EYE);
    if (name === now) nowScore = score;
    if (score < bestScore) [best, bestScore] = [name, score];
  });
  if (!best) return 'cloud';
  // Moves on only when another card is clearly the better one.
  return nowScore - bestScore > 0.16 ? best : now;
};

export function Avatar({ still }) {
  const root = useRef();
  const turn = useRef();
  const legs = useRef();
  const body = useRef();
  const left = useRef();
  const right = useRef();
  const head = useRef();
  const front = useRef();
  const hand = useRef();
  const cloud = useRef();
  const random = useMemo(() => seeded(77), []);
  const s = useRef({
    key: 'hill', act: 'wave', leap: 1, length: 1, from: new Vector3(), fromScale: 1, fromTurn: new Quaternion(),
    x: 0, goal: 0, rest: 2, along: 0, step: 0, pace: 0, way: 0, face: 0.12, busy: 1, hop: 0, shown: {},
  });

  useFrame(({ size, clock, camera }, rawDt) => {
    if (!hillSpot.object) return;
    const dt = Math.min(rawDt, 0.1);
    const t = still ? 0 : clock.elapsedTime;
    const me = s.current;
    const scroll = window.scrollY;
    const boxes = layout.get();
    const group = root.current;

    // 1. Somewhere better to be? Then leap there from wherever he is.
    const key = choose(me.key, size, camera);
    if (key !== me.key) {
      me.key = key;
      me.act = ['trail', 'hill', 'cloud'].includes(key) ? 'wave' : walks.find(([name]) => name === key)[1];
      me.from.copy(group.position);
      me.fromScale = group.scale.x;
      me.fromTurn.copy(group.quaternion);
      me.leap = still ? 1 : 0;
      me.rest = 2.5;
      if (boxes[key] && key !== 'trail') me.x = standing(key, boxes[key].w, random);
      me.along = -1;
    }

    // 2. Where that is right now, and what he does on foot there.
    let way = 0;
    let scale = SIZE;
    if (me.key === 'hill') {
      hillSpot.object.updateWorldMatrix(true, false);
      hillSpot.object.matrixWorld.decompose(spot, upright, away);
      scale = away.x;
      way = hillSpot.pace;
    } else if (me.key === 'trail' && trail.samples) {
      // The path only ever goes down the page, so height gives the position on it.
      const { page, samples, curve, fit } = trail;
      const wanted = (page.y - scroll - size.height * 0.52) / PX;
      let i = samples.findIndex((p) => p.y <= wanted);
      if (i < 0) i = samples.length - 1;
      const goal = i / (samples.length - 1);
      const before = me.along < 0 ? goal : me.along;
      me.along = still ? goal : MathUtils.damp(before, goal, 5, dt);
      const speed = Math.min(1, (Math.abs(me.along - before) / Math.max(dt, 0.001)) * 9);
      curve.getPointAt(MathUtils.clamp(me.along, 0, 1), spot);
      curve.getPointAt(MathUtils.clamp(me.along + 0.01, 0, 1), away);
      if (speed > 0.08) way = Math.sign((away.x - spot.x) * (me.along - before)) * speed;
      spot.x += (page.x - size.width / 2) / PX;
      spot.y += (size.height / 2 - page.y + scroll) / PX;
      upright.identity();
      scale = SIZE * 1.1 * fit;
    } else if (me.key === 'cloud') {
      const { width, height } = size;
      const gutter = (width - 1152) / 2; // the room beside the content
      const x = width - (gutter > 90 ? gutter / 2 : 40);
      spot.set((x - width / 2) / PX, -height * 0.08 / PX + Math.sin(t * 1.6) * 0.08, 0);
      upright.identity();
    } else {
      const box = boxes[me.key];
      const reach = Math.max(0.05, box.w / PX / 2 - 0.42);
      if (!still && me.leap >= 1) {
        // Walk to a spot, stop there to do something, pick the next spot.
        if (me.rest > 0) {
          me.rest -= dt;
          if (me.rest <= 0) me.goal = standing(me.key, box.w, random);
        } else {
          const far = MathUtils.clamp(me.goal, -reach, reach) - me.x;
          way = Math.sign(far);
          me.x += way * Math.min(Math.abs(far), SPEED * dt);
          if (Math.abs(far) < 0.02) me.rest = 2.5 + random() * 2.5;
        }
      }
      me.x = MathUtils.clamp(me.x, -reach, reach);
      spot.set((box.x - size.width / 2) / PX + me.x, (size.height / 2 - (box.y + box.h / 2 - scroll)) / PX, 0);
      upright.identity();
    }

    // 3. Leaping, or standing there.
    let air = 0;
    if (me.leap < 1) {
      away.copy(me.from);
      // From out of sight he comes in at the edge of the window.
      const edge = size.height / 2 / PX;
      away.y = MathUtils.clamp(away.y, -edge - 0.5, edge - 0.4);
      if (me.leap === 0) me.length = MathUtils.clamp(0.4 + away.distanceTo(spot) * 0.06, 0.45, 0.85);
      me.leap = Math.min(1, me.leap + dt / me.length);
      const u = MathUtils.smoothstep(me.leap, 0, 1);
      air = Math.sin(me.leap * Math.PI);
      way = Math.sign(spot.x - away.x) * 0.8;
      group.position.lerpVectors(away, spot, u);
      group.position.y += air * 0.7;
      group.scale.setScalar(MathUtils.lerp(me.fromScale, scale, u));
      group.quaternion.slerpQuaternions(me.fromTurn, upright, u);
    } else {
      group.position.copy(spot);
      group.scale.setScalar(scale);
      group.quaternion.copy(upright);
    }

    // 4. The body.
    const onHill = me.key === 'hill';
    me.pace = MathUtils.damp(me.pace, air ? 0 : Math.min(1, Math.abs(way)), 9, dt);
    me.face = MathUtils.damp(me.face, onHill && !air ? 0.12 + way * 0.95 : way * 1.1, 8, dt);
    me.step += dt * (4 + me.pace * 6);
    me.hop = Math.max(0, me.hop - dt * 1.5);
    const near = onHill ? world.scroll : 1;
    const idle = (1 - me.pace) * (1 - air); // 1 while he stands and does his thing
    const wants = onHill && near < 0.6 && me.hop === 0 ? 0 : idle;
    me.busy = still ? wants : MathUtils.damp(me.busy, wants, 6, dt);
    const busy = me.busy;
    const swing = Math.sin(me.step) * 0.75 * me.pace;

    const cheer = me.act === 'cheer' ? Math.abs(Math.sin(t * 5)) * 0.32 * busy : 0;
    turn.current.position.y = Math.abs(Math.sin(me.step)) * 0.06 * me.pace + cheer + Math.sin(me.hop * Math.PI) * 0.45;
    turn.current.rotation.y = me.face;
    legs.current.children.forEach((leg, i) => { leg.rotation.x = (i ? -swing : swing) + air * (i ? 0.7 : -0.9); });
    body.current.scale.y = 1 + Math.sin(t * 2) * 0.012;

    // Arms: [forward, sideways] for each.
    const both = inBothHands.has(me.act);
    let l = [Math.sin(t * 2) * 0.05 - swing, -0.32];
    let r = [swing, 0.32];
    let nod = 0;
    let lift = 0;
    if (me.act === 'wave') r = [swing, MathUtils.lerp(0.32, 2.5 + Math.sin(t * 7) * 0.22, busy)];
    if (me.act === 'cheer') {
      l = [-swing, MathUtils.lerp(-0.3, -2.5 + Math.sin(t * 10) * 0.15, busy)];
      r = [swing, MathUtils.lerp(0.3, 2.5 - Math.sin(t * 10) * 0.15, busy)];
    }
    if (both) {
      const tap = me.act === 'type' ? 0.09 * busy : 0;
      lift = me.act === 'carry' ? Math.max(0, Math.sin(t * 1.8)) * 0.14 * busy : 0;
      l = [-1.2 + Math.sin(t * 15) * tap - lift * 2, 0.08];
      r = [-1.2 - Math.sin(t * 15) * tap - lift * 2, -0.08];
      nod = me.act === 'carry' ? 0 : 0.2;
    }
    if (me.act === 'build') r = [-1.3 + Math.sin(t * 7) * 0.55 * busy, 0.15];
    if (me.act === 'trophy') r = [MathUtils.lerp(-1.4, 0, busy), MathUtils.lerp(0.2, 2.35 + Math.sin(t * 4) * 0.12, busy)];
    if (me.act === 'letter') r = [MathUtils.lerp(-1.4, 0, busy), MathUtils.lerp(0.2, 2.2 + Math.sin(t * 5) * 0.2, busy)];
    if (!both) {
      l = [l[0], MathUtils.lerp(l[1], -2.2, air)];
      if (!held.has(me.act)) r = [r[0], MathUtils.lerp(r[1], 2.2, air)];
    }
    left.current.rotation.set(l[0], 0, l[1]);
    right.current.rotation.set(r[0], 0, r[1]);

    const ride = me.key === 'cloud' ? me.leap : 0;
    cloud.current.visible = ride > 0.2;
    cloud.current.scale.setScalar(Math.max(0.01, ride));

    // What he holds changes in mid-air.
    [front.current, hand.current].forEach((where) => where.children.forEach((thing) => {
      const wanted = thing.name === me.act && !onHill && me.act !== 'wave' && me.leap > 0.35 ? 1 : 0;
      const now = still ? wanted : MathUtils.damp(me.shown[thing.name] ?? 0, wanted, 14, dt);
      me.shown[thing.name] = now;
      thing.visible = now > 0.03;
      thing.scale.setScalar(Math.max(0.01, now));
    }));
    front.current.position.y = 0.86 + lift + Math.abs(swing) * 0.04;
    // A cup or a letter stays upright, whatever the arm does.
    if (me.act === 'build') hand.current.quaternion.identity();
    else hand.current.quaternion.copy(right.current.quaternion).invert();

    head.current.rotation.x = MathUtils.damp(head.current.rotation.x, nod - world.pointerY * 0.2, 5, dt);
    head.current.rotation.y = MathUtils.damp(head.current.rotation.y, world.pointerX * 0.4 - (onHill ? near * 0.12 : 0), 5, dt);
    head.current.rotation.z = Math.sin(t * 0.9) * 0.03;
  });

  return (
    <group ref={root} name="avatar">
      <Spot id="me" size={[0.95, 2.25, 0.8]} at={[0, 1.1, 0]} onPress={() => { s.current.hop = 1; }} />
      <mesh ref={cloud} visible={false} geometry={props.cloud()} material={clay} raycast={noRaycast} />
      <group ref={turn}>
        <group ref={legs}>
          {[-0.145, 0.145].map((x) => <mesh key={x} position={[x, HIP, 0]} geometry={legParts()} material={clay} castShadow raycast={noRaycast} />)}
        </group>
        <group ref={body}>
          <mesh geometry={bodyParts()} material={clay} castShadow raycast={noRaycast} />
          <mesh ref={left} position={[-0.33, 0.98, 0]} geometry={armParts()} material={clay} castShadow raycast={noRaycast} />
          <group ref={right} position={[0.33, 0.98, 0]}>
            <mesh geometry={armParts()} material={clay} castShadow raycast={noRaycast} />
            <group ref={hand} position={[0, -0.46, 0]}>
              {[...held].map((act) => <mesh key={act} name={act} visible={false} geometry={props[act]()} material={clay} raycast={noRaycast} />)}
            </group>
          </group>
          <group ref={front} position={[0, 0.86, 0.52]}>
            {[...inBothHands].map((act) => <mesh key={act} name={act} visible={false} geometry={props[act]()} material={clay} raycast={noRaycast} />)}
          </group>
        </group>
        <group ref={head} position={[0, 1.6, 0.02]}><Head /></group>
      </group>
    </group>
  );
}
