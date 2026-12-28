// The Glares: Doctor Giggle's little striped airships, each with a searchlight.
// They hunt from above, over any roof, which the crew cannot. In the beam too
// long, the player is spotted: the light locks on and fireworks follow, that
// hurt whoever they burst beside, guards as well. A tank or a wall breaks the
// beam, a fast glide outruns it, a hook through the lamp puts it out. The Big
// Top is the same thing, three times the size, and guards the Dawn Lamp.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { sight } from './aim';
import { softBeam } from './beams';
import { Pieces } from './geo';
import type { Plan } from './layout';
import type { Particles } from './particles';
import { beamTexture, clothTextures, glowTexture, metalTextures } from './textures';

export interface Ship {
  boss: boolean;
  size: number;
  state: 'away' | 'hunting' | 'leaving' | 'falling';
  group: THREE.Group;
  screw: THREE.Mesh;
  lens: THREE.Mesh;
  lensMaterial: THREE.MeshStandardMaterial;
  /** The glow round the lamp, there at every quality. */
  halo: THREE.Sprite;
  cone: THREE.Mesh;
  coneMaterial: THREE.MeshBasicMaterial;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  lamp: THREE.Vector3;
  aim: THREE.Vector3;
  facing: number;
  phase: number;
  hearts: number;
  /** 0 to 1: how nearly it has the player. */
  lock: number;
  locked: boolean;
  /** Seconds its lamp stays out. */
  dark: number;
  reload: number;
  shed: number;
  jolt: number;
}

interface Rocket { mesh: THREE.Mesh; velocity: THREE.Vector3; live: boolean; age: number; speed: number }

export interface GlareEvents {
  spotted(ship: Ship): void;
  fired(at: THREE.Vector3): void;
  /** A firework burst. */
  boomed(at: THREE.Vector3): void;
  /** The Big Top lets a balloon go. */
  shed(at: THREE.Vector3): void;
  crashed(ship: Ship): void;
}

const SMALL = 3;
const ROCKETS = 9;
const REACH = 72;
const HALF = 0.125;
const BEAM = 70;

