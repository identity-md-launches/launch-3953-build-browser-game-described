// What is drawn over the view on the kit's HUD canvas: a compass strip, a
// marker for each place the player has to go, the bracket where the grapple
// line would bite, the ring that fills while a generator is cranked, a warning
// near the street, and the dark and red edges of the screen.
//
// The compass and the markers are laid out three ways: for a wide view, for an
// upright phone and for a phone on its side. On a phone they keep to the room
// the kit's own heads-up display leaves (see hudroom.ts).
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { hudRoom } from './hudroom';
import type { Word } from './impact';

export interface Marker { x: number; y: number; z: number; color: string; urgent?: boolean; /** Only on the compass, not in the view. */ quiet?: boolean }

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  markers: Marker[];
  playerX: number;
  playerZ: number;
  health: number;
  /** 1 right after a hit, falling to 0. */
  hurt: number;
  /** Where the last blow came from. */
  hurtX: number;
  hurtZ: number;
  /** Where the grapple would bite, or null. pop: it is a balloon. */
  hook: { x: number; y: number; z: number; pop: boolean } | null;
  /** 0 to 1: how nearly a Glare has the player, and whether one does. */
  lock: number;
  locked: boolean;
  /** Words rising from where something just happened. */
  words: Word[];
  /** 0 to 1: standing in the gas. */
  gassed: number;
  /** 1 as a flash goes off, falling to 0. */
  flash: number;
  /** 0 to 1: how near the street is under a falling player. */
  street: number;
  /** What to do about it. */
  streetWords: string;
  /** Where the cranking ring goes and how full it is, or null. */
  channel: { x: number; y: number; z: number; progress: number } | null;
  reducedMotion: boolean;
  time: number;
}

