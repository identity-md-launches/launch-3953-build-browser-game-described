// Doctor Giggle's crew: fairground hands in brass breathing masks who walk the
// roofs with torches. In the light of a torch the player is noticed, then
// shouted at, then pelted with gas cans, and hit with the torch up close. A
// dash, a drop from above or an arriving grapple puts one down.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Pieces } from './geo';
import { resolve, type Plan, type Tower } from './layout';
import type { Particles } from './particles';
import { beamTexture, clothTextures, makeRng } from './textures';

type Mood = 'patrol' | 'notice' | 'chase' | 'throw' | 'swing' | 'search' | 'down';

interface Hand {
  tower: Tower;
  group: THREE.Group;
  body: THREE.Mesh;
  legs: THREE.Mesh[];
  arms: THREE.Group[];
  cone: THREE.Mesh;
  position: THREE.Vector3;
  facing: number;
  mood: Mood;
  clock: number;
  rest: number;
  goal: THREE.Vector3;
  stride: number;
  seen: number;
  fall: THREE.Vector3;
  struck: boolean;
}

interface Can { mesh: THREE.Mesh; velocity: THREE.Vector3; live: boolean; age: number }

export interface CrewEvents {
  /** A blow landed. from is where it came from. */
  hurt(amount: number, from: THREE.Vector3): void;
  noticed(at: THREE.Vector3): void;
  threw(): void;
  burst(at: THREE.Vector3): void;
  downed(at: THREE.Vector3): void;
}

export interface Quarry { position: THREE.Vector3; velocity: THREE.Vector3; dashing: boolean; dropping: boolean; arriving: boolean }

const SIGHT = 21;
const HALF_ANGLE = 0.55;
const LIGHTS = 2;
const CANS = 10;

export class Crew {
  private hands: Hand[] = [];
  private cans: Can[] = [];
  private lights: THREE.SpotLight[] = [];
  private rand = makeRng(2024);
  private way = new THREE.Vector3();
  private eye = new THREE.Vector3();
  private chest = new THREE.Vector3();
  private order: Hand[] = [];

