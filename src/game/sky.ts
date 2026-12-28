// The night over Gotham: the dome with its moon, stars and slow cloud, the
// light that comes from it, the mist lying in the streets, and the small sky
// every surface reflects.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { mistTexture } from './textures';

const MOON = new THREE.Vector3(-0.42, 0.5, -0.62).normalize();

const DOME_VERTEX = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const DOME_FRAGMENT = `
varying vec3 vDir;
uniform float uTime;
uniform float uWarm;
uniform vec3 uMoon;
uniform float uRain;
uniform float uBolt;
uniform float uDawn;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloud(vec2 p) { return noise(p) * 0.5 + noise(p * 2.1) * 0.27 + noise(p * 4.3) * 0.15 + noise(p * 8.7) * 0.08; }
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 low = mix(vec3(0.075, 0.15, 0.21), vec3(0.30, 0.17, 0.13), uWarm);
  vec3 high = mix(vec3(0.012, 0.022, 0.065), vec3(0.07, 0.10, 0.27), uDawn);
  // Morning comes from behind the lamp, low and broad.
  float east = 0.5 + 0.5 * dot(normalize(d.xz + vec2(0.0001)), vec2(0.35, 0.94));
  low = mix(low, mix(vec3(0.42, 0.20, 0.27), vec3(1.05, 0.46, 0.2), east), uDawn);
  vec3 c = mix(low, high, pow(up, mix(0.42, 0.34, uWarm)));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.32, 0.42, 0.55) * pow(m, 9.0) * 0.32;
  vec2 field = d.xz / (0.35 + up) * 130.0;
  vec2 cell = floor(field);
  float star = step(0.9955, hash(cell)) * smoothstep(0.08, 0.35, up) * smoothstep(0.42, 0.06, length(fract(field) - 0.5)) * (1.0 - uRain * 0.8) * (1.0 - uDawn * 0.8);
  c += vec3(0.75, 0.85, 1.0) * star * (0.5 + 0.5 * sin(uTime * 1.5 + hash(cell + 3.0) * 60.0));
  float disc = smoothstep(0.99885, 0.9992, m);
  c += vec3(1.7, 1.65, 1.45) * disc * (0.78 + 0.22 * noise(d.xy * 90.0));
  vec2 q = d.xz / (0.18 + up) * 1.15 + vec2(uTime * 0.006, uTime * 0.002);
  float body = cloud(q);
  float k = smoothstep(0.5 - uRain * 0.16, 0.8 - uRain * 0.08, body) * smoothstep(0.02, 0.2, up);
  vec3 lit = mix(vec3(0.05, 0.075, 0.12), vec3(0.42, 0.5, 0.6), pow(m, 4.0)) + vec3(0.15, 0.075, 0.04) * uWarm * (1.0 - up) + vec3(0.55, 0.26, 0.2) * uDawn * (1.0 - up * 0.7);
  // Lightning is inside the cloud: its edges catch first.
  lit += vec3(0.42, 0.52, 0.8) * uBolt * (0.35 + body);
  c += vec3(0.10, 0.13, 0.2) * uBolt;
  c = mix(c, lit, k * 0.78);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** A small sky to reflect, made once: cold above, dark below, the moon on one side and a warm glow low on the other. */
function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 12);
  const position = dome.getAttribute('position');
  const colors = new Float32Array(position.count * 3);
  for (let i = 0; i < position.count; i += 1) {
    const t = Math.min(1, Math.max(0, position.getY(i) / 40 + 0.5));
    colors[i * 3] = 0.03 + t * 0.12;
    colors[i * 3 + 1] = 0.045 + t * 0.19;
    colors[i * 3 + 2] = 0.07 + t * 0.32;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const lamp = (x: number, y: number, z: number, radius: number, r: number, g: number, b: number) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) }));
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  lamp(MOON.x * 15, MOON.y * 15, MOON.z * 15, 3, 4, 5, 7);
  lamp(9, 1, 11, 2.6, 6, 3.2, 1.4);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const texture = maker.fromScene(scene, 0.05).texture;
  maker.dispose();
  return texture;
}

export interface Sky {
  /** warm: 0 to 1, how much of the city is lit. */
  update(dt: number, time: number, focus: THREE.Vector3, camera: THREE.PerspectiveCamera, warm: number, air: Air): void;
}

/** The weather as the sky shows it, each 0 to 1: rain, lightning, and the morning after a win. */
export interface Air { rain: number; bolt: number; dawn: number }

export function buildSky(kit: Kit, scene: THREE.Scene): Sky {
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.55;
  const cold = new THREE.Color(0x1b3346);
  const warmFog = new THREE.Color(0x4a3a3a);
  const dawnFog = new THREE.Color(0x9a6a5c);
  const moonlight = new THREE.Color(0xbcd2f2);
  const sunrise = new THREE.Color(0xffc49a);
  const fog = new THREE.FogExp2(0x1b3346, kit.quality === 'low' ? 0.0052 : 0.0042);
  scene.fog = fog;

  const uniforms = { uTime: { value: 0 }, uWarm: { value: 0 }, uMoon: { value: MOON }, uRain: { value: 1 }, uBolt: { value: 0 }, uDawn: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 20), new THREE.ShaderMaterial({ uniforms, vertexShader: DOME_VERTEX, fragmentShader: DOME_FRAGMENT, side: THREE.BackSide, depthWrite: false }));
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  scene.add(dome);

  const hemisphere = new THREE.HemisphereLight(0x7fa3cc, 0x2a2733, 0.85);
  scene.add(hemisphere);
  const moon = new THREE.DirectionalLight(0xbcd2f2, 2.1);
  moon.castShadow = true;
  // The shadow map follows the quality tier, also when it is changed in Settings mid-visit.
  const detailFor = (): number => (kit.quality === 'high' ? 2048 : 1024);
  moon.shadow.mapSize.set(detailFor(), detailFor());
  const fitShadow = () => {
    const detail = detailFor();
    if (moon.shadow.mapSize.x === detail) return;
    moon.shadow.mapSize.set(detail, detail);
    if (moon.shadow.map) { moon.shadow.map.dispose(); moon.shadow.map = null; }
  };
  const reach = 62;
  moon.shadow.camera.left = -reach;
  moon.shadow.camera.right = reach;
  moon.shadow.camera.top = reach;
  moon.shadow.camera.bottom = -reach;
  moon.shadow.camera.near = 10;
  moon.shadow.camera.far = 330;
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.12;
  scene.add(moon, moon.target);

  // Mist in the streets, in slow layers.
  const texture = mistTexture(kit, 12);
  const sheets: Array<{ mesh: THREE.Mesh; x: number; z: number; drift: number }> = [];
  const mistMaterial = new THREE.MeshBasicMaterial({ map: texture, color: 0x5f8296, transparent: true, opacity: 0.34, depthWrite: false, fog: false });
  const amount = kit.quality === 'low' ? 10 : 22;
  for (let i = 0; i < amount; i += 1) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(170, 170).rotateX(-Math.PI / 2), mistMaterial);
    const x = (((i * 73) % 300) - 150);
    const z = (((i * 191) % 640) - 320);
    mesh.position.set(x, 3 + (i % 5) * 2.4, z);
    mesh.rotation.y = i * 1.7;
    mesh.renderOrder = 1;
    scene.add(mesh);
    sheets.push({ mesh, x, z, drift: 0.02 + (i % 4) * 0.012 });
  }
  const mistCold = new THREE.Color(0x5f8296);
  const mistWarm = new THREE.Color(0xc08a5c);
  let eased = 0;

  return {
    update(dt, time, focus, camera, warm, air) {
      fitShadow();
      uniforms.uRain.value = air.rain;
      uniforms.uBolt.value = air.bolt;
      uniforms.uDawn.value = air.dawn;
      eased += (warm - eased) * Math.min(1, dt * 0.8);
      uniforms.uTime.value = time;
      uniforms.uWarm.value = eased;
      dome.position.copy(camera.position);
      fog.color.copy(cold).lerp(warmFog, eased * 0.6).lerp(dawnFog, air.dawn * 0.75);
      fog.density = (kit.quality === 'low' ? 0.0052 : 0.0038) + air.rain * 0.0007;
      moon.color.copy(moonlight).lerp(sunrise, air.dawn);
      moon.intensity = 2.1 + (1 - air.rain) * 0.5 + air.bolt * 2.4;
      mistMaterial.color.copy(mistCold).lerp(mistWarm, eased * 0.85);
      hemisphere.intensity = 0.85 + eased * 0.5 + air.bolt * 1.1 + air.dawn * 0.5;
      // The shadow box follows the player in whole steps, so edges do not crawl.
      const x = Math.round(focus.x / 2) * 2;
      const y = Math.round(focus.y / 2) * 2;
      const z = Math.round(focus.z / 2) * 2;
      moon.target.position.set(x, y, z);
      moon.position.set(x + MOON.x * 160, y + MOON.y * 160, z + MOON.z * 160);
      for (const sheet of sheets) {
        sheet.mesh.position.x = sheet.x + Math.sin(time * sheet.drift) * 26;
        sheet.mesh.position.z = sheet.z + Math.cos(time * sheet.drift * 0.8) * 20;
      }
    },
  };
}
