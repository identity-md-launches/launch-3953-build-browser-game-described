// Building blocks for everything solid: a collector that paints each piece with
// one colour, places it, and joins the lot into a single geometry, so a whole
// district is drawn in a handful of calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const colour = new THREE.Color();
const euler = new THREE.Euler();
const turn = new THREE.Quaternion();
const at = new THREE.Vector3();
const size = new THREE.Vector3();
const matrix = new THREE.Matrix4();

export interface Place { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; sx?: number; sy?: number; sz?: number }

export class Pieces {
  private parts: THREE.BufferGeometry[] = [];

  add(source: THREE.BufferGeometry, tint: number, place: Place = {}): this {
    const geometry = source.index ? source.toNonIndexed() : source.clone();
    matrix.compose(
      at.set(place.x ?? 0, place.y ?? 0, place.z ?? 0),
      turn.setFromEuler(euler.set(place.rx ?? 0, place.ry ?? 0, place.rz ?? 0)),
      size.set(place.sx ?? 1, place.sy ?? 1, place.sz ?? 1),
    );
    geometry.applyMatrix4(matrix);
    this.paint(geometry, tint);
    this.parts.push(geometry);
    return this;
  }

  /** A box measured in metres, standing on y, with its texture laid at one tile every `tile` metres. */
  box(tint: number, x: number, y: number, z: number, w: number, h: number, d: number, tile = 2, ry = 0): this {
    const geometry = new THREE.BoxGeometry(w, h, d).toNonIndexed();
    const uv = geometry.getAttribute('uv');
    const normal = geometry.getAttribute('normal');
    for (let i = 0; i < uv.count; i += 1) {
      const nx = Math.abs(normal.getX(i));
      const ny = Math.abs(normal.getY(i));
      const across = nx > 0.5 ? d : w;
      const along = ny > 0.5 ? d : h;
      uv.setXY(i, (uv.getX(i) * across) / tile, (uv.getY(i) * along) / tile);
    }
    matrix.compose(at.set(x, y + h / 2, z), turn.setFromEuler(euler.set(0, ry, 0)), size.set(1, 1, 1));
    geometry.applyMatrix4(matrix);
    this.paint(geometry, tint);
    this.parts.push(geometry);
    return this;
  }

  /** Four walls of a tower, windows laid out by the metre, starting at a whole window. */
  walls(tint: number, x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, tileU: number, tileV: number, shiftU: number, shiftV: number): this {
    const position: number[] = [];
    const normal: number[] = [];
    const uv: number[] = [];
    const side = (ax: number, az: number, bx: number, bz: number, nx: number, nz: number) => {
      const length = Math.hypot(bx - ax, bz - az);
      // A whole number of windows on every face, so none is cut at a corner.
      const u0 = shiftU;
      const u1 = shiftU + Math.max(1, Math.round((length / tileU) * 8)) / 8;
      const v1 = shiftV;
      const v0 = shiftV - (y1 - y0) / tileV;
      position.push(ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y0, az, bx, y1, bz, ax, y1, az);
      for (let i = 0; i < 6; i += 1) normal.push(nx, 0, nz);
      uv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    };
    side(x0, z1, x1, z1, 0, 1);
    side(x1, z1, x1, z0, 1, 0);
    side(x1, z0, x0, z0, 0, -1);
    side(x0, z0, x0, z1, -1, 0);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    this.paint(geometry, tint);
    this.parts.push(geometry);
    return this;
  }

  /** A flat piece facing up. */
  slab(tint: number, x0: number, x1: number, z0: number, z1: number, y: number, tile: number): this {
    const geometry = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, y, (z0 + z1) / 2).toNonIndexed();
    const uv = geometry.getAttribute('uv');
    const position = geometry.getAttribute('position');
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, position.getX(i) / tile, position.getZ(i) / tile);
    this.paint(geometry, tint);
    this.parts.push(geometry);
    return this;
  }

  build(): THREE.BufferGeometry {
    const merged = this.parts.length > 0 ? mergeGeometries(this.parts, false) : new THREE.BufferGeometry();
    for (const part of this.parts) part.dispose();
    this.parts = [];
    return merged;
  }

  private paint(geometry: THREE.BufferGeometry, tint: number): void {
    colour.setHex(tint);
    const count = geometry.getAttribute('position').count;
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) { data[i * 3] = colour.r; data[i * 3 + 1] = colour.g; data[i * 3 + 2] = colour.b; }
    geometry.setAttribute('color', new THREE.BufferAttribute(data, 3));
  }
}
