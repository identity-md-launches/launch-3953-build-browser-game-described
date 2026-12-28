// The laughing-gas balloons. Most are tied across the gaps, where a glider
// wants to go. Loose ones are let go by the crew and drift after the player:
// faster the longer the player stays in one place.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { type Plan } from './layout';
import type { Particles } from './particles';
import { balloonTexture, clothTextures, makeRng } from './textures';

export const BALLOON_RADIUS = 1.25;
const LOOSE = 8;
/** Flying past inside this, from the centre, is a near miss. */
const SKIM = 4.8;
const TINTS = [0xffd23f, 0xff6f91, 0x5fe0b0];

export interface Balloon {
  position: THREE.Vector3;
  home: THREE.Vector3;
  /** Where its string is tied. */
  tie: THREE.Vector3;
  loose: boolean;
  live: boolean;
  grown: number;
  back: number;
  age: number;
  speed: number;
  phase: number;
  /** The fuse it holds up, or -1. */
  fuse: number;
  /** Let go of: it rises out of sight. */
  freed: boolean;
  /** The nearest a fast player has come to it on this pass. */
  close: number;
  rest: number;
}

export interface BalloonEvents {
  touched(balloon: Balloon): void;
  loosed(): void;
  /** Flown past, fast, without touching it. near: 1 for a hair's breadth, 0 for the edge. */
  skimmed(balloon: Balloon, near: number): void;
}

export class Balloons {
  readonly all: Balloon[] = [];
  private tied: number;
  private shells: THREE.InstancedMesh;
  private knots: THREE.InstancedMesh;
  private strings: THREE.InstancedMesh;
  private matrix = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private scale = new THREE.Vector3();
  private at = new THREE.Vector3();
  private way = new THREE.Vector3();
  private up = new THREE.Vector3(0, 1, 0);
  private rand = makeRng(4711);
  /** Set by the rules: the player is moving fast enough for a near miss to count. */
  fast = false;

