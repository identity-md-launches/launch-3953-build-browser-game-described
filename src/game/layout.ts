// The plan of Vesper: where every tower stands, how high it is, and the plain
// boxes the player, the crew and the grapple line are tested against. No
// drawing here; city.ts builds what this describes.
import * as THREE from 'three';
import { makeRng } from './textures';

export const COLS = 7;
export const ROWS = 15;
export const PITCH = 36;
export const DISTRICTS = ['Dockside', 'Copperworks', 'Crown Hill'];
/** Below this the player has reached the street. */
export const STREET = 1.4;

export type TowerKind = 'plain' | 'start' | 'generator' | 'lamp' | 'vent';

export interface Box { x0: number; x1: number; y0: number; y1: number; z0: number; z1: number; prop: boolean }

export type PropKind = 'tank' | 'cooler' | 'shed' | 'stack' | 'skylight';
export interface Prop { kind: PropKind; x: number; z: number; y: number; turn: number; scale: number }

export interface Tower {
  col: number; row: number; x: number; z: number;
  /** The roof the player stands on. */
  x0: number; x1: number; z0: number; z1: number; top: number;
  /** A wider lower part, with a terrace round the tower, or null. */
  shoulder: { x0: number; x1: number; z0: number; z1: number; top: number } | null;
  district: number;
  kind: TowerKind;
  style: number;
  seed: number;
  props: Prop[];
  /** The fuse a drummer keeps here, or -1. */
  fuse: number;
}

/** Where a fuse is: hanging in the air, or on the roof of the tower whose drummer has it. */
export interface FuseSpot { district: number; hung: boolean; x: number; y: number; z: number }

export interface Hit { distance: number; box: Box; nx: number; ny: number; nz: number }

export interface Plan {
  towers: Tower[];
  start: Tower;
  generators: Tower[];
  lamp: Tower;
  vents: Tower[];
  fuses: FuseSpot[];
  /** The boxes near a place. */
  near(x: number, z: number): Box[];
  /** The first box a ray meets, or null. Props are skipped unless asked for. */
  ray(from: THREE.Vector3, direction: THREE.Vector3, most: number, props: boolean, start?: number): Hit | null;
  /** Whether a straight line between two points is clear of towers. */
  clear(from: THREE.Vector3, to: THREE.Vector3, props: boolean): boolean;
  /** The highest surface under a body whose feet are at y (a little above counts), or -1 for the street. */
  floor(x: number, z: number, y: number, radius: number, reach: number): number;
}

const GENERATOR_LOTS: Array<[number, number]> = [[0, 3], [6, 7], [0, 11]];
const VENT_LOTS: Array<[number, number]> = [[2, 2], [2, 5], [4, 6], [4, 9], [2, 10], [2, 13]];

// In each district, the way to its generator: over a gap, up a vent's steam, through a drummer.
interface FuseLot { district: number; hung: boolean; col: number; row: number }
const FUSE_LOTS: FuseLot[] = [
  { district: 0, hung: true, col: 3, row: 1.5 },
  { district: 0, hung: false, col: 5, row: 3 },
  { district: 0, hung: true, col: 2, row: 3.5 },
  { district: 1, hung: true, col: 2, row: 5 },
  { district: 1, hung: false, col: 3, row: 8 },
  { district: 1, hung: true, col: 4.5, row: 7 },
  { district: 1, hung: false, col: 5, row: 5 },
  { district: 2, hung: false, col: 5, row: 10 },
  { district: 2, hung: true, col: 4.5, row: 12 },
  { district: 2, hung: false, col: 2, row: 12 },
  { district: 2, hung: true, col: 2, row: 10 },
];

const PROP_SIZE: Record<PropKind, { w: number; d: number; h: number }> = {
  tank: { w: 3.4, d: 3.4, h: 6.4 },
  cooler: { w: 2.6, d: 1.8, h: 1.5 },
  shed: { w: 3.4, d: 3.0, h: 2.9 },
  stack: { w: 1.1, d: 1.1, h: 3.4 },
  skylight: { w: 3.6, d: 2.4, h: 1.0 },
};

export const districtOfRow = (row: number): number => (row <= 4 ? 0 : row <= 8 ? 1 : 2);
export const lotX = (col: number): number => (col - (COLS - 1) / 2) * PITCH;
export const lotZ = (row: number): number => ((ROWS - 1) / 2 - row) * PITCH;

