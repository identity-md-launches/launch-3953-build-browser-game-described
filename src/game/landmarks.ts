// One thing for each district that can be seen from every roof and sleeps until
// its power is back: the great wheel at Dockside, the three stacks of the
// Copperworks, and the clock on Crown Hill.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Pieces } from './geo';
import { lotZ } from './layout';
import { mistTexture } from './textures';

export interface Site { x: number; z: number; clear: number }

const WHEEL: Site = { x: -190, z: lotZ(3.9), clear: 48 };
const STACKS: Site = { x: 198, z: lotZ(6.6), clear: 48 };
const CLOCK: Site = { x: -192, z: lotZ(10.6), clear: 34 };
export const SITES: Site[] = [WHEEL, STACKS, CLOCK];

const RADIUS = 27;
const HUB = 42;
const CARS = 14;
const PUFFS = 27;

export interface Landmarks { update(dt: number, time: number, lit: number[], camera: THREE.Camera): void }

/** The clock's face, painted: a ring, twelve strokes and a small sun. */
function dialTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 512);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#efe3c4';
    ctx.fillRect(0, 0, 512, 512);
    const age = ctx.createRadialGradient(256, 256, 60, 256, 256, 256);
    age.addColorStop(0, 'rgba(255, 246, 214, 0.9)');
    age.addColorStop(1, 'rgba(176, 128, 66, 0.75)');
    ctx.fillStyle = age;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#2a2230';
    ctx.lineWidth = 16;
    ctx.beginPath(); ctx.arc(256, 256, 236, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(256, 256, 168, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 60; i += 1) {
      const a = (i / 60) * Math.PI * 2;
      const long = i % 5 === 0;
      ctx.lineWidth = i % 15 === 0 ? 20 : long ? 12 : 3;
      ctx.beginPath(); ctx.moveTo(256 + Math.cos(a) * (long ? 178 : 208), 256 + Math.sin(a) * (long ? 178 : 208)); ctx.lineTo(256 + Math.cos(a) * 222, 256 + Math.sin(a) * 222); ctx.stroke();
    }
    ctx.fillStyle = '#b8743a';
    ctx.beginPath(); ctx.arc(256, 256, 34, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 12; i += 1) { ctx.save(); ctx.translate(256, 256); ctx.rotate((i / 12) * Math.PI * 2); ctx.beginPath(); ctx.moveTo(-9, -44); ctx.lineTo(0, -78); ctx.lineTo(9, -44); ctx.fill(); ctx.restore(); }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export interface LandmarkParts {
  solid: THREE.MeshStandardMaterial;
  /** Bulbs and beacons that wait for a district's power. */
  bulbs: THREE.MeshStandardMaterial[];
  /** The clock's dial, waiting for Crown Hill. */
  wait(material: THREE.MeshStandardMaterial, district: number): THREE.MeshStandardMaterial;
}

export function buildLandmarks(kit: Kit, scene: THREE.Scene, parts: LandmarkParts): Landmarks {
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    parent.add(mesh);
    return mesh;
  };

  // ---- the wheel -----------------------------------------------------------
  const pier = new THREE.Group();
  pier.position.set(WHEEL.x, 0, WHEEL.z);
  // Turned to face the roofs the player comes from.
  pier.rotation.y = 0.7;
  scene.add(pier);
  const stand = new Pieces();
  stand.box(0x59483f, 0, 0, 0, 62, 9, 26, 3).box(0x8d3f3c, 0, 9, 0, 63, 0.8, 27, 3);
  for (let i = -5; i <= 5; i += 1) stand.box(i % 2 === 0 ? 0xe8dcc0 : 0xa8483f, i * 5.4, 9.8, 11, 5.2, 3.2, 4, 2);
  for (const side of [-1, 1]) for (const lean of [-1, 1]) stand.add(new THREE.CylinderGeometry(0.55, 0.9, 37, 8), 0x6d7a84, { x: lean * 8, y: 26, z: side * 4.2, rz: lean * 0.45 });
  for (const side of [-1, 1]) stand.box(0x6d7a84, 0, 24, side * 4.2, 16, 0.8, 0.8, 2);
  stand.add(new THREE.CylinderGeometry(1.7, 1.7, 11, 18), 0xd0a050, { y: HUB, rx: Math.PI / 2 });
  add(stand.build(), parts.solid, pier);
  const wheel = new THREE.Group();
  wheel.position.y = HUB;
  pier.add(wheel);
  const rim = new Pieces();
  const lights = new Pieces();
  for (const side of [-1, 1]) {
    rim.add(new THREE.TorusGeometry(RADIUS, 0.42, 6, 72), 0xd8dde0, { z: side * 2.3 });
    rim.add(new THREE.TorusGeometry(RADIUS * 0.62, 0.22, 6, 56), 0xa8b2ba, { z: side * 2.3 });
  }
  for (let i = 0; i < CARS; i += 1) {
    const a = (i / CARS) * Math.PI * 2;
    for (const side of [-1, 1]) rim.add(new THREE.CylinderGeometry(0.16, 0.2, RADIUS, 6), 0xc8cdd0, { x: Math.cos(a) * RADIUS * 0.5, y: Math.sin(a) * RADIUS * 0.5, z: side * 2.3, rz: a - Math.PI / 2 });
    rim.add(new THREE.CylinderGeometry(0.14, 0.14, 4.6, 6), 0xc8cdd0, { x: Math.cos(a) * RADIUS, y: Math.sin(a) * RADIUS, rx: Math.PI / 2 });
    for (let k = 0; k < 5; k += 1) {
      const b = a + (k / 5) * ((Math.PI * 2) / CARS);
      lights.add(new THREE.OctahedronGeometry(0.62), 0xffcf87, { x: Math.cos(b) * (RADIUS + 0.4), y: Math.sin(b) * (RADIUS + 0.4), z: 2.8 });
      if (k > 0) lights.add(new THREE.OctahedronGeometry(0.42), 0xffcf87, { x: Math.cos(a) * RADIUS * (k / 5), y: Math.sin(a) * RADIUS * (k / 5), z: 2.7 });
    }
  }
  add(rim.build(), parts.solid, wheel);
  add(lights.build(), parts.bulbs[0], wheel);
  const gondola = new Pieces()
    .add(new THREE.CylinderGeometry(1.5, 1.1, 1.7, 10), 0xffffff, { y: -2.6 })
    .add(new THREE.ConeGeometry(1.8, 1, 10), 0xe8dcc0, { y: -0.6 })
    .add(new THREE.CylinderGeometry(0.1, 0.1, 1.6, 5), 0x6d7a84, { x: 1.1, y: -1.5 })
    .add(new THREE.CylinderGeometry(0.1, 0.1, 1.6, 5), 0x6d7a84, { x: -1.1, y: -1.5 }).build();
  const cars = new THREE.InstancedMesh(gondola, parts.solid, CARS);
  const paint = new THREE.Color();
  const tints = [0xc7443c, 0x2f8c88, 0xe0a03c, 0x7c4f86];
  for (let i = 0; i < CARS; i += 1) cars.setColorAt(i, paint.setHex(tints[i % tints.length]));
  cars.frustumCulled = false;
  pier.add(cars);

  // ---- the stacks ----------------------------------------------------------
  const works = new Pieces();
  works.box(0x84604f, STACKS.x, 0, STACKS.z, 40, 17, 74, 3);
  for (let i = 0; i < 6; i += 1) works.add(new THREE.CylinderGeometry(5.6, 5.6, 40, 12, 1, false, 0, Math.PI), 0x3f4b57, { x: STACKS.x, y: 17, z: STACKS.z - 30 + i * 12, rz: Math.PI / 2, rx: 0, sx: 0.7 });
  const beacons = new Pieces();
  const mouths: THREE.Vector3[] = [];
  [82, 97, 88].forEach((height, i) => {
    const z = STACKS.z + (i - 1) * 23;
    const x = STACKS.x + 10;
    works.add(new THREE.CylinderGeometry(3.1, 4.8, height, 20), 0xa8604a, { x, y: height / 2, z });
    for (const at of [0.62, 0.8, 0.97]) works.add(new THREE.CylinderGeometry(4.2 - at * 0.75, 4.35 - at * 0.75, 2.6, 20), at > 0.9 ? 0x2c323a : 0xe2d6bd, { x, y: height * at, z });
    for (let k = 0; k < 6; k += 1) { const a = (k / 6) * Math.PI * 2; beacons.add(new THREE.OctahedronGeometry(0.75), 0xff6a4a, { x: x + Math.cos(a) * 3.8, y: height * 0.97 + 1.6, z: z + Math.sin(a) * 3.8 }); }
    mouths.push(new THREE.Vector3(x, height + 1, z));
  });
  add(works.build(), parts.solid, scene);
  add(beacons.build(), parts.bulbs[1], scene);
  const puffMaterial = new THREE.MeshBasicMaterial({ map: mistTexture(kit, 51), color: 0xffffff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const puffs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), puffMaterial, PUFFS);
  puffs.frustumCulled = false;
  puffs.renderOrder = 1;
  scene.add(puffs);

  // ---- the clock -----------------------------------------------------------
  const tower = new Pieces();
  const { x: cx, z: cz } = CLOCK;
  tower.box(0xb9ab90, cx, 0, cz, 25, 78, 25, 5);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    tower.box(0xd8ccb0, cx + sx * 11.6, 0, cz + sz * 11.6, 3.4, 106, 3.4, 4);
    tower.add(new THREE.ConeGeometry(2.8, 9, 8), 0x3f5a60, { x: cx + sx * 11.6, y: 110, z: cz + sz * 11.6 });
  }
  for (let i = 0; i < 5; i += 1) for (const side of [-1, 1]) { tower.box(0x4f473c, cx + (i - 2) * 4, 12, cz + side * 12.5, 1.4, 58, 0.3, 3); tower.box(0x4f473c, cx + side * 12.5, 12, cz + (i - 2) * 4, 0.3, 58, 1.4, 3); }
  tower.box(0xd8ccb0, cx, 78, cz, 28, 2, 28, 4).box(0xc4b698, cx, 80, cz, 22.6, 22, 22.6, 4).box(0xd8ccb0, cx, 102, cz, 27, 2, 27, 4);
  tower.add(new THREE.ConeGeometry(17.5, 25, 4, 1), 0x3f5a60, { x: cx, y: 116.5, z: cz, ry: Math.PI / 4 });
  tower.add(new THREE.SphereGeometry(1.5, 12, 8), 0xe2b75a, { x: cx, y: 130, z: cz });
  tower.add(new THREE.CylinderGeometry(0.12, 0.3, 11, 6), 0xe2b75a, { x: cx, y: 136, z: cz });
  add(tower.build(), parts.solid, scene);
  const dial = dialTexture(kit);
  const face = parts.wait(new THREE.MeshStandardMaterial({ color: 0xb8ae98, map: dial, bumpMap: parts.solid.bumpMap, bumpScale: 0.2, roughness: 0.5, emissive: 0xffe2ae, emissiveMap: dial, emissiveIntensity: 1.55 }), 2);
  const handGeometry = (length: number, width: number) => new Pieces().add(new THREE.BoxGeometry(width, length, 0.4), 0x241d28, { y: length * 0.38 }).build();
  const hour = handGeometry(5.4, 0.95);
  const minute = handGeometry(8.6, 0.6);
  const hands: Array<{ hour: THREE.Mesh; minute: THREE.Mesh }> = [];
  for (let i = 0; i < 4; i += 1) {
    const side = new THREE.Group();
    side.position.set(cx + Math.sin((i * Math.PI) / 2) * 11.5, 91, cz + Math.cos((i * Math.PI) / 2) * 11.5);
    side.rotation.y = (i * Math.PI) / 2;
    add(new THREE.CircleGeometry(9.2, 40), face, side);
    const pair = { hour: add(hour, parts.solid, side), minute: add(minute, parts.solid, side) };
    pair.hour.position.z = 0.4;
    pair.minute.position.z = 0.7;
    hands.push(pair);
    scene.add(side);
  }

  const matrix = new THREE.Matrix4();
  const at = new THREE.Vector3();
  const still = new THREE.Quaternion();
  const size = new THREE.Vector3(1, 1, 1);
  let turn = 0;
  let pace = 0;
  let dialTime = 0;
  let rate = 0;
  return {
    update(dt, time, lit, camera) {
      // The wheel starts slowly, as a heavy thing would.
      pace += ((lit[0] > 0.6 ? 0.16 : 0) - pace) * Math.min(1, dt * 0.35);
      turn += pace * dt;
      wheel.rotation.z = turn;
      for (let i = 0; i < CARS; i += 1) {
        const a = (i / CARS) * Math.PI * 2 + turn;
        still.setFromAxisAngle(at.set(0, 0, 1), Math.sin(time * 1.1 + i * 1.7) * (0.03 + pace * 0.4));
        cars.setMatrixAt(i, matrix.compose(at.set(Math.cos(a) * RADIUS, HUB + Math.sin(a) * RADIUS, 0), still, size.setScalar(1)));
      }
      cars.instanceMatrix.needsUpdate = true;

      // Smoke, once the furnaces are drawing.
      const smoke = Math.max(0, lit[1] - 0.35) / 0.65;
      puffs.visible = smoke > 0.01;
      if (puffs.visible) {
        for (let i = 0; i < PUFFS; i += 1) {
          const mouth = mouths[i % 3];
          const t = (time * 0.05 + i / PUFFS + (i % 3) * 0.11) % 1;
          const wide = 9 + t * 46;
          matrix.compose(at.set(mouth.x + t * t * 70 + Math.sin(i * 2.4) * 3 * t, mouth.y + 4 + t * 62, mouth.z + t * 26), camera.quaternion, size.set(wide, wide, 1));
          puffs.setMatrixAt(i, matrix);
          const pale = Math.min(1, t * 6) * (1 - t) * smoke * 0.55;
          puffs.setColorAt(i, paint.setRGB(pale * 0.72, pale * 0.56, pale * 0.48));
        }
        puffs.instanceMatrix.needsUpdate = true;
        if (puffs.instanceColor) puffs.instanceColor.needsUpdate = true;
      }

      // The clock stopped with the lights, and hurries to catch up when they return.
      rate += ((lit[2] > 0.5 ? 1 : 0) - rate) * Math.min(1, dt * 0.6);
      dialTime += dt * rate * 0.35;
      for (const pair of hands) { pair.minute.rotation.z = -2.2 - dialTime; pair.hour.rotation.z = 0.9 - dialTime / 12; }
    },
  };
}
