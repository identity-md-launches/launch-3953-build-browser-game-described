// What lives in the city besides the crew: pigeons that sit out the rain and go
// up when somebody lands beside them, washing on the roof lines, and the cars,
// which stand where the blackout caught them until their street is lit.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Pieces } from './geo';
import { COLS, PITCH, ROWS, districtOfRow, lotX, lotZ, resolve, type Plan } from './layout';
import { clothTextures, glowTexture, makeRng, metalTextures } from './textures';

const FLOCK = 7;
/** Birds further off than this are not drawn. */
const BIRD_REACH = 75;

interface Bird { home: THREE.Vector3; facing: number; phase: number; away: THREE.Vector3; pace: number }
interface Flock { at: THREE.Vector3; birds: Bird[]; up: number }
interface Car { along: boolean; line: number; from: number; to: number; place: number; pace: number; way: number; district: number; on: number }

export interface Life {
  reset(): void;
  /** Everything near a loud place takes wing. */
  startle(at: THREE.Vector3, reach: number): void;
  update(dt: number, time: number, player: THREE.Vector3, lit: number[], fluttered: ((at: THREE.Vector3) => void) | null): void;
}

export function buildLife(kit: Kit, scene: THREE.Scene, plan: Plan): Life {
  const rand = makeRng(77);
  const cloth = clothTextures(kit, 88);
  const metal = metalTextures(kit, 89);
  const clock = { value: 0 };
  const matrix = new THREE.Matrix4();
  const at = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');
  const size = new THREE.Vector3(1, 1, 1);
  const paint = new THREE.Color();

  // ---- pigeons -------------------------------------------------------------
  const roofs = plan.towers.filter((tower) => tower.kind === 'plain' || tower.kind === 'vent' || tower.kind === 'start');
  const flocks: Flock[] = [];
  const wantedFlocks = kit.quality === 'low' ? 7 : 16;
  for (let n = 0; n < wantedFlocks; n += 1) {
    const tower = n === 0 ? plan.start : roofs[Math.floor(((n + rand() * 0.8) / wantedFlocks) * roofs.length) % roofs.length];
    const corner = rand() * Math.PI * 2;
    const middle = new THREE.Vector3((tower.x0 + tower.x1) / 2 + Math.cos(corner) * 6.5, tower.top, (tower.z0 + tower.z1) / 2 + Math.sin(corner) * 6.5);
    const birds: Bird[] = [];
    for (let i = 0; i < FLOCK; i += 1) {
      const home = new THREE.Vector3(middle.x + (rand() - 0.5) * 4.6, tower.top, middle.z + (rand() - 0.5) * 4.6);
      resolve(plan, home, 0.4, 0.4, 0);
      home.y = tower.top;
      birds.push({ home, facing: rand() * Math.PI * 2, phase: rand() * 9, away: new THREE.Vector3(), pace: 0.85 + rand() * 0.4 });
    }
    flocks.push({ at: middle, birds, up: 0 });
  }
  const torso = new Pieces()
    .add(new THREE.SphereGeometry(0.1, 10, 8), 0xb9c4d4, { y: 0.15, sz: 1.75 })
    .add(new THREE.SphereGeometry(0.058, 8, 6), 0x4f6470, { y: 0.27, z: 0.15 })
    .add(new THREE.ConeGeometry(0.018, 0.06, 5), 0xe0a860, { y: 0.265, z: 0.22, rx: Math.PI / 2 })
    .add(new THREE.BoxGeometry(0.1, 0.02, 0.18), 0x5c6676, { y: 0.15, z: -0.22 })
    .add(new THREE.CylinderGeometry(0.01, 0.01, 0.09, 4), 0xd07a60, { x: 0.035, y: 0.045 })
    .add(new THREE.CylinderGeometry(0.01, 0.01, 0.09, 4), 0xd07a60, { x: -0.035, y: 0.045 }).build();
  const solid = torso.getAttribute('position').count;
  const wingPieces = new Pieces();
  for (const side of [-1, 1]) wingPieces.add(new THREE.BoxGeometry(0.42, 0.012, 0.2, 2, 1, 1), 0xd4dde8, { x: side * 0.29, y: 0.2, z: -0.02 }).add(new THREE.BoxGeometry(0.16, 0.014, 0.13), 0x434d5c, { x: side * 0.5, y: 0.2, z: -0.05 });
  const wings = wingPieces.build();
  const birdGeometry = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'color']) {
    const joined = new Float32Array((solid + wings.getAttribute('position').count) * 3);
    joined.set(torso.getAttribute(name).array, 0);
    joined.set(wings.getAttribute(name).array, solid * 3);
    birdGeometry.setAttribute(name, new THREE.BufferAttribute(joined, 3));
  }
  const total = birdGeometry.getAttribute('position').count;
  const uv = new Float32Array(total * 2);
  const wing = new Float32Array(total);
  for (let i = 0; i < total; i += 1) { uv[i * 2] = birdGeometry.getAttribute('position').getX(i) * 2; uv[i * 2 + 1] = birdGeometry.getAttribute('position').getZ(i) * 2; wing[i] = i >= solid ? 1 : 0; }
  birdGeometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  birdGeometry.setAttribute('aWing', new THREE.BufferAttribute(wing, 1));
  const beats = new THREE.InstancedBufferAttribute(new Float32Array(flocks.length * FLOCK * 2), 2).setUsage(THREE.DynamicDrawUsage);
  birdGeometry.setAttribute('aBeat', beats);
  const birdMaterial = new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.3, roughness: 0.62, vertexColors: true });
  birdMaterial.onBeforeCompile = (shader) => {
    // aBeat: how far the wings are open, and the angle they are held at.
    shader.vertexShader = `attribute float aWing;\nattribute vec2 aBeat;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
  if (aWing > 0.5) {
    float side = sign(position.x);
    float out0 = abs(position.x) - 0.08;
    transformed.x = side * (0.08 + out0 * mix(0.06, cos(aBeat.y), aBeat.x));
    transformed.y += out0 * sin(aBeat.y) * aBeat.x - (1.0 - aBeat.x) * 0.02;
    transformed.z -= out0 * (1.0 - aBeat.x) * 0.45;
  }`,
    );
  };
  birdMaterial.customProgramCacheKey = () => 'pigeon';
  const pigeons = new THREE.InstancedMesh(birdGeometry, birdMaterial, flocks.length * FLOCK);
  pigeons.frustumCulled = false;
  pigeons.receiveShadow = true;
  scene.add(pigeons);

  // ---- washing on the roofs ------------------------------------------------
  const linen = new Pieces();
  const posts = new Pieces();
  const shades = [0xe8dfca, 0x3f8f8c, 0xd8694a, 0xe8dfca, 0xe0a848, 0x8a6a94, 0xc8d4d8];
  for (const tower of roofs) {
    if (tower.kind !== 'plain' || tower.seed % 3 !== 0 || tower.fuse >= 0) continue;
    const z = tower.z0 + (tower.z1 - tower.z0) * (0.3 + (tower.seed % 5) * 0.08);
    const x0 = tower.x0 + 1.4;
    const span = 8.5;
    for (const x of [x0, x0 + span]) posts.box(0x59483f, x, tower.top, z, 0.13, 2.7, 0.13, 1).box(0x59483f, x, tower.top + 2.5, z, 0.12, 0.1, 1.5, 1);
    for (const side of [-0.6, 0.6]) {
      posts.add(new THREE.CylinderGeometry(0.018, 0.018, span, 4), 0xd8cfb8, { x: x0 + span / 2, y: tower.top + 2.6, z: z + side, rz: Math.PI / 2 });
      let x = x0 + 0.5;
      for (let i = 0; x < x0 + span - 1.4; i += 1) {
        const wide = 0.7 + ((tower.seed >> (i % 8)) % 4) * 0.22;
        const tall = 0.9 + ((tower.seed >> (i % 6)) % 3) * 0.35;
        linen.add(new THREE.PlaneGeometry(wide, tall, 3, 5), shades[(tower.seed + i * 3 + (side > 0 ? 2 : 0)) % shades.length], { x: x + wide / 2, y: tower.top + 2.6 - tall / 2, z: z + side });
        x += wide + 0.22;
      }
    }
  }
  const postMesh = new THREE.Mesh(posts.build(), new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.6, roughness: 0.8, vertexColors: true }));
  postMesh.castShadow = true;
  const linenMaterial = new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.6, roughness: 0.86, side: THREE.DoubleSide, vertexColors: true });
  linenMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = clock;
    shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
  float hang = 1.0 - uv.y;
  float gust = sin(uTime * 1.3 + position.x * 0.35 + position.z * 0.2) * 0.5 + 0.7;
  transformed.z += hang * (0.34 * gust + sin(uTime * 5.2 + position.x * 2.6) * 0.1);
  transformed.y += hang * hang * 0.1 * gust;`,
    );
  };
  linenMaterial.customProgramCacheKey = () => 'linen';
  const linenMesh = new THREE.Mesh(linen.build(), linenMaterial);
  linenMesh.castShadow = true;
  linenMesh.receiveShadow = true;
  scene.add(postMesh, linenMesh);

  // ---- cars ----------------------------------------------------------------
  const cars: Car[] = [];
  const amount = kit.quality === 'low' ? 26 : 72;
  const half = (COLS / 2) * PITCH + 30;
  for (let i = 0; i < amount; i += 1) {
    const along = i % 3 !== 0;
    const way = rand() < 0.5 ? -1 : 1;
    const row = Math.floor(((i + rand()) / amount) * (ROWS - 1));
    const district = districtOfRow(row);
    const rows = Array.from({ length: ROWS }, (_unused, r) => r).filter((r) => districtOfRow(r) === district);
    const from = along ? -half : lotZ(rows[rows.length - 1]) - PITCH / 2 + 4;
    const to = along ? half : lotZ(rows[0]) + PITCH / 2 - 4;
    const line = along ? lotZ(row) - PITCH / 2 + way * 2.6 : lotX(Math.floor(rand() * (COLS - 1))) + PITCH / 2 - way * 2.6;
    cars.push({ along, line, from, to, place: from + rand() * (to - from), pace: 8 + rand() * 6, way, district, on: 0 });
  }
  const carGeometry = new Pieces()
    .box(0xffffff, 0, 0.45, 0, 1.9, 0.62, 4.5, 2)
    .box(0xe6e6e6, 0, 1.05, -0.25, 1.6, 0.58, 2.2, 2)
    .add(new THREE.CylinderGeometry(0.95, 0.95, 1.5, 12, 1, false, 0, Math.PI), 0xf4f4f4, { y: 0.95, z: 1.35, rx: -Math.PI / 2, rz: 0, sy: 1, sx: 0.9, sz: 0.35 })
    .box(0x1a2028, 0, 1.12, -0.25, 1.64, 0.36, 2.24, 2)
    .box(0x2a2c32, 0, 0.35, 2.3, 1.9, 0.24, 0.2, 2).box(0x2a2c32, 0, 0.35, -2.3, 1.9, 0.24, 0.2, 2);
  for (const x of [-0.86, 0.86]) for (const z of [-1.45, 1.45]) carGeometry.add(new THREE.CylinderGeometry(0.4, 0.4, 0.26, 12), 0x15161a, { x, y: 0.4, z, rz: Math.PI / 2 });
  const bodies = new THREE.InstancedMesh(carGeometry.build(), new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.1, roughness: 0.3, metalness: 0.55, vertexColors: true }), amount);
  const enamel = [0x8c2f30, 0x1f4a5c, 0x3a3f48, 0xc4a25a, 0x2f5a48, 0x6a5a78, 0xb8bcc0];
  for (let i = 0; i < amount; i += 1) bodies.setColorAt(i, paint.setHex(enamel[i % enamel.length]));
  // Two lights a car: the pool in front and the red behind.
  const lamps = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glowTexture(kit), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), amount * 2);
  for (const mesh of [bodies, lamps]) { mesh.frustumCulled = false; scene.add(mesh); }
  lamps.renderOrder = 1;

  const life: Life = {
    reset() {
      for (const flock of flocks) flock.up = 0;
      for (const car of cars) car.on = 0;
    },
    startle(from, reach) {
      for (const flock of flocks) if (flock.up <= 0 && flock.at.distanceTo(from) < reach) lift(flock, from);
    },
    update(dt, time, player, lit, fluttered) {
      clock.value = time;
      let index = 0;
      for (const flock of flocks) {
        const near = flock.at.distanceTo(player);
        if (flock.up <= 0 && near < 7.5 && fluttered) { lift(flock, player); fluttered(flock.at); }
        if (flock.up > 0) { flock.up += dt; if (flock.up > 11 && near > 45) flock.up = 0; }
        if (near > BIRD_REACH) continue;
        for (const bird of flock.birds) {
          const t = flock.up;
          if (t > 0) {
            // Up and out, then round in a widening ring until nobody is near.
            const rise = Math.min(1, t * 0.5);
            const round = t * 0.9 * bird.pace + bird.phase;
            const wide = 7 + t * 2.4;
            const out = Math.min(1, t * 0.7);
            at.set(
              bird.home.x + bird.away.x * out * 9 + Math.sin(round) * wide * rise * 0.7,
              bird.home.y + Math.min(26, t * 5.5 * bird.pace) + Math.sin(time * 2 + bird.phase) * 0.5,
              bird.home.z + bird.away.z * out * 9 + Math.cos(round) * wide * rise * 0.7,
            );
            euler.set(-0.25 + rise * 0.15, round + Math.PI / 2, -0.3 * rise);
            size.setScalar(t > 9 ? Math.max(0.001, 1 - (t - 9) * 0.5) * 1.25 : 1.25);
            beats.setXY(index, Math.min(1, t * 6), Math.sin(time * 21 * bird.pace + bird.phase) * 0.95);
          } else {
            const step = Math.sin(time * 0.7 + bird.phase * 3);
            const peck = Math.max(0, Math.sin(time * 5 + bird.phase * 2)) * (step > 0.35 ? 0.7 : 0);
            at.set(bird.home.x + Math.sin(time * 0.23 + bird.phase) * 0.35, bird.home.y, bird.home.z + Math.cos(time * 0.19 + bird.phase) * 0.35);
            euler.set(peck, bird.facing + Math.sin(time * 0.4 + bird.phase) * 0.9, 0);
            size.setScalar(1.25);
            beats.setXY(index, 0, 0);
          }
          pigeons.setMatrixAt(index, matrix.compose(at, turn.setFromEuler(euler), size));
          index += 1;
        }
      }
      pigeons.count = index;
      beats.needsUpdate = true;
      pigeons.instanceMatrix.needsUpdate = true;

      cars.forEach((car, i) => {
        const powered = lit[car.district] > 0.25 ? 1 : 0;
        car.on += (powered - car.on) * Math.min(1, dt * 0.8);
        car.place += car.way * car.pace * car.on * dt;
        if (car.place > car.to) car.place = car.from; else if (car.place < car.from) car.place = car.to;
        const heading = car.along ? (car.way > 0 ? Math.PI / 2 : -Math.PI / 2) : car.way > 0 ? 0 : Math.PI;
        // They come and go in the mist at the ends of a street, not all at once.
        const ends = Math.min(1, Math.min(car.place - car.from, car.to - car.place) / 6);
        const x = car.along ? car.place : car.line;
        const z = car.along ? car.line : car.place;
        turn.setFromEuler(euler.set(0, heading, 0));
        bodies.setMatrixAt(i, matrix.compose(at.set(x, 0, z), turn, size.setScalar(Math.max(0.001, ends))));
        const sin = Math.sin(heading);
        const cos = Math.cos(heading);
        lamps.setMatrixAt(i * 2, matrix.compose(at.set(x + sin * 6.4, 0.25, z + cos * 6.4), turn, size.set(5.4, 1, 9.5)));
        lamps.setMatrixAt(i * 2 + 1, matrix.compose(at.set(x - sin * 2.9, 0.8, z - cos * 2.9), turn, size.set(3.2, 1, 3.4)));
        // In the dark a few still blink for help.
        const hazard = car.on < 0.5 && i % 4 === 0 && (kit.reducedMotion || Math.sin(time * 5 + i) > 0) ? 0.5 : 0;
        lamps.setColorAt(i * 2, paint.setRGB(1.5 * car.on * ends, 1.25 * car.on * ends, 0.8 * car.on * ends));
        lamps.setColorAt(i * 2 + 1, paint.setRGB((1.6 * car.on + hazard) * ends, (0.12 * car.on + hazard * 0.45) * ends, 0.06 * car.on * ends));
      });
      size.setScalar(1);
      bodies.instanceMatrix.needsUpdate = true;
      lamps.instanceMatrix.needsUpdate = true;
      if (lamps.instanceColor) lamps.instanceColor.needsUpdate = true;
    },
  };
  const lift = (flock: Flock, from: THREE.Vector3) => {
    flock.up = 0.001;
    for (const bird of flock.birds) {
      bird.away.set(bird.home.x - from.x, 0, bird.home.z - from.z);
      if (bird.away.lengthSq() < 0.01) bird.away.set(1, 0, 0);
      bird.away.normalize();
    }
  };
  return life;
}
