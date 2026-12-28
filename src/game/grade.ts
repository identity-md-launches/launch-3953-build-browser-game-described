// The last touch on the picture: cooler shadows and warmer lights, a little
// grain, soft dark edges, colour that drains as health does, and a slight
// parting of colour at the edges at speed.
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const VERTEX = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAGMENT = `
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform float uWeak;
uniform float uRush;
uniform float uTime;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 q = vUv - 0.5;
  float r2 = dot(q, q);
  vec2 part = q * r2 * uRush * 0.009;
  vec3 c = vec3(texture2D(tDiffuse, vUv - part).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + part).b);
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, 1.12 - uWeak * 0.6);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
  c += vec3(-0.006, 0.004, 0.02) * (1.0 - l) + vec3(0.03, 0.012, -0.018) * l;
  c *= 1.03 - r2 * 0.3;
  c += (hash(vUv * 811.0 + fract(uTime)) - 0.5) * 0.02;
  gl_FragColor = vec4(c, 1.0);
}`;

// A bumped surface seen exactly edge on can shade to a pixel that is no number
// at all, and bloom would spread that one pixel over a third of the picture.
// Such a pixel takes a neighbour's colour before bloom sees it.
const MEND = `
varying vec2 vUv;
uniform sampler2D tDiffuse;
bool sound(vec3 c) { return c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0 && c.r < 1000.0 && c.g < 1000.0 && c.b < 1000.0; }
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  if (!sound(c)) {
    vec2 rise = vec2(0.0, 2.0 / float(textureSize(tDiffuse, 0).y));
    vec3 up = texture2D(tDiffuse, vUv + rise).rgb;
    vec3 down = texture2D(tDiffuse, vUv - rise).rgb;
    c = sound(up) ? up : sound(down) ? down : vec3(0.0);
  }
  gl_FragColor = vec4(c, 1.0);
}`;

export function buildMend(): ShaderPass {
  return new ShaderPass(new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null as THREE.Texture | null } }, vertexShader: VERTEX, fragmentShader: MEND, depthTest: false, depthWrite: false }), 'tDiffuse');
}

export interface Grade { pass: ShaderPass; set(weak: number, rush: number, time: number): void }

export function buildGrade(): Grade {
  const uniforms = { tDiffuse: { value: null as THREE.Texture | null }, uWeak: { value: 0 }, uRush: { value: 0 }, uTime: { value: 0 } };
  const pass = new ShaderPass(new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, depthTest: false, depthWrite: false }), 'tDiffuse');
  return {
    pass,
    set(weak, rush, time) { uniforms.uWeak.value = weak; uniforms.uRush.value = rush; uniforms.uTime.value = time; },
  };
}
