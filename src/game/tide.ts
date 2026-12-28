// The gas tide: laughing gas pooling in the streets and climbing. A lit
// district runs its fans and pushes it back down.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

const VERTEX = `
varying vec3 vWorld;
varying float vDepth;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = `
varying vec3 vWorld;
varying float vDepth;
uniform float uTime;
uniform float uStrength;
uniform float uLayer;
uniform vec3 uFog;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 p = vWorld.xz * 0.055 + uLayer * 7.3;
  vec2 drift = vec2(uTime * 0.05, -uTime * 0.035);
  float swirl = noise(p * 0.6 + drift);
  float n = noise(p + drift + swirl * 1.6) * 0.6 + noise(p * 2.3 - drift * 1.7 + swirl) * 0.28 + noise(p * 5.1 + drift) * 0.12;
  float body = smoothstep(0.26 + uLayer * 0.12, 0.72, n);
  vec3 c = mix(vec3(0.035, 0.11, 0.075), vec3(0.24, 0.62, 0.3), body * body);
  float far = 1.0 - exp(-0.0000145 * vDepth * vDepth);
  c = mix(c, uFog, far);
  float a = (0.3 + body * 0.6) * uStrength * (1.0 - uLayer * 0.28);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Tide {
  /** Where the surface stands now, in metres above the street. */
  level: number;
  reset(): void;
  update(dt: number, time: number, wanted: number, focus: THREE.Vector3, fog: THREE.Color): void;
}

export function buildTide(kit: Kit, scene: THREE.Scene): Tide {
  const layers: Array<{ mesh: THREE.Mesh; lift: number }> = [];
  const strength = { value: 0 };
  const clock = { value: 0 };
  const haze = { value: new THREE.Color(0x1b3346) };
  const count = kit.quality === 'low' ? 1 : 3;
  for (let i = 0; i < count; i += 1) {
    const material = new THREE.ShaderMaterial({
      uniforms: { uTime: clock, uStrength: strength, uLayer: { value: i / 2 }, uFog: haze },
      vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1000).rotateX(-Math.PI / 2), material);
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    scene.add(mesh);
    layers.push({ mesh, lift: i * 0.7 });
  }
  const tide: Tide = {
    level: 0,
    reset() { tide.level = 0; },
    update(dt, time, wanted, focus, fog) {
      // It climbs at its own slow pace, and falls away quickly when the fans start.
      tide.level += (wanted - tide.level) * Math.min(1, dt * (wanted < tide.level ? 0.7 : 2));
      clock.value = time;
      haze.value.copy(fog);
      strength.value = Math.min(1, tide.level / 2.5);
      for (const layer of layers) {
        layer.mesh.visible = tide.level > 0.15;
        layer.mesh.position.set(focus.x, tide.level - 0.9 + layer.lift + Math.sin(time * 0.6 + layer.lift * 3) * 0.12, focus.z);
      }
    },
  };
  return tide;
}
