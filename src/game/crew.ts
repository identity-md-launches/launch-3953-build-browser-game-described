// The Joker's crew: fairground hands in brass breathing masks who walk the
// roofs with torches. In the light of a torch the player is noticed, then
// shouted at, then pelted with gas cans, and hit with the torch up close. A
// dash, a drop from above, a fast glide or an arriving grapple puts one down.
//
// The drummers are the other kind. They hear all round, are slow to turn, and
// carry a drum that a dash from the front only rings. Their beat runs out over
// the roof as a ring that has to be jumped. They are put down from behind, from
// above, or while a flash has them reeling. Some carry a fuse.
//
// More of the first kind come down by balloon while a machine is being wound.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { sight } from './aim';
import { softBeam } from './beams';
import { Pieces } from './geo';
import { resolve, type Plan, type Tower } from './layout';
import type { Particles } from './particles';
import { beamTexture, clothTextures, makeRng } from './textures';

type Mood = 'patrol' | 'notice' | 'chase' | 'throw' | 'swing' | 'search' | 'down' | 'beat' | 'descend' | 'away';

export interface Hand {
  drummer: boolean;
  /** One of the spare guards who come down by balloon. */
  spare: boolean;
  /** Seconds left reeling from a flash. */
  dazed: number;
  /** The fuse on his back, or -1. */
  fuse: number;
  beats: number;
  lift: THREE.Mesh | null;
  chest: THREE.Vector3;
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

interface Wave { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; live: boolean; radius: number; y: number; struck: boolean }

interface Can { mesh: THREE.Mesh; velocity: THREE.Vector3; live: boolean; age: number }

/** What a guard hit the player with. */
export type Blow = 'torch' | 'drum' | 'can';

export interface CrewEvents {
  /** A blow landed. from is where it came from, cause what it was. */
  hurt(amount: number, from: THREE.Vector3, cause: Blow): void;
  noticed(at: THREE.Vector3): void;
  threw(): void;
  burst(at: THREE.Vector3): void;
  /** how: what put him down. */
  downed(hand: Hand, how: 'dash' | 'drop' | 'hook' | 'glide' | 'dazed' | 'blast' | 'shot'): void;
  /** A dash met the front of a drum. */
  clanged(at: THREE.Vector3): void;
  beat(at: THREE.Vector3): void;
}

export interface Quarry { position: THREE.Vector3; velocity: THREE.Vector3; dashing: boolean; dropping: boolean; arriving: boolean; /** In a glide fast enough to knock a guard flat. */ diving: boolean; grounded: boolean }

const SIGHT = 21;
const HALF_ANGLE = 0.55;
const LIGHTS = 2;
const CANS = 10;
const SPARES = 6;
const WAVES = 4;
const WAVE_REACH = 14;
const EARSHOT = 13;

export class Crew {
  private hands: Hand[] = [];
  private cans: Can[] = [];
  private waves: Wave[] = [];
  /** Drum beats in a row; set by the difficulty. */
  beats = 1;
  /** Seconds before anyone may throw again: they take turns. */
  private turnIn = 0;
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
    const coneMaterial = softBeam(new THREE.MeshBasicMaterial({ map: beamTexture(kit), color: 0xffd58a, transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false }), 1.6, 5);

