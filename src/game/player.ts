// How Wren moves: running, jumping, the kite wing, the dash and the grapple
// line. No drawing and no rules of the run, only motion against the plan.
import * as THREE from 'three';
import type { InputState } from '../platform/kit/types';
import { resolve, type Plan } from './layout';

export const RUN_SPEED = 9;
export const JUMP_SPEED = 10.4;
export const GRAVITY = 25;
export const GRAPPLE_RANGE = 42;
export const GLIDE_SPEED = 14;
export const DASH_SPEED = 23;
export const DASH_SECONDS = 0.2;
export const DASH_RECHARGE = 1.5;
const RADIUS = 0.42;
const HEIGHT = 1.7;
const ZIP_SPEED = 31;

export type Mode = 'ground' | 'air' | 'glide' | 'zip' | 'mantle';

export interface Anchor {
  /** Where the hook bites: the lip of a roof, or a spot on top of one. */
  hook: THREE.Vector3;
  /** Where the feet end up. */
  stand: THREE.Vector3;
}

export interface MotionEvents {
  jumped(): void;
  landed(speed: number): void;
  opened(): void;
  folded(): void;
  dashed(): void;
  fired(): void;
  refused(): void;
  arrived(): void;
}

export interface Updraft { x: number; z: number; from: number; to: number; radius: number }

const RAYS: Array<[number, number]> = [[0, 0], [0, 0.05], [0.05, 0], [-0.05, 0], [0, -0.05], [0, 0.1], [0.09, 0.04], [-0.09, 0.04], [0.12, 0], [-0.12, 0], [0, 0.17], [0, -0.11], [0.14, 0.1], [-0.14, 0.1], [0.19, 0.02], [-0.19, 0.02], [0, 0.25]];

export class Player {
  readonly position = new THREE.Vector3();
  readonly velocity = new THREE.Vector3();
  mode: Mode = 'ground';
  facing = Math.PI;
  dashTimer = 0;
  dashReady = 1;
  bank = 0;
  dive = 0;
  /** Seconds since the feet were last on a roof. */
  aloft = 0;
  zipFrom = new THREE.Vector3();
  anchor: Anchor = { hook: new THREE.Vector3(), stand: new THREE.Vector3() };
  inDraft = false;
  /** Set by the rules while the crank is being turned: feet planted. */
  planted = false;

  private airspeed = 0;
  private jumpAsked = 0;
  private grappleRest = 0;
  private mantle = 0;
  private zipLength = 1;
  private zipDone = 0;
  private dashWay = new THREE.Vector3();
  private rayWay = new THREE.Vector3();
  private right = new THREE.Vector3();
  private up = new THREE.Vector3();
  private chest = new THREE.Vector3();
  private lip = new THREE.Vector3();
  private step = new THREE.Vector3();

  constructor(private plan: Plan, private events: MotionEvents) {}

  reset(x: number, y: number, z: number): void {
    this.position.set(x, y, z);
    this.velocity.set(0, 0, 0);
    this.mode = 'ground';
    this.facing = Math.PI;
    this.dashTimer = 0;
    this.dashReady = 1;
    this.bank = 0;
    this.dive = 0;
    this.aloft = 0;
    this.airspeed = 0;
    this.jumpAsked = 0;
    this.grappleRest = 0;
    this.mantle = 0;
    this.planted = false;
  }

