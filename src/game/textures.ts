// Every texture in the game is painted here, in code, when the game starts.
// Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Small repeatable random number generator, so the city is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling fractal noise, size x size values from 0 to 1. */
export function fbmField(size: number, basePeriod: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let period = basePeriod;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(period * period);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    const cell = size / period;
    for (let y = 0; y < size; y += 1) {
      const fy = y / cell;
      const y0 = Math.floor(fy) % period;
      const y1 = (y0 + 1) % period;
      let ty = fy - Math.floor(fy);
      ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x += 1) {
        const fx = x / cell;
        const x0 = Math.floor(fx) % period;
        const x1 = (x0 + 1) % period;
        let tx = fx - Math.floor(fx);
        tx = tx * tx * (3 - 2 * tx);
        const a = lattice[y0 * period + x0];
        const b = lattice[y0 * period + x1];
        const c = lattice[y1 * period + x0];
        const d = lattice[y1 * period + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
    period *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  // Painted once and read straight back for the GPU, so kept in main memory: the start is quicker.
  return canvas.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
}

/** Soft round glow, white to clear. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.55)');
  gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.12)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas, false, true);
}

/** A blotchy patch of ground mist. */
export function mistTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  const body = fbmField(size, 3, 5, seed);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      const dx = (x - size / 2) / (size / 2);
      const dy = (y - size / 2) / (size / 2);
      const edge = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
      const value = Math.max(0, body[i] - 0.3) * 1.6 * edge * edge;
      image.data[i * 4] = 255;
      image.data[i * 4 + 1] = 255;
      image.data[i * 4 + 2] = 255;
      image.data[i * 4 + 3] = Math.min(255, value * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, false, true);
}

/** Turns a height field into a greyscale bump map. */
function reliefFrom(kit: Kit, size: number, height: Float32Array, repeat = true): THREE.CanvasTexture {
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i += 1) {
    const v = Math.max(0, Math.min(255, height[i] * 255));
    image.data[i * 4] = v;
    image.data[i * 4 + 1] = v;
    image.data[i * 4 + 2] = v;
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, repeat, false);
}

export interface Facade { map: THREE.CanvasTexture; bump: THREE.CanvasTexture; glow: THREE.CanvasTexture; rough: THREE.CanvasTexture }

/**
 * Eight windows by eight floors of a tower wall: colour, relief, shine, and the
 * light behind the glass. Style 0 is brick with arched sash windows, style 1 is
 * pale stone with tall piers and bronze panels between the floors.
 */
