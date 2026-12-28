// The answer to every action, in light: rings that run out from a blow, the
// shell of a flash, one real light that jumps to wherever something happened,
// and the words that rise from it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { glowTexture } from './textures';

export interface Word { text: string; x: number; y: number; z: number; age: number; tone: 'good' | 'bad' }

interface Ring { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; age: number; life: number; from: number; to: number; strength: number }

const RINGS = 10;

export class Impact {
  readonly words: Word[] = [];
  private rings: Ring[] = [];
  private shell: THREE.Mesh;
  private shellMaterial: THREE.MeshBasicMaterial;
  private shellAge = 9;
  private shellReach = 1;
  private halo: THREE.Mesh;
  private haloMaterial: THREE.MeshBasicMaterial;
  private light = new THREE.PointLight(0xffffff, 0, 60, 1.5);
  private fade = 6;
  private next = 0;
  private readonly kit: Kit;
  /** Read every time, so turning Reduce motion on in Settings takes effect at once. */
  private get calm(): boolean { return this.kit.reducedMotion; }

  constructor(kit: Kit, scene: THREE.Scene) {
    this.kit = kit;
    // Bright on a line near the rim, and clear on both sides of it.
    const flat = new THREE.RingGeometry(0.7, 1, 56, 4).rotateX(-Math.PI / 2);
    const spread = flat.getAttribute('position');
    const shade = new Float32Array(spread.count * 3);
    for (let i = 0; i < spread.count; i += 1) {
      const across = (Math.hypot(spread.getX(i), spread.getZ(i)) - 0.7) / 0.3;
      shade.fill(across < 0.76 ? Math.pow(Math.max(0, across) / 0.75, 2) : Math.max(0, (1 - across) / 0.25), i * 3, i * 3 + 3);
    }
    flat.setAttribute('color', new THREE.BufferAttribute(shade, 3));
    for (let i = 0; i < RINGS; i += 1) {
      const material = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
      const mesh = new THREE.Mesh(flat, material);
      mesh.visible = false;
      mesh.renderOrder = 6;
      scene.add(mesh);
      this.rings.push({ mesh, material, age: 9, life: 1, from: 0, to: 1, strength: 1 });
    }
    this.shellMaterial = new THREE.MeshBasicMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false });
    this.shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 4), this.shellMaterial);
    this.haloMaterial = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.haloMaterial);
    for (const mesh of [this.shell, this.halo]) { mesh.visible = false; mesh.renderOrder = 6; scene.add(mesh); }
    scene.add(this.light);
  }

  /** A light that jumps to a place and dies away. A brighter one already there is kept. */
  glow(at: THREE.Vector3, colour: number, power: number, fade = 6): void {
    const strength = this.calm ? power * 0.4 : power;
    if (this.light.intensity > strength) return;
    this.light.position.copy(at);
    this.light.color.setHex(colour);
    this.light.intensity = strength;
    this.fade = fade;
  }

  /** A ring running out from a place. facing: turn it to the camera instead of laying it flat. */
  ring(at: THREE.Vector3, colour: number, to: number, life = 0.45, strength = 1, facing: THREE.Quaternion | null = null): void {
    const ring = this.rings[this.next];
    this.next = (this.next + 1) % RINGS;
    ring.mesh.position.copy(at);
    ring.mesh.quaternion.identity();
    if (facing) { ring.mesh.quaternion.copy(facing); ring.mesh.rotateX(Math.PI / 2); }
    ring.material.color.setHex(colour);
    ring.age = 0;
    ring.life = life;
    ring.to = to;
    ring.from = to * 0.15;
    ring.strength = strength;
  }

  flash(at: THREE.Vector3, reach: number): void {
    this.shell.position.copy(at);
    this.halo.position.copy(at);
    this.shellAge = 0;
    this.shellReach = reach;
    this.light.intensity = 0;
    this.glow(at, 0xcdeeff, 170, 5);
  }

  say(text: string, x: number, y: number, z: number, tone: 'good' | 'bad' = 'good'): void {
    if (this.words.length > 5) this.words.shift();
    // Never on top of one that has just gone up.
    for (const word of this.words) if (word.age < 0.3 && Math.hypot(word.x - x, word.y - y, word.z - z) < 3) y += 1.1;
    this.words.push({ text, x, y, z, age: 0, tone });
  }

  clear(): void {
    this.words.length = 0;
    this.light.intensity = 0;
    this.shellAge = 9;
    for (const ring of this.rings) ring.age = 9;
  }

  update(dt: number, camera: THREE.PerspectiveCamera): void {
    this.light.intensity *= Math.max(0, 1 - dt * this.fade);
    if (this.light.intensity < 0.05) this.light.intensity = 0;
    for (const ring of this.rings) {
      ring.age += dt;
      const t = ring.age / ring.life;
      ring.mesh.visible = t < 1;
      if (t >= 1) continue;
      ring.mesh.scale.setScalar(ring.from + (ring.to - ring.from) * (1 - (1 - t) * (1 - t)));
      ring.material.opacity = (1 - t) * ring.strength * (this.calm ? 0.35 : 0.6);
    }
    this.shellAge += dt;
    const t = this.shellAge / 0.42;
    this.shell.visible = t < 1;
    this.halo.visible = t < 1;
    if (t < 1) {
      const grown = this.shellReach * (0.1 + 0.9 * (1 - (1 - t) * (1 - t)));
      this.shell.scale.setScalar(grown);
      this.shellMaterial.opacity = (1 - t) * (this.calm ? 0.07 : 0.15);
      this.halo.scale.setScalar(this.shellReach * 0.24);
      this.halo.quaternion.copy(camera.quaternion);
      this.haloMaterial.opacity = (1 - t) * (1 - t) * (this.calm ? 0.15 : 0.42);
    }
    for (const word of this.words) { word.age += dt; word.y += dt * 1.3; }
    while (this.words.length > 0 && this.words[0].age > 1.3) this.words.shift();
  }
}
