// The city that stands on the plan: walls, roofs, clutter, signs and streets,
// joined into a few meshes for each district, and the wave of light that runs
// out from a generator when its district comes back.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Pieces } from './geo';
import { SITES, buildLandmarks } from './landmarks';
import { COLS, DISTRICTS, PITCH, ROWS, districtOfRow, lotZ, type Plan, type Tower } from './layout';
import { SIGN_COUNT, facadeTextures, makeRng, metalTextures, roofTextures, signTexture, streetTextures, waterTextures } from './textures';

interface Power { uGen: { value: THREE.Vector2 }; uWave: { value: number }; uTime: { value: number } }

export interface City {
  /** 0 to 1 for each district: how much of it is lit. */
  readonly lit: number[];
  power(district: number): void;
  reset(): void;
  update(dt: number, time: number, camera: THREE.Camera): void;
}

const WAVE_SPEED = 62;
const WAVE_END = 620;

/** Makes a material's own light wait for the power: dark, then lit from the generator outwards. */
function powered(material: THREE.MeshStandardMaterial, power: Power, windows: boolean): void {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGen = power.uGen;
    shader.uniforms.uWave = power.uWave;
    shader.uniforms.uTime = power.uTime;
    shader.vertexShader = `varying vec3 vCity;\n${shader.vertexShader}`.replace(
      '#include <fog_vertex>',
      '#include <fog_vertex>\n  vCity = (modelMatrix * vec4(transformed, 1.0)).xyz;',
    );
    const candle = windows
      ? 'vec2 pane = floor(vEmissiveMapUv * 8.0);\n  float pick = fract(sin(dot(pane, vec2(12.9898, 78.233))) * 43758.5453);\n  float candle = step(0.982, pick) * (0.3 + 0.08 * sin(uTime * 9.0 + pick * 400.0));'
      : 'float candle = 0.0;';
    // A bulb a metre from the eye would fill the view with its glow.
    const close = windows ? '1.0' : 'mix(0.22, 1.0, smoothstep(2.0, 18.0, length(vViewPosition)))';
    shader.fragmentShader = `varying vec3 vCity;\nuniform vec2 uGen;\nuniform float uWave;\nuniform float uTime;\n${shader.fragmentShader}`.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
  {
  ${candle}
  float reach = distance(vCity.xz, uGen);
  float on = 1.0 - smoothstep(uWave - 10.0, uWave, reach);
  float front = on * (1.0 - smoothstep(0.0, 34.0, uWave - reach));
  float stutter = front > 0.02 ? 0.65 + 0.35 * sin(uTime * 40.0 + floor(vCity.y / 3.6) * 2.1) : 1.0;
  totalEmissiveRadiance *= max(candle, on * stutter * (1.0 + front * 1.6)) * ${close};
  }`,
    );
  };
  material.customProgramCacheKey = () => (windows ? 'powered-windows' : 'powered-plain');
}

const WALLS = [[0xb98a78, 0x9c7d74, 0x8c8f97, 0xa9957c], [0xaab4b8, 0xc2b18f, 0x8fa0a6, 0xb58d74], [0xc9c2b4, 0xa3adbd, 0xb8a78e, 0x9aa7a2]];
const IRON = 0x56636f;
const PALE = 0xb9b3a4;

function clutter(fittings: Pieces, glass: Pieces, tower: Tower): void {
  for (const prop of tower.props) {
    const { x, z, y, turn } = prop;
    if (prop.kind === 'tank') {
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) fittings.box(0x4a4038, x + sx * 1.15, y, z + sz * 1.15, 0.22, 2.4, 0.22, 1);
      fittings.box(0x4a4038, x, y + 2.2, z, 3, 0.25, 3, 1);
      fittings.add(new THREE.CylinderGeometry(1.55, 1.65, 3, 16), 0x9a6b48, { x, y: y + 3.9, z });
      for (const h of [2.9, 3.9, 4.9]) fittings.add(new THREE.CylinderGeometry(1.67, 1.67, 0.1, 16), 0x3a3f46, { x, y: y + h, z });
      fittings.add(new THREE.ConeGeometry(1.85, 1.1, 16), 0x3f4b57, { x, y: y + 5.95, z });
    } else if (prop.kind === 'cooler') {
      fittings.box(0x8b979d, x, y, z, 2.6, 1.3, 1.8, 1.4, turn);
      fittings.add(new THREE.CylinderGeometry(0.7, 0.7, 0.2, 14), 0x39424c, { x, y: y + 1.4, z });
      fittings.add(new THREE.TorusGeometry(0.7, 0.07, 6, 16), 0xc6c0b0, { x, y: y + 1.5, z, rx: Math.PI / 2 });
    } else if (prop.kind === 'shed') {
      fittings.box(0x7f5a4c, x, y, z, 3.4, 2.6, 3, 1.6, turn);
      fittings.box(0x3f4b57, x, y + 2.6, z, 3.8, 0.28, 3.4, 1.6, turn);
      const dx = Math.sin(turn);
      const dz = Math.cos(turn);
      fittings.box(0x2c3a42, x + dx * 1.52, y, z + dz * 1.52, turn ? 0.12 : 1.1, 2, turn ? 1.1 : 0.12, 2);
      glass.box(0xffc06a, x + dx * 1.62, y + 2.12, z + dz * 1.62, 0.26, 0.26, 0.26, 1);
    } else if (prop.kind === 'stack') {
      fittings.add(new THREE.CylinderGeometry(0.42, 0.5, 3, 12), 0xa05f45, { x, y: y + 1.5, z });
      fittings.add(new THREE.ConeGeometry(0.78, 0.5, 12), 0x39424c, { x, y: y + 3.35, z });
      fittings.box(0x59483f, x, y, z, 1.1, 0.5, 1.1, 1);
    } else {
      fittings.box(0x4d5a63, x, y, z, 3.6, 0.55, 2.4, 1.5, turn);
      for (const side of [-1, 1]) {
        glass.add(new THREE.BoxGeometry(3.3, 0.06, 1.2), 0xffb765, { x: x + Math.sin(turn) * side * 0.53, y: y + 0.78, z: z + Math.cos(turn) * side * 0.53, ry: turn, rx: turn ? 0 : side * 0.4, rz: turn ? -side * 0.4 : 0 });
      }
    }
  }
}

/** What stops a far tower being a box: a narrower top, and on some a spire with a lamp. */
function crown(walls: Pieces, roofs: Pieces, fittings: Pieces, glass: Pieces, x: number, z: number, w: number, h: number, tint: number, i: number): void {
  if (i % 4 === 3) return;
  const r = w * 0.3;
  const top = h + 6 + (i % 5) * 4;
  walls.walls(tint, x - r, x + r, z - r, z + r, h, top, 25.6, 28.8, (i % 7) / 8, (i % 3) / 8);
  roofs.slab(0x9a9fac, x - r, x + r, z - r, z + r, top, 9);
  fittings.box(PALE, x, h - 0.4, z, w + 1.2, 1.1, w + 1.2, 3).box(PALE, x, top - 0.4, z, r * 2 + 1, 1, r * 2 + 1, 3);
  if (i % 3 === 0) {
    fittings.add(new THREE.ConeGeometry(r * 1.1, 11, 4), 0x4c6a6c, { x, y: top + 5.5, z, ry: Math.PI / 4 });
    fittings.add(new THREE.CylinderGeometry(0.12, 0.3, 12, 6), IRON, { x, y: top + 15, z });
    glass.add(new THREE.OctahedronGeometry(0.7), 0xff5a3c, { x, y: top + 21, z });
  } else if (i % 3 === 1) fittings.add(new THREE.CylinderGeometry(3.2, 3.4, 5, 14), 0x9a6b48, { x: x + r * 0.2, y: top + 3.4, z }).add(new THREE.ConeGeometry(3.7, 2.2, 14), 0x3f4b57, { x: x + r * 0.2, y: top + 7, z });
}

export function buildCity(kit: Kit, scene: THREE.Scene, plan: Plan): City {
  const rand = makeRng(808);
  const facades = [facadeTextures(kit, 0, 5), facadeTextures(kit, 1, 17)];
  const roof = roofTextures(kit, 31);
  const metal = metalTextures(kit, 47);
  const street = streetTextures(kit, 53);
  for (const map of [street.map, street.glow]) map.offset.set(0.5, 0.5);
  const signs = signTexture(kit);

  const powers: Power[] = plan.generators.map((tower) => ({ uGen: { value: new THREE.Vector2(tower.x, tower.z) }, uWave: { value: 0 }, uTime: { value: 0 } }));
  const lit = DISTRICTS.map(() => 0);
  const running = DISTRICTS.map(() => false);
  const roofMaterial = new THREE.MeshStandardMaterial({ map: roof.map, bumpMap: roof.bump, bumpScale: 1.6, roughnessMap: roof.rough, roughness: 1, vertexColors: true });
  const fittingMaterial = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.8, roughness: 0.58, metalness: 0.25, vertexColors: true });

  const place = (geometry: THREE.BufferGeometry, material: THREE.Material, cast: boolean) => {
    if (!geometry.getAttribute('position')) return;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
  };

  DISTRICTS.forEach((_, district) => {
    const power = powers[district];
    const walls = [new Pieces(), new Pieces()];
    const roofs = new Pieces();
    const fittings = new Pieces();
    const glass = new Pieces();
    const boards = new Pieces();
    let signsUp = 0;
    const lip = (x0: number, x1: number, z0: number, z1: number, top: number) => {
      // The edge a grapple line catches: a pale stone coping, and a band under it.
      const cx = (x0 + x1) / 2;
      const cz = (z0 + z1) / 2;
      const w = x1 - x0;
      const d = z1 - z0;
      for (const side of [-1, 1]) {
        fittings.box(PALE, cx, top - 0.5, cz + side * (d / 2 + 0.05), w + 0.9, 0.78, 0.8, 1.6);
        fittings.box(PALE, cx + side * (w / 2 + 0.05), top - 0.5, cz, 0.8, 0.78, d - 0.7, 1.6);
        fittings.box(0x7d7668, cx, top - 1.5, cz + side * (d / 2 + 0.05), w + 0.5, 0.35, 0.5, 1.6);
        fittings.box(0x7d7668, cx + side * (w / 2 + 0.05), top - 1.5, cz, 0.5, 0.35, d - 0.4, 1.6);
      }
    };

    for (const tower of plan.towers) {
      if (tower.district !== district) continue;
      const tones = WALLS[district];
      const tint = tones[tower.seed % tones.length];
      const shiftU = (tower.seed % 8) / 8;
      const shiftV = (Math.floor(tower.seed / 8) % 8) / 8;
      const { x0, x1, z0, z1, top } = tower;
      const base = tower.shoulder ? tower.shoulder.top : 0;
      walls[tower.style].walls(tint, x0, x1, z0, z1, base, top, 25.6, 28.8, shiftU, shiftV);
      roofs.slab(0xd8dbe4, x0, x1, z0, z1, top, 9);
      lip(x0, x1, z0, z1, top);
      if (tower.shoulder) {
        const s = tower.shoulder;
        walls[tower.style].walls(tint, s.x0, s.x1, s.z0, s.z1, 0, s.top, 25.6, 28.8, shiftU, shiftV);
        roofs.slab(0xc4c8d2, s.x0, s.x1, s.z0, s.z1, s.top, 9);
        lip(s.x0, s.x1, s.z0, s.z1, s.top);
      }
      clutter(fittings, glass, tower);
      // Festoon bulbs along one edge, dark until the power is back.
      if (tower.seed % 3 !== 0) {
        const alongX = tower.seed % 2 === 0;
        for (let i = 0; i <= 8; i += 1) {
          const t = i / 8;
          const sag = 2.3 - Math.sin(t * Math.PI) * 0.8;
          const bx = alongX ? x0 + 0.5 + (x1 - x0 - 1) * t : x0 + 0.5;
          const bz = alongX ? z1 - 0.5 : z0 + 0.5 + (z1 - z0 - 1) * t;
          glass.add(new THREE.OctahedronGeometry(0.17), 0xffcf87, { x: bx, y: top + sag, z: bz });
          if (i === 0 || i === 8) fittings.add(new THREE.CylinderGeometry(0.05, 0.07, 2.5, 6), IRON, { x: bx, y: top + 1.25, z: bz });
        }
      }
      // A lit name on a frame, facing the way the player comes from.
      if (tower.kind === 'plain' && signsUp < 5 && tower.col >= 1 && tower.col <= 5 && rand() < 0.45) {
        const which = (signsUp + district * 2) % SIGN_COUNT;
        signsUp += 1;
        const board = new THREE.PlaneGeometry(13, 2.44);
        const uv = board.getAttribute('uv');
        for (let i = 0; i < uv.count; i += 1) uv.setY(i, 1 - (which + 1 - uv.getY(i)) / SIGN_COUNT);
        boards.add(board, 0xffffff, { x: tower.x, y: top + 4.4, z: z0 + 1.2 });
        fittings.box(0x20272e, tower.x, top + 3.1, z0 + 1.05, 13.3, 2.7, 0.16, 2);
        for (const px of [-5, 0, 5]) fittings.box(IRON, tower.x + px, top, z0 + 0.95, 0.18, 4, 0.18, 1);
      }
      // A mast with a stay on some of the tall ones.
      if (tower.kind === 'plain' && tower.seed % 5 === 0) {
        fittings.add(new THREE.CylinderGeometry(0.05, 0.16, 9, 6), IRON, { x: x1 - 2, y: top + 4.5, z: z0 + 2 });
        for (const h of [4, 6, 7.6]) fittings.box(IRON, x1 - 2, top + h, z0 + 2, 1.6 - h * 0.12, 0.06, 0.06, 1);
        glass.add(new THREE.OctahedronGeometry(0.24), 0xff5a3c, { x: x1 - 2, y: top + 9.1, z: z0 + 2 });
      }
    }
    // Beyond the playable roofs: more city, to fill the horizon.
    for (let i = 0; i < 34; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (178 + rand() * 250);
      const z = lotZ([2, 6, 11.5][district]) + (rand() - 0.5) * 230;
      const w = 20 + rand() * 26;
      const h = 14 + rand() * (34 + district * 16);
      const style = rand() < 0.5 ? 0 : 1;
      // Room for the landmarks, and for a view of them.
      if (SITES.some((site) => Math.hypot(site.x - x, site.z - z) < site.clear)) continue;
      walls[style].walls(WALLS[district][i % 4], x - w / 2, x + w / 2, z - w / 2, z + w / 2, 0, h, 25.6, 28.8, (i % 8) / 8, (i % 5) / 8);
      roofs.slab(0x9a9fac, x - w / 2, x + w / 2, z - w / 2, z + w / 2, h, 9);
      crown(walls[style], roofs, fittings, glass, x, z, w, h, WALLS[district][(i + 1) % 4], i);
    }
    if (district === 2) for (let i = 0; i < 24; i += 1) {
      const x = (i - 11.5) * 34;
      const z = lotZ(ROWS - 1) - 95 - rand() * 160;
      const w = 20 + rand() * 14;
      const h = 30 + rand() * 60;
      walls[i % 2].walls(WALLS[2][i % 4], x - w / 2, x + w / 2, z - w / 2, z + w / 2, 0, h, 25.6, 28.8, (i % 8) / 8, (i % 5) / 8);
      roofs.slab(0x9a9fac, x - w / 2, x + w / 2, z - w / 2, z + w / 2, h, 9);
      crown(walls[i % 2], roofs, fittings, glass, x, z, w, h, WALLS[2][(i + 1) % 4], i);
    }

    facades.forEach((maps, style) => {
      const material = new THREE.MeshStandardMaterial({ map: maps.map, bumpMap: maps.bump, bumpScale: 2.4, roughnessMap: maps.rough, roughness: 1, metalness: 0.05, emissive: 0xffffff, emissiveMap: maps.glow, emissiveIntensity: 1.35, vertexColors: true });
      powered(material, power, true);
      place(walls[style].build(), material, true);
    });
    place(roofs.build(), roofMaterial, true);
    place(fittings.build(), fittingMaterial, true);
    const glassMaterial = new THREE.MeshStandardMaterial({ color: 0x8a7a66, map: metal.map, roughness: 0.25, emissive: 0xffb45e, emissiveIntensity: 3.2, vertexColors: true });
    powered(glassMaterial, power, false);
    place(glass.build(), glassMaterial, false);
    const signMaterial = new THREE.MeshStandardMaterial({ color: 0x9aa4ac, map: signs, bumpMap: metal.bump, bumpScale: 0.3, roughness: 0.5, emissive: 0xffffff, emissiveMap: signs, emissiveIntensity: 2.1, vertexColors: true });
    powered(signMaterial, power, false);
    place(boards.build(), signMaterial, false);

    // The street under this district.
    const rows = Array.from({ length: ROWS }, (_unused, row) => row).filter((row) => districtOfRow(row) === district);
    const zNear = lotZ(rows[0]) + PITCH / 2;
    const zFar = lotZ(rows[rows.length - 1]) - PITCH / 2;
    const ground = new Pieces();
    const half = (COLS / 2 + 1) * PITCH;
    ground.slab(0xffffff, -half, half, zFar, zNear, 0, PITCH);
    const streetMaterial = new THREE.MeshStandardMaterial({ map: street.map, bumpMap: roof.bump, bumpScale: 0.6, roughness: 0.55, emissive: 0xffffff, emissiveMap: street.glow, emissiveIntensity: 1.5, vertexColors: true });
    powered(streetMaterial, power, false);
    place(ground.build(), streetMaterial, false);
  });

  // The bay the city stands in, moving a little.
  const water = waterTextures(kit, 67);
  for (const map of [water.map, water.bump]) map.repeat.set(90, 90);
  const bay = new THREE.Mesh(new THREE.CircleGeometry(1100, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a4256, map: water.map, bumpMap: water.bump, bumpScale: 2.2, roughness: 0.3, metalness: 0.15 }));
  bay.position.y = -0.4;
  scene.add(bay);

  const bulbs = powers.map((power, i) => {
    const material = new THREE.MeshStandardMaterial({ color: 0x8a7a66, map: metal.map, bumpMap: metal.bump, bumpScale: 0.1, roughness: 0.25, emissive: [0xffb45e, 0xff5a3a, 0xffd89a][i], emissiveIntensity: 3.4, vertexColors: true });
    powered(material, power, false);
    return material;
  });
  const landmarks = buildLandmarks(kit, scene, { solid: fittingMaterial, bulbs, wait(material, district) { powered(material, powers[district], false); return material; } });

  return {
    lit,
    power(district) { running[district] = true; },
    reset() {
      powers.forEach((power, i) => { power.uWave.value = 0; lit[i] = 0; running[i] = false; });
    },
    update(dt, time, camera) {
      water.map.offset.set(time * 0.006, time * 0.004);
      water.bump.offset.copy(water.map.offset);
      powers.forEach((power, i) => {
        power.uTime.value = time;
        if (running[i]) power.uWave.value = Math.min(WAVE_END, power.uWave.value + dt * WAVE_SPEED * (1 + power.uWave.value / 160));
        lit[i] = Math.min(1, power.uWave.value / 180);
      });
      landmarks.update(dt, time, lit, camera);
    },
  };
}