export function facadeTextures(kit: Kit, style: number, seed: number): Facade {
  const size = 1024;
  const cell = size / 8;
  const rand = makeRng(seed);
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const bumpCanvas = kit.canvas2d(size, size);
  const bump = context(bumpCanvas);
  const glowCanvas = kit.canvas2d(size, size);
  const glow = context(glowCanvas);
  const roughCanvas = kit.canvas2d(size / 2, size / 2);
  const rough = context(roughCanvas);
  rough.scale(0.5, 0.5);
  ctx.fillStyle = style === 0 ? '#8d6d66' : '#a8a397';
  ctx.fillRect(0, 0, size, size);
  bump.fillStyle = '#9a9a9a';
  bump.fillRect(0, 0, size, size);
  glow.fillStyle = '#000000';
  glow.fillRect(0, 0, size, size);
  rough.fillStyle = '#e6e6e6';
  rough.fillRect(0, 0, size, size);

  if (style === 0) {
    for (let y = 0; y < size; y += 8) {
      const shift = (y / 8) % 2 === 0 ? 0 : 8;
      for (let x = -8; x < size; x += 16) {
        const v = Math.floor(rand() * 46) - 23;
        ctx.fillStyle = `rgb(${141 + v}, ${102 + v}, ${92 + v})`;
        ctx.fillRect(x + shift + 1, y + 1, 14, 6);
        bump.fillStyle = '#b4b4b4';
        bump.fillRect(x + shift + 1, y + 1, 14, 6);
      }
    }
  } else {
    for (let y = 0; y < size; y += 32) for (let x = 0; x < size; x += 64) {
      const v = Math.floor(rand() * 26) - 13;
      ctx.fillStyle = `rgb(${170 + v}, ${165 + v}, ${152 + v})`;
      ctx.fillRect(x + 1, y + 1, 62, 30);
    }
  }
  const lamps = ['#ffc56e', '#ffb14f', '#ffd694', '#ffe6bd', '#9fd4ff', '#ff9d5c'];
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const x = col * cell;
      const y = row * cell;
      const wide = style === 0 ? 62 : 70;
      const tall = style === 0 ? 84 : 94;
      const wx = x + (cell - wide) / 2;
      const wy = y + (style === 0 ? 22 : 12);
      // The surround, then the glass, sunk into the wall.
      ctx.fillStyle = style === 0 ? '#c0b3a0' : '#7a6748';
      ctx.fillRect(wx - 7, wy - 7, wide + 14, tall + 14);
      bump.fillStyle = '#d8d8d8';
      bump.fillRect(wx - 7, wy - 7, wide + 14, tall + 14);
      ctx.fillStyle = '#141c28';
      ctx.fillRect(wx, wy, wide, tall);
      const sheen = ctx.createLinearGradient(wx, wy, wx + wide, wy + tall);
      sheen.addColorStop(0, 'rgba(120, 160, 205, 0.55)');
      sheen.addColorStop(0.45, 'rgba(60, 88, 124, 0.25)');
      sheen.addColorStop(1, 'rgba(20, 30, 50, 0.1)');
      ctx.fillStyle = sheen;
      ctx.fillRect(wx, wy, wide, tall);
      bump.fillStyle = '#303030';
      bump.fillRect(wx, wy, wide, tall);
      rough.fillStyle = '#2c2c2c';
      rough.fillRect(wx, wy, wide, tall);
      // Whoever is home when the power comes back.
      if (rand() < 0.62) {
        glow.globalAlpha = 0.55 + rand() * 0.45;
        glow.fillStyle = lamps[Math.floor(rand() * lamps.length)];
        glow.fillRect(wx, wy, wide, tall);
        glow.globalAlpha = 1;
        const drop = glow.createLinearGradient(0, wy, 0, wy + tall);
        drop.addColorStop(0, 'rgba(0, 0, 0, 0)');
        drop.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
        glow.fillStyle = drop;
        glow.fillRect(wx, wy, wide, tall);
        if (rand() < 0.4) { glow.fillStyle = 'rgba(30, 10, 4, 0.75)'; glow.fillRect(wx, wy, wide, tall * (0.2 + rand() * 0.35)); }
        if (rand() < 0.3) { glow.fillStyle = 'rgba(30, 10, 4, 0.6)'; glow.fillRect(wx, wy, wide * 0.22, tall); glow.fillRect(wx + wide * 0.78, wy, wide * 0.22, tall); }
      }
      // Glazing bars.
      const bars = style === 0 ? '#d6ccba' : '#5b4c36';
      for (const layer of [ctx, glow]) {
        layer.fillStyle = layer === ctx ? bars : '#000000';
        layer.fillRect(wx + wide / 2 - 2, wy, 4, tall);
        layer.fillRect(wx, wy + tall * (style === 0 ? 0.48 : 0.3), wide, 4);
      }
      ctx.fillStyle = style === 0 ? '#cfc4b2' : '#8d7a58';
      ctx.fillRect(wx - 11, wy + tall + 5, wide + 22, 8);
      bump.fillStyle = '#ffffff';
      bump.fillRect(wx - 11, wy + tall + 5, wide + 22, 8);
      // Rain streaks under the sill.
      for (let s = 0; s < 4; s += 1) {
        ctx.fillStyle = `rgba(18, 20, 28, ${0.08 + rand() * 0.14})`;
        ctx.fillRect(wx - 8 + rand() * (wide + 12), wy + tall + 13, 2 + rand() * 5, 20 + rand() * 30);
      }
    }
  }
  if (style === 1) {
    for (let col = 0; col <= 8; col += 1) {
      const x = col * cell - 11;
      const pier = ctx.createLinearGradient(x, 0, x + 22, 0);
      pier.addColorStop(0, '#d8d2c2');
      pier.addColorStop(1, '#8f897c');
      ctx.fillStyle = pier;
      ctx.fillRect(x, 0, 22, size);
      bump.fillStyle = '#ffffff';
      bump.fillRect(x, 0, 22, size);
    }
  }
  return { map: finish(canvas, true, true), bump: finish(bumpCanvas, true, false), glow: finish(glowCanvas, true, true), rough: finish(roughCanvas, true, false) };
}