  constructor(kit: Kit, scene: THREE.Scene, private plan: Plan, private particles: Particles, ties: THREE.Vector3[]) {
    const spots: Array<{ x: number; y: number; z: number; tie: THREE.Vector3 }> = [];
    const rand = makeRng(99);
    for (const tower of plan.towers) {
      if (tower.row === 0 && (tower.col === 3 || tower.col === 2 || tower.col === 4)) continue;
      const beside = plan.towers.find((other) => other.row === tower.row && other.col === tower.col + 1);
      const beyond = plan.towers.find((other) => other.col === tower.col && other.row === tower.row + 1);
      for (const other of [beside, beyond]) {
        if (!other || rand() > 0.3 + tower.district * 0.08) continue;
        const t = 0.5;
        const y = Math.min(tower.top, other.top) + 1 + rand() * 9;
        const group = rand() < 0.45 ? 2 : 1;
        for (let i = 0; i < group; i += 1) {
          const along = (rand() - 0.5) * 12;
          const dx = other.x - tower.x;
          const dz = other.z - tower.z;
          const gx = tower.x + dx * t + (Math.abs(dz) > Math.abs(dx) ? along : 0);
          const gz = tower.z + dz * t + (Math.abs(dx) > Math.abs(dz) ? along : 0);
          const lower = tower.top < other.top ? tower : other;
          const tie = new THREE.Vector3(Math.max(lower.x0, Math.min(lower.x1, gx)), lower.top + 0.3, Math.max(lower.z0, Math.min(lower.z1, gz)));
          spots.push({ x: gx, y: y + i * 3.2, z: gz, tie });
        }
      }
    }
    // Not in the way of a fuse, or of its own balloons.
    const clear = spots.filter((spot) => plan.fuses.every((fuse) => !fuse.hung || Math.hypot(spot.x - fuse.x, spot.z - fuse.z) > 8 || Math.abs(spot.y - fuse.y) > 10));
    this.tied = clear.length + plan.fuses.filter((fuse) => fuse.hung).length * 2;
    for (const spot of clear) this.all.push(this.make(spot.x, spot.y, spot.z, spot.tie, false));
    plan.fuses.forEach((fuse, i) => {
      if (!fuse.hung) return;
      for (const side of [-1, 1]) {
        const balloon = this.make(fuse.x + side * 1.7, fuse.y + 5.2 + side * 0.7, fuse.z + side * 0.5, ties[i], false);
        balloon.fuse = i;
        this.all.push(balloon);
      }
    });
    for (let i = 0; i < LOOSE; i += 1) this.all.push(this.make(0, -50, 0, new THREE.Vector3(0, -50, 0), true));

    const count = this.all.length;
    const cloth = clothTextures(kit, 63);
    const skin = balloonTexture(kit);
    const shell = new THREE.SphereGeometry(BALLOON_RADIUS, 22, 16);
    this.shells = new THREE.InstancedMesh(shell, new THREE.MeshStandardMaterial({ map: skin, bumpMap: cloth.bump, bumpScale: 0.12, roughness: 0.22, metalness: 0, emissive: 0xffffff, emissiveMap: skin, emissiveIntensity: 0.16 }), count);
    this.knots = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.22, 0.62, 10).translate(0, -BALLOON_RADIUS - 0.42, 0), new THREE.MeshStandardMaterial({ color: 0xc58b3d, bumpMap: cloth.bump, roughness: 0.35, metalness: 0.7 }), count);
    this.strings = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 5).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: 0xd8cfb8, map: cloth.map, roughness: 0.9 }), count);
    const tint = new THREE.Color();
    this.all.forEach((balloon, i) => this.shells.setColorAt(i, tint.setHex(balloon.loose ? 0xff5a4a : TINTS[i % TINTS.length])));
    for (const mesh of [this.shells, this.knots, this.strings]) { mesh.frustumCulled = false; mesh.castShadow = mesh !== this.strings; scene.add(mesh); }
  }

  private make(x: number, y: number, z: number, tie: THREE.Vector3, loose: boolean): Balloon {
    return { position: new THREE.Vector3(x, y, z), home: new THREE.Vector3(x, y, z), tie, loose, live: !loose, grown: loose ? 0 : 1, back: 0, age: 0, speed: 0, phase: this.rand() * 9, fuse: -1, freed: false, close: 99, rest: 0 };
  }

  get chasing(): number {
    let n = 0;
    for (let i = this.tied; i < this.all.length; i += 1) if (this.all[i].live) n += 1;
    return n;
  }

  /** The nearest loose balloon's distance, or Infinity. */
  nearest(point: THREE.Vector3): number {
    let best = Infinity;
    for (let i = this.tied; i < this.all.length; i += 1) if (this.all[i].live) best = Math.min(best, this.all[i].position.distanceTo(point));
    return best;
  }

  reset(): void {
    for (const balloon of this.all) {
      balloon.live = !balloon.loose;
      balloon.grown = balloon.loose ? 0 : 1;
      balloon.back = 0;
      balloon.position.copy(balloon.home);
      balloon.freed = false;
      balloon.close = 99;
      balloon.rest = 0;
    }
  }

  /** How many balloons still hold a fuse up. */
  holding(fuse: number): number {
    let n = 0;
    for (const balloon of this.all) if (balloon.fuse === fuse && balloon.live && !balloon.freed) n += 1;
    return n;
  }

  /** The fuse is gone: they float away. */
  free(fuse: number): void {
    for (const balloon of this.all) if (balloon.fuse === fuse) balloon.freed = true;
  }

  /** Pops every one near a place. Returns how many. */
  popNear(at: THREE.Vector3, reach: number): number {
    let n = 0;
    for (const balloon of this.all) if (balloon.live && balloon.grown > 0.4 && balloon.position.distanceTo(at) < reach) { this.pop(balloon); n += 1; }
    return n;
  }

  /** Lets one go, out in the dark near the player. */
  release(near: THREE.Vector3, speed: number, events: BalloonEvents, from: THREE.Vector3 | null = null): void {
    for (let i = this.tied; i < this.all.length; i += 1) {
      const balloon = this.all[i];
      if (balloon.live) continue;
      const a = Math.random() * Math.PI * 2;
      balloon.position.set(near.x + Math.cos(a) * 30, near.y + 6 + Math.random() * 6, near.z + Math.sin(a) * 30);
      if (from) balloon.position.set(from.x + Math.cos(a) * 3, from.y - 5, from.z + Math.sin(a) * 3);
      balloon.live = true;
      balloon.grown = 0;
      balloon.age = 0;
      balloon.speed = speed;
      events.loosed();
      return;
    }
  }

  hurry(speed: number): void {
    for (let i = this.tied; i < this.all.length; i += 1) this.all[i].speed = Math.max(this.all[i].speed, speed);
  }

  /** The balloon a line from the eye would hit first, close to dead centre, or null. */
  inSight(eye: THREE.Vector3, look: THREE.Vector3, skip: number, most: number): Balloon | null {
    let best: Balloon | null = null;
    let nearest = most;
    for (const balloon of this.all) {
      if (!balloon.live || balloon.grown < 0.5) continue;
      this.way.copy(balloon.position).sub(eye);
      const along = this.way.dot(look);
      if (along < skip || along > nearest) continue;
      if (this.way.addScaledVector(look, -along).length() > BALLOON_RADIUS + 0.35 + along * 0.012) continue;
      if (!this.plan.clear(eye, balloon.position, false)) continue;
      best = balloon;
      nearest = along;
    }
    return best;
  }

  pop(balloon: Balloon): void {
    balloon.live = false;
    balloon.back = 40;
    const { x, y, z } = balloon.position;
    const tint = balloon.loose ? [1.4, 0.4, 0.35] : [1.2, 1.0, 0.4];
    this.particles.burst(x, y, z, 26, 9, 0.7, 0.28, tint[0], tint[1], tint[2], -4);
    for (let i = 0; i < 26; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 1.6;
      this.particles.emit({ x: x + Math.cos(a) * r, y: y + (Math.random() - 0.5) * 2, z: z + Math.sin(a) * r, vx: Math.cos(a) * 1.6, vy: 0.4, vz: Math.sin(a) * 1.6, life: 1.6 + Math.random(), size: 2.2, r: 0.1, g: 0.2, b: 0.12, lift: 0.2, drag: 1 });
    }
  }

  update(dt: number, time: number, target: THREE.Vector3 | null, events: BalloonEvents | null): void {
    this.all.forEach((balloon, i) => {
      if (!balloon.live) {
        if (!balloon.loose && balloon.fuse < 0) {
          balloon.back -= dt;
          if (balloon.back <= 0 && (!target || balloon.home.distanceTo(target) > 45)) { balloon.live = true; balloon.grown = 0; balloon.position.copy(balloon.home); }
        }
        this.matrix.makeScale(0, 0, 0);
        this.shells.setMatrixAt(i, this.matrix);
        this.knots.setMatrixAt(i, this.matrix);
        this.strings.setMatrixAt(i, this.matrix);
        return;
      }
      balloon.grown = Math.min(1, balloon.grown + dt * 1.4);
      if (balloon.freed) {
        balloon.position.y += dt * 7;
        if (balloon.position.y > balloon.home.y + 70) balloon.live = false;
      } else if (balloon.loose) {
        balloon.age += dt;
        if (target) {
          this.way.copy(target).sub(balloon.position);
          const d = this.way.length();
          if (d > 95 || balloon.age > 45) { balloon.live = false; return; }
          this.way.multiplyScalar((balloon.speed * dt) / Math.max(0.1, d));
          // Over the roofs, not through them.
          this.at.copy(balloon.position).add(this.way);
          const floor = this.plan.floor(this.at.x, this.at.z, 400, 0.9, 0);
          if (floor > this.at.y - BALLOON_RADIUS - 0.1 && d > 3) this.at.set(balloon.position.x + this.way.x * 0.35, balloon.position.y + dt * 6, balloon.position.z + this.way.z * 0.35);
          balloon.position.copy(this.at);
        }
        balloon.position.y += Math.sin(time * 2 + balloon.phase) * dt * 0.5;
        if (Math.random() < dt * 7) this.particles.emit({ x: balloon.position.x, y: balloon.position.y - 1.9, z: balloon.position.z, vx: 0, vy: -0.6, vz: 0, life: 1.4, size: 0.9, r: 0.09, g: 0.17, b: 0.1 });
      } else {
        balloon.position.x = balloon.home.x + Math.sin(time * 0.6 + balloon.phase) * 0.7;
        balloon.position.y = balloon.home.y + Math.sin(time * 0.9 + balloon.phase * 2) * 0.55;
        balloon.position.z = balloon.home.z + Math.cos(time * 0.5 + balloon.phase) * 0.7;
      }
      const { x, y, z } = balloon.position;
      const face = target ? Math.atan2(target.x - x, target.z - z) : time * 0.2 + balloon.phase;
      this.turn.setFromAxisAngle(this.up, face);
      const wobble = 1 + Math.sin(time * 3 + balloon.phase) * 0.025;
      this.scale.set(balloon.grown * wobble, (balloon.grown * 1.12) / wobble, balloon.grown * wobble);
      this.matrix.compose(balloon.position, this.turn, this.scale);
      this.shells.setMatrixAt(i, this.matrix);
      this.knots.setMatrixAt(i, this.matrix);
      // The string: to its knot on the roof, or hanging loose.
      this.at.set(x, y - 1.9 * balloon.grown, z);
      if (balloon.loose || balloon.freed) this.way.set(x + Math.sin(time * 1.4 + balloon.phase) * 0.5, y - 5, z + Math.cos(time * 1.2) * 0.5); else this.way.copy(balloon.tie);
      this.way.sub(this.at);
      const length = Math.max(0.1, this.way.length());
      this.turn.setFromUnitVectors(this.up, this.way.divideScalar(length));
      this.matrix.compose(this.at, this.turn, this.scale.set(1, length, 1));
      this.strings.setMatrixAt(i, this.matrix);

      if (target && events && balloon.grown > 0.6) {
        balloon.rest = Math.max(0, balloon.rest - dt);
        const past = balloon.position.distanceTo(target);
        if (!this.fast) balloon.close = 99;
        else if (past < SKIM && past < balloon.close) balloon.close = past;
        else if (balloon.close < SKIM && past > balloon.close + 0.8) {
          if (balloon.rest <= 0) { balloon.rest = 6; events.skimmed(balloon, Math.max(0, Math.min(1, (SKIM - balloon.close) / (SKIM - 1.9)))); }
          balloon.close = 99;
        }
        const dy = Math.max(0, Math.abs(y - target.y) - 0.6);
        if (Math.hypot(x - target.x, dy, z - target.z) < BALLOON_RADIUS + 0.35) { this.pop(balloon); events.touched(balloon); }
      }
    });
    this.shells.instanceMatrix.needsUpdate = true;
    this.knots.instanceMatrix.needsUpdate = true;
    this.strings.instanceMatrix.needsUpdate = true;
  }
}