  /** The best place for the hook near where the camera looks, or false. Tries straight ahead first, then around it. */
  aim(eye: THREE.Vector3, look: THREE.Vector3, skip: number, out: Anchor): boolean {
    this.chest.set(this.position.x, this.position.y + 1.3, this.position.z);
    this.right.set(-look.z, 0, look.x).normalize();
    this.up.crossVectors(this.right, look).normalize();
    for (const [side, rise] of RAYS) {
      this.rayWay.copy(look).addScaledVector(this.right, side).addScaledVector(this.up, rise).normalize();
      const hit = this.plan.ray(eye, this.rayWay, GRAPPLE_RANGE + skip, false, skip);
      if (!hit) continue;
      const box = hit.box;
      const x = eye.x + this.rayWay.x * hit.distance;
      const z = eye.z + this.rayWay.z * hit.distance;
      if (hit.ny > 0.5) {
        out.hook.set(x, box.y1 + 0.1, z);
        out.stand.set(Math.max(box.x0 + 0.8, Math.min(box.x1 - 0.8, x)), box.y1, Math.max(box.z0 + 0.8, Math.min(box.z1 - 0.8, z)));
      } else {
        out.hook.set(x + hit.nx * 0.5, box.y1 + 0.3, z + hit.nz * 0.5);
        out.stand.set(Math.max(box.x0 + 1, Math.min(box.x1 - 1, x)), box.y1, Math.max(box.z0 + 1, Math.min(box.z1 - 1, z)));
        // The lip may be under a taller part of the same tower: then there is nowhere to stand.
        if (this.plan.floor(out.stand.x, out.stand.z, 500, 0, 0) > box.y1 + 0.5) continue;
      }
      const reach = out.hook.distanceTo(this.chest);
      if (reach > GRAPPLE_RANGE || reach < 5) continue;
      // Not the roof already underfoot.
      if (this.mode === 'ground' && Math.abs(box.y1 - this.position.y) < 0.6 && this.position.x > box.x0 && this.position.x < box.x1 && this.position.z > box.z0 && this.position.z < box.z1) continue;
      if (!this.plan.clear(this.chest, out.hook, false)) continue;
      return true;
    }
    return false;
  }

  update(dt: number, input: InputState, yaw: number, pitch: number, target: Anchor | null, drafts: Updraft[]): void {
    this.dashReady = Math.min(1, this.dashReady + dt / DASH_RECHARGE);
    this.grappleRest = Math.max(0, this.grappleRest - dt);
    this.jumpAsked = input.pressed('jump') ? 0.14 : Math.max(0, this.jumpAsked - dt);

    if (input.pressed('primary') && this.mode !== 'zip' && this.mode !== 'mantle' && !this.planted) {
      if (target && this.grappleRest <= 0) this.fire(target); else this.events.refused();
    }
    if (this.mode === 'zip') { this.zip(dt, input); return; }
    if (this.mode === 'mantle') { this.climb(dt); return; }

    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    const wantX = -sin * input.move.y + cos * input.move.x;
    const wantZ = -cos * input.move.y - sin * input.move.x;
    const want = Math.hypot(wantX, wantZ);

    if (input.pressed('dash') && this.dashReady >= 1 && !this.planted) {
      this.dashReady = 0;
      this.dashTimer = DASH_SECONDS;
      if (want > 0.2 && this.mode !== 'glide') this.dashWay.set(wantX / want, 0, wantZ / want); else this.dashWay.set(Math.sin(this.facing), 0, Math.cos(this.facing));
      if (this.mode === 'glide') { this.airspeed = Math.min(32, this.airspeed + 9); this.dashTimer = 0.12; }
      this.events.dashed();
    }

    if (this.mode === 'glide') this.glide(dt, input, yaw, pitch, drafts);
    else this.walk(dt, wantX, wantZ, want, drafts);

    // Move in short steps, so nothing fast passes through a wall.
    const distance = this.velocity.length() * dt;
    const steps = Math.max(1, Math.ceil(distance / 0.35));
    let bumped = false;
    for (let i = 0; i < steps; i += 1) {
      this.step.copy(this.velocity).multiplyScalar(dt / steps);
      const before = this.position.y;
      this.position.add(this.step);
      const climb = this.mode === 'ground' ? 0.7 : this.velocity.y < 5 ? 1.25 : 0.2;
      if (resolve(this.plan, this.position, RADIUS, HEIGHT, climb)) bumped = true;
      if (this.velocity.y <= 0.01 || this.position.y > before + 0.2) {
        const floor = this.plan.floor(this.position.x, this.position.z, Math.max(before, this.position.y), RADIUS * 0.7, 0.05);
        const grounded = this.mode === 'ground';
        if (floor > 0 && this.position.y <= floor + (grounded ? 0.12 : 0.01)) {
          this.position.y = floor;
          if (!grounded) this.land();
          this.velocity.y = 0;
          this.aloft = 0;
        } else if (grounded && this.position.y > floor + 0.12) {
          this.mode = 'air';
        }
      }
    }
    if (bumped && this.mode === 'glide') {
      // A wall takes the way off; the wing stays open unless it was a hard hit.
      if (this.airspeed > 17) { this.mode = 'air'; this.velocity.x *= 0.1; this.velocity.z *= 0.1; this.events.folded(); }
      this.airspeed = Math.min(this.airspeed, 7);
    }
    if (this.mode !== 'ground') this.aloft += dt;
  }