const view = new THREE.Vector3();
const forward = new THREE.Vector3();
const FONT = '600 12px system-ui, -apple-system, Segoe UI, sans-serif';
const STRONG = '700 17px system-ui, -apple-system, Segoe UI, sans-serif';
const placed: number[] = [];

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, state: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Dark corners always; red edges when the player is badly hurt or was just hit.
  const corner = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.56);
  corner.addColorStop(0, 'rgba(0, 0, 0, 0)');
  corner.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
  ctx.fillStyle = corner;
  ctx.fillRect(0, 0, w, h);
  const low = Math.max(0, 0.55 - state.health) / 0.55;
  const throb = state.reducedMotion ? 0.8 : 0.7 + 0.3 * Math.sin(state.time * 5);
  const red = Math.min(0.75, low * 0.4 * throb + (state.reducedMotion ? 0 : state.hurt * 0.5));
  if (red > 0.01) {
    const edge = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.55);
    edge.addColorStop(0, 'rgba(190, 30, 20, 0)');
    edge.addColorStop(1, `rgba(190, 30, 20, ${red.toFixed(3)})`);
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);
  }

  if (state.gassed > 0.01) {
    const edge = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.15, w / 2, h / 2, Math.hypot(w, h) * 0.55);
    edge.addColorStop(0, 'rgba(70, 170, 90, 0)');
    edge.addColorStop(1, `rgba(60, 150, 80, ${(state.gassed * 0.6).toFixed(3)})`);
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);
  }
  if (state.flash > 0.01 && !state.reducedMotion) {
    ctx.fillStyle = `rgba(214, 240, 255, ${(state.flash * state.flash * 0.14).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }

  const camera = state.camera;
  camera.getWorldDirection(forward);
  const heading = Math.atan2(forward.x, -forward.z);

  // Compass strip. Top centre on a wide view. On an upright phone it goes under the objective and the
  // pause button; on a phone on its side, into the gap between them, or under the objective if that is too small.
  const room = hudRoom(layout);
  const phone = room.shape !== 'wide';
  let stripWidth = Math.min(360, w * 0.5);
  let cx = w / 2;
  let top = 18;
  // The part of the view the markers may use.
  let fieldLeft = 0;
  let fieldRight = w;
  let fieldTop = 0;
  let fieldBottom = h;
  if (phone) {
    const gap = room.slot.r - room.slot.l;
    if (room.shape === 'side' && gap >= 150) {
      stripWidth = Math.min(360, gap);
      cx = (room.slot.l + room.slot.r) / 2;
      top = room.slot.t + 10;
      fieldTop = room.clear.t;
    } else {
      stripWidth = Math.min(360, room.clear.r - room.clear.l);
      cx = (room.clear.l + room.clear.r) / 2;
      top = room.clear.t + 10;
      fieldTop = top + 24;
    }
    fieldRight = room.shape === 'side' ? room.clear.r : w;
    fieldBottom = Math.max(fieldTop + 60, room.clear.b);
  }
  // On a narrow window a long objective reaches the middle: the strip gives way, and goes under it if it must.
  if (!phone && layout.objective) {
    const beside = (w / 2 - layout.objective.right - 14) * 2;
    if (beside >= 200) stripWidth = Math.min(stripWidth, beside); else top = layout.objective.bottom + 20;
  }
  ctx.font = FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(8, 12, 20, 0.45)';
  ctx.fillRect(cx - stripWidth / 2, top - 10, stripWidth, 20);
  const span = Math.PI * 0.6;
  const onStrip = (bearing: number): number | null => {
    let rel = bearing - heading;
    while (rel > Math.PI) rel -= Math.PI * 2;
    while (rel < -Math.PI) rel += Math.PI * 2;
    if (Math.abs(rel) > span) return null;
    return cx + (rel / span) * (stripWidth / 2 - 8);
  };
  const letters: Array<[string, number]> = [['N', 0], ['E', Math.PI / 2], ['S', Math.PI], ['W', -Math.PI / 2]];
  for (const [letter, bearing] of letters) {
    const x = onStrip(bearing);
    if (x === null) continue;
    ctx.fillStyle = letter === 'N' ? 'rgba(255, 230, 190, 0.95)' : 'rgba(210, 220, 240, 0.6)';
    ctx.fillText(letter, x, top);
  }
  for (let tick = 0; tick < 8; tick += 1) {
    const x = onStrip((tick / 8) * Math.PI * 2 + Math.PI / 8);
    if (x === null) continue;
    ctx.fillStyle = 'rgba(210, 220, 240, 0.3)';
    ctx.fillRect(x - 0.5, top - 4, 1, 8);
  }
  ctx.fillStyle = 'rgba(255, 230, 190, 0.9)';
  ctx.beginPath();
  ctx.moveTo(cx, top + 15);
  ctx.lineTo(cx - 5, top + 21);
  ctx.lineTo(cx + 5, top + 21);
  ctx.closePath();
  ctx.fill();

  // Markers.
  const margin = phone ? 34 : 46;
  placed.length = 0;
  const tanHalf = Math.tan((camera.fov * Math.PI) / 360);
  if (phone) {
    // On a narrow view the arrows at the edges also step clear of the markers in view: note where those are first.
    for (const marker of state.markers) {
      if (marker.quiet || Math.hypot(marker.x - state.playerX, marker.z - state.playerZ) < 6) continue;
      view.set(marker.x, marker.y, marker.z).applyMatrix4(camera.matrixWorldInverse);
      if (view.z >= -0.1) continue;
      const qx = w / 2 + (view.x / (-view.z * tanHalf * camera.aspect)) * (w / 2);
      const qy = h / 2 - (view.y / (-view.z * tanHalf)) * (h / 2);
      if (qx > fieldLeft + margin && qx < fieldRight - margin && qy > fieldTop + 12 && qy < fieldBottom - 26) placed.push(qx, qy + 9, 24, 16);
    }
  }
  /** Whether a box that size, centred there, would touch anything already placed. */
  const taken = (x: number, y: number, halfWide: number, halfTall: number): boolean => {
    for (let i = 0; i < placed.length; i += 4) if (Math.abs(placed[i] - x) < placed[i + 2] + halfWide && Math.abs(placed[i + 1] - y) < placed[i + 3] + halfTall) return true;
    return false;
  };
  for (const marker of state.markers) {
    const distance = Math.hypot(marker.x - state.playerX, marker.z - state.playerZ);
    const bearing = Math.atan2(marker.x - camera.position.x, -(marker.z - camera.position.z));
    const pip = onStrip(bearing);
    ctx.fillStyle = marker.color;
    if (pip !== null) {
      ctx.beginPath();
      ctx.arc(pip, top + 6, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    view.set(marker.x, marker.y, marker.z).applyMatrix4(camera.matrixWorldInverse);
    const depth = -view.z;
    let sx = 0;
    let sy = 0;
    let inside = false;
    if (depth > 0.1) {
      sx = w / 2 + (view.x / (depth * tanHalf * camera.aspect)) * (w / 2);
      sy = h / 2 - (view.y / (depth * tanHalf)) * (h / 2);
      inside = phone
        ? sx > fieldLeft + margin && sx < fieldRight - margin && sy > fieldTop + 12 && sy < fieldBottom - 26
        : sx > margin && sx < w - margin && sy > margin + 30 && sy < h - margin;
    }
    if (distance < 6 || marker.quiet) continue;
    const pulse = marker.urgent && !state.reducedMotion ? 1 + 0.15 * Math.sin(state.time * 6) : 1;
    if (inside) {
      const size = 6 * pulse;
      ctx.globalAlpha = Math.min(1, 0.35 + distance / 40);
      ctx.beginPath();
      ctx.moveTo(sx, sy - size);
      ctx.lineTo(sx + size, sy);
      ctx.lineTo(sx, sy + size);
      ctx.lineTo(sx - size, sy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(240, 236, 226, 0.9)';
      ctx.fillText(`${Math.round(distance)} m`, sx, sy + size + 11);
      ctx.globalAlpha = 1;
    } else {
      // Off screen: an arrow on the edge, pointing the way.
      let dx = view.x;
      let dy = -view.y;
      // Behind the camera: send the arrow to the bottom edge, on the side to turn towards.
      if (depth <= 0.1) { dy = Math.abs(dy) + Math.abs(view.z) * 0.5 + 0.001; if (Math.abs(dx) < 0.001) dx = 0.001; }
      const angle = Math.atan2(dy, dx);
      const rx = phone ? (fieldRight - fieldLeft) / 2 - margin : w / 2 - margin;
      const ry = phone ? Math.max(20, (fieldBottom - fieldTop) / 2 - 18) : h / 2 - margin - 10;
      const scale = 1 / Math.max(Math.abs(Math.cos(angle)) / rx, Math.abs(Math.sin(angle)) / ry);
      let ex = (phone ? (fieldLeft + fieldRight) / 2 : w / 2) + Math.cos(angle) * scale;
      // Kept above the meters and counters along the bottom.
      let ey = phone ? (fieldTop + fieldBottom) / 2 + Math.sin(angle) * scale : Math.min(h - 124, h / 2 + 10 + Math.sin(angle) * scale);
      // On a tablet, where the kit shows its action buttons on a wide view: not under them.
      if (!phone && room.touch && ex > room.buttons.l - 30 && ey > room.buttons.t - 24 && ey < room.buttons.b + 24) ex = room.buttons.l - 30;
      const words = `${Math.round(distance)} m`;
      const wordsX = ex - Math.cos(angle) * 34;
      const wordsDown = -Math.sin(angle) * 20;
      let worded = true;
      if (phone) {
        // On a narrow view an arrow and its distance take the nearest free row on their edge, instead of sitting on
        // another arrow or on a marker in view. With no row free the arrow goes without its distance.
        const half = ctx.measureText(words).width / 2 + 3;
        worded = false;
        for (let step = 0; step < 28 && !worded; step += 1) {
          for (const sign of step === 0 ? [1] : [1, -1]) {
            const y = ey + sign * step * 8;
            if (y < fieldTop + 10 || y > fieldBottom - 10) continue;
            if (taken(ex, y, 13, 10) || taken(wordsX, y + wordsDown, half, 9)) continue;
            ey = y;
            worded = true;
            break;
          }
        }
        if (worded) placed.push(ex, ey, 13, 10, wordsX, ey + wordsDown, half, 9);
      }
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(11 * pulse, 0);
      ctx.lineTo(-6, -7 * pulse);
      ctx.lineTo(-2, 0);
      ctx.lineTo(-6, 7 * pulse);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = 'rgba(240, 236, 226, 0.85)';
      if (worded) ctx.fillText(words, wordsX, ey + wordsDown);
    }
  }

  // Where the hook would bite: four corners round the spot, or a broken circle round a balloon.
  if (state.hook) {
    view.set(state.hook.x, state.hook.y, state.hook.z).applyMatrix4(camera.matrixWorldInverse);
    const depth = -view.z;
    if (depth > 0.1) {
      const sx = w / 2 + (view.x / (depth * tanHalf * camera.aspect)) * (w / 2);
      const sy = h / 2 - (view.y / (depth * tanHalf)) * (h / 2);
      if (sx > fieldLeft + 20 && sx < fieldRight - 20 && sy > fieldTop + 14 && sy < fieldBottom - 14) {
        const pop = state.hook.pop;
        const arm = pop ? 15 : 11;
        ctx.lineCap = 'round';
        for (const under of [true, false]) {
          ctx.lineWidth = under ? 5 : 2.4;
          ctx.strokeStyle = under ? 'rgba(6, 12, 20, 0.6)' : pop ? 'rgba(255, 138, 120, 1)' : 'rgba(122, 240, 220, 1)';
          ctx.beginPath();
          if (pop) {
            for (let i = 0; i < 4; i += 1) {
              const a = (i * Math.PI) / 2 + 0.35;
              ctx.moveTo(sx + Math.cos(a) * arm, sy + Math.sin(a) * arm);
              ctx.arc(sx, sy, arm, a, a + 0.87);
            }
          } else {
            for (const px of [-1, 1]) for (const py of [-1, 1]) {
              ctx.moveTo(sx + px * arm, sy + py * (arm - 6));
              ctx.lineTo(sx + px * arm, sy + py * arm);
              ctx.lineTo(sx + px * (arm - 6), sy + py * arm);
            }
          }
          ctx.stroke();
        }
      }
    }
  }

  // How nearly a Glare has the player: a ring that closes round the crosshair, and breaks open when it lets go.
  const midX = w / 2;
  const midY = h / 2;
  if (state.lock > 0.03) {
    const size = 30;
    ctx.lineCap = 'butt';
    for (const under of [true, false]) {
      ctx.lineWidth = under ? 6 : 3;
      ctx.strokeStyle = under ? 'rgba(6, 12, 20, 0.55)' : state.locked ? 'rgba(255, 138, 120, 1)' : 'rgba(255, 232, 170, 0.95)';
      ctx.beginPath();
      for (const side of [-1, 1]) {
        const middle = side < 0 ? Math.PI : 0;
        const half = (Math.PI / 2) * state.lock;
        ctx.moveTo(midX + Math.cos(middle - half) * size, midY + Math.sin(middle - half) * size);
        ctx.arc(midX, midY, size, middle - half, middle + half);
      }
      ctx.stroke();
    }
  }
  // Which way the last blow came from.
  if (state.hurt > 0.05) {
    const from = Math.atan2(state.hurtX - state.playerX, -(state.hurtZ - state.playerZ)) - heading - Math.PI / 2;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.strokeStyle = `rgba(255, 96, 78, ${Math.min(1, state.hurt * 1.3).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(midX, midY, Math.min(w, h) * 0.17, from - 0.3, from + 0.3);
    ctx.stroke();
  }
  // Words rising from where it happened.
  ctx.font = STRONG;
  for (const word of state.words) {
    view.set(word.x, word.y, word.z).applyMatrix4(camera.matrixWorldInverse);
    const depth = -view.z;
    if (depth < 0.5) continue;
    const half = ctx.measureText(word.text).width / 2 + 4;
    const across = view.x / (depth * tanHalf * camera.aspect);
    if (Math.abs(across) > 1.1) continue;
    // Inside the part of the view the kit leaves alone, whatever the shape, and under the compass.
    const wordsTop = Math.max(fieldTop, layout.free.top, top + 24) + 14;
    const wordsBottom = Math.min(phone ? fieldBottom : h - 130, layout.free.bottom) - 16;
    const sx = Math.max(Math.max(fieldLeft, layout.free.left) + half + 8, Math.min(Math.min(fieldRight, layout.free.right) - half - 8, w / 2 + across * (w / 2)));
    const sy = Math.max(wordsTop, Math.min(wordsBottom, h / 2 - (view.y / (depth * tanHalf)) * (h / 2)));
    ctx.globalAlpha = Math.min(1, word.age * 12) * Math.min(1, (1.3 - word.age) * 3);
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(6, 12, 20, 0.75)';
    ctx.strokeText(word.text, sx, sy);
    ctx.fillStyle = word.tone === 'good' ? '#ffdf9a' : '#ffb0a0';
    ctx.fillText(word.text, sx, sy);
  }
  ctx.globalAlpha = 1;
  ctx.font = FONT;

  // Too low: say so, and say what to do.
  if (state.street > 0.02) {
    const blink = state.reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(state.time * 14);
    const x = phone ? (fieldLeft + fieldRight) / 2 : w / 2;
    const y = Math.min(fieldBottom - 24, phone ? (fieldTop + fieldBottom) / 2 + 54 : h * 0.64);
    ctx.font = STRONG;
    const half = ctx.measureText(state.streetWords).width / 2 + 14;
    ctx.globalAlpha = Math.min(1, state.street * 2) * blink;
    ctx.fillStyle = 'rgba(120, 22, 16, 0.92)';
    ctx.fillRect(x - half, y - 16, half * 2, 32);
    ctx.fillStyle = '#fff3e2';
    ctx.fillText(state.streetWords, x, y + 1);
    ctx.globalAlpha = 1;
    ctx.font = FONT;
  }

  // The ring that fills while cranking. It sits over the machine where it can, and is held inside the
  // free part of the view, clear of the kit's buttons, with room for its full outer edge, whatever the camera does.
  if (state.channel) {
    const RADIUS = 20;
    // The stroke is 5 wide, so the ring reaches 22.5 from its centre; 6 more keeps it off the buttons.
    const reach = RADIUS + 2.5 + 6;
    const free = layout.free;
    view.set(state.channel.x, state.channel.y, state.channel.z).applyMatrix4(camera.matrixWorldInverse);
    const depth = -view.z;
    let sx = (free.left + free.right) / 2;
    let sy = free.bottom - reach;
    if (depth > 0.1) {
      sx = w / 2 + (view.x / (depth * tanHalf * camera.aspect)) * (w / 2);
      sy = h / 2 - (view.y / (depth * tanHalf)) * (h / 2);
    }
    const within = (value: number, low: number, high: number): number => (high - low < reach * 2 ? (low + high) / 2 : Math.min(high - reach, Math.max(low + reach, value)));
    sx = within(sx, free.left, free.right);
    sy = within(sy, free.top, free.bottom);
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(10, 14, 22, 0.6)';
    ctx.beginPath();
    ctx.arc(sx, sy, RADIUS, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 198, 104, 0.98)';
    ctx.beginPath();
    ctx.arc(sx, sy, RADIUS, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, state.channel.progress));
    ctx.stroke();
  }
}