/** Tar paper, gravel, seams and old puddles, for the roofs. */
export function roofTextures(kit: Kit, seed: number): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  const size = 512;
  const body = fbmField(size, 4, 6, seed);
  const grain = fbmField(size, 128, 2, seed + 3);
  const wet = fbmField(size, 3, 3, seed + 9);
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  const height = new Float32Array(size * size);
  const shine = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
    const i = y * size + x;
    const seam = x % 128 < 4 || (y + (Math.floor(x / 128) % 2) * 128) % 256 < 4 ? 1 : 0;
    const shore = Math.min(1, Math.max(0, (wet[i] - 0.5) * 7.5));
    const puddle = shore * shore * (3 - 2 * shore);
    const shade = (0.62 + (body[i] - 0.5) * 0.7 + (grain[i] - 0.5) * 0.28) * (1 - seam * 0.35) * (1 - puddle * 0.45);
    image.data[i * 4] = Math.min(255, 128 * shade);
    image.data[i * 4 + 1] = Math.min(255, 136 * shade);
    image.data[i * 4 + 2] = Math.min(255, 150 * shade);
    image.data[i * 4 + 3] = 255;
    height[i] = 0.5 + ((grain[i] - 0.5) * 0.6 + (body[i] - 0.5) * 0.2 + seam * 0.26) * (1 - puddle);
    shine[i] = 0.86 - (body[i] - 0.5) * 0.3 - puddle * 0.58;
  }
  ctx.putImageData(image, 0, 0);
  return { map: finish(canvas, true, true), bump: reliefFrom(kit, size, height), rough: reliefFrom(kit, size, shine) };
}

/** Painted and scuffed metal: near white, so the colour comes from what it is put on. */
export function metalTextures(kit: Kit, seed: number): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const body = fbmField(size, 3, 6, seed);
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
    const i = y * size + x;
    const rust = Math.min(1, Math.max(0, (body[i] - 0.6) * 9));
    const v = 205 + (body[i] - 0.5) * 110;
    const line = y % 64 < 2 ? 0.62 : 1;
    image.data[i * 4] = Math.min(255, (v - rust * 50) * line);
    image.data[i * 4 + 1] = Math.min(255, (v - rust * 95) * line);
    image.data[i * 4 + 2] = Math.min(255, (v - rust * 125) * line);
    image.data[i * 4 + 3] = 255;
    const rivet = Math.hypot((x % 32) - 16, (y % 64) - 9) < 2.6 ? 0.4 : 0;
    height[i] = 0.4 + (body[i] - 0.5) * 0.3 + rivet - (y % 64 < 2 ? 0.3 : 0);
  }
  ctx.putImageData(image, 0, 0);
  return { map: finish(canvas, true, true), bump: reliefFrom(kit, size, height) };
}

/** Heavy woven cloth, near white, with its weave as relief. */
export function clothTextures(kit: Kit, seed: number): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const body = fbmField(size, 5, 4, seed);
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
    const i = y * size + x;
    const weave = 0.5 + 0.25 * Math.sin((x * Math.PI) / 4) + 0.25 * Math.sin((y * Math.PI) / 4);
    const v = 170 + body[i] * 90 + weave * 24;
    for (let c = 0; c < 3; c += 1) image.data[i * 4 + c] = Math.min(255, v);
    image.data[i * 4 + 3] = 255;
    height[i] = weave * 0.6 + body[i] * 0.4;
  }
  ctx.putImageData(image, 0, 0);
  return { map: finish(canvas, true, true), bump: reliefFrom(kit, size, height) };
}

/** The cape's cloth: near-black panels with dark seams and a faint woven sheen. */
export function sailTexture(kit: Kit): THREE.CanvasTexture {
  const size = 512;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  ctx.fillStyle = '#2a2e38';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#232731' : '#30353f';
    ctx.fillRect(60 + i * 118, 0, 56, size);
  }
  ctx.strokeStyle = 'rgba(8, 10, 14, 0.75)';
  ctx.lineWidth = 3;
  ctx.setLineDash([9, 7]);
  for (let i = 0; i < 5; i += 1) { ctx.beginPath(); ctx.moveTo(56 + i * 118, 0); ctx.lineTo(56 + i * 118, size); ctx.stroke(); }
  ctx.setLineDash([]);
  const weave = fbmField(128, 8, 3, 91);
  for (let y = 0; y < 128; y += 1) for (let x = 0; x < 128; x += 1) {
    const v = weave[y * 128 + x];
    ctx.fillStyle = v > 0.55 ? `rgba(120, 132, 160, ${((v - 0.55) * 0.35).toFixed(3)})` : `rgba(0, 0, 0, ${((0.55 - v) * 0.4).toFixed(3)})`;
    ctx.fillRect(x * 4, y * 4, 4, 4);
  }
  return finish(canvas, false, true);
}