  private land(): void {
    const speed = -this.velocity.y;
    const glided = this.mode === 'glide';
    this.mode = 'ground';
    this.bank = 0;
    if (glided) this.events.folded();
    this.events.landed(speed);
  }

  private turnTo(angle: number, rate: number): number {
    let turn = angle - this.facing;
    while (turn > Math.PI) turn -= Math.PI * 2;
    while (turn < -Math.PI) turn += Math.PI * 2;
    this.facing += turn * Math.min(1, rate);
    return turn;
  }

  private lifted(drafts: Updraft[]): number {
    this.inDraft = false;
    for (const draft of drafts) {
      if (this.position.y < draft.from - 1 || this.position.y > draft.to) continue;
      const d = Math.hypot(this.position.x - draft.x, this.position.z - draft.z);
      if (d < draft.radius) { this.inDraft = true; return 1 - (d / draft.radius) * 0.5; }
    }
    return 0;
  }

  private walk(dt: number, wantX: number, wantZ: number, want: number, drafts: Updraft[]): void {
    const grounded = this.mode === 'ground';
    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      this.velocity.x = this.dashWay.x * DASH_SPEED;
      this.velocity.z = this.dashWay.z * DASH_SPEED;
      this.velocity.y = Math.max(this.velocity.y, 0);
      if (this.dashTimer <= 0) { this.velocity.x *= 0.45; this.velocity.z *= 0.45; }
    } else {
      const slow = this.planted ? 0 : 1;
      const ease = Math.min(1, dt * (grounded ? 13 : 3.6));
      this.velocity.x += (wantX * RUN_SPEED * slow - this.velocity.x) * ease;
      this.velocity.z += (wantZ * RUN_SPEED * slow - this.velocity.z) * ease;
    }
    if (want > 0.15 && !this.planted) this.turnTo(Math.atan2(this.velocity.x, this.velocity.z), dt * 13);
    this.inDraft = false;
    if (grounded) this.velocity.y = 0;
    else if (this.dashTimer <= 0) this.velocity.y = Math.max(-42, this.velocity.y - GRAVITY * dt);
    this.lifted(drafts);

