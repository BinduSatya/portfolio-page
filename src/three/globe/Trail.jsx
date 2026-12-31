import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CatmullRomCurve3, Color, MathUtils, MeshStandardMaterial, Object3D, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { useAnchor } from '../../lib/store';
import { clay } from '../sculpt';
import { trail } from './route';
import { stops } from './stopModels';
import { noRaycast, PX } from './page';
import { Spot } from './Spot';

const stone = new RoundedBoxGeometry(0.34, 0.1, 0.26, 2, 0.04);
const stoneMaterial = new MeshStandardMaterial({ roughness: 0.7 });
const ahead = new Color('#8d86c4');
const walked = new Color('#c6f432');

function Stones({ curve }) {
  const mesh = useRef();
  const spots = useMemo(() => {
    const count = Math.max(2, Math.floor(curve.getLength() / 0.42));
    return curve.getSpacedPoints(count);
  }, [curve]);

  useLayoutEffect(() => {
    const dummy = new Object3D();
    spots.forEach((p, i) => {
      dummy.position.set(p.x, p.y - 0.08, p.z - 0.05);
      dummy.rotation.set(0.5, Math.sin(i * 3.1) * 0.35, 0);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
      mesh.current.setColorAt(i, ahead);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [spots]);

  // Stones light up once they have been walked on.
  const lastLit = useRef(-1);
  const page = useAnchor('trail');
  useFrame(({ size }) => {
    const wanted = (page.y - window.scrollY - size.height * 0.52) / PX;
    let lit = 0;
    while (lit < spots.length && spots[lit].y > wanted) lit += 1;
    if (lit === lastLit.current) return;
    lastLit.current = lit;
    spots.forEach((_, i) => mesh.current.setColorAt(i, i <= lit ? walked : ahead));
    mesh.current.instanceColor.needsUpdate = true;
  });

  return <instancedMesh key={spots.length} ref={mesh} args={[stone, stoneMaterial, spots.length]} frustumCulled={false} raycast={noRaycast} />;
}

function Stop({ model, at, fit, order }) {
  const ref = useRef();
  useFrame(({ clock, pointer }, dt) => {
    ref.current.rotation.y = MathUtils.damp(ref.current.rotation.y, (order % 2 ? -0.25 : 0.25) + pointer.x * 0.15, 4, dt);
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.8 + order * 2) * 0.04;
  });
  return (
    <group position={at} scale={fit} rotation={[0.4, 0, 0]}>
      <mesh ref={ref} geometry={model()} material={clay} raycast={noRaycast} />
      <Spot id={['gateway', 'charminar', 'lab'][order]} size={[2.9, 2.2, 2]} at={[0, 1, -0.2]} />
    </group>
  );
}

// Rendered inside the "trail" anchor, so positions are relative to its centre.
export function Trail() {
  const page = useAnchor('trail');
  const a = useAnchor('stop-0');
  const b = useAnchor('stop-1');
  const c = useAnchor('stop-2');

  const plan = useMemo(() => {
    if (!page || !a || !b || !c) return null;
    const boxes = [a, b, c];
    const fit = Math.min(...boxes.map((s) => Math.min(s.w / 390, s.h / 400)));
    const centres = boxes.map((s) => [(s.x - page.x) / PX, (page.y - s.y) / PX - 0.35 * fit]);
    const points = [];
    centres.forEach(([x, y], i) => {
      // Arrive on the lawn in front of the landmark, then set off for the next.
      const front = new Vector3(x + 0.35 * fit, y - 0.52 * fit, 1.35 * fit);
      if (i === 0) points.push(new Vector3(x - 0.7 * fit, y + 0.05 * fit, 1.1 * fit));
      points.push(front);
      const next = centres[i + 1];
      if (!next) return;
      const drop = next[1] - y;
      const wide = Math.abs(next[0] - x) > 1;
      const bend = wide ? (next[0] - x) * 0.35 : 1.1 * fit;
      // Come round the side of the next landmark, never across its face.
      const side = Math.sign(bend);
      const room = Math.min(2.25 * fit, boxes[i + 1].w / PX / 2 - 0.1);
      points.push(new Vector3(x + bend * 0.7, y + drop * 0.36, 0.5));
      points.push(new Vector3(next[0] - room * side, next[1] + 1.5 * fit, 0.45));
      points.push(new Vector3(next[0] - Math.min(1.75 * fit, room) * side, next[1] + 0.35 * fit, 0.75 * fit));
      points.push(new Vector3(next[0] - 0.95 * fit * side, next[1] - 0.22 * fit, 1.2 * fit));
    });
    return { fit, centres, curve: new CatmullRomCurve3(points, false, 'centripetal') };
  }, [page, a, b, c]);

  // The character walks along it: see Avatar.jsx.
  useEffect(() => {
    Object.assign(trail, plan ? { ...plan, page, samples: plan.curve.getSpacedPoints(160) } : { samples: null });
    return () => { trail.samples = null; };
  }, [plan, page]);

  if (!plan) return null;
  return (
    <>
      {plan.centres.map(([x, y], i) => <Stop key={i} order={i} model={stops[i]} at={[x, y, 0]} fit={plan.fit} />)}
      <Stones curve={plan.curve} />
    </>
  );
}
