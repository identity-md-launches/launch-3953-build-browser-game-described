// The things the run is about: three rooftop generators, and the Bat-Signal at
// the far end of the city.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { softBeam } from './beams';
import { Pieces } from './geo';
import type { Plan } from './layout';
import type { Particles } from './particles';
import { beamTexture, signalTexture, glowTexture, lensTexture, metalTextures } from './textures';

export interface Generator {
  x: number; y: number; z: number;
  running: boolean;
  /** 0 to 1: how far the crank has brought it. */
  charge: number;
  /** The one to restart next: its beam and lamp burn, the others wait. */
  wanted: boolean;
  /** 0 to 1: how much of its beam shows. It thins out as the player comes close. */
  beam: number;
  update(dt: number, time: number, particles: Particles): void;
}

export interface Machines {
  generators: Generator[];
  /** charge: 0 to 1, how far it has been wound. */
  lamp: { x: number; y: number; z: number; charge: number };
  /** Off, ready (all districts lit) or burning (the run is won). */
  setLamp(state: 'off' | 'ready' | 'burning'): void;
  reset(): void;
  update(dt: number, time: number, focus: THREE.Vector3, particles: Particles): void;
}

export function buildMachines(kit: Kit, scene: THREE.Scene, plan: Plan): Machines {
  const metal = metalTextures(kit, 71);
  const paint = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.9, roughness: 0.42, metalness: 0.45, vertexColors: true });
  const beamMap = beamTexture(kit);
  const glowMap = glowTexture(kit);
  const amber = new THREE.Color(0xff6a3a);
  const gold = new THREE.Color(0xffce7a);

  const beam = (radius: number, length: number, opacity: number, near = 9): { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial } => {
    const material = softBeam(new THREE.MeshBasicMaterial({ map: beamMap, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }), 1.8, near);
    const geometry = new THREE.CylinderGeometry(radius * 2.4, radius, length, 20, 1, true).translate(0, length / 2, 0);
    // The texture is brightest at the lamp end.
    const uv = geometry.getAttribute('uv');
    for (let i = 0; i < uv.count; i += 1) uv.setY(i, 1 - uv.getY(i));
    const mesh = new THREE.Mesh(geometry, material);
    mesh.renderOrder = 3;
    return { mesh, material };
  };

  const body = new Pieces();
  body.box(0x2f7d78, 0, 0.35, 0, 4, 1.7, 2.3, 2);
  body.box(0x23303a, 0, 0, 0, 4.6, 0.38, 3, 2);
  for (let i = 0; i < 6; i += 1) body.box(0x255f5c, -1.6 + i * 0.64, 0.5, 0, 0.12, 1.4, 2.5, 1);
  body.add(new THREE.CylinderGeometry(0.62, 0.62, 2.6, 18), 0xb9793f, { x: -0.7, y: 2.3, rz: Math.PI / 2 });
  for (let i = 0; i < 5; i += 1) body.add(new THREE.TorusGeometry(0.66, 0.07, 8, 20), 0xe0a35c, { x: -1.7 + i * 0.5, y: 2.3, ry: Math.PI / 2 });
  body.add(new THREE.CylinderGeometry(0.14, 0.2, 2.6, 10), 0x3a444d, { x: 1.5, y: 3.2, z: -0.7 });
  body.add(new THREE.CylinderGeometry(0.14, 0.2, 2.2, 10), 0x3a444d, { x: 1.0, y: 3, z: -0.7 });
  for (const z of [-0.5, 0, 0.5]) {
    body.add(new THREE.CylinderGeometry(0.09, 0.09, 1.1, 8), 0xe9e2d0, { x: 1.35, y: 2.55, z: z + 0.35 });
    for (const h of [2.3, 2.55, 2.8]) body.add(new THREE.TorusGeometry(0.13, 0.05, 6, 12), 0xe9e2d0, { x: 1.35, y: h, z: z + 0.35, rx: Math.PI / 2 });
  }
  body.box(0xe8dfc8, 1.1, 0.9, 1.16, 1.1, 0.8, 0.08, 2);
  const bodyGeometry = body.build();
  const wheelPieces = new Pieces();
  wheelPieces.add(new THREE.TorusGeometry(0.82, 0.15, 10, 28), 0xd9a441);
  for (let i = 0; i < 4; i += 1) wheelPieces.box(0xd9a441, 0, -0.78, 0, 0.12, 1.56, 0.1, 1, 0).add(new THREE.BoxGeometry(1.56, 0.12, 0.1), 0xd9a441);
  wheelPieces.add(new THREE.CylinderGeometry(0.2, 0.2, 0.34, 12), 0x3a444d, { rx: Math.PI / 2 });
  const wheelGeometry = wheelPieces.build();

  const generators: Generator[] = plan.generators.map((tower) => {
    const group = new THREE.Group();
    group.position.set(tower.x, tower.top, tower.z);
    const base = new THREE.Mesh(bodyGeometry, paint);
    base.castShadow = true;
    base.receiveShadow = true;
    const wheel = new THREE.Mesh(wheelGeometry, paint);
    wheel.position.set(-1.1, 1.25, 1.42);
    wheel.castShadow = true;
    const lampMaterial = new THREE.MeshStandardMaterial({ color: 0x552a1c, map: metal.map, roughness: 0.3, emissive: 0xff5a30, emissiveIntensity: 2 });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), lampMaterial);
    lamp.position.set(-0.7, 3.2, 0);
    const shaft = beam(0.55, 120, 0.3);
    shaft.mesh.position.y = 3;
    shaft.material.color.copy(amber);
    group.add(base, wheel, lamp, shaft.mesh);
    scene.add(group);
    let spin = 0;
    const generator: Generator = {
      x: tower.x, y: tower.top, z: tower.z, running: false, charge: 0, wanted: false, beam: 1,
      update(dt, time, particles) {
        const want = generator.running ? 9 : generator.charge * 7;
        spin += (want - spin) * Math.min(1, dt * 2.5);
        wheel.rotation.z -= spin * dt;
        base.position.x = kit.reducedMotion ? 0 : Math.sin(time * 47) * 0.012 * spin * 0.2;
        const beat = kit.reducedMotion ? 0.7 : 0.55 + 0.45 * Math.sin(time * 3.2);
        lampMaterial.emissive.copy(generator.running ? gold : amber);
        lampMaterial.emissiveIntensity = generator.running ? 3.4 : generator.wanted ? 1 + beat * 1.8 + generator.charge * 2 : 0.35;
        shaft.material.color.copy(generator.running ? gold : amber);
        shaft.material.opacity = generator.beam * (generator.running ? 0.2 : generator.wanted ? 0.2 + beat * 0.2 : 0.05);
        if (generator.running && Math.random() < dt * 14) {
          particles.emit({ x: tower.x + 1.4, y: tower.top + 4.6, z: tower.z - 0.7, vx: (Math.random() - 0.5) * 0.7, vy: 2.4, vz: (Math.random() - 0.5) * 0.7, life: 1.7, size: 0.9, r: 0.16, g: 0.15, b: 0.14, lift: 0.4 });
        }
      },
    };
    return generator;
  });

  // The Bat-Signal: a great shuttered searchlight on the last tower.
  const { lamp: tower } = plan;
  const lampGroup = new THREE.Group();
  lampGroup.position.set(tower.x, tower.top, tower.z);
  const stand = new Pieces();
  stand.add(new THREE.CylinderGeometry(1.5, 1.7, 0.7, 24), 0x34424d, { y: 0.35 });
  stand.add(new THREE.CylinderGeometry(0.9, 1.1, 0.9, 20), 0xc08a45, { y: 1.1 });
  for (const side of [-1, 1]) stand.box(0x34424d, side * 1.65, 1.2, 0, 0.32, 2.5, 0.7, 1);
  stand.box(0x34424d, 0, 1.2, 0, 3.6, 0.3, 0.7, 1);
  const standMesh = new THREE.Mesh(stand.build(), paint);
  const drum = new Pieces();
  drum.add(new THREE.CylinderGeometry(1.5, 1.2, 1.7, 28), 0xc08a45);
  drum.add(new THREE.TorusGeometry(1.5, 0.14, 10, 32), 0xe9d9ae, { y: 0.85, rx: Math.PI / 2 });
  drum.add(new THREE.SphereGeometry(1.2, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0x8a5f33, { y: -0.85 });
  for (let i = 0; i < 6; i += 1) drum.add(new THREE.BoxGeometry(0.1, 1.6, 0.14), 0xe9d9ae, { x: Math.cos((i / 6) * Math.PI * 2) * 1.42, z: Math.sin((i / 6) * Math.PI * 2) * 1.42, ry: -(i / 6) * Math.PI * 2 });
  const drumMesh = new THREE.Mesh(drum.build(), paint);
  drumMesh.position.y = 3.1;
  drumMesh.rotation.x = 1.39;
  const cut = lensTexture(kit);
  const lensMaterial = new THREE.MeshStandardMaterial({ color: 0xb4c8d2, map: cut, bumpMap: cut, bumpScale: 1.2, emissiveMap: cut, roughness: 0.12, metalness: 0.2, emissive: 0xffd58a, emissiveIntensity: 0.05 });
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.12, 28), lensMaterial);
  lens.position.y = 0.84;
  drumMesh.add(lens);
  const ray = beam(1.35, 260, 0, 90);
  ray.material.color.copy(gold);
  drumMesh.add(ray.mesh);
  standMesh.castShadow = true;
  drumMesh.castShadow = true;
  lampGroup.add(standMesh, drumMesh);
  scene.add(lampGroup);
  // The mark it throws on the cloud.
  const markMaterial = new THREE.MeshBasicMaterial({ map: signalTexture(kit), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(116, 116), markMaterial);
  mark.position.set(tower.x, tower.top + 132, tower.z + 188);
  mark.renderOrder = 2;
  scene.add(mark);
  // A ring on the roof where the player has to stand.
  const ringMaterial = new THREE.MeshBasicMaterial({ map: glowMap, color: 0xffce7a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.CircleGeometry(6, 40).rotateX(-Math.PI / 2), ringMaterial);
  ring.position.set(tower.x, tower.top + 0.08, tower.z);
  scene.add(ring);

  // One real light, lent to whichever machine is nearest.
  const near = new THREE.PointLight(0xff8a4a, 0, 30, 1.6);
  scene.add(near);
  let state: 'off' | 'ready' | 'burning' = 'off';
  let power = 0;

  const lamp = { x: tower.x, y: tower.top, z: tower.z, charge: 0 };
  return {
    generators,
    lamp,
    setLamp(next) { state = next; },
    reset() {
      state = 'off';
      power = 0;
      lamp.charge = 0;
      for (const generator of generators) { generator.running = false; generator.charge = 0; generator.wanted = false; }
    },
    update(dt, time, focus, particles) {
      let closest = Infinity;
      for (const generator of generators) {
        const d = Math.hypot(generator.x - focus.x, generator.z - focus.z);
        generator.beam = Math.max(0.2, Math.min(1, (d - 8) / 40));
        generator.update(dt, time, particles);
        if (d < closest) {
          closest = d;
          near.position.set(generator.x - 0.7, generator.y + 5.4, generator.z + 3.4);
          near.color.copy(generator.running ? gold : amber);
          near.intensity = generator.running ? 70 : 32 + generator.charge * 40;
        }
      }
      if (Math.hypot(tower.x - focus.x, tower.z - focus.z) < closest) {
        near.position.set(tower.x, tower.top + 6.5, tower.z + 4);
        near.color.copy(gold);
        near.intensity = 20 + power * 70;
      }
      const want = state === 'burning' ? 1 : state === 'ready' ? 0.2 + lamp.charge * 0.2 : 0;
      power += (want - power) * Math.min(1, dt * (state === 'burning' ? 1.6 : 1));
      // Only a glimmer until it is turned up off the roof.
      ray.material.opacity = power * 0.4 * (state === 'burning' ? 1 : lamp.charge * 0.6);
      lensMaterial.emissiveIntensity = 0.05 + power * (state === 'burning' ? 1.9 : 3);
      // It turns up from the roof to the sky as it is wound.
      drumMesh.rotation.x = 0.97 + (1 - lamp.charge) * 0.42;
      drumMesh.rotation.y = kit.reducedMotion ? 0 : Math.sin(time * 9) * 0.012 * lamp.charge;
      markMaterial.opacity = state === 'burning' ? Math.max(0, power - 0.35) * 1.9 : 0;
      mark.lookAt(focus.x, focus.y, focus.z);
      ringMaterial.opacity = state === 'off' ? 0 : 0.35 + (kit.reducedMotion ? 0 : 0.15 * Math.sin(time * 3));
    },
  };
}
