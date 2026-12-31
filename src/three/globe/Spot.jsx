import { useEffect, useMemo } from 'react';
import { BoxGeometry, Mesh } from 'three';
import { landmarks } from '../../data/landmarks';
import { ui } from '../../lib/store';
import { world } from '../world';
import { overScene } from './page';

const cube = new BoxGeometry(1, 1, 1);

// An unseen box around a landmark that answers to the pointer. Testing a box is
// far cheaper than testing the model. "stop" is the landmark's point on the
// trip: things on the far side of the globe must not react.
export function Spot({ id, size, at = [0, 0, 0], stop = null, onPress }) {
  const raycast = useMemo(() => {
    const near = () => {
      if (stop === null) return true;
      return stop === 0 ? world.trip < 0.7 || world.trip > 8.3 : Math.abs(world.trip - stop) < 0.8;
    };
    return function test(raycaster, hits) {
      if (near()) Mesh.prototype.raycast.call(this, raycaster, hits);
    };
  }, [stop]);

  useEffect(() => () => {
    if (ui.get().hover === id) ui.set({ hover: null });
  }, [id]);

  const point = (on) => {
    if ((ui.get().hover === id) !== on) ui.set({ hover: on ? id : null });
  };

  return (
    <mesh
      visible={false}
      geometry={cube}
      position={at}
      scale={size}
      raycast={raycast}
      name={landmarks[id].title}
      onPointerMove={(e) => {
        const on = overScene(e);
        if (on) e.stopPropagation();
        point(on);
      }}
      onPointerOut={() => point(false)}
      onClick={(e) => {
        if (!overScene(e)) return;
        e.stopPropagation();
        onPress?.();
        ui.set({ look: id, hover: null });
      }}
    />
  );
}
