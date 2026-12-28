// What ties a body to the roof: a soft dark patch under everyone who stands on
// one, with or without shadows, and a ring on the roof below a player in the
// air, to land by.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { glowTexture } from './textures';

const MOST = 40;

export class Footing {
  private patches: THREE.InstancedMesh;
  private count = 0;
  private matrix = new THREE.Matrix4();
  private ring: THREE.Mesh;
  private ringMaterial: THREE.MeshBasicMaterial;

  constructor(kit: Kit, scene: THREE.Scene) {
    const flat = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.patches = new THREE.InstancedMesh(flat, new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x02050a, transparent: true, opacity: kit.quality === 'low' ? 0.85 : 0.6, depthWrite: false }), MOST);
    this.patches.frustumCulled = false;
    this.patches.renderOrder = 1;
    this.ringMaterial = new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2), this.ringMaterial);
    this.ring.renderOrder = 3;
    scene.add(this.patches, this.ring);
  }

  begin(): void { this.count = 0; }

  add(x: number, y: number, z: number, radius: number): void {
    if (this.count >= MOST) return;
    this.matrix.makeScale(radius, 1, radius).setPosition(x, y + 0.05, z);
    this.patches.setMatrixAt(this.count, this.matrix);
    this.count += 1;
  }

  /** drop: how far below the feet the roof is, or -1 when there is none. */
  finish(x: number, floor: number, z: number, drop: number): void {
    this.patches.count = this.count;
    this.patches.instanceMatrix.needsUpdate = true;
    const show = floor > 2 && drop > 2;
    this.ring.visible = show;
    if (!show) return;
    this.ring.position.set(x, floor + 0.09, z);
    this.ring.scale.setScalar(0.8 + Math.min(1.6, drop * 0.045));
    this.ringMaterial.opacity = Math.min(0.75, (drop - 2) * 0.3);
  }
}
