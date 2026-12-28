// Batman, in this game's own build: a slate-grey suit, black cowl with two
// pointed ears and pale eye slits, a gold belt with a line-reel on the hip, a
// bat emblem on the chest, a cape that trails behind and a ribbed glider wing
// with a scalloped edge that folds into the back. Everything is jointed, so the
// body answers what the player does.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Pieces } from './geo';
import { batOutline, clothTextures, sailTexture } from './textures';

export type Pose = 'ground' | 'air' | 'glide' | 'zip' | 'crank';

export interface HeroState {
  pose: Pose;
  /** Speed along the ground, 0 to 1 of a full run. */
  run: number;
  rising: number;
  /** -1 to 1, leaning into a turn. */
  bank: number;
  /** Nose down is positive, in radians. */
  dive: number;
  dash: number;
  fallen: boolean;
  /** 1 as a flash goes off, falling to 0: the lamp held high. */
  flash: number;
  /** 1 right after a hard landing or a blow, falling to 0. */
  crouch: number;
}

export interface Hero {
  group: THREE.Group;
  /** Drawn in the world, not under the body: it trails behind. */
  scarf: THREE.Mesh;
  /** Where the grapple line leaves the hand, in the world. */
  hand(out: THREE.Vector3): THREE.Vector3;
  wingTip(side: number, out: THREE.Vector3): THREE.Vector3;
  update(dt: number, time: number, state: HeroState): void;
}

/** The suit: slate grey. */
const TEAL = 0x5a606c;
/** Trunks, back plate and legs: darker. */
const DEEP = 0x2c3039;
/** Cowl, gloves and boots: near black. */
const LEATHER = 0x16181e;
const SKIN = 0xd9a27c;
/** The belt and its buckles. */
const BRASS = 0xd6a835;

const SCARF = 9;