    // The drummer: a big man in ivory and night blue behind a bass drum, in a plumed cap.
    const blue = 0x2f4a78;
    const drumBody = new Pieces()
      .add(new THREE.CapsuleGeometry(0.44, 0.52, 6, 16), blue, { y: 1.4, sz: 0.9 })
      .add(new THREE.CylinderGeometry(0.46, 0.56, 0.6, 16), blue, { y: 0.98, sz: 0.9 })
      .add(new THREE.TorusGeometry(0.48, 0.06, 6, 20), 0xf0e2c4, { y: 1.12, rx: Math.PI / 2, sy: 0.9 })
      .add(new THREE.BoxGeometry(0.13, 0.95, 0.06), 0xf0e2c4, { y: 1.5, z: -0.42, rz: 0.55 })
      .add(new THREE.BoxGeometry(0.13, 0.95, 0.06), 0xf0e2c4, { y: 1.5, z: -0.42, rz: -0.55 })
      .add(new THREE.SphereGeometry(0.28, 18, 14), 0x8d949c, { y: 2.16 })
      .add(new THREE.CylinderGeometry(0.1, 0.13, 0.2, 12), 0x39424c, { y: 2.02, z: 0.28, rx: Math.PI / 2 })
      .add(new THREE.CylinderGeometry(0.34, 0.29, 0.44, 18), 0xf0e2c4, { y: 2.56 })
      .add(new THREE.CylinderGeometry(0.36, 0.36, 0.07, 18), 0xe2b75a, { y: 2.36 })
      .add(new THREE.ConeGeometry(0.13, 0.62, 10), 0xc7443c, { y: 3.06 })
      .add(new THREE.CylinderGeometry(0.72, 0.72, 0.56, 28), 0xc7443c, { y: 1.36, z: 0.78, rx: Math.PI / 2 })
      .add(new THREE.CylinderGeometry(0.66, 0.66, 0.6, 28), 0xf3e8cf, { y: 1.36, z: 0.78, rx: Math.PI / 2 })
      .add(new THREE.TorusGeometry(0.72, 0.055, 8, 28), 0xe2b75a, { y: 1.36, z: 1.07 })
      .add(new THREE.TorusGeometry(0.72, 0.055, 8, 28), 0xe2b75a, { y: 1.36, z: 0.5 })
      .add(new THREE.CylinderGeometry(0.28, 0.28, 0.62, 20), 0x2f4a78, { y: 1.36, z: 0.78, rx: Math.PI / 2 });
    for (let i = 0; i < 8; i += 1) drumBody.add(new THREE.BoxGeometry(0.05, 0.05, 0.54), 0xe2b75a, { x: Math.cos((i / 8) * Math.PI * 2) * 0.74, y: 1.36 + Math.sin((i / 8) * Math.PI * 2) * 0.74, z: 0.78 });
    const drumBodyGeometry = drumBody.build();
    const malletGeometry = new Pieces()
      .add(new THREE.CapsuleGeometry(0.14, 0.42, 4, 10), blue, { y: -0.28 })
      .add(new THREE.SphereGeometry(0.15, 10, 8), 0xf0e2c4, { y: -0.6 })
      .add(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 8), 0x8a5f33, { y: -0.7, z: 0.34, rx: Math.PI / 2 })
      .add(new THREE.SphereGeometry(0.17, 14, 10), 0xf3e8cf, { y: -0.7, z: 0.76 }).build();
    const liftGeometry = new Pieces()
      .add(new THREE.SphereGeometry(1.15, 20, 14), 0xffffff, { y: 5.2, sy: 1.15 })
      .add(new THREE.CylinderGeometry(0.16, 0.24, 0.4, 10), 0xe2b75a, { y: 3.8 })
      .add(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 5), 0xd8cfb8, { y: 2.9 }).build();
    const liftMaterial = new THREE.MeshStandardMaterial({ color: 0xff6a58, map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.12, roughness: 0.25, emissive: 0x8a1c14, emissiveIntensity: 0.7, vertexColors: true });

    const posts: Array<{ tower: Tower; drummer: boolean; spare: boolean }> = [];
    for (const tower of plan.towers) {
      let count = 0;
      if (tower.kind === 'generator') count = 2 + (tower.district > 0 ? 1 : 0);
      else if (tower.kind === 'lamp') count = 2;
      else if (tower.kind === 'plain' && tower.row > 0 && this.rand() < 0.16 + tower.district * 0.05) count = 1;
      for (let i = 0; i < count; i += 1) posts.push({ tower, drummer: false, spare: false });
      if (tower.fuse >= 0 || tower.kind === 'lamp') posts.push({ tower, drummer: true, spare: false });
    }
    for (let i = 0; i < SPARES; i += 1) posts.push({ tower: plan.start, drummer: false, spare: true });
    {
      for (const { tower, drummer, spare } of posts) {
        const group = new THREE.Group();
        group.name = drummer ? 'drummer' : 'guard';
        const mesh = new THREE.Mesh(drummer ? drumBodyGeometry : bodyGeometry, material);
        const pane = new THREE.Mesh(eyeGeometry, eyes);
        pane.position.set(0, drummer ? 2.2 : 1.88, drummer ? 0.27 : 0.235);
        const legs = [-1, 1].map((side) => { const leg = new THREE.Mesh(legGeometry, material); leg.position.set(side * (drummer ? 0.24 : 0.17), 0.76, 0); if (drummer) leg.scale.set(1.35, 1, 1.35); return leg; });
        const arms = [-1, 1].map((side) => {
          const arm = new THREE.Group();
          arm.position.set(side * (drummer ? 0.56 : 0.42), drummer ? 1.76 : 1.52, 0);
          arm.add(new THREE.Mesh(drummer ? malletGeometry : armGeometry, material));
          if (side < 0 && !drummer) arm.add(new THREE.Mesh(torchGeometry, material));
          return arm;
        });
        const cone = new THREE.Mesh(coneGeometry, coneMaterial);
        cone.position.set(-0.42, 1.0, 0.6);
        cone.renderOrder = 4;
        group.add(mesh, pane, ...legs, ...arms, cone);
        if (drummer) { cone.scale.setScalar(0); group.scale.setScalar(1.12); }
        let lift: THREE.Mesh | null = null;
        if (spare) { lift = new THREE.Mesh(liftGeometry, liftMaterial); group.add(lift); }
        group.traverse((part) => { if (part instanceof THREE.Mesh && part !== cone && part !== pane) { part.castShadow = true; part.receiveShadow = true; } });
        scene.add(group);
        this.hands.push({
          drummer, spare, lift, dazed: 0, fuse: drummer ? tower.fuse : -1, beats: 0, chest: new THREE.Vector3(),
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
    const ring = new THREE.RingGeometry(0.86, 1, 56).rotateX(-Math.PI / 2);
    for (let i = 0; i < WAVES; i += 1) {
      const waveMaterial = new THREE.MeshBasicMaterial({ color: 0xffa070, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
      const mesh = new THREE.Mesh(ring, waveMaterial);
      mesh.visible = false;
      mesh.renderOrder = 5;
      scene.add(mesh);
      this.waves.push({ mesh, material: waveMaterial, live: false, radius: 0, y: 0, struck: false });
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
      hand.group.visible = !hand.spare;
      hand.dazed = 0;
      hand.fuse = hand.drummer ? tower.fuse : -1;
      if (hand.spare) hand.mood = 'away';
      if (hand.drummer) { hand.position.set(tower.x, tower.top, tower.z - (tower.fuse >= 0 ? 0 : 6)); resolve(this.plan, hand.position, 0.6, 1.8, 0); }
    });
    for (const wave of this.waves) { wave.live = false; wave.mesh.visible = false; }
    for (const can of this.cans) { can.live = false; can.mesh.visible = false; }
  }

  /** Everyone standing on a roof, for the dark patch under them. */
  feet(visit: (x: number, y: number, z: number, radius: number) => void): void {
    for (const hand of this.hands) if (hand.group.visible) visit(hand.position.x, hand.tower.top, hand.position.z, hand.mood === 'down' ? 1.2 : hand.drummer ? 1.15 : 0.8);
  }

  /** Where the drummer with a fuse stands, or null once he is down. */
  carrier(fuse: number): THREE.Vector3 | null {
    for (const hand of this.hands) if (hand.fuse === fuse && hand.mood !== 'down') return hand.position;
    return null;
  }

  /** Sends some down by balloon onto a roof. */
  drop(tower: Tower, count: number, player: THREE.Vector3): number {
    let left = count;
    for (const hand of this.hands) {
      if (left <= 0) break;
      if (!hand.spare || (hand.mood !== 'away' && hand.mood !== 'down')) continue;
      const a = Math.atan2(player.x - tower.x, player.z - tower.z) + Math.PI + (left - (count + 1) / 2) * 1.1;
      hand.tower = tower;
      hand.position.set(tower.x + Math.sin(a) * 8.5, tower.top + 20 + left * 3, tower.z + Math.cos(a) * 8.5);
      hand.mood = 'descend';
      hand.clock = 0;
      hand.rest = 0;
      hand.dazed = 0;
      hand.facing = a + Math.PI;
      hand.fall.set(0, 0, 0);
      left -= 1;
    }
    return count - left;
  }

  /** A guard still in the air on his balloon, under the crosshair, or null. */
  inSight(eye: THREE.Vector3, look: THREE.Vector3, skip: number, most: number): { hand: Hand; distance: number } | null {
    let best: { hand: Hand; distance: number } | null = null;
    for (const hand of this.hands) {
      if (hand.mood !== 'descend') continue;
      hand.chest.set(hand.position.x, hand.position.y + 4, hand.position.z);
      const distance = sight(eye, look, hand.chest, 2, skip, most);
      if (distance < (best ? best.distance : Infinity)) best = { hand, distance };
    }
    return best;
  }

  /** Everyone near a place reels for a while. Returns how many. */
  dazzle(at: THREE.Vector3, reach: number, seconds: number): number {
    let n = 0;
    for (const hand of this.hands) {
      if (hand.mood === 'down' || hand.mood === 'away' || hand.position.distanceTo(at) > reach) continue;
      hand.dazed = seconds;
      n += 1;
    }
    return n;
  }

  /** A burst beside them puts them down, whoever's it was. */
  blast(at: THREE.Vector3, reach: number, events: CrewEvents): void {
    for (const hand of this.hands) if (hand.mood !== 'down' && hand.mood !== 'away' && hand.position.distanceTo(at) < reach) this.fell(hand, at, 'blast', events);
  }

  shoot(hand: Hand, events: CrewEvents): void {
    this.fell(hand, hand.position, 'shot', events);
  }

  private fell(hand: Hand, from: THREE.Vector3, how: Parameters<CrewEvents['downed']>[1], events: CrewEvents): void {
    const falling = hand.mood === 'descend';
    hand.mood = 'down';
    hand.clock = 0;
    hand.dazed = 0;
    hand.fall.set(hand.position.x - from.x, 0, hand.position.z - from.z);
    if (hand.fall.lengthSq() < 0.01) hand.fall.set(Math.sin(hand.facing), 0, Math.cos(hand.facing));
    hand.fall.normalize().multiplyScalar(falling ? 1 : hand.drummer ? 6 : 9);
    hand.facing = Math.atan2(-hand.fall.x, -hand.fall.z);
    events.downed(hand, how);
    hand.fuse = -1;
  }

  /** Everyone on the roof under a place comes looking. */
  stir(at: THREE.Vector3): void {
    for (const hand of this.hands) if (hand.mood === 'patrol' && hand.position.distanceTo(at) < 22) { hand.mood = 'chase'; hand.clock = 0; hand.rest = 0.8; hand.goal.copy(at); }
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
    if (hand.drummer) return flat < EARSHOT && Math.abs(this.way.y) < 3;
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

  private beat(hand: Hand): void {
    const wave = this.waves.find((item) => !item.live);
    if (!wave) return;
    wave.live = true;
    wave.struck = false;
    wave.radius = 1;
    wave.y = hand.tower.top;
    wave.mesh.visible = true;
    wave.mesh.position.set(hand.position.x, hand.tower.top + 0.16, hand.position.z);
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
    this.turnIn = Math.max(0, this.turnIn - dt);
    for (const hand of this.hands) {
      if (hand.mood === 'away') { hand.group.visible = false; continue; }
      const away = Math.hypot(hand.position.x - camera.x, hand.position.z - camera.z);
      hand.group.visible = away < 150;
      if (hand.lift) hand.lift.visible = hand.mood === 'descend';
      if (hand.mood === 'down') {
        hand.clock += dt;
        const t = Math.min(1, hand.clock * 3);
        hand.group.rotation.set(-t * 1.5, hand.facing, 0, 'YXZ');
        hand.position.addScaledVector(hand.fall, dt * Math.max(0, 1 - hand.clock * 2));
        // One shot down off his balloon drops the rest of the way.
        hand.position.y = Math.max(hand.tower.top, hand.position.y - dt * (6 + hand.clock * 22));
        hand.position.x = Math.max(hand.tower.x0 + 1, Math.min(hand.tower.x1 - 1, hand.position.x));
        hand.position.z = Math.max(hand.tower.z0 + 1, Math.min(hand.tower.z1 - 1, hand.position.z));
        hand.group.position.set(hand.position.x, hand.position.y + t * 0.25, hand.position.z);
        hand.cone.visible = false;
        // The gas takes them away after a while, and nobody lies across the view.
        if (hand.clock > 7) hand.group.visible = false;
        if (hand.group.position.distanceTo(camera) < 2.6) hand.group.visible = false;
        continue;
      }
      if (hand.group.visible && Math.hypot(away, hand.position.y + 1.3 - camera.y) < 1.7) hand.group.visible = false;
      if (hand.mood === 'descend') {
        hand.position.y -= dt * 5.2 * temper;
        hand.cone.visible = false;
        if (quarry) this.face(hand, Math.atan2(quarry.position.x - hand.position.x, quarry.position.z - hand.position.z), dt * 3);
        if (hand.position.y <= hand.tower.top) {
          hand.position.y = hand.tower.top;
          resolve(this.plan, hand.position, 0.5, 1.8, 0);
          hand.position.y = hand.tower.top;
          hand.mood = 'chase';
          hand.clock = 0;
          hand.rest = 0.7;
          if (quarry) hand.goal.copy(quarry.position);
        }
        hand.group.position.copy(hand.position);
        hand.group.rotation.set(0, hand.facing, Math.sin(time * 1.9 + hand.position.x) * 0.1, 'YXZ');
        hand.legs[0].rotation.x = -0.5 + Math.sin(time * 5) * 0.2;
        hand.legs[1].rotation.x = 0.3 - Math.sin(time * 5) * 0.2;
        hand.arms[0].rotation.x = -2.9;
        hand.arms[1].rotation.x = -2.9;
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

      if (quarry && near < (hand.drummer ? 2.3 : 1.95) && (quarry.dashing || quarry.dropping || quarry.arriving || quarry.diving || hand.dazed > 0)) {
        let off = Math.atan2(quarry.position.x - hand.position.x, quarry.position.z - hand.position.z) - hand.facing;
        while (off > Math.PI) off -= Math.PI * 2;
        while (off < -Math.PI) off += Math.PI * 2;
        const over = quarry.dropping || quarry.arriving;
        if (hand.drummer && hand.dazed <= 0 && !over && Math.abs(off) < 1.2) {
          // The drum takes it.
          quarry.dashing = false;
          hand.rest = Math.max(hand.rest, 0.5);
          this.way.set(hand.position.x + Math.sin(hand.facing) * 0.9, hand.position.y + 1.4, hand.position.z + Math.cos(hand.facing) * 0.9);
          events.clanged(this.way);
        } else {
          this.fell(hand, quarry.position, hand.dazed > 0 ? 'dazed' : quarry.arriving ? 'hook' : quarry.dropping ? 'drop' : quarry.diving ? 'glide' : 'dash', events);
          continue;
        }
      }
      if (hand.dazed > 0) {
        // Reeling: hands to the eyes, the torch anywhere.
        hand.dazed -= dt;
        hand.mood = 'chase';
        hand.clock = 0;
        hand.rest = 0.5;
        hand.facing += Math.sin(time * 4 + hand.tower.seed) * dt * 1.6;
        hand.group.position.copy(hand.position);
        hand.group.rotation.set(-0.12, hand.facing, Math.sin(time * 6 + hand.tower.seed) * 0.16, 'YXZ');
        hand.arms[0].rotation.x = -2.5;
        hand.arms[1].rotation.x = -2.5;
        hand.legs[0].rotation.x = Math.sin(time * 6) * 0.3;
        hand.legs[1].rotation.x = -Math.sin(time * 6) * 0.3;
        if (Math.random() < dt * 14) {
          const a = time * 5 + Math.random();
          this.particles.emit({ x: hand.position.x + Math.cos(a) * 0.55, y: hand.position.y + (hand.drummer ? 3 : 2.5), z: hand.position.z + Math.sin(a) * 0.55, vx: 0, vy: 0.3, vz: 0, life: 0.5, size: 0.2, r: 1.6, g: 2, b: 2.4 });
        }
        continue;
      }
      if (hand.mood === 'patrol') {
        if (hand.rest <= 0) { moving = 1.5; if (this.walk(hand, 1.5, dt)) { this.pick(hand); hand.rest = 1 + this.rand() * 2; } } else hand.facing += Math.sin(time * 1.3 + hand.tower.seed) * dt * 0.8;
        hand.seen = seen ? hand.seen + dt * temper : Math.max(0, hand.seen - dt);
        if (hand.seen > 0.35) { hand.mood = 'notice'; hand.clock = 0; hand.seen = 0; events.noticed(hand.position); }
      } else if (hand.mood === 'notice') {
        if (quarry) this.face(hand, Math.atan2(quarry.position.x - hand.position.x, quarry.position.z - hand.position.z), dt * (hand.drummer ? 3 : 9));
        if (hand.clock > 0.55) { hand.mood = 'chase'; hand.clock = 0; hand.rest = 0.35; }
      } else if (hand.mood === 'chase' && quarry) {
        if (seen) { hand.clock = 0; hand.goal.copy(quarry.position); }
        this.face(hand, Math.atan2(hand.goal.x - hand.position.x, hand.goal.z - hand.position.z), dt * (hand.drummer ? 2.1 : 7));
        if (hand.drummer) {
          if (seen && near < 11 && hand.rest <= 0) { hand.mood = 'beat'; hand.clock = 0; hand.struck = false; hand.beats = 1; } else if (near > 4) { moving = 2.6; this.walk(hand, 2.6 * temper, dt); }
        } else if (near < 2.1 && hand.rest <= 0) { hand.mood = 'swing'; hand.clock = 0; hand.struck = false; }
        else if (seen && near > 5 && hand.rest <= 0 && this.turnIn <= 0) {
          this.turnIn = 1.7 / temper; hand.mood = 'throw'; hand.clock = 0; hand.struck = false; }
        else if (near > 1.7) { moving = 4.4; this.walk(hand, 4.4 * temper, dt); }
        if (hand.clock > 3.5) { hand.mood = 'patrol'; this.pick(hand); hand.rest = 1.2; }
      } else if (hand.mood === 'beat') {
        // Both mallets up, a moment to see it, and down.
        armUp = hand.clock < 0.7 ? hand.clock / 0.7 : Math.max(0, 1 - (hand.clock - 0.7) * 12);
        if (hand.clock > 0.75 && !hand.struck) { hand.struck = true; this.beat(hand); events.beat(hand.position); }
        if (hand.clock > 1.25) {
          if (hand.beats < this.beats) { hand.beats += 1; hand.clock = 0.25; hand.struck = false; } else { hand.mood = 'chase'; hand.clock = 0; hand.rest = 1.9 / temper; }
        }
      } else if (hand.mood === 'throw' && quarry) {
        this.face(hand, Math.atan2(quarry.position.x - hand.position.x, quarry.position.z - hand.position.z), dt * 8);
        armUp = Math.min(1, hand.clock / 0.45);
        if (hand.clock > 0.55 && !hand.struck) { hand.struck = true; this.hurl(hand, quarry); events.threw(); }
        if (hand.clock > 0.8) { hand.mood = 'chase'; hand.clock = 0; hand.rest = 1.9 / temper; }
      } else if (hand.mood === 'swing' && quarry) {
        this.face(hand, Math.atan2(quarry.position.x - hand.position.x, quarry.position.z - hand.position.z), dt * 5);
        armUp = hand.clock < 0.4 ? hand.clock / 0.4 : Math.max(-0.6, 1 - (hand.clock - 0.4) * 9);
        if (hand.clock > 0.48 && !hand.struck) { hand.struck = true; if (near < 2.5) events.hurt(0.15, hand.position, 'torch'); }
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
      if (hand.drummer) {
        const tap = hand.mood === 'patrol' ? Math.max(0, Math.sin(time * 3 + hand.tower.seed)) * 0.25 : 0.15;
        hand.arms[0].rotation.x = -0.7 - armUp * 2 - tap;
        hand.arms[1].rotation.x = -0.7 - armUp * 2 - (0.25 - tap);
      }
      hand.cone.rotation.x = 0.1;
    }

    // The beat, running out over the roof. Jump it.
    for (const wave of this.waves) {
      if (!wave.live) continue;
      wave.radius += dt * 11;
      const t = wave.radius / WAVE_REACH;
      if (t >= 1) { wave.live = false; wave.mesh.visible = false; continue; }
      wave.mesh.scale.set(wave.radius, 1, wave.radius);
      wave.material.opacity = Math.min(1, (1 - t) * 1.6);
      const at = wave.mesh.position;
      if (Math.random() < 0.9) {
        const a = Math.random() * Math.PI * 2;
        this.particles.emit({ x: at.x + Math.cos(a) * wave.radius, y: wave.y + 0.15, z: at.z + Math.sin(a) * wave.radius, vx: Math.cos(a) * 3, vy: 1.5, vz: Math.sin(a) * 3, life: 0.5, size: 0.5, r: 0.7, g: 0.36, b: 0.2, drag: 2 });
      }
      if (!quarry || wave.struck || !quarry.grounded || Math.abs(quarry.position.y - wave.y) > 0.8) continue;
      if (Math.abs(Math.hypot(quarry.position.x - at.x, quarry.position.z - at.z) - wave.radius) < 0.75) { wave.struck = true; events.hurt(0.16, at, 'drum'); }
    }

    // The nearest torches are real lights.
    this.order.length = 0;
    for (const hand of this.hands) if (hand.group.visible && !hand.drummer && hand.mood !== 'down' && hand.mood !== 'descend' && hand.mood !== 'away') this.order.push(hand);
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
        if (hit && this.chest.distanceTo(p) < 2.3) events.hurt(0.1, p, 'can');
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
