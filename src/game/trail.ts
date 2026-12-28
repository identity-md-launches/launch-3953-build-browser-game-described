// Ribbons of light left in the air: two thin ones from the tips of the wing,
// and a broad warm one behind a dash or a ride up the line.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

const POINTS = 26;

/** Bright along the middle, clear at both edges. */
function strandTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 4);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const across = ctx.createLinearGradient(0, 0, 64, 0);
    across.addColorStop(0, '#000000');
    across.addColorStop(0.3, '#3a3a3a');
    across.addColorStop(0.5, '#ffffff');
    across.addColorStop(0.7, '#3a3a3a');
    across.addColorStop(1, '#000000');
    ctx.fillStyle = across;
    ctx.fillRect(0, 0, 64, 4);
  }
  return new THREE.CanvasTexture(canvas);
}

export class Trail {
  readonly mesh: THREE.Mesh;
  private points: THREE.Vector3[] = Array.from({ length: POINTS }, () => new THREE.Vector3());
  private ages = new Float32Array(POINTS).fill(9);
  private position = new Float32Array(POINTS * 6);
  private shade = new Float32Array(POINTS * 6);
  private geometry = new THREE.BufferGeometry();
  private along = new THREE.Vector3();
  private side = new THREE.Vector3();
  private started = false;

  constructor(kit: Kit, scene: THREE.Scene, private colour: THREE.Color, private width: number, private life: number) {
    const index: number[] = [];
    for (let i = 1; i < POINTS; i += 1) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1);
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.position, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(this.shade, 3).setUsage(THREE.DynamicDrawUsage));
    const uv = new Float32Array(POINTS * 4);
    for (let i = 0; i < POINTS; i += 1) { uv[i * 4 + 1] = 0.5; uv[i * 4 + 2] = 1; uv[i * 4 + 3] = 0.5; }
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.geometry.setIndex(index);
    this.mesh = new THREE.Mesh(this.geometry, new THREE.MeshBasicMaterial({ map: strandTexture(kit), vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    scene.add(this.mesh);
  }

  clear(): void { this.ages.fill(9); this.started = false; }

  /** at: where it is being drawn from now, or null while it is not. */
  update(dt: number, at: THREE.Vector3 | null, eye: THREE.Vector3, strength: number): void {
    let alive = false;
    for (let i = 0; i < POINTS; i += 1) { this.ages[i] += dt / this.life; if (this.ages[i] < 1) alive = true; }
    if (at) {
      if (!this.started) { for (const point of this.points) point.copy(at); this.ages.fill(9); this.started = true; }
      if (this.points[1].distanceToSquared(at) > 0.16) {
        for (let i = POINTS - 1; i > 0; i -= 1) { this.points[i].copy(this.points[i - 1]); this.ages[i] = this.ages[i - 1]; }
      }
      this.points[0].copy(at);
      this.ages[0] = 0;
      alive = true;
    } else this.started = false;
    this.mesh.visible = alive;
    if (!alive) return;
    for (let i = 0; i < POINTS; i += 1) {
      const p = this.points[i];
      this.along.copy(this.points[Math.max(0, i - 1)]).sub(this.points[Math.min(POINTS - 1, i + 1)]);
      this.side.copy(eye).sub(p).cross(this.along);
      const length = this.side.length();
      const fade = Math.max(0, 1 - this.ages[i]) * (1 - i / POINTS);
      this.side.multiplyScalar(length > 1e-5 ? (this.width * (0.25 + fade * 0.75)) / length : 0);
      this.position[i * 6] = p.x - this.side.x; this.position[i * 6 + 1] = p.y - this.side.y; this.position[i * 6 + 2] = p.z - this.side.z;
      this.position[i * 6 + 3] = p.x + this.side.x; this.position[i * 6 + 4] = p.y + this.side.y; this.position[i * 6 + 5] = p.z + this.side.z;
      const lit = fade * fade * strength;
      for (let k = 0; k < 2; k += 1) { this.shade[i * 6 + k * 3] = this.colour.r * lit; this.shade[i * 6 + k * 3 + 1] = this.colour.g * lit; this.shade[i * 6 + k * 3 + 2] = this.colour.b * lit; }
    }
    this.geometry.getAttribute('position').needsUpdate = true;
    this.geometry.getAttribute('color').needsUpdate = true;
  }
}