export function buildHero(kit: Kit): Hero {
  const cloth = clothTextures(kit, 21);
  const material = new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.7, roughness: 0.74, metalness: 0.05, vertexColors: true });
  const shiny = new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.15, roughness: 0.28, metalness: 0.75, vertexColors: true });
  const lens = new THREE.MeshStandardMaterial({ color: 0xe8f0ff, bumpMap: cloth.bump, bumpScale: 0.05, roughness: 0.1, emissive: 0xd8e6ff, emissiveIntensity: 1.5 });
  const sail = new THREE.MeshStandardMaterial({ map: sailTexture(kit), bumpMap: cloth.bump, bumpScale: 0.6, roughness: 0.58, metalness: 0.1, side: THREE.DoubleSide, emissive: 0x141a2a, emissiveIntensity: 0.5 });
  const solid = (geometry: THREE.BufferGeometry, look: THREE.Material = material): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, look);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  const group = new THREE.Group();
  group.name = 'hero';
  const hips = new THREE.Group();
  hips.position.y = 0.92;
  group.add(hips);

  const torso = new THREE.Group();
  hips.add(torso);
  torso.add(solid(new Pieces()
    .add(new THREE.CapsuleGeometry(0.2, 0.34, 6, 14), TEAL, { y: 0.32, sx: 1.12, sz: 0.82 })
    .add(new THREE.CylinderGeometry(0.21, 0.27, 0.22, 14), TEAL, { y: 0.02, sz: 0.85 })
    .add(new THREE.TorusGeometry(0.215, 0.032, 6, 18), LEATHER, { y: 0.1, rx: Math.PI / 2, sy: 0.85 })
    .add(new THREE.BoxGeometry(0.34, 0.42, 0.16), DEEP, { y: 0.34, z: -0.22 })
    .build()));
  torso.add(solid(new Pieces()
    .add(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 10), BRASS, { x: 0.12, y: 0.34, z: -0.33 })
    .add(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 10), BRASS, { x: -0.12, y: 0.34, z: -0.33 })
    .add(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 16), BRASS, { x: 0.27, y: 0.02, rz: Math.PI / 2 })
    .add(new THREE.SphereGeometry(0.035, 8, 6), BRASS, { y: 0.1, z: 0.21 })
    .build(), shiny));
  // The emblem on the chest, cut from the same outline the signal throws on the clouds.
  const shape = new THREE.Shape();
  batOutline().forEach(([x, y], i) => { if (i === 0) shape.moveTo(x, -y); else shape.lineTo(x, -y); });
  torso.add(solid(new Pieces()
    .add(new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false, curveSegments: 2 }), 0x0c0d10, { y: 0.42, z: 0.172, sx: 0.3, sy: 0.3, sz: 0.4 })
    .build()));

  const head = new THREE.Group();
  head.position.y = 0.72;
  torso.add(head);
  head.add(solid(new Pieces()
    .add(new THREE.SphereGeometry(0.155, 18, 14), SKIN, { y: 0.03, sy: 1.1 })
    .add(new THREE.SphereGeometry(0.172, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), LEATHER, { y: 0.05, z: -0.008, sy: 1.12 })
    .add(new THREE.SphereGeometry(0.15, 14, 10), LEATHER, { y: 0.02, z: -0.03, sy: 1.08 })
    .add(new THREE.ConeGeometry(0.035, 0.15, 8), LEATHER, { x: 0.085, y: 0.24, z: -0.01, rz: -0.12 })
    .add(new THREE.ConeGeometry(0.035, 0.15, 8), LEATHER, { x: -0.085, y: 0.24, z: -0.01, rz: 0.12 })
    .add(new THREE.CylinderGeometry(0.08, 0.1, 0.12, 10), LEATHER, { y: -0.14 })
    .add(new THREE.TorusGeometry(0.15, 0.06, 8, 16), LEATHER, { y: -0.17, rx: Math.PI / 2 })
    .build()));
  for (const side of [-1, 1]) {
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.018, 0.02), lens);
    glass.position.set(side * 0.058, 0.07, 0.165);
    glass.rotation.z = side * -0.22;
    head.add(glass);
  }

  // Limbs: an upper part that swings and a lower part that bends.
  const limb = (parent: THREE.Object3D, x: number, y: number, upper: THREE.BufferGeometry, lower: THREE.BufferGeometry, bend: number): { top: THREE.Group; low: THREE.Group } => {
    const top = new THREE.Group();
    top.position.set(x, y, 0);
    top.add(solid(upper));
    const low = new THREE.Group();
    low.position.y = -bend;
    low.add(solid(lower));
    top.add(low);
    parent.add(top);
    return { top, low };
  };
  const armUpper = () => new Pieces().add(new THREE.CapsuleGeometry(0.07, 0.2, 4, 10), TEAL, { y: -0.13 }).add(new THREE.SphereGeometry(0.09, 10, 8), DEEP, { y: 0 }).build();
  const armLower = () => new Pieces().add(new THREE.CapsuleGeometry(0.058, 0.18, 4, 10), TEAL, { y: -0.12 }).add(new THREE.CylinderGeometry(0.075, 0.065, 0.14, 10), LEATHER, { y: -0.2 }).add(new THREE.SphereGeometry(0.066, 10, 8), LEATHER, { y: -0.3 }).build();
  const legUpper = () => new Pieces().add(new THREE.CapsuleGeometry(0.095, 0.28, 4, 10), DEEP, { y: -0.2 }).build();
  const legLower = () => new Pieces().add(new THREE.CapsuleGeometry(0.075, 0.26, 4, 10), DEEP, { y: -0.16 }).add(new THREE.CylinderGeometry(0.1, 0.088, 0.26, 12), LEATHER, { y: -0.28 }).add(new THREE.BoxGeometry(0.15, 0.09, 0.28), LEATHER, { y: -0.425, z: 0.05 }).build();
  const leftArm = limb(torso, 0.28, 0.52, armUpper(), armLower(), 0.28);
  const rightArm = limb(torso, -0.28, 0.52, armUpper(), armLower(), 0.28);
  const leftLeg = limb(hips, 0.11, -0.02, legUpper(), legLower(), 0.42);
  const rightLeg = limb(hips, -0.11, -0.02, legUpper(), legLower(), 0.42);

  // The glider wing: a straight leading spar, a scalloped bat's edge, and three ribs a side.
  const wings: THREE.Group[] = [];
  const tips: THREE.Object3D[] = [];
  for (const side of [-1, 1]) {
    const wing = new THREE.Group();
    wing.name = 'wing';
    const position: number[] = [];
    const uv: number[] = [];
    const push = (p: [number, number]) => {
      const belly = Math.sin(Math.min(1, p[0] / 2.6) * Math.PI) * 0.16;
      position.push(side * p[0], belly, p[1]);
      uv.push(p[0] / 2.65, (p[1] + 1.2) / 1.8);
    };
    // Rows from the spar to the trailing edge, so the cloth has a curve to it.
    const front = (t: number): [number, number] => [t * 2.5, 0.55 - t * 0.25 - t * t * 0.1];
    // Three scallops between the ribs, deepest near the body.
    const back = (t: number): [number, number] => [t * 2.6, -0.95 + t * 0.55 + Math.abs(Math.sin(t * Math.PI * 3)) * (0.32 - t * 0.12)];
    const steps = 10;
    for (let i = 0; i < steps; i += 1) {
      const a = i / steps;
      const b = (i + 1) / steps;
      for (const p of [front(a), back(a), front(b), front(b), back(a), back(b)]) push(p);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geometry.computeVertexNormals();
    wing.add(solid(geometry, sail));
    const frame = new Pieces();
    frame.add(new THREE.CylinderGeometry(0.022, 0.034, 2.45, 8), LEATHER, { x: side * 1.2, y: 0.06, z: 0.42, rz: Math.PI / 2, ry: side * 0.13 });
    for (const t of [1 / 3, 2 / 3]) {
      const f = front(t);
      const r = back(t);
      const length = f[1] - r[1];
      frame.add(new THREE.CylinderGeometry(0.014, 0.014, length, 6), LEATHER, { x: side * f[0], y: Math.sin(t * Math.PI) * 0.16 + 0.02, z: (f[1] + r[1]) / 2, rx: Math.PI / 2 });
    }
    wing.add(solid(frame.build(), shiny));
    wing.position.set(side * 0.1, 0.5, -0.24);
    torso.add(wing);
    const tip = new THREE.Object3D();
    tip.position.set(side * 2.6, 0, -0.1);
    wing.add(tip);
    wings.push(wing);
    tips.push(tip);
  }

  // The cape trails behind as a ribbon of points that each follow the one before.
  const scarfPosition = new Float32Array(SCARF * 2 * 3);
  const scarfIndex: number[] = [];
  const scarfUv = new Float32Array(SCARF * 2 * 2);
  for (let i = 0; i < SCARF; i += 1) {
    scarfUv[i * 4] = 0; scarfUv[i * 4 + 1] = i * 0.4; scarfUv[i * 4 + 2] = 0.4; scarfUv[i * 4 + 3] = i * 0.4;
    if (i > 0) scarfIndex.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1);
  }
  const scarfGeometry = new THREE.BufferGeometry();
  const scarfAttribute = new THREE.BufferAttribute(scarfPosition, 3).setUsage(THREE.DynamicDrawUsage);
  scarfGeometry.setAttribute('position', scarfAttribute);
  scarfGeometry.setAttribute('uv', new THREE.BufferAttribute(scarfUv, 2));
  scarfGeometry.setIndex(scarfIndex);
  const scarf = new THREE.Mesh(scarfGeometry, new THREE.MeshStandardMaterial({ color: 0x3a4050, map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.5, roughness: 0.62, metalness: 0.08, side: THREE.DoubleSide, emissive: 0x10141e, emissiveIntensity: 0.6 }));
  scarf.frustumCulled = false;
  scarf.castShadow = true;
  const chain: THREE.Vector3[] = Array.from({ length: SCARF }, () => new THREE.Vector3());
  const neck = new THREE.Vector3();
  const pull = new THREE.Vector3();
  const across = new THREE.Vector3();
  let loose = true;

  let open = 0;
  let stride = 0;
  let lean = 0;
  let roll = 0;
  const mix = (from: number, to: number, rate: number): number => from + (to - from) * rate;

  return {
    group,
    scarf,
    hand(out) { return rightArm.low.localToWorld(out.set(0, -0.32, 0)); },
    wingTip(side, out) { return tips[side < 0 ? 0 : 1].getWorldPosition(out); },
    update(dt, time, state) {
      const quick = Math.min(1, dt * 14);
      const soft = Math.min(1, dt * 7);
      const gliding = state.pose === 'glide';
      open = mix(open, gliding ? 1 : 0, Math.min(1, dt * 11));
      stride += dt * (4 + state.run * 9.5);
      const swing = Math.sin(stride) * state.run;
      const lift = Math.cos(stride) * state.run;

      // Leaning: forward in a run, flat out in a glide.
      const wantLean = state.fallen ? 1.35 : gliding ? 1.18 + state.dive * 0.75 : state.pose === 'zip' ? 0.5 : state.pose === 'air' ? 0.16 : state.pose === 'crank' ? 0.42 : state.run * 0.24 + state.dash * 0.5;
      lean = mix(lean, wantLean, soft);
      roll = mix(roll, state.bank, soft);
      hips.rotation.set(lean, 0, 0);
      hips.position.y = state.fallen ? mix(hips.position.y, 0.25, soft) : 0.92 + Math.abs(swing) * 0.05 + (gliding ? 0.25 : 0) + (state.pose === 'ground' && state.run < 0.1 ? Math.sin(time * 2) * 0.012 : 0) - state.crouch * 0.3;
      lens.emissiveIntensity = 1.5 + state.flash * 9;
      group.rotation.z = gliding ? -roll * 0.75 : -roll * 0.12;
      head.rotation.x = mix(head.rotation.x, gliding ? -0.85 : -lean * 0.6, quick);
      torso.rotation.y = mix(torso.rotation.y, state.pose === 'ground' ? swing * 0.16 : 0, quick);

      const set = (limbs: { top: THREE.Group; low: THREE.Group }, x: number, z: number, bend: number) => {
        limbs.top.rotation.x = mix(limbs.top.rotation.x, x, quick);
        limbs.top.rotation.z = mix(limbs.top.rotation.z, z, quick);
        limbs.low.rotation.x = mix(limbs.low.rotation.x, bend, quick);
      };
      if (state.flash > 0.15 && !gliding) {
        set(rightArm, -3.0, -0.15, -0.05);
        set(leftArm, 0.6, 0.6, -0.5);
        set(leftLeg, -0.35, 0.16, 0.3);
        set(rightLeg, 0.3, -0.16, 0.2);
      } else if (gliding) {
        set(leftArm, -2.5, 0.75, -0.25);
        set(rightArm, -2.5, -0.75, -0.25);
        set(leftLeg, 0.12 + Math.sin(time * 3) * 0.05, 0.05, 0.15);
        set(rightLeg, 0.05 - Math.sin(time * 3) * 0.05, -0.05, 0.2);
      } else if (state.pose === 'zip') {
        set(rightArm, -2.9, -0.1, -0.05);
        set(leftArm, 0.5, 0.35, -0.7);
        set(leftLeg, -0.9, 0.05, 1.5);
        set(rightLeg, 0.35, -0.05, 0.6);
      } else if (state.pose === 'crank') {
        const turn = time * 7;
        set(rightArm, -1.35 + Math.sin(turn) * 0.45, 0.15, -0.5 + Math.cos(turn) * 0.4);
        set(leftArm, -1.35 + Math.sin(turn) * 0.45, -0.15, -0.5 + Math.cos(turn) * 0.4);
        set(leftLeg, -0.75, 0.12, 0.6);
        set(rightLeg, 0.1, -0.12, 0.35);
      } else if (state.pose === 'air') {
        const up = state.rising > 0 ? 1 : 0;
        set(leftArm, up ? -1.2 : -0.5, 0.75, -0.6);
        set(rightArm, up ? 0.4 : -0.5, -0.75, -0.6);
        set(leftLeg, up ? -0.95 : -0.35, 0.05, up ? 1.25 : 0.55);
        set(rightLeg, up ? 0.25 : 0.1, -0.05, 0.55);
      } else {
        const idle = 1 - state.run;
        set(leftArm, -swing * 1.05 + idle * Math.sin(time * 2) * 0.04, 0.12, -0.35 - state.run * 0.85);
        set(rightArm, swing * 1.05 - idle * Math.sin(time * 2) * 0.04, -0.12, -0.35 - state.run * 0.85);
        set(leftLeg, swing * 1.0 - lean * 0.6, 0.03, 0.08 + Math.max(0, -lift) * 1.35);
        set(rightLeg, -swing * 1.0 - lean * 0.6, -0.03, 0.08 + Math.max(0, lift) * 1.35);
      }

      // The wing swings out from the pack, and shivers in the wind.
      wings.forEach((wing, i) => {
        const side = i === 0 ? -1 : 1;
        const flutter = kit.reducedMotion ? 0 : Math.sin(time * 17 + i) * 0.018 * open;
        wing.scale.set(0.09 + open * 0.91, 0.5 + open * 0.5, 0.34 + open * 0.66);
        // Laid flat along the back when open; tucked against the pack when folded.
        wing.rotation.set(mix(-1.35, -1.42, open), 0, side * (flutter + open * 0.13));
      });

      // Cape.
      group.updateWorldMatrix(true, true);
      head.localToWorld(neck.set(0, -0.2, -0.16));
      if (loose || neck.distanceToSquared(chain[0]) > 60) { for (const point of chain) point.copy(neck); loose = false; }
      chain[0].copy(neck);
      for (let i = 1; i < SCARF; i += 1) {
        const point = chain[i];
        point.y -= dt * 1.6;
        point.x += Math.sin(time * 5 + i * 0.8) * dt * 0.35;
        point.z += Math.cos(time * 4.1 + i * 0.9) * dt * 0.25;
        pull.copy(point).sub(chain[i - 1]);
        const length = pull.length();
        if (length > 0.15) point.copy(chain[i - 1]).addScaledVector(pull, 0.15 / length);
      }
      for (let i = 0; i < SCARF; i += 1) {
        pull.copy(chain[Math.min(SCARF - 1, i + 1)]).sub(chain[Math.max(0, i - 1)]);
        across.set(pull.z, 0, -pull.x);
        if (across.lengthSq() < 0.0001) across.set(1, 0, 0);
        across.normalize().multiplyScalar(0.2 + i * 0.018);
        const p = chain[i];
        scarfPosition[i * 6] = p.x - across.x; scarfPosition[i * 6 + 1] = p.y; scarfPosition[i * 6 + 2] = p.z - across.z;
        scarfPosition[i * 6 + 3] = p.x + across.x; scarfPosition[i * 6 + 4] = p.y + 0.02; scarfPosition[i * 6 + 5] = p.z + across.z;
      }
      scarfAttribute.needsUpdate = true;
      scarfGeometry.computeVertexNormals();
    },
  };
}
