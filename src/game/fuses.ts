// The generators' fuses. Some hang over the gaps from a pair of balloons, the
// rest are carried on a drummer's back. A generator will not turn without them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Pieces } from './geo';
import type { Plan } from './layout';
import type { Particles } from './particles';
import { softBeam } from './beams';
import { beamTexture, glowTexture, metalTextures } from './textures';

export interface Fuse {
  index: number;
  district: number;
  hung: boolean;
  state: 'waiting' | 'carried' | 'loose' | 'reeling' | 'held';
  home: THREE.Vector3;
  /** Shared with its balloons, whose strings are tied to it. */
  position: THREE.Vector3;
  group: THREE.Group;
  beam: THREE.Mesh;
  speed: number;
}

export interface FuseEvents {
  /** clean: taken from under its balloons with both still up. */
  taken(fuse: Fuse, clean: boolean): void;
  dropped(fuse: Fuse): void;
}

export class Fuses {
  readonly all: Fuse[] = [];
  private way = new THREE.Vector3();
  private halos: THREE.Mesh[] = [];

  constructor(kit: Kit, scene: THREE.Scene, private plan: Plan, private particles: Particles) {
    const metal = metalTextures(kit, 88);
    const brass = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.6, roughness: 0.3, metalness: 0.75, vertexColors: true });
    const glass = new THREE.MeshStandardMaterial({ color: 0xffe0a0, map: metal.map, roughness: 0.08, metalness: 0.1, emissive: 0xffb43c, emissiveIntensity: 2.6 });
    const caps = new Pieces()
      .add(new THREE.CylinderGeometry(0.4, 0.4, 0.34, 18), 0xd7a24a, { y: 0.72 })
      .add(new THREE.CylinderGeometry(0.4, 0.4, 0.34, 18), 0xd7a24a, { y: -0.72 })
      .add(new THREE.CylinderGeometry(0.16, 0.2, 0.3, 12), 0x8a5f33, { y: 1.02 })
      .add(new THREE.CylinderGeometry(0.2, 0.16, 0.3, 12), 0x8a5f33, { y: -1.02 })
      .add(new THREE.TorusGeometry(0.2, 0.05, 8, 18), 0xe9d9ae, { y: 1.28 })
      .build();
    const tube = new THREE.CylinderGeometry(0.29, 0.29, 1.2, 18);
    const glow = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0xffb550, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const shaft = softBeam(new THREE.MeshBasicMaterial({ map: beamTexture(kit), color: 0xffc860, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }), 1.8, 9);
    const beamGeometry = new THREE.CylinderGeometry(0.9, 0.35, 70, 14, 1, true).translate(0, 35, 0);
    const uv = beamGeometry.getAttribute('uv');
    for (let i = 0; i < uv.count; i += 1) uv.setY(i, 1 - uv.getY(i));
    plan.fuses.forEach((spot, index) => {
      const group = new THREE.Group();
      const body = new THREE.Mesh(caps, brass);
      body.castShadow = true;
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), glow);
      halo.renderOrder = 5;
      const beam = new THREE.Mesh(beamGeometry, shaft);
      beam.renderOrder = 3;
      group.add(body, new THREE.Mesh(tube, glass), halo);
      scene.add(group, beam);
      this.halos.push(halo);
      const home = new THREE.Vector3(spot.x, spot.y, spot.z);
      this.all.push({ index, district: spot.district, hung: spot.hung, state: spot.hung ? 'waiting' : 'carried', home, position: home.clone(), group, beam, speed: 0 });
    });
  }

  reset(): void {
    for (const fuse of this.all) { fuse.state = fuse.hung ? 'waiting' : 'carried'; fuse.position.copy(fuse.home); fuse.speed = 0; }
  }

  held(district: number): number {
    let n = 0;
    for (const fuse of this.all) if (fuse.district === district && fuse.state === 'held') n += 1;
    return n;
  }

  needed(district: number): number {
    let n = 0;
    for (const fuse of this.all) if (fuse.district === district) n += 1;
    return n;
  }

  /**
   * balloons: how many still hold a fuse up. carrier: where the drummer with it is, or null once he is down.
   * wanted: the district being worked on, whose fuses show a beam.
   */
  update(dt: number, time: number, chest: THREE.Vector3 | null, wanted: number, camera: THREE.PerspectiveCamera, balloons: (index: number) => number, carrier: (index: number) => THREE.Vector3 | null, events: FuseEvents | null): void {
    this.all.forEach((fuse, i) => {
      fuse.group.visible = fuse.state !== 'held';
      fuse.beam.visible = fuse.state !== 'held' && fuse.state !== 'reeling' && fuse.district === wanted;
      if (fuse.state === 'held') return;
      const away = chest ? chest.distanceTo(fuse.position) : Infinity;
      if (fuse.state === 'waiting') {
        fuse.position.set(fuse.home.x + Math.sin(time * 0.6 + i) * 0.4, fuse.home.y + Math.sin(time * 1.1 + i * 2) * 0.35, fuse.home.z);
        const up = balloons(i);
        if (events && away < 2.5) { this.take(fuse, up >= 2, events); return; }
        if (events && up === 0) fuse.state = 'reeling';
      } else if (fuse.state === 'carried') {
        const at = carrier(i);
        if (at) fuse.position.set(at.x, at.y + 3.7 + Math.sin(time * 2.4) * 0.12, at.z);
        else if (events) {
          fuse.state = 'loose';
          fuse.position.y = this.plan.floor(fuse.position.x, fuse.position.z, fuse.position.y, 0, 0) + 1.2;
          events.dropped(fuse);
        }
      } else if (fuse.state === 'loose') {
        if (away < 9) fuse.state = 'reeling';
      } else if (chest && events) {
        fuse.speed = Math.min(60, fuse.speed + dt * 70);
        this.way.copy(chest).sub(fuse.position);
        const d = this.way.length();
        if (d < 1.2 || fuse.speed * dt >= d) { this.take(fuse, false, events); return; }
        fuse.position.addScaledVector(this.way, (fuse.speed * dt) / d);
        this.particles.emit({ x: fuse.position.x, y: fuse.position.y, z: fuse.position.z, vx: 0, vy: 0, vz: 0, life: 0.45, size: 0.5, r: 1.6, g: 1, b: 0.35 });
      }
      fuse.group.position.copy(fuse.position);
      fuse.group.rotation.set(0, time * 1.4 + i, Math.sin(time * 1.2 + i) * 0.16);
      fuse.beam.position.copy(fuse.position);
      // The halo faces the viewer whatever the fuse is doing.
      const halo = this.halos[i];
      halo.quaternion.copy(fuse.group.quaternion).invert().multiply(camera.quaternion);
      if (Math.random() < dt * 5) this.particles.emit({ x: fuse.position.x, y: fuse.position.y - 1, z: fuse.position.z, vx: (Math.random() - 0.5) * 2, vy: -1, vz: (Math.random() - 0.5) * 2, life: 0.7, size: 0.13, r: 2, g: 1.2, b: 0.4, lift: -5 });
    });
  }

  private take(fuse: Fuse, clean: boolean, events: FuseEvents): void {
    fuse.state = 'held';
    fuse.group.visible = false;
    fuse.beam.visible = false;
    events.taken(fuse, clean);
  }
}
