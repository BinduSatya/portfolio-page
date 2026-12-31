import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAnchor } from '../../lib/store';
import { PX } from './page';

// Keeps its children centred on a page element while the page scrolls.
export function Anchored({ name, children }) {
  const box = useAnchor(name);
  const ref = useRef();
  useFrame(({ size }) => {
    if (!box || !ref.current) return;
    const top = box.y - window.scrollY;
    ref.current.visible = top > -box.h && top < size.height + box.h;
    ref.current.position.set((box.x - size.width / 2) / PX, (size.height / 2 - top) / PX, 0);
  });
  return <group ref={ref}>{box && children(box.w / PX, box.h / PX)}</group>;
}
