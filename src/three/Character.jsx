import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { armParts, bodyParts, eyeParts, glassesParts, gold, headParts, HIP, legParts } from './characterParts';
import { clay, gloss } from './sculpt';

export function Head() {
  const eyes = useRef();
  useFrame(({ clock }) => {
    // A quick blink every few seconds.
    eyes.current.scale.y = clock.elapsedTime % 3.7 < 0.13 ? 0.12 : 1;
  });
  return (
    <>
      <mesh geometry={headParts()} material={clay} castShadow />
      <mesh ref={eyes} position={[0, -0.02, 0]} geometry={eyeParts()} material={gloss} />
      <mesh geometry={glassesParts()} material={gold} />
    </>
  );
}

// Standing and waving, for the pop-up. On the page he is drawn by globe/Avatar.jsx.
export function Character() {
  const waving = useRef();
  const head = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    waving.current.rotation.z = 2.5 + Math.sin(t * 7) * 0.22;
    head.current.rotation.z = Math.sin(t * 0.9) * 0.025;
  });
  return (
    <>
      {[-0.145, 0.145].map((x) => <mesh key={x} position={[x, HIP, 0]} geometry={legParts()} material={clay} castShadow />)}
      <mesh geometry={bodyParts()} material={clay} castShadow />
      <mesh position={[-0.33, 0.98, 0]} rotation={[0, 0, -0.32]} geometry={armParts()} material={clay} castShadow />
      <mesh ref={waving} position={[0.33, 0.98, 0]} geometry={armParts()} material={clay} castShadow />
      <group ref={head} position={[0, 1.6, 0.02]}><Head /></group>
    </>
  );
}
