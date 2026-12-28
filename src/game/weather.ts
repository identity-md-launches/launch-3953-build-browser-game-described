// The weather of the run: rain over the dark city, thinning with every district
// that is lit, and lightning far off while it lasts. One draw call for the rain.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Plan } from './layout';
import type { Particles } from './particles';
import { makeRng } from './textures';

const VERTEX = `
attribute vec4 aSeed;
uniform float uTime;
uniform float uAmount;
uniform vec3 uEye;
uniform vec3 uMove;
varying float vFade;
void main() {
  vec3 room = vec3(46.0, 32.0, 46.0);
  vec3 fall = vec3(3.4, -25.0 - aSeed.w * 9.0, 1.6);
  vec3 p = mod(aSeed.xyz * room + fall * uTime - uEye, room) - room * 0.5 + uEye;
  vec3 way = normalize(fall - uMove * 0.55);
  vec3 seen = cameraPosition - p;
  float away = length(seen);
  vec3 side = normalize(cross(way, seen));
  p += way * position.y * (0.5 + aSeed.w * 0.5) + side * position.x * (0.004 + away * 0.0007);
  float on = step(fract(aSeed.w * 7.31), uAmount);
  vFade = on * smoothstep(23.0, 9.0, away) * smoothstep(0.7, 2.6, away) * (1.0 - position.y * 0.75);
  gl_Position = on > 0.5 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;

const FRAGMENT = `
varying float vFade;
uniform vec3 uTint;
void main() {
  gl_FragColor = vec4(uTint, vFade * 0.24);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const BOLTS = 3;

export interface Weather {
  /** 1 as lightning strikes, falling to 0. */
  bolt: number;
  /** 0 to 1: how hard it is raining now. */
  rain: number;
  reset(): void;
  update(dt: number, wanted: number, focus: THREE.Vector3, velocity: THREE.Vector3, camera: THREE.PerspectiveCamera, thunder: (() => void) | null): void;
}

/** One jagged fork, 260 metres tall, as thin ribbons facing +z. */
function boltGeometry(seed: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const position: number[] = [];
  const fork = (x: number, y: number, end: number, width: number, lean: number, depth: number) => {
    let px = x;
    let py = y;
    let w = width;
    while (py > end) {
      const nx = px + (rand() - 0.5) * 26 + lean;
      const ny = py - 9 - rand() * 15;
      const nw = w * 0.93;
      position.push(px - w, py, 0, px + w, py, 0, nx - nw, ny, 0, nx - nw, ny, 0, px + w, py, 0, nx + nw, ny, 0);
      if (depth > 0 && rand() < 0.3) fork(nx, ny, ny - 50 - rand() * 40, nw * 0.5, (rand() < 0.5 ? -1 : 1) * 9, depth - 1);
      px = nx; py = ny; w = nw;
    }
  };
  fork(0, 260, 0, 1.5, 0, 2);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  return geometry;
}

export function buildWeather(kit: Kit, scene: THREE.Scene, plan: Plan, particles: Particles): Weather {
  const count = kit.quality === 'low' ? 420 : kit.quality === 'medium' ? 1300 : 2200;
  const rand = makeRng(4711);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < seeds.length; i += 1) seeds[i] = rand();
  geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4));
  geometry.instanceCount = count;
  const uniforms = { uTime: { value: 0 }, uAmount: { value: 1 }, uEye: { value: new THREE.Vector3() }, uMove: { value: new THREE.Vector3() }, uTint: { value: new THREE.Color(0.62, 0.76, 0.95) } };
  const drops = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  drops.frustumCulled = false;
  drops.renderOrder = 7;
  scene.add(drops);

  const boltMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 6, 9), transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  const bolts = Array.from({ length: BOLTS }, (_unused, i) => {
    const mesh = new THREE.Mesh(boltGeometry(31 + i * 7), boltMaterial);
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = -5;
    scene.add(mesh);
    return mesh;
  });

  let next = 9;
  let age = 9;
  let rumble = 0;
  const weather: Weather = {
    bolt: 0,
    rain: 1,
    reset() { weather.rain = 1; weather.bolt = 0; next = 9; age = 9; rumble = 0; },
    update(dt, wanted, focus, velocity, camera, thunder) {
      weather.rain += (wanted - weather.rain) * Math.min(1, dt * 0.35);
      uniforms.uTime.value += dt;
      uniforms.uAmount.value = weather.rain;
      uniforms.uEye.value.copy(camera.position);
      uniforms.uMove.value.lerp(velocity, Math.min(1, dt * 6));
      drops.visible = weather.rain > 0.02;

      // Drops breaking on the roofs round the player.
      const splashes = weather.rain * dt * (kit.quality === 'low' ? 30 : 110);
      for (let i = 0; i < Math.floor(splashes + Math.random()); i += 1) {
        const a = Math.random() * Math.PI * 2;
        const r = 1 + Math.sqrt(Math.random()) * 13;
        const x = focus.x + Math.cos(a) * r;
        const z = focus.z + Math.sin(a) * r;
        const y = plan.floor(x, z, focus.y + 4, 0, 0);
        if (y < 2 || focus.y - y > 12) continue;
        for (let k = 0; k < 2; k += 1) particles.emit({ x, y: y + 0.05, z, vx: (Math.random() - 0.5) * 1.6, vy: 1.1 + Math.random() * 0.9, vz: (Math.random() - 0.5) * 1.6, life: 0.2, size: 0.07, r: 0.4, g: 0.52, b: 0.66, lift: -9 });
      }

      // Lightning, always far off. The thunder comes after it, late.
      age += dt;
      next -= dt;
      if (rumble > 0) { rumble -= dt; if (rumble <= 0 && thunder) thunder(); }
      if (next <= 0 && weather.rain > 0.3) {
        next = 13 + Math.random() * 16;
        age = 0;
        rumble = 1.4 + Math.random() * 1.6;
        const heading = Math.atan2(camera.position.x - focus.x, camera.position.z - focus.z) + Math.PI + (Math.random() - 0.5) * 1.5;
        const chosen = Math.floor(Math.random() * BOLTS);
        bolts.forEach((mesh, i) => { mesh.visible = i === chosen; });
        const mesh = bolts[chosen];
        mesh.position.set(camera.position.x + Math.sin(heading) * 620, 10, camera.position.z + Math.cos(heading) * 620);
        mesh.rotation.y = heading + Math.PI;
      }
      // Two beats of light, the second weaker. With reduced motion, one slow glow and no fork.
      const flicker = kit.reducedMotion ? Math.max(0, 1 - Math.abs(age - 0.7) / 0.7) * 0.22 : Math.max(0, 1 - age * 7) + Math.max(0, 1 - Math.abs(age - 0.24) * 9) * 0.6;
      weather.bolt = Math.min(1, flicker);
      boltMaterial.opacity = kit.reducedMotion ? 0 : weather.bolt;
      if (age > 0.6) for (const mesh of bolts) mesh.visible = false;
    },
  };
  return weather;
}