/**
 * The bat emblem as one closed outline, 1 wide, centred on 0, y downward: two
 * pointed ears, wings swept up to their tips and a scalloped lower edge to a tail.
 */
export function batOutline(): Array<[number, number]> {
  const right: Array<[number, number]> = [];
  const curve = (from: [number, number], control: [number, number], to: [number, number]) => {
    for (let i = 1; i <= 6; i += 1) {
      const t = i / 6;
      const u = 1 - t;
      right.push([u * u * from[0] + 2 * u * t * control[0] + t * t * to[0], u * u * from[1] + 2 * u * t * control[1] + t * t * to[1]]);
    }
  };
  right.push([0, -0.075], [0.032, -0.15], [0.058, -0.072], [0.12, -0.07]);
  curve([0.12, -0.07], [0.3, -0.05], [0.5, -0.17]);
  right.push([0.44, 0.0]);
  curve([0.44, 0.0], [0.38, -0.03], [0.32, 0.05]);
  curve([0.32, 0.05], [0.25, 0.0], [0.17, 0.09]);
  curve([0.17, 0.09], [0.08, 0.04], [0, 0.2]);
  const left: Array<[number, number]> = [];
  for (let i = right.length - 2; i > 0; i -= 1) left.push([-right[i][0], right[i][1]]);
  return right.concat(left);
}

/** A gas balloon: broad stripes and a painted face, helpless with laughter. Pale, so each balloon can carry its own tint. */
export function balloonTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 256);
  const ctx = context(canvas);
  for (let i = 0; i < 12; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#c9a7b4';
    ctx.fillRect((i * 512) / 12, 0, 512 / 12 + 1, 256);
  }
  for (const cx of [128, 384]) {
    ctx.strokeStyle = '#3a1626';
    ctx.fillStyle = '#3a1626';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, 118, 30, 0, Math.PI); ctx.closePath(); ctx.fill();
    for (const side of [-1, 1]) {
      // Eyes squeezed shut with laughing.
      ctx.beginPath(); ctx.arc(cx + side * 26, 98, 13, Math.PI + 0.2, -0.2); ctx.stroke();
    }
    ctx.fillStyle = '#ff8f7a';
    ctx.beginPath(); ctx.arc(cx, 138, 13, 0, Math.PI * 2); ctx.fill();
  }
  return finish(canvas, true, true);
}

/** The names on the rooftop signs, four to a sheet, as light on black. */
export const SIGN_COUNT = 6;
export function signTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(1024, 1152);
  const ctx = context(canvas);
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 1024, 1152);
  const names: Array<[string, string]> = [['HOTEL ORLO', '#ff7a59'], ['GOTHAM ELECTRIC', '#ffd27a'], ['MOTH & SONS', '#63e0d0'], ['THE LARK', '#ff9fbe'], ['NIGHT FERRY', '#8fc4ff'], ['PELLA TEA', '#ffc05c']];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  names.forEach(([name, tint], i) => {
    const y = i * 192;
    ctx.strokeStyle = tint;
    ctx.lineWidth = 7;
    ctx.strokeRect(18, y + 18, 988, 156);
    ctx.fillStyle = tint;
    ctx.font = '700 112px Georgia, serif';
    ctx.fillText(name, 512, y + 100, 920);
  });
  return finish(canvas, false, true);
}