    if (this.jumpAsked > 0 && !this.planted) {
      if (grounded || (this.aloft < 0.13 && this.velocity.y <= 0)) {
        this.jumpAsked = 0;
        this.mode = 'air';
        this.aloft = 0.2;
        this.velocity.y = JUMP_SPEED;
        this.position.y += 0.03;
        this.events.jumped();
      } else if (this.mode === 'air' && this.aloft > 0.2) {
        this.jumpAsked = 0;
        this.open();
      }
    }
  }

  private open(): void {
    this.mode = 'glide';
    const flat = Math.hypot(this.velocity.x, this.velocity.z);
    this.airspeed = Math.max(9, Math.min(30, flat + Math.max(0, -this.velocity.y) * 0.55));
    if (flat > 2) this.facing = Math.atan2(this.velocity.x, this.velocity.z);
    this.velocity.y = Math.max(this.velocity.y, -7);
    this.events.opened();
  }

  /** Nose down gathers speed, nose up spends it on height, and level flight sinks slowly. */
  private glide(dt: number, input: InputState, yaw: number, pitch: number, drafts: Updraft[]): void {
    if (this.jumpAsked > 0) {
      this.jumpAsked = 0;
      this.mode = 'air';
      this.events.folded();
      return;
    }
    this.dashTimer = Math.max(0, this.dashTimer - dt);
    const nose = Math.max(-0.85, Math.min(0.5, pitch + 0.14 - (input.move.y < -0.3 ? input.move.y * 0.35 : 0)));
    this.airspeed += (-Math.sin(nose) * 21 - (this.airspeed - GLIDE_SPEED) * (this.airspeed > GLIDE_SPEED ? 0.34 : 0.6)) * dt;
    this.airspeed = Math.max(5, Math.min(34, this.airspeed));
    // The heading follows the camera, and the stick leans into a turn on top of that.
    const off = this.turnTo(yaw + Math.PI - input.move.x * 0.5, dt * 3.4);
    this.bank += (Math.max(-1, Math.min(1, -off * 1.3 + input.move.x * 0.5)) - this.bank) * Math.min(1, dt * 6);
    this.dive += (-nose - this.dive) * Math.min(1, dt * 6);
    const flat = Math.cos(nose) * this.airspeed;
    const sink = 2.3 + Math.max(0, 10 - this.airspeed) * 1.1;
    const lift = this.lifted(drafts);
    const wantY = Math.sin(nose) * this.airspeed - sink + lift * 17;
    this.velocity.x += (Math.sin(this.facing) * flat - this.velocity.x) * Math.min(1, dt * 7);
    this.velocity.z += (Math.cos(this.facing) * flat - this.velocity.z) * Math.min(1, dt * 7);
    this.velocity.y += (wantY - this.velocity.y) * Math.min(1, dt * 5);
  }

  private fire(target: Anchor): void {
    if (this.mode === 'glide') this.events.folded();
    this.anchor.hook.copy(target.hook);
    this.anchor.stand.copy(target.stand);
    this.zipFrom.copy(this.position);
    this.lip.set(target.hook.x, target.stand.y + 0.25, target.hook.z);
    this.zipLength = Math.max(1, this.zipFrom.distanceTo(this.lip));
    this.zipDone = -0.09 * ZIP_SPEED; // the moment the line takes to reach
    this.mode = 'zip';
    this.dashTimer = 0;
    this.bank = 0;
    this.events.fired();
  }

  /** 0 while the line flies out, then 1 when it has bitten. */
  get line(): number {
    return this.mode === 'zip' ? Math.min(1, 1 + this.zipDone / (0.09 * ZIP_SPEED)) : 0;
  }

  private zip(dt: number, input: InputState): void {
    this.zipDone += dt * ZIP_SPEED;
    this.step.copy(this.lip).sub(this.zipFrom);
    this.turnTo(Math.atan2(this.step.x, this.step.z), dt * 16);
    if (this.zipDone <= 0) return;
    const t = Math.min(1, this.zipDone / this.zipLength);
    this.velocity.copy(this.step).multiplyScalar(ZIP_SPEED / this.zipLength);
    // Letting go early keeps the speed: a slingshot into a glide.
    if (this.jumpAsked > 0 && t > 0.25 && input.pressed('jump')) {
      this.jumpAsked = 0;
      this.mode = 'air';
      this.aloft = 0.25;
      this.grappleRest = 0.35;
      this.velocity.multiplyScalar(0.62);
      this.velocity.y = Math.max(this.velocity.y, 5) + 3;
      this.events.jumped();
      return;
    }
    this.position.lerpVectors(this.zipFrom, this.lip, t);
    if (t >= 1) { this.mode = 'mantle'; this.mantle = 0; this.zipFrom.copy(this.position); }
  }

  private climb(dt: number): void {
    this.mantle = Math.min(1, this.mantle + dt / 0.16);
    this.position.lerpVectors(this.zipFrom, this.anchor.stand, this.mantle);
    this.position.y = this.anchor.stand.y + Math.sin(this.mantle * Math.PI) * 0.35 + (1 - this.mantle) * 0.25;
    if (this.mantle < 1) return;
    this.position.copy(this.anchor.stand);
    this.mode = 'ground';
    this.aloft = 0;
    this.grappleRest = 0.25;
    this.velocity.multiplyScalar(0.12);
    this.velocity.y = 0;
    resolve(this.plan, this.position, RADIUS, HEIGHT, 0.2);
    this.events.arrived();
  }
}
