import { Vector3 } from 'three';
import { GLOBE, hillY } from './world';

const UP = new Vector3(0, 1, 0);

// Object3D placed on the hill, tilted to follow its curve.
export function placeOnHill(object, x, z, sink = 0) {
  const y = hillY(x, z);
  object.position.set(x, y - sink, z);
  object.quaternion.setFromUnitVectors(UP, new Vector3(x, y + GLOBE, z).normalize());
}