export function makePlan(seed: number): Plan {
  const rand = makeRng(seed);
  const towers: Tower[] = [];
  const lots: Box[][] = [];
  const all: Box[] = [];

  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      const district = districtOfRow(row);
      let kind: TowerKind = 'plain';
      if (row === 0 && col === 3) kind = 'start';
      if (row === ROWS - 1 && col === 3) kind = 'lamp';
      if (GENERATOR_LOTS.some(([c, r]) => c === col && r === row)) kind = 'generator';
      if (VENT_LOTS.some(([c, r]) => c === col && r === row)) kind = 'vent';
      const x = lotX(col) + (rand() - 0.5) * 3;
      const z = lotZ(row) + (rand() - 0.5) * 3;
      const big = kind === 'generator' || kind === 'lamp';
      const w = big ? 26 : 21 + rand() * 5;
      const d = big ? 26 : 21 + rand() * 5;
      // Mostly middling, a few low, a few that stand well over the rest: something to climb, and to glide from.
      const low = [15, 21, 28][district];
      const spread = [27, 31, 34][district];
      const pick = rand();
      let top = low + (pick * 0.55 + pick * pick * 0.45) * spread;
      // A low row in front of the start, so the first jump opens on the whole city.
      if (row === 1 && col >= 2 && col <= 4) top = Math.min(top, 22);
      if (kind === 'start') top = 34;
      if (kind === 'generator') top = [26, 36, 47][district];
      if (kind === 'lamp') top = 62;
      if (kind === 'vent') top = low + 6;
      const fuse = FUSE_LOTS.findIndex((lot) => !lot.hung && lot.col === col && lot.row === row);
      if (fuse >= 0) top = [25, 36, 45][district];
      top = Math.round(top * 2) / 2;
      const stepped = kind === 'plain' && rand() < 0.42 && fuse < 0;
      const box = { x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 };
      const inset = stepped ? 3.4 : 0;
      const tower: Tower = {
        col, row, x, z, district, kind,
        x0: box.x0 + inset, x1: box.x1 - inset, z0: box.z0 + inset, z1: box.z1 - inset, top,
        shoulder: stepped ? { ...box, top: Math.round(top * (0.62 + rand() * 0.16)) } : null,
        style: rand() < 0.5 ? 0 : 1,
        seed: Math.floor(rand() * 1e6),
        props: [],
        fuse,
      };
      const boxes: Box[] = [{ x0: tower.x0, x1: tower.x1, z0: tower.z0, z1: tower.z1, y0: 0, y1: top, prop: false }];
      if (tower.shoulder) boxes.push({ x0: box.x0, x1: box.x1, z0: box.z0, z1: box.z1, y0: 0, y1: tower.shoulder.top, prop: false });

      // Roof clutter stands in the corners and along the sides, leaving the middle open to run through.
      const spots: Array<[number, number]> = [[-0.62, -0.62], [0.62, -0.62], [-0.62, 0.62], [0.62, 0.62], [0, -0.66], [0.66, 0]];
      const count = kind === 'start' ? 2 : kind === 'lamp' ? 0 : kind === 'generator' ? 4 : kind === 'vent' ? 3 : 2 + Math.floor(rand() * 4);
      const kinds: PropKind[] = ['tank', 'cooler', 'shed', 'stack', 'skylight', 'cooler'];
      for (let i = 0; i < count; i += 1) {
        const spot = spots.splice(Math.floor(rand() * spots.length), 1)[0];
        const pick = kind === 'generator' ? (i % 2 === 0 ? 'cooler' : 'stack') : kinds[Math.floor(rand() * kinds.length)];
        const made = PROP_SIZE[pick];
        const px = (tower.x0 + tower.x1) / 2 + (spot[0] * (tower.x1 - tower.x0)) / 2;
        const pz = (tower.z0 + tower.z1) / 2 + (spot[1] * (tower.z1 - tower.z0)) / 2;
        const quarter = rand() < 0.5;
        const half = { x: (quarter ? made.d : made.w) / 2, z: (quarter ? made.w : made.d) / 2 };
        tower.props.push({ kind: pick, x: px, z: pz, y: top, turn: quarter ? Math.PI / 2 : 0, scale: 1 });
        boxes.push({ x0: px - half.x, x1: px + half.x, z0: pz - half.z, z1: pz + half.z, y0: top, y1: top + made.h, prop: true });
      }
      if (kind === 'generator') boxes.push({ x0: x - 2.3, x1: x + 2.3, z0: z - 1.5, z1: z + 1.5, y0: top, y1: top + 2.9, prop: true });
      if (kind === 'lamp') boxes.push({ x0: x - 1.7, x1: x + 1.7, z0: z - 1.7, z1: z + 1.7, y0: top, y1: top + 1.6, prop: true });
      towers.push(tower);
      lots.push(boxes);
      all.push(...boxes);
    }
  }

  const neighbours: Box[][] = lots.map((_, index) => {
    const row = Math.floor(index / COLS);
    const col = index % COLS;
    const out: Box[] = [];
    for (let r = row - 1; r <= row + 1; r += 1) for (let c = col - 1; c <= col + 1; c += 1) {
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS) out.push(...lots[r * COLS + c]);
    }
    return out;
  });
  const near = (x: number, z: number): Box[] => {
    const col = Math.max(0, Math.min(COLS - 1, Math.round(x / PITCH + (COLS - 1) / 2)));
    const row = Math.max(0, Math.min(ROWS - 1, Math.round((ROWS - 1) / 2 - z / PITCH)));
    return neighbours[row * COLS + col];
  };

  const ray = (from: THREE.Vector3, direction: THREE.Vector3, most: number, props: boolean, start = 0): Hit | null => {
    let best = most;
    let found: Box | null = null;
    let axis = 0;
    const ix = 1 / (Math.abs(direction.x) < 1e-6 ? 1e-6 : direction.x);
    const iy = 1 / (Math.abs(direction.y) < 1e-6 ? 1e-6 : direction.y);
    const iz = 1 / (Math.abs(direction.z) < 1e-6 ? 1e-6 : direction.z);
    for (const box of all) {
      if (box.prop && !props) continue;
      const ax = (box.x0 - from.x) * ix;
      const bx = (box.x1 - from.x) * ix;
      const ay = (box.y0 - from.y) * iy;
      const by = (box.y1 - from.y) * iy;
      const az = (box.z0 - from.z) * iz;
      const bz = (box.z1 - from.z) * iz;
      const nearX = Math.min(ax, bx);
      const nearY = Math.min(ay, by);
      const nearZ = Math.min(az, bz);
      const enter = Math.max(nearX, nearY, nearZ);
      const leave = Math.min(Math.max(ax, bx), Math.max(ay, by), Math.max(az, bz));
      if (leave < enter || enter < start || enter >= best) continue;
      best = enter;
      found = box;
      axis = enter === nearX ? 0 : enter === nearY ? 1 : 2;
    }
    if (!found) return null;
    return {
      distance: best, box: found,
      nx: axis === 0 ? -Math.sign(direction.x) : 0, ny: axis === 1 ? -Math.sign(direction.y) : 0, nz: axis === 2 ? -Math.sign(direction.z) : 0,
    };
  };

  const along = new THREE.Vector3();
  const clear = (from: THREE.Vector3, to: THREE.Vector3, props: boolean): boolean => {
    along.copy(to).sub(from);
    const length = along.length();
    if (length < 0.01) return true;
    along.divideScalar(length);
    // Starting inside a box counts as clear of that box: ray() only reports boxes it enters.
    return ray(from, along, length - 0.35, props) === null;
  };

  const floor = (x: number, z: number, y: number, radius: number, reach: number): number => {
    let best = -1;
    for (const box of near(x, z)) {
      if (box.y1 > y + reach || box.y1 <= best) continue;
      if (x < box.x0 - radius || x > box.x1 + radius || z < box.z0 - radius || z > box.z1 + radius) continue;
      best = box.y1;
    }
    return best;
  };

  const only = (kind: TowerKind): Tower[] => towers.filter((tower) => tower.kind === kind);
  const at = (col: number, row: number): Tower => towers[row * COLS + col];
  const fuses: FuseSpot[] = FUSE_LOTS.map((lot): FuseSpot => {
    if (Number.isInteger(lot.col) && Number.isInteger(lot.row)) {
      const tower = at(lot.col, lot.row);
      return { district: lot.district, hung: lot.hung, x: tower.x, y: tower.top + (lot.hung ? 13 : 3), z: tower.z };
    }
    // Over the gap between two towers, a little above the lower roof.
    const near0 = at(Math.floor(lot.col), Math.floor(lot.row));
    const near1 = at(Math.ceil(lot.col), Math.ceil(lot.row));
    return { district: lot.district, hung: true, x: (near0.x + near1.x) / 2, y: Math.max(27, Math.min(near0.top, near1.top) + 5), z: (near0.z + near1.z) / 2 };
  });
  return { towers, fuses, start: only('start')[0], generators: only('generator'), lamp: only('lamp')[0], vents: only('vent'), near, ray, clear, floor };
}

