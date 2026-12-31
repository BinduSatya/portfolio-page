import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, Vector3 } from 'three';
import { ui } from '../../lib/store';
import { clay, gloss } from '../sculpt';
import { envelope, lawn, pillar } from './mailModels';
import { noRaycast } from './page';

const waiting = new Vector3(1.0, 2.15, 0.85);
const slot = new Vector3(0, 1.46, 0.62);
const inside = new Vector3(0, 1.46, 0.05);
const spot = new Vector3();

export function Mailbox({ width, height }) {
  const letter = useRef();
  const post = useRef();
  const island = useRef();
  const flight = useRef(0);

  useFrame(({ clock, pointer }, rawDt) => {
    const dt = Math.min(rawDt, 0.1);
    const t = clock.elapsedTime;
    const { mail } = ui.get();
    // idle: hovering. sending: fidgeting. sent: into the slot. error: back again.
    flight.current = mail === 'sent' ? Math.min(1.6, flight.current + dt * 0.95) : MathUtils.damp(flight.current, 0, 4, dt);
    const f = flight.current;
    const fly = MathUtils.smoothstep(f, 0, 0.75);
    const drop = MathUtils.smoothstep(f, 0.75, 1.0);

    spot.lerpVectors(waiting, slot, fly);
    spot.y += Math.sin(fly * Math.PI) * 0.55 + Math.sin(t * 1.8) * 0.07 * (1 - fly);
    spot.lerp(inside, drop);
    letter.current.position.copy(spot);
    const fidget = mail === 'sending' ? Math.sin(t * 26) * 0.09 : 0;
    letter.current.rotation.set(-1.25 * fly, -0.35 * (1 - fly) + fly * Math.PI * 2, 0.14 * (1 - fly) + fidget);
    letter.current.scale.setScalar(1 - 0.38 * fly);
    letter.current.visible = drop < 0.98;

    // The box gulps as the letter goes in.
    const gulp = f > 0.95 && f < 1.55 ? Math.sin((f - 0.95) * 21) * Math.exp(-(f - 0.95) * 6) * 0.16 : 0;
    post.current.scale.set(1 + gulp, 1 - gulp, 1 + gulp);
    island.current.rotation.y = MathUtils.damp(island.current.rotation.y, 0.25 + pointer.x * 0.2, 4, dt);
    island.current.position.y = Math.sin(t * 0.8) * 0.05;
  });

  const fit = Math.min(width / 3.8, height / 4.5);
  return (
    <group scale={fit} position={[0, -0.55 * fit, 0]} rotation={[0.3, 0, 0]}>
      <group ref={island}>
        <mesh geometry={lawn()} material={clay} raycast={noRaycast} />
        <mesh ref={post} geometry={pillar()} material={gloss} raycast={noRaycast} />
        <mesh ref={letter} geometry={envelope()} material={clay} raycast={noRaycast} />
      </group>
    </group>
  );
}