  constructor(kit: Kit, scene: THREE.Scene, private plan: Plan, private particles: Particles) {
    const cloth = clothTextures(kit, 77);
    const material = new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.8, roughness: 0.72, metalness: 0.12, vertexColors: true });
    const eyes = new THREE.MeshStandardMaterial({ color: 0x9ff0c0, roughness: 0.15, emissive: 0x69f0a8, emissiveIntensity: 1.7, bumpMap: cloth.bump, bumpScale: 0.05 });
    const coat = 0x8a3f52;
    const body = new Pieces()
      .add(new THREE.CapsuleGeometry(0.34, 0.5, 6, 14), coat, { y: 1.22, sz: 0.86 })
      .add(new THREE.CylinderGeometry(0.36, 0.5, 0.55, 14, 1), coat, { y: 0.84, sz: 0.86 })
      .add(new THREE.TorusGeometry(0.36, 0.05, 6, 18), 0x2c2a33, { y: 1.04, rx: Math.PI / 2, sy: 0.86 });
    for (let i = 0; i < 4; i += 1) body.add(new THREE.TorusGeometry(0.345, 0.028, 5, 18), 0xe2b75a, { y: 1.18 + i * 0.13, rx: Math.PI / 2, sy: 0.87 });
    body.add(new THREE.SphereGeometry(0.25, 18, 14), 0xb98238, { y: 1.86 })
      .add(new THREE.TorusGeometry(0.14, 0.035, 8, 18), 0xe9c987, { y: 1.88, z: 0.2 })
      .add(new THREE.CylinderGeometry(0.09, 0.11, 0.16, 12), 0x39424c, { y: 1.72, z: 0.26, rx: Math.PI / 2 })
      .add(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 20), 0x2c2a33, { y: 2.04 })
      .add(new THREE.CylinderGeometry(0.24, 0.27, 0.26, 18), 0x2c2a33, { y: 2.18 })
      .add(new THREE.CylinderGeometry(0.275, 0.275, 0.07, 18), 0xe2b75a, { y: 2.1 })
      .add(new THREE.CylinderGeometry(0.13, 0.13, 0.6, 12), 0xc7443c, { x: 0.16, y: 1.3, z: -0.36 })
      .add(new THREE.CylinderGeometry(0.13, 0.13, 0.6, 12), 0xc7443c, { x: -0.16, y: 1.3, z: -0.36 });
    const bodyGeometry = body.build();
    const legGeometry = new Pieces()
      .add(new THREE.CapsuleGeometry(0.13, 0.46, 4, 10), 0x3b3a47, { y: -0.34 })
      .add(new THREE.BoxGeometry(0.22, 0.15, 0.38), 0x211f26, { y: -0.68, z: 0.06 }).build();
    const armGeometry = new Pieces()
      .add(new THREE.CapsuleGeometry(0.105, 0.46, 4, 10), coat, { y: -0.28 })
      .add(new THREE.SphereGeometry(0.12, 10, 8), 0xe2b75a, { y: -0.6 }).build();
    const torchGeometry = new Pieces()
      .add(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 10), 0x2c2a33, { y: -0.62, z: 0.2, rx: Math.PI / 2 })
      .add(new THREE.CylinderGeometry(0.11, 0.06, 0.14, 12), 0xe2b75a, { y: -0.62, z: 0.44, rx: Math.PI / 2 }).build();
    const eyeGeometry = new THREE.CircleGeometry(0.125, 18);
    const coneGeometry = new THREE.ConeGeometry(Math.tan(0.3) * 15, 15, 22, 1, true).translate(0, -7.5, 0).rotateX(-Math.PI / 2);
    const coneMaterial = new THREE.MeshBasicMaterial({ map: beamTexture(kit), color: 0xffd58a, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false });

    for (const tower of plan.towers) {
      let count = 0;
      if (tower.kind === 'generator') count = 2 + (tower.district > 0 ? 1 : 0);
      else if (tower.kind === 'lamp') count = 2;
      else if (tower.kind === 'plain' && tower.row > 0 && this.rand() < 0.16 + tower.district * 0.05) count = 1;
      for (let i = 0; i < count; i += 1) {
        const group = new THREE.Group();
        group.name = 'guard';
        const mesh = new THREE.Mesh(bodyGeometry, material);
        const pane = new THREE.Mesh(eyeGeometry, eyes);
        pane.position.set(0, 1.88, 0.235);
        const legs = [-1, 1].map((side) => { const leg = new THREE.Mesh(legGeometry, material); leg.position.set(side * 0.17, 0.76, 0); return leg; });
        const arms = [-1, 1].map((side) => {
          const arm = new THREE.Group();
          arm.position.set(side * 0.42, 1.52, 0);
          arm.add(new THREE.Mesh(armGeometry, material));
          if (side < 0) arm.add(new THREE.Mesh(torchGeometry, material));
          return arm;
        });
        const cone = new THREE.Mesh(coneGeometry, coneMaterial);
        cone.position.set(-0.42, 1.0, 0.6);
        cone.renderOrder = 4;
        group.add(mesh, pane, ...legs, ...arms, cone);
        group.traverse((part) => { if (part instanceof THREE.Mesh && part !== cone && part !== pane) { part.castShadow = true; part.receiveShadow = true; } });
        scene.add(group);
        this.hands.push({
          tower, group, body: mesh, legs, arms, cone, position: new THREE.Vector3(), facing: 0, mood: 'patrol', clock: 0, rest: 0,
          goal: new THREE.Vector3(), stride: 0, seen: 0, fall: new THREE.Vector3(), struck: false,
        });
      }
    }
    const canGeometry = new Pieces().add(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 12), 0xc7443c).add(new THREE.CylinderGeometry(0.175, 0.175, 0.08, 12), 0xf0d9a8).add(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 8), 0xb98238, { y: 0.26 }).build();
    for (let i = 0; i < CANS; i += 1) {
      const mesh = new THREE.Mesh(canGeometry, material);
      mesh.castShadow = true;
      mesh.visible = false;
      scene.add(mesh);
      this.cans.push({ mesh, velocity: new THREE.Vector3(), live: false, age: 0 });
    }
    for (let i = 0; i < LIGHTS; i += 1) {
      const light = new THREE.SpotLight(0xffd08a, 0, 26, 0.36, 0.6, 1.4);
      scene.add(light, light.target);
      this.lights.push(light);
    }
    this.reset();
  }

  reset(): void {
    this.rand = makeRng(2024);
    this.hands.forEach((hand, i) => {
      const { tower } = hand;
      this.pick(hand);
      hand.position.copy(hand.goal);
      if (tower.kind === 'generator') hand.position.set(tower.x + (i % 2 === 0 ? 7 : -7), tower.top, tower.z + (i % 3 === 0 ? 5 : -5));
      resolve(this.plan, hand.position, 0.5, 1.8, 0);
      this.pick(hand);
      hand.facing = this.rand() * Math.PI * 2;
      hand.mood = 'patrol';
      hand.clock = 0;
      hand.rest = 0;
      hand.seen = 0;
      hand.group.rotation.set(0, 0, 0);
      hand.group.visible = true;
    });
    for (const can of this.cans) { can.live = false; can.mesh.visible = false; }
  }

  /** Everyone on a roof hears the crank. */
  alarm(tower: Tower, player: THREE.Vector3): void {
    for (const hand of this.hands) if (hand.tower === tower && (hand.mood === 'patrol' || hand.mood === 'search')) { hand.mood = 'chase'; hand.clock = 0; hand.rest = 0.6; hand.goal.copy(player); }
  }

  /** Somewhere new to walk on the same roof. */
  private pick(hand: Hand): void {
    const { tower } = hand;
    hand.goal.set(tower.x0 + 2.2 + this.rand() * (tower.x1 - tower.x0 - 4.4), tower.top, tower.z0 + 2.2 + this.rand() * (tower.z1 - tower.z0 - 4.4));
  }

  private sees(hand: Hand, quarry: Quarry): boolean {
    this.way.copy(quarry.position).sub(hand.position);
    const flat = Math.hypot(this.way.x, this.way.z);
    if (flat > SIGHT || this.way.y > 9 || this.way.y < -2.5) return false;
    let off = Math.atan2(this.way.x, this.way.z) - hand.facing;
    while (off > Math.PI) off -= Math.PI * 2;
    while (off < -Math.PI) off += Math.PI * 2;
    // Close enough to hear counts as well.
    if (Math.abs(off) > HALF_ANGLE && flat > 3.2) return false;
    this.eye.set(hand.position.x, hand.position.y + 1.9, hand.position.z);
    this.chest.set(quarry.position.x, quarry.position.y + 1.2, quarry.position.z);
    return this.plan.clear(this.eye, this.chest, true);
  }

  private walk(hand: Hand, speed: number, dt: number): boolean {
    this.way.copy(hand.goal).sub(hand.position);
    const d = Math.hypot(this.way.x, this.way.z);
    if (d < 0.5) return true;
    const x = hand.position.x;
    const z = hand.position.z;
    hand.position.x += (this.way.x / d) * speed * dt;
    hand.position.z += (this.way.z / d) * speed * dt;
    const { tower } = hand;
    hand.position.x = Math.max(tower.x0 + 0.8, Math.min(tower.x1 - 0.8, hand.position.x));
    hand.position.z = Math.max(tower.z0 + 0.8, Math.min(tower.z1 - 0.8, hand.position.z));
    const blocked = resolve(this.plan, hand.position, 0.5, 1.8, 0);
    hand.position.y = tower.top;
    this.face(hand, Math.atan2(this.way.x, this.way.z), dt * 5);
    hand.stride += dt * speed * 2.6;
    return blocked && Math.hypot(hand.position.x - x, hand.position.z - z) < speed * dt * 0.4;
  }

  private face(hand: Hand, angle: number, rate: number): void {
    let turn = angle - hand.facing;
    while (turn > Math.PI) turn -= Math.PI * 2;
    while (turn < -Math.PI) turn += Math.PI * 2;
    hand.facing += turn * Math.min(1, rate);
  }

  private hurl(hand: Hand, quarry: Quarry): void {
    const can = this.cans.find((item) => !item.live);
    if (!can) return;
    can.live = true;
    can.age = 0;
    can.mesh.visible = true;
    can.mesh.position.set(hand.position.x + Math.sin(hand.facing) * 0.5, hand.position.y + 2, hand.position.z + Math.cos(hand.facing) * 0.5);
    this.way.copy(quarry.position).sub(can.mesh.position);
    const time = Math.max(0.45, Math.hypot(this.way.x, this.way.z) / 15);
    // Thrown where the player is going, but not perfectly.
    can.velocity.set(this.way.x / time + quarry.velocity.x * 0.45, (this.way.y + 0.9) / time + 0.5 * 14 * time, this.way.z / time + quarry.velocity.z * 0.45);
  }

  update(dt: number, time: number, quarry: Quarry | null, camera: THREE.Vector3, temper: number, events: CrewEvents): void {
    for (const hand of this.hands) {
      const away = Math.hypot(hand.position.x - camera.x, hand.position.z - camera.z);
      hand.group.visible = away < 150;
      if (hand.mood === 'down') {
        hand.clock += dt;
        const t = Math.min(1, hand.clock * 3);
        hand.group.rotation.set(-t * 1.5, hand.facing, 0, 'YXZ');
        hand.position.addScaledVector(hand.fall, dt * Math.max(0, 1 - hand.clock * 2));
        hand.position.x = Math.max(hand.tower.x0 + 1, Math.min(hand.tower.x1 - 1, hand.position.x));
        hand.position.z = Math.max(hand.tower.z0 + 1, Math.min(hand.tower.z1 - 1, hand.position.z));
        hand.group.position.set(hand.position.x, hand.position.y + t * 0.25, hand.position.z);
        hand.cone.visible = false;
        continue;
      }
      if (away > 150) continue;
      hand.cone.visible = true;
      hand.clock += dt;
      hand.rest = Math.max(0, hand.rest - dt);
      let moving = 0;
      let armUp = 0;
      const near = quarry ? hand.position.distanceTo(quarry.position) : Infinity;
      const seen = quarry ? this.sees(hand, quarry) : false;

      if (quarry && near < 1.9 && (quarry.dashing || quarry.dropping || quarry.arriving)) {
        hand.mood = 'down';
        hand.clock = 0;
        hand.fall.set(hand.position.x - quarry.position.x, 0, hand.position.z - quarry.position.z).normalize().multiplyScalar(9);
        hand.facing = Math.atan2(-hand.fall.x, -hand.fall.z);
        events.downed(hand.position);
        continue;
      }
      if (hand.mood === 'patrol') {
        if (hand.rest <= 0) { moving = 1.5; if (this.walk(hand, 1.5, dt)) { this.pick(hand); hand.rest = 1 + this.rand() * 2; } } else hand.facing += Math.sin(time * 1.3 + hand.tower.seed) * dt * 0.8;
        hand.seen = seen ? hand.seen + dt * temper : Math.max(0, hand.seen - dt);
        if (hand.seen > 0.35) { hand.mood = 'notice'; hand.clock = 0; hand.seen = 0; events.noticed(hand.position); }
      } else if (hand.mood === 'notice') {
        if (quarry) this.face(hand, Math.atan2(quarry.position.x - hand.position.x, quarry.position.z - hand.position.z), dt * 9);
        if (hand.clock > 0.55) { hand.mood = 'chase'; hand.clock = 0; hand.rest = 0.35; }
      } else if (hand.mood === 'chase' && quarry) {
        if (seen) { hand.clock = 0; hand.goal.copy(quarry.position); }
        this.face(hand, Math.atan2(hand.goal.x - hand.position.x, hand.goal.z - hand.position.z), dt * 7);
        if (near < 2.1 && hand.rest <= 0) { hand.mood = 'swing'; hand.clock = 0; hand.struck = false; }
        else if (seen && near > 5 && hand.rest <= 0) { hand.mood = 'throw'; hand.clock = 0; hand.struck = false; }
        else if (near > 1.7) { moving = 4.4; this.walk(hand, 4.4 * temper, dt); }
        if (hand.clock > 3.5) { hand.mood = 'patrol'; this.pick(hand); hand.rest = 1.2; }
      } else if (hand.mood === 'throw' && quarry) {
        this.face(hand, Math.atan2(quarry.position.x - hand.position.x, quarry.position.z - hand.position.z), dt * 8);
        armUp = Math.min(1, hand.clock / 0.45);
        if (hand.clock > 0.55 && !hand.struck) { hand.struck = true; this.hurl(hand, quarry); events.threw(); }
        if (hand.clock > 0.8) { hand.mood = 'chase'; hand.clock = 0; hand.rest = 1.9 / temper; }
      } else if (hand.mood === 'swing' && quarry) {
        this.face(hand, Math.atan2(quarry.position.x - hand.position.x, quarry.position.z - hand.position.z), dt * 5);
        armUp = hand.clock < 0.4 ? hand.clock / 0.4 : Math.max(-0.6, 1 - (hand.clock - 0.4) * 9);
        if (hand.clock > 0.48 && !hand.struck) { hand.struck = true; if (near < 2.5) events.hurt(0.15, hand.position); }
        if (hand.clock > 0.85) { hand.mood = 'chase'; hand.clock = 0; hand.rest = 0.7 / temper; }
      } else if (!quarry) {
        hand.mood = 'patrol';
      }

      hand.group.position.copy(hand.position);
      hand.group.rotation.set(0, hand.facing, 0, 'YXZ');
      const swing = moving > 0 ? Math.sin(hand.stride) * (moving > 3 ? 0.85 : 0.45) : 0;
      hand.legs[0].rotation.x = swing;
      hand.legs[1].rotation.x = -swing;
      hand.body.position.y = Math.abs(swing) * 0.05 + Math.sin(time * 2 + hand.tower.seed) * 0.012;
      hand.arms[0].rotation.x = hand.mood === 'swing' ? -1 - armUp * 1.9 : -0.95;
      hand.arms[1].rotation.x = hand.mood === 'throw' ? -armUp * 2.9 : -swing * 0.8;
      hand.cone.rotation.x = 0.1;
    }

    // The nearest torches are real lights.
    this.order.length = 0;
    for (const hand of this.hands) if (hand.group.visible && hand.mood !== 'down') this.order.push(hand);
    this.order.sort((a, b) => a.position.distanceToSquared(camera) - b.position.distanceToSquared(camera));
    this.lights.forEach((light, i) => {
      const hand = this.order[i];
      if (!hand) { light.intensity = 0; return; }
      const sin = Math.sin(hand.facing);
      const cos = Math.cos(hand.facing);
      light.position.set(hand.position.x + sin * 0.6 - cos * 0.4, hand.position.y + 1.1, hand.position.z + cos * 0.6 + sin * 0.4);
      light.target.position.set(hand.position.x + sin * 10, hand.position.y + 0.1, hand.position.z + cos * 10);
      light.intensity = hand.mood === 'patrol' ? 48 : 72;
    });

    for (const can of this.cans) {
      if (!can.live) continue;
      can.age += dt;
      can.velocity.y -= 14 * dt;
      can.mesh.position.addScaledVector(can.velocity, dt);
      can.mesh.rotation.x += dt * 9;
      can.mesh.rotation.z += dt * 5;
      const p = can.mesh.position;
      this.particles.emit({ x: p.x, y: p.y, z: p.z, vx: 0, vy: 0.2, vz: 0, life: 0.5, size: 0.35, r: 0.25, g: 0.6, b: 0.3 });
      const floor = this.plan.floor(p.x, p.z, p.y + 1, 0, 0);
      let hit = p.y <= floor + 0.2 || can.age > 5;
      if (quarry) {
        this.chest.set(quarry.position.x, quarry.position.y + 0.9, quarry.position.z);
        if (this.chest.distanceTo(p) < 1) hit = true;
        if (hit && this.chest.distanceTo(p) < 2.3) events.hurt(0.12, p);
      }
      if (!hit) continue;
      can.live = false;
      can.mesh.visible = false;
      events.burst(p);
      for (let i = 0; i < 22; i += 1) {
        const a = Math.random() * Math.PI * 2;
        this.particles.emit({ x: p.x, y: p.y + 0.3, z: p.z, vx: Math.cos(a) * 3, vy: 0.6 + Math.random(), vz: Math.sin(a) * 3, life: 0.9 + Math.random() * 0.7, size: 1.4, r: 0.12, g: 0.3, b: 0.15, drag: 2.4 });
      }
    }
  }
}
