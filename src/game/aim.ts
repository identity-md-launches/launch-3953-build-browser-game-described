// Whether a thing in the air is under the crosshair.
import * as THREE from 'three';

const way = new THREE.Vector3();

/** How far along the look a round target is, if the look passes through it; Infinity if not. */
export function sight(eye: THREE.Vector3, look: THREE.Vector3, at: THREE.Vector3, radius: number, skip: number, most: number): number {
  way.copy(at).sub(eye);
  const along = way.dot(look);
  if (along < skip || along > most) return Infinity;
  return way.addScaledVector(look, -along).length() > radius + along * 0.012 ? Infinity : along;
}