function hullTexture(kit: Kit, first: string, second: string): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 256);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    for (let i = 0; i < 16; i += 1) { ctx.fillStyle = i % 2 === 0 ? first : second; ctx.fillRect(i * 32, 0, 32, 256); }
    // Seams, a brass band round the middle, patches and grime.
    ctx.strokeStyle = 'rgba(30, 18, 26, 0.45)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= 16; i += 1) { ctx.beginPath(); ctx.moveTo(i * 32, 0); ctx.lineTo(i * 32, 256); ctx.stroke(); }
    for (let i = 1; i < 6; i += 1) { ctx.beginPath(); ctx.moveTo(0, i * 43); ctx.lineTo(512, i * 43); ctx.stroke(); }
    ctx.fillStyle = 'rgba(214, 166, 80, 0.95)';
    ctx.fillRect(0, 122, 512, 9);
    for (let i = 0; i < 260; i += 1) {
      ctx.fillStyle = `rgba(20, 14, 22, ${(0.02 + Math.random() * 0.06).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(Math.random() * 512, Math.random() * 256, 3 + Math.random() * 16, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export class Glares {
  readonly ships: Ship[] = [];
  /** The most any of them has of the player, and whether one has locked on. */
  lock = 0;
  locked = false;
  private rockets: Rocket[] = [];
  private light = new THREE.SpotLight(0xfff0c8, 0, 95, HALF * 1.15, 0.45, 1.2);
  private way = new THREE.Vector3();
  private want = new THREE.Vector3();
  private beam = new THREE.Vector3();
  private forward = new THREE.Vector3(0, 0, 1);

  constructor(kit: Kit, scene: THREE.Scene, private plan: Plan, private particles: Particles) {
    const cloth = clothTextures(kit, 41);
    const metal = metalTextures(kit, 42);
    const frame = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.7, roughness: 0.45, metalness: 0.5, vertexColors: true });
    // The hull is a long drop: round at the nose, drawn out at the tail.
    const profile: THREE.Vector2[] = [];
    for (let i = 0; i <= 22; i += 1) {
      const t = i / 22;
      profile.push(new THREE.Vector2(Math.max(0.001, Math.pow(Math.sin(Math.PI * Math.pow(t, 0.78)), 0.72) * 2.1), (t - 0.5) * 9.5));
    }
    const hullGeometry = new THREE.LatheGeometry(profile, 28).rotateX(-Math.PI / 2);
    const carriage = new Pieces();
    carriage.box(0x6b3a2c, 0, -3.25, 0.2, 1.3, 0.85, 3.4, 1.5);
    carriage.box(0xd6a650, 0, -2.42, 0.2, 1.42, 0.12, 3.55, 1.5);
    for (const side of [-1, 1]) {
      for (const z of [-1.2, 1.4]) carriage.add(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 6), 0x2c2a33, { x: side * 0.6, y: -2, z, rz: side * -0.35 });
      carriage.add(new THREE.BoxGeometry(2.1, 0.09, 1.5), 0xc7443c, { x: side * 1.45, y: 0, z: -4.1, ry: side * 0.3 });
    }
    carriage.add(new THREE.BoxGeometry(0.09, 2.2, 1.5), 0xc7443c, { y: 1.35, z: -4.1 });
    carriage.add(new THREE.BoxGeometry(0.09, 1.7, 1.2), 0xc7443c, { y: -1.2, z: -4.2 });
    carriage.add(new THREE.CylinderGeometry(0.62, 0.42, 0.8, 18), 0xd6a650, { y: -3.2, z: 2.3, rx: 0.9 });
    carriage.add(new THREE.CylinderGeometry(0.09, 0.09, 1, 8), 0x39424c, { y: -2.9, z: -1.9, rx: Math.PI / 2 });
    const carriageGeometry = carriage.build();
    const screwGeometry = new Pieces().add(new THREE.BoxGeometry(1.9, 0.22, 0.05), 0xe9d9ae).add(new THREE.BoxGeometry(0.22, 1.9, 0.05), 0xe9d9ae).add(new THREE.SphereGeometry(0.17, 10, 8), 0xd6a650).build();
    const windows = new Pieces();
    for (const side of [-1, 1]) for (let i = 0; i < 4; i += 1) windows.add(new THREE.CircleGeometry(0.2, 12), 0xffffff, { x: side * 0.66, y: -2.8, z: -0.9 + i * 0.72, ry: (side * Math.PI) / 2 });
    const windowGeometry = windows.build();
    const windowMaterial = new THREE.MeshStandardMaterial({ color: 0xffd9a0, map: metal.map, emissive: 0x7dffb0, emissiveIntensity: 1.8, roughness: 0.3 });
    const coneGeometry = new THREE.ConeGeometry(Math.tan(HALF) * BEAM, BEAM, 26, 1, true).translate(0, -BEAM / 2, 0).rotateX(-Math.PI / 2);
    const beamMap = beamTexture(kit);
    const haloMap = glowTexture(kit);
    const skin = hullTexture(kit, '#7c3f63', '#e8d9bb');
    const bossSkin = hullTexture(kit, '#a8382f', '#f0dfae');

    for (let i = 0; i <= SMALL; i += 1) {
      const boss = i === SMALL;
      const size = boss ? 2.6 : 1;
      const group = new THREE.Group();
      group.name = boss ? 'big top' : 'glare';
      const hull = new THREE.Mesh(hullGeometry, new THREE.MeshStandardMaterial({ map: boss ? bossSkin : skin, bumpMap: cloth.bump, bumpScale: 0.5, roughness: 0.62, emissive: 0xffffff, emissiveMap: boss ? bossSkin : skin, emissiveIntensity: 0.16 }));
      const body = new THREE.Mesh(carriageGeometry, frame);
      const screw = new THREE.Mesh(screwGeometry, frame);
      screw.position.set(0, -2.9, -2.5);
      const lensMaterial = new THREE.MeshStandardMaterial({ color: 0xfff2d0, map: metal.map, roughness: 0.1, emissive: 0xffe9b8, emissiveIntensity: 5 });
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.58, 18, 12), lensMaterial);
      lens.position.set(0, -3.5, 2.65);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloMap, color: 0xffe2a8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      halo.position.set(0, -3.7, 3.4);
      halo.scale.setScalar(5.5);
      group.add(halo, hull, body, screw, lens, new THREE.Mesh(windowGeometry, windowMaterial));
      hull.castShadow = true;
      body.castShadow = true;
      group.scale.setScalar(size);
      group.visible = false;
      const coneMaterial = softBeam(new THREE.MeshBasicMaterial({ map: beamMap, color: 0xfff0c8, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), 1.5, 14);
      const cone = new THREE.Mesh(coneGeometry, coneMaterial);
      cone.renderOrder = 4;
      cone.visible = false;
      cone.frustumCulled = false;
      scene.add(group, cone);
      this.ships.push({
        boss, size, state: 'away', group, screw, lens, lensMaterial, halo, cone, coneMaterial, position: new THREE.Vector3(0, 200, 0), velocity: new THREE.Vector3(), lamp: new THREE.Vector3(),
        aim: new THREE.Vector3(), facing: 0, phase: i * 2.1, hearts: 0, lock: 0, locked: false, dark: 0, reload: 0, shed: 0, jolt: 0,
      });
    }
    const rocketGeometry = new Pieces()
      .add(new THREE.CylinderGeometry(0.16, 0.16, 0.8, 12).rotateX(Math.PI / 2), 0xc7443c)
      .add(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 12).rotateX(Math.PI / 2), 0xf0dfae, { z: 0.1 })
      .add(new THREE.ConeGeometry(0.2, 0.42, 12).rotateX(Math.PI / 2), 0xd6a650, { z: 0.6 })
      .add(new THREE.BoxGeometry(0.62, 0.04, 0.26), 0xf0dfae, { z: -0.36 })
      .add(new THREE.BoxGeometry(0.04, 0.62, 0.26), 0xf0dfae, { z: -0.36 }).build();
    for (let i = 0; i < ROCKETS; i += 1) {
      const mesh = new THREE.Mesh(rocketGeometry, frame);
      mesh.visible = false;
      scene.add(mesh);
      this.rockets.push({ mesh, velocity: new THREE.Vector3(), live: false, age: 0, speed: 14 });
    }
    scene.add(this.light, this.light.target);
  }

  reset(): void {
    for (const ship of this.ships) { ship.state = 'away'; ship.lock = 0; ship.locked = false; ship.dark = 0; }
    for (const rocket of this.rockets) { rocket.live = false; rocket.mesh.visible = false; }
    this.lock = 0;
    this.locked = false;
  }

  /** Sends some in from the dark. */
  send(count: number, boss: boolean, near: THREE.Vector3): void {
    let left = count;
    for (const ship of this.ships) {
      if (left <= 0) return;
      if (ship.boss !== boss || ship.state !== 'away') continue;
      left -= 1;
      const a = ship.phase * 1.9;
      ship.state = 'hunting';
      ship.position.set(near.x + Math.cos(a) * 120, near.y + 42, near.z + Math.sin(a) * 120);
      ship.velocity.set(0, 0, 0);
      ship.facing = Math.atan2(near.x - ship.position.x, near.z - ship.position.z);
      ship.aim.copy(near);
      ship.hearts = boss ? 4 : 2;
      ship.lock = 0;
      ship.locked = false;
      ship.dark = 0;
      ship.reload = 2;
      ship.shed = 7;
    }
  }

  /** The light of a running district drives them off. */
  dismiss(): void {
    for (const ship of this.ships) if (ship.state === 'hunting') { ship.state = 'leaving'; ship.lock = 0; ship.locked = false; }
  }

  get boss(): Ship | null {
    const ship = this.ships[SMALL];
    return ship.state === 'hunting' ? ship : null;
  }

  /** 0 to 1: how near the closest engine is. */
  drone(at: THREE.Vector3): number {
    let most = 0;
    for (const ship of this.ships) if (ship.state !== 'away') most = Math.max(most, 1 - ship.position.distanceTo(at) / (ship.boss ? 110 : 70));
    return most;
  }

  get flying(): number {
    let n = 0;
    for (const ship of this.ships) if (ship.state === 'hunting') n += 1;
    return n;
  }

  /** The lit lamp under the crosshair, or null. A dark lamp has its shutter down and cannot be hooked. */
  inSight(eye: THREE.Vector3, look: THREE.Vector3, skip: number, most: number): { ship: Ship; distance: number } | null {
    let best: { ship: Ship; distance: number } | null = null;
    for (const ship of this.ships) {
      if (ship.state !== 'hunting' || ship.dark > 0) continue;
      const distance = sight(eye, look, ship.lamp, 1.5 + ship.size * 0.6, skip, most);
      if (distance < (best ? best.distance : Infinity) && this.plan.clear(eye, ship.lamp, false)) best = { ship, distance };
    }
    return best;
  }

  /** A hook through the lamp. Returns true if that was the last it could take. */
  strike(ship: Ship): boolean {
    ship.hearts -= 1;
    ship.dark = ship.boss ? 7 : 5;
    ship.lock = 0;
    ship.locked = false;
    ship.jolt = 1;
    this.particles.burst(ship.lamp.x, ship.lamp.y, ship.lamp.z, 40, 13, 0.8, 0.22, 2.6, 2, 1, -9);
    if (ship.hearts > 0) return false;
    ship.state = 'falling';
    ship.velocity.set(ship.velocity.x * 0.5, 2, ship.velocity.z * 0.5);
    return true;
  }

  /** A flash blinds them: the lamp goes out for a while, but nothing is broken. */
  dazzle(at: THREE.Vector3, reach: number, seconds: number): number {
    let n = 0;
    for (const ship of this.ships) if (ship.state === 'hunting' && ship.position.distanceTo(at) < reach) { ship.dark = Math.max(ship.dark, seconds); ship.lock = 0; ship.locked = false; n += 1; }
    return n;
  }

  /** Bursts every firework near a place, harmlessly. */
  douse(at: THREE.Vector3, reach: number): number {
    let n = 0;
    for (const rocket of this.rockets) if (rocket.live && rocket.mesh.position.distanceTo(at) < reach) {
      rocket.live = false;
      rocket.mesh.visible = false;
      n += 1;
      this.particles.burst(rocket.mesh.position.x, rocket.mesh.position.y, rocket.mesh.position.z, 16, 6, 0.5, 0.2, 1.6, 1.4, 1, -4);
    }
    return n;
  }

  private launch(ship: Ship, chest: THREE.Vector3, spread: number, temper: number): void {
    const rocket = this.rockets.find((item) => !item.live);
    if (!rocket) return;
    rocket.live = true;
    rocket.age = 0;
    rocket.speed = (ship.boss ? 14.5 : 13) * Math.sqrt(temper);
    rocket.mesh.visible = true;
    rocket.mesh.position.copy(ship.lamp);
    this.way.copy(chest).sub(ship.lamp).normalize();
    // Out to the side first, so there is a moment to see it coming.
    rocket.velocity.set(this.way.x - this.way.z * spread, this.way.y + 0.25, this.way.z + this.way.x * spread).normalize().multiplyScalar(rocket.speed);
  }

  /** chest: the player, or null behind the menus. home: where the Big Top circles. */
  update(dt: number, time: number, chest: THREE.Vector3 | null, home: THREE.Vector3, temper: number, lockSeconds: number, camera: THREE.Vector3, events: GlareEvents | null): void {
    this.lock = 0;
    this.locked = false;
    let closest: Ship | null = null;
    let least = Infinity;
    for (const ship of this.ships) {
      ship.group.visible = ship.state !== 'away';
      ship.cone.visible = false;
      if (ship.state === 'away') continue;
      ship.jolt = Math.max(0, ship.jolt - dt * 1.6);
      ship.screw.rotation.z += dt * 18;
      if (ship.state === 'falling') { this.fall(ship, dt, events); continue; }

      const about = ship.boss || !chest ? home : chest;
      const wide = ship.boss ? 27 : 23;
      const turn = time * (ship.boss ? 0.2 : 0.15) + ship.phase;
      this.want.set(about.x + Math.cos(turn) * wide, about.y + (ship.boss ? 19 : 17), about.z + Math.sin(turn) * wide);
      this.want.y = Math.max(this.want.y, this.plan.floor(ship.position.x, ship.position.z, 400, 6 * ship.size, 0) + 8 * ship.size);
      if (ship.state === 'leaving') { this.want.set(ship.position.x + Math.cos(ship.phase) * 60, ship.position.y + 40, ship.position.z + Math.sin(ship.phase) * 60); if (ship.position.y > 190) { ship.state = 'away'; continue; } }
      this.way.copy(this.want).sub(ship.position);
      const far = this.way.length();
      const pace = ship.state === 'leaving' ? 22 : far > 70 ? 24 : 7.5 * temper;
      this.way.multiplyScalar(Math.min(pace, far) / Math.max(0.01, far));
      ship.velocity.lerp(this.way, Math.min(1, dt * 0.9));
      ship.position.addScaledVector(ship.velocity, dt);
      if (Math.hypot(ship.velocity.x, ship.velocity.z) > 0.6) {
        let off = Math.atan2(ship.velocity.x, ship.velocity.z) - ship.facing;
        while (off > Math.PI) off -= Math.PI * 2;
        while (off < -Math.PI) off += Math.PI * 2;
        ship.facing += off * Math.min(1, dt * 1.1);
      }
      ship.group.position.copy(ship.position);
      ship.group.position.y += Math.sin(time * 0.9 + ship.phase) * 0.4;
      ship.group.rotation.set(Math.sin(time * 0.7 + ship.phase) * 0.04 + ship.jolt * 0.3, ship.facing, Math.sin(time * 0.5) * 0.05 + Math.sin(ship.jolt * 14) * ship.jolt * 0.22, 'YXZ');
      ship.group.updateMatrixWorld(true);
      ship.lens.getWorldPosition(ship.lamp);
      ship.dark = Math.max(0, ship.dark - dt);
      const lit = ship.dark <= 0 && ship.state === 'hunting';
      ship.lensMaterial.emissiveIntensity += ((lit ? (ship.locked ? 8 : 5) : 0.05) - ship.lensMaterial.emissiveIntensity) * Math.min(1, dt * 9);
      ship.halo.material.opacity = Math.min(0.6, ship.lensMaterial.emissiveIntensity * 0.1);
      ship.lensMaterial.emissive.setHex(ship.locked ? 0xff8a5c : 0xffe9b8);
      if (!lit) {
        if (ship.dark > 0 && Math.random() < dt * 22) this.particles.emit({ x: ship.lamp.x, y: ship.lamp.y, z: ship.lamp.z, vx: (Math.random() - 0.5) * 3, vy: 0.5, vz: (Math.random() - 0.5) * 3, life: 0.8, size: 0.16, r: 2.2, g: 1.4, b: 0.6, lift: -7 });
        continue;
      }

      // The beam sweeps round the player until it finds them, and then keeps after them.
      const search = ship.locked ? 0.4 : 13;
      if (chest) this.want.set(chest.x + Math.sin(time * 0.62 + ship.phase) * search, chest.y - 1, chest.z + Math.cos(time * 0.47 + ship.phase * 2) * search);
      else this.want.set(about.x + Math.sin(time * 0.3 + ship.phase) * 40, 20, about.z + Math.cos(time * 0.23 + ship.phase) * 40);
      this.way.copy(this.want).sub(ship.aim);
      const step = (ship.locked ? 12.5 : 9.5) * temper * dt;
      const gap = this.way.length();
      if (gap > 60) ship.aim.copy(this.want); else if (gap > 0.01) ship.aim.addScaledVector(this.way, Math.min(1, step / gap));
      this.beam.copy(ship.aim).sub(ship.lamp).normalize();
      ship.cone.visible = true;
      ship.cone.position.copy(ship.lamp);
      ship.cone.quaternion.setFromUnitVectors(this.forward, this.beam);
      ship.coneMaterial.opacity = ship.locked ? 0.46 : 0.38 + ship.lock * 0.08;
      ship.coneMaterial.color.setHex(ship.locked ? 0xff9468 : 0xfff0c8);

      if (chest) {
        this.way.copy(chest).sub(ship.lamp);
        const distance = this.way.length();
        const inside = distance < REACH && this.way.dot(this.beam) > Math.cos(HALF * 1.05) * distance && this.plan.clear(ship.lamp, chest, true);
        ship.lock = Math.max(0, Math.min(1, ship.lock + (inside ? dt / lockSeconds : -dt / (ship.locked ? 1.9 : 1.1))));
        if (!ship.locked && ship.lock >= 1) { ship.locked = true; ship.reload = Math.min(ship.reload, 0.7); events?.spotted(ship); }
        if (ship.locked && ship.lock <= 0) ship.locked = false;
        ship.reload -= dt;
        if (ship.locked && inside && ship.reload <= 0) {
          ship.reload = (ship.boss ? 4.5 : 3.6) / temper;
          // They take turns: a second one holds its fire for a moment.
          for (const other of this.ships) if (other !== ship) other.reload = Math.max(other.reload, 1.9 / temper);
          for (const spread of ship.boss ? [-0.8, 0.8] : [Math.sin(time * 9) * 0.5]) this.launch(ship, chest, spread, temper);
          events?.fired(ship.lamp);
        }
        if (ship.boss) { ship.shed -= dt; if (ship.shed <= 0) { ship.shed = 9 / temper; events?.shed(ship.position); } }
        this.lock = Math.max(this.lock, ship.lock);
        if (ship.locked) this.locked = true;
      }
      const d = ship.position.distanceTo(camera);
      if (d < least) { least = d; closest = ship; }
    }

    if (closest) {
      this.light.position.copy(closest.lamp);
      this.light.target.position.copy(closest.aim);
      this.light.target.updateMatrixWorld();
      this.light.color.setHex(closest.locked ? 0xffa87c : 0xfff0c8);
      this.light.intensity = closest.locked ? 190 : 170;
    } else this.light.intensity = 0;

    for (const rocket of this.rockets) {
      if (!rocket.live) continue;
      rocket.age += dt;
      const at = rocket.mesh.position;
      if (chest && rocket.age > 0.35 && rocket.age < 4.2) {
        // It turns, but not sharply: step aside late, or put something between.
        this.way.copy(chest).sub(at).normalize().multiplyScalar(rocket.speed);
        rocket.velocity.lerp(this.way, Math.min(1, dt * 1.9)).setLength(rocket.speed);
      }
      at.addScaledVector(rocket.velocity, dt);
      this.want.copy(at).add(rocket.velocity);
      rocket.mesh.lookAt(this.want);
      for (let i = 0; i < 2; i += 1) this.particles.emit({ x: at.x, y: at.y, z: at.z, vx: (Math.random() - 0.5) * 1.5, vy: (Math.random() - 0.5) * 1.5, vz: (Math.random() - 0.5) * 1.5, life: 0.5, size: 0.26, r: 2.2, g: 1.1, b: 0.35, lift: -2 });
      const wall = this.plan.floor(at.x, at.z, 400, 0, 0) > at.y;
      if (!wall && rocket.age < 6 && !(chest && at.distanceTo(chest) < 1.3) && at.y > 1) continue;
      rocket.live = false;
      rocket.mesh.visible = false;
      this.particles.burst(at.x, at.y, at.z, 34, 11, 0.8, 0.26, 2.4, 1.2, 0.5, -6);
      this.particles.burst(at.x, at.y, at.z, 14, 5, 1.1, 1.3, 0.14, 0.34, 0.18, 0);
      events?.boomed(at);
    }
  }

  private fall(ship: Ship, dt: number, events: GlareEvents | null): void {
    ship.velocity.y -= (ship.boss ? 5 : 9) * dt;
    ship.position.addScaledVector(ship.velocity, dt);
    ship.facing += dt * 1.6;
    ship.group.position.copy(ship.position);
    ship.group.rotation.set(Math.min(0.9, -ship.velocity.y * 0.05), ship.facing, Math.sin(ship.facing * 2) * 0.3, 'YXZ');
    ship.lensMaterial.emissiveIntensity = 0.05;
    ship.halo.material.opacity = 0;
    for (let i = 0; i < 4; i += 1) {
      const s = ship.size * 2;
      this.particles.emit({ x: ship.position.x + (Math.random() - 0.5) * s * 2, y: ship.position.y + (Math.random() - 0.5) * s, z: ship.position.z + (Math.random() - 0.5) * s * 2, vx: 0, vy: 3, vz: 0, life: 0.9, size: 0.9 * ship.size, r: 1.5, g: 0.6, b: 0.18 });
    }
    if (ship.position.y > Math.max(1, this.plan.floor(ship.position.x, ship.position.z, ship.position.y + 6, 0, 0)) + ship.size * 1.5) return;
    ship.state = 'away';
    ship.group.visible = false;
    this.particles.burst(ship.position.x, ship.position.y, ship.position.z, 120, 20, 1.5, 0.5, 2.6, 1.3, 0.45, -8);
    events?.crashed(ship);
  }
}