/** Pushes a standing body out of the walls it has walked into. Returns true if it touched one; steps up low ones. */
export function resolve(plan: Plan, position: THREE.Vector3, radius: number, height: number, step: number): boolean {
  let touched = false;
  for (const box of plan.near(position.x, position.z)) {
    if (position.y >= box.y1 - 0.02 || position.y + height <= box.y0) continue;
    const cx = Math.max(box.x0, Math.min(box.x1, position.x));
    const cz = Math.max(box.z0, Math.min(box.z1, position.z));
    const dx = position.x - cx;
    const dz = position.z - cz;
    const gap = Math.hypot(dx, dz);
    if (gap >= radius) continue;
    if (box.y1 - position.y <= step) { position.y = box.y1; continue; }
    touched = true;
    if (gap > 0.0001) {
      position.x = cx + (dx / gap) * radius;
      position.z = cz + (dz / gap) * radius;
      continue;
    }
    const left = position.x - box.x0;
    const right = box.x1 - position.x;
    const back = position.z - box.z0;
    const front = box.z1 - position.z;
    const least = Math.min(left, right, back, front);
    if (least === left) position.x = box.x0 - radius;
    else if (least === right) position.x = box.x1 + radius;
    else if (least === back) position.z = box.z0 - radius;
    else position.z = box.z1 + radius;
  }
  return touched;
}