/** Street asphalt with lane lines, seen far below. One tile is one city lot. */
export function streetTextures(kit: Kit, seed: number): { map: THREE.CanvasTexture; glow: THREE.CanvasTexture } {
  const size = 512;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const glowCanvas = kit.canvas2d(size, size);
  const glow = context(glowCanvas);
  const body = fbmField(size, 8, 5, seed);
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i += 1) {
    const v = 34 + body[i] * 44;
    image.data[i * 4] = v;
    image.data[i * 4 + 1] = v + 4;
    image.data[i * 4 + 2] = v + 11;
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  ctx.fillStyle = 'rgba(210, 205, 180, 0.7)';
  for (let i = 0; i < 8; i += 1) { ctx.fillRect(i * 64 + 12, size - 3, 34, 3); ctx.fillRect(i * 64 + 12, 0, 34, 3); ctx.fillRect(0, i * 64 + 12, 3, 34); ctx.fillRect(size - 3, i * 64 + 12, 3, 34); }
  glow.fillStyle = '#000000';
  glow.fillRect(0, 0, size, size);
  // Pools under the street lamps.
  for (const [x, y] of [[40, 40], [256, 34], [472, 40], [34, 256], [478, 256], [40, 472], [256, 478], [472, 472]]) {
    const pool = glow.createRadialGradient(x, y, 2, x, y, 80);
    pool.addColorStop(0, 'rgba(255, 196, 116, 1)');
    pool.addColorStop(0.4, 'rgba(255, 150, 70, 0.4)');
    pool.addColorStop(1, 'rgba(255, 120, 40, 0)');
    glow.fillStyle = pool;
    glow.fillRect(x - 80, y - 80, 160, 160);
  }
  return { map: finish(canvas, true, true), glow: finish(glowCanvas, true, true) };
}

/** Light fading along a beam: bright at the lamp, nothing at the far end. */
export function beamTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(8, 256);
  const ctx = context(canvas);
  const fade = ctx.createLinearGradient(0, 0, 0, 256);
  fade.addColorStop(0, 'rgba(255, 255, 255, 1)');
  fade.addColorStop(0.35, 'rgba(255, 255, 255, 0.42)');
  fade.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 8, 256);
  return finish(canvas, false, true);
}

/** A great lamp's lens: rings of cut glass round a clear middle. */
export function lensTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 256);
  const ctx = context(canvas);
  ctx.fillStyle = '#8fa3ad';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 9; i > 0; i -= 1) {
    const r = 128 * Math.sqrt(i / 9);
    const ring = ctx.createRadialGradient(128, 128, r * 0.8, 128, 128, r);
    ring.addColorStop(0, '#eef6f8');
    ring.addColorStop(0.86, '#a9c0ca');
    ring.addColorStop(1, '#4d626e');
    ctx.fillStyle = ring;
    ctx.beginPath(); ctx.arc(128, 128, r, 0, Math.PI * 2); ctx.fill();
  }
  return finish(canvas, false, true);
}

/** Small crossing waves for the bay, as relief and as the shade between them. */
export function waterTextures(kit: Kit, seed: number): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const slow = fbmField(size, 4, 4, seed);
  const quick = fbmField(size, 16, 3, seed + 5);
  const height = new Float32Array(size * size);
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < height.length; i += 1) {
    const crest = 1 - Math.abs(slow[i] * 2 - 1);
    height[i] = crest * 0.6 + (1 - Math.abs(quick[i] * 2 - 1)) * 0.4;
    const v = 120 + height[i] * 130;
    image.data[i * 4] = v * 0.86; image.data[i * 4 + 1] = v * 0.95; image.data[i * 4 + 2] = v; image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return { map: finish(canvas, true, true), bump: reliefFrom(kit, size, height) };
}

/** The Bat-Signal's mark: a dark bat cut from a bright disc of light, as it falls on the cloud. */
export function signalTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 512);
  const ctx = context(canvas);
  const halo = ctx.createRadialGradient(256, 256, 60, 256, 256, 256);
  halo.addColorStop(0, 'rgba(255, 236, 170, 0.5)');
  halo.addColorStop(0.75, 'rgba(255, 210, 120, 0.16)');
  halo.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 512, 512);
  const disc = ctx.createRadialGradient(256, 256, 20, 256, 256, 180);
  disc.addColorStop(0, '#fff6d8');
  disc.addColorStop(0.85, '#ffe39a');
  disc.addColorStop(1, 'rgba(255, 214, 120, 0.4)');
  ctx.fillStyle = disc;
  ctx.beginPath(); ctx.ellipse(256, 256, 190, 140, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  batOutline().forEach(([x, y], i) => { if (i === 0) ctx.moveTo(256 + x * 330, 262 + y * 330); else ctx.lineTo(256 + x * 330, 262 + y * 330); });
  ctx.closePath();
  ctx.fill();
  return finish(canvas, false, true);
}
