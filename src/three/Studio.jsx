import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { BackSide, BoxGeometry, Color, Mesh, MeshBasicMaterial, PMREMGenerator, Scene, SphereGeometry } from 'three';

// Soft reflections for glossy surfaces, rendered once from a few bright panels.
export function Reflections() {
  const gl = useThree((s) => s.gl);
  const target = useMemo(() => {
    const room = new Scene();
    const add = (geometry, color, power, position) => {
      const material = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: BackSide });
      const mesh = new Mesh(geometry, material);
      mesh.position.set(...position);
      room.add(mesh);
    };
    add(new SphereGeometry(20, 16, 12), '#9ed4f2', 1, [0, 0, 0]);
    add(new BoxGeometry(6, 0.5, 4), '#ffffff', 7, [3, 7, 4]);
    add(new BoxGeometry(0.5, 6, 4), '#ffd0c8', 4, [-7, 2, 3]);
    add(new BoxGeometry(5, 3, 0.5), '#ffffff', 3, [0, 4, -7]);
    const pmrem = new PMREMGenerator(gl);
    const result = pmrem.fromScene(room, 0.03);
    pmrem.dispose();
    room.children.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
    return result;
  }, [gl]);
  useEffect(() => () => target.dispose(), [target]);
  return <primitive object={target.texture} attach="environment" />;
}

// Lowers the drawing resolution when frames keep arriving late.
export function Governor({ floor = 0.7 }) {
  const seen = useRef({ time: 0, frames: 0, warmup: 0 });
  const setDpr = useThree((s) => s.setDpr);
  useFrame(({ gl }, dt) => {
    const s = seen.current;
    if (dt > 0.25) return; // tab switch, not slowness
    s.warmup += dt;
    if (s.warmup < 1) return;
    s.time += dt;
    s.frames += 1;
    if (s.frames < 40) return;
    const average = s.time / s.frames;
    s.time = 0;
    s.frames = 0;
    const ratio = gl.getPixelRatio();
    if (average > 0.0205 && ratio > floor) setDpr(Math.max(floor, ratio - 0.2));
  });
  return null;
}
