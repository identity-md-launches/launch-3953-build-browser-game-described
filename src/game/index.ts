// Vesper Blackout: a night courier crosses the rooftops of a city that has lost
// its lights. Restart three rooftop generators, one for each district, and
// reach the Dawn Lamp on the last tower.
//
// This file is the rules of the run. The plan of the city is in layout.ts and
// what stands on it in city.ts; the way the player moves is in player.ts and
// the body in hero.ts; what stands in the way is in balloons.ts and crew.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { Balloons, type Balloon, type BalloonEvents } from './balloons';
import { buildCity } from './city';
import { Crew, type CrewEvents, type Quarry } from './crew';
import { buildHero, type Pose } from './hero';
import { DISTRICTS, STREET, makePlan } from './layout';
import { buildMachines } from './machines';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { DASH_RECHARGE, GLIDE_SPEED, GRAPPLE_RANGE, JUMP_SPEED, Player, RUN_SPEED, type Anchor, type Updraft } from './player';
import { buildSky } from './sky';

const CRANK_SECONDS = 6;
const CRANK_REACH = 5.2;
const BALLOON_HARM = 0.18;
const MEND = 0.35;
/** Staying within this of one spot for this long brings the loose balloons. */
const LINGER_RANGE = 13;
const LINGER_SECONDS = 14;
const LINGER_GAP = 9;
const EDGE_X = 168;
const EDGE_Z = 300;

const clock = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 1300);
  kit.renderer.toneMappingExposure = 1.2;

  const plan = makePlan(1931);
  const sky = buildSky(kit, scene);
  const city = buildCity(kit, scene, plan);
  const particles = new Particles(kit.quality === 'low' ? 700 : 2000);
  scene.add(particles.points);
  const machines = buildMachines(kit, scene, plan);
  const balloons = new Balloons(kit, scene, plan, particles);
  const crew = new Crew(kit, scene, plan, particles);
  const hero = buildHero(kit);
  scene.add(hero.group, hero.scarf);
  const sound = createSound(kit);

  // A small light that goes where the player goes, so the figure always reads against the dark.
  const lantern = new THREE.PointLight(0xffc98a, 6, 15, 1.7);
  scene.add(lantern);
  const lineMaterial = new THREE.MeshStandardMaterial({ color: 0xffe2a8, roughness: 0.4, emissive: 0xffc86a, emissiveIntensity: 1.6 });
  const line = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 6).translate(0, 0.5, 0), lineMaterial);
  line.visible = false;
  line.frustumCulled = false;
  scene.add(line);

  // Warm air rises from the vents, and from each district's generator roof once it runs.
  const drafts: Updraft[] = [];
  const refreshDrafts = () => {
    drafts.length = 0;
    for (const tower of plan.vents) drafts.push({ x: tower.x, z: tower.z, from: tower.top, to: tower.top + 34, radius: 4.2 });
    machines.generators.forEach((generator) => {
      if (generator.running) drafts.push({ x: generator.x + 8, z: generator.z - 8, from: generator.y, to: generator.y + 40, radius: 4.6 });
    });
  };
  refreshDrafts();

  // ---- the run -------------------------------------------------------------
  let time = 0;
  let world = 0;
  let score = 0;
  let progress = 0;
  let health = 1;
  let mercy = 0;
  let hurt = 0;
  let shake = 0;
  let over = false;
  let won = false;
  let lit = 0;
  let downed = 0;
  let popped = 0;
  let glideNow = 0;
  let glideBest = 0;
  let cranking = -1;
  let prompted = -1;
  let camYaw = 0;
  let camPitch = -0.12;
  let camDistance = 6.2;
  let camSettled = 6.2;
  let linger = 0;
  let releaseIn = 20;
  let stepped = 0;
  let arrived = 0;
  let taught = 0;
  let dashWas = true;
  let device: InputState['device'] = 'keyboard';
  let hasTarget = false;
  let sighted: Balloon | null = null;
  const lingerAt = new THREE.Vector3();
  const chest = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const look = new THREE.Vector3(0, 0, -1);
  const back = new THREE.Vector3();
  const pivot = new THREE.Vector3();
  const hand = new THREE.Vector3();
  const tip = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const sized = new THREE.Vector2();
  const target: Anchor = { hook: new THREE.Vector3(), stand: new THREE.Vector3() };
  const markers: Marker[] = [];

  const jolt = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };

  const player = new Player(plan, {
    jumped() { sound.play('jump'); },
    landed(speed) {
      const strength = Math.min(1, speed / 26);
      sound.play('land', strength);
      jolt(strength * 0.16);
      const { x, y, z } = player.position;
      for (let i = 0; i < 6 + strength * 18; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const v = 2 + strength * 3;
        particles.emit({ x, y: y + 0.15, z, vx: Math.cos(a) * v, vy: 0.5, vz: Math.sin(a) * v, life: 0.7, size: 0.7, r: 0.1, g: 0.12, b: 0.15, drag: 3 });
      }
    },
    opened() { sound.play('open'); },
    folded() { sound.play('fold'); glideBest = Math.max(glideBest, glideNow); glideNow = 0; },
    dashed() { sound.play('dash'); },
    fired() { sound.play('fire'); },
    refused() { sound.play('refused'); },
    arrived() {
      sound.play('arrive');
      arrived = 0.22;
      particles.burst(player.position.x, player.position.y + 0.2, player.position.z, 10, 3, 0.4, 0.14, 1.4, 1, 0.5, -5);
    },
  });

  type Taught = 'jump' | 'primary' | 'use' | 'dash';
  const TOUCH: Record<Taught, string> = { jump: 'tap Jump / Glide', primary: 'tap Grapple', use: 'hold Crank', dash: 'tap Dash' };
  const PAD: Record<Taught, string> = { jump: 'press A', primary: 'pull the right trigger', use: 'hold X', dash: 'press B' };
  const KEYS: Record<Taught, string> = { jump: 'press Space', primary: 'click or press F', use: 'hold E', dash: 'press Shift' };
  const press = (action: Taught): string => (device === 'touch' ? TOUCH[action] : device === 'gamepad' ? PAD[action] : KEYS[action]);
  const sentence = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

  const harm = (amount: number, fromX: number, fromZ: number, push: number) => {
    if (over || mercy > 0) return;
    health = Math.max(0, health - amount);
    if (health < 0.005) health = 0;
    mercy = 0.9;
    hurt = 1;
    jolt(0.3);
    sound.play('hurt');
    const d = Math.hypot(player.position.x - fromX, player.position.z - fromZ) || 1;
    if (player.mode === 'ground' || player.mode === 'air') {
      player.velocity.x += ((player.position.x - fromX) / d) * push;
      player.velocity.z += ((player.position.z - fromZ) / d) * push;
    }
  };

  const balloonEvents: BalloonEvents = {
    touched(balloon) {
      sound.play('pop');
      sound.play('giggle');
      harm(BALLOON_HARM, balloon.position.x, balloon.position.z, 3);
    },
    loosed() { sound.play('loosed'); },
  };
  const crewEvents: CrewEvents = {
    hurt(amount, from) { if (player.dashTimer <= 0) harm(amount, from.x, from.z, 7); },
    noticed() { sound.play('noticed'); },
    threw() { sound.play('throw'); },
    burst() { sound.play('burst'); },
    downed(at) {
      downed += 1;
      score += 75;
      sound.play('down');
      jolt(0.18);
      particles.burst(at.x, at.y + 1.3, at.z, 22, 7, 0.5, 0.2, 2, 1.4, 0.6, -6);
    },
  };
  const quarry: Quarry = { position: player.position, velocity: player.velocity, dashing: false, dropping: false, arriving: false };

  const finish = (win: boolean, title: string, reason: string) => {
    if (over) return;
    over = true;
    won = win;
    sound.crank(0);
    sound.play(win ? 'win' : 'lose');
    glideBest = Math.max(glideBest, glideNow);
    kit.end({
      won: win,
      title,
      reason,
      results: [
        { label: 'Time', value: clock(time) },
        { label: 'Districts lit', value: `${lit} of ${DISTRICTS.length}` },
        { label: 'Guards knocked down', value: String(downed) },
        { label: 'Balloons popped', value: String(popped) },
        { label: 'Longest glide', value: `${Math.round(glideBest)} m` },
      ],
    });
  };

  const light = (index: number) => {
    const generator = machines.generators[index];
    generator.running = true;
    generator.charge = 1;
    city.power(index);
    lit += 1;
    score += 500 + Math.max(0, Math.round(240 - time));
    health = Math.min(1, health + MEND);
    refreshDrafts();
    sound.play('power');
    jolt(0.35);
    particles.burst(generator.x, generator.y + 3, generator.z, 90, 14, 1.4, 0.24, 2.4, 1.7, 0.7, -3);
    releaseIn = Math.max(releaseIn, 9);
    linger = 0;
    if (lit === DISTRICTS.length) {
      machines.setLamp('ready');
      kit.hud.say('The whole city is lit. Now reach the Dawn Lamp on the tall north tower.', 6);
    } else {
      kit.hud.say(`${DISTRICTS[index]} is lit. Glide through the steam from the vents to climb.`, 5.5);
    }
  };

  // ---- the camera ----------------------------------------------------------
  const placeCamera = (dt: number, snap: boolean) => {
    look.set(-Math.sin(camYaw) * Math.cos(camPitch), Math.sin(camPitch), -Math.cos(camYaw) * Math.cos(camPitch));
    const gliding = player.mode === 'glide';
    const upright = camera.aspect < 0.8;
    const shoulder = gliding ? 0 : upright ? 0.45 : 0.85;
    pivot.set(player.position.x + Math.cos(camYaw) * shoulder, player.position.y + (gliding ? 2.5 : 2.05), player.position.z - Math.sin(camYaw) * shoulder);
    if (snap) focus.copy(pivot);
    else {
      // Sideways the camera keeps up almost at once; up and down it is softer, so a landing has weight.
      const quick = 1 - Math.exp(-dt * 22);
      focus.x += (pivot.x - focus.x) * quick;
      focus.z += (pivot.z - focus.z) * quick;
      focus.y += (pivot.y - focus.y) * (1 - Math.exp(-dt * 15));
    }
    const want = gliding ? 8.8 : player.mode === 'zip' ? 7.4 : 6.2;
    camSettled += (want - camSettled) * (snap ? 1 : Math.min(1, dt * 4));
    back.copy(look).negate();
    const hit = plan.ray(focus, back, camSettled + 0.4, true);
    const room = hit ? Math.max(1.1, hit.distance - 0.35) : camSettled;
    // In at once when something is behind, out again gently.
    camDistance = snap || room < camDistance ? room : camDistance + (room - camDistance) * Math.min(1, dt * 5);
    camera.position.copy(focus).addScaledVector(back, camDistance);
    camera.position.y = Math.max(1.5, camera.position.y);
    if (shake > 0.002) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 7);
    }
    tip.copy(camera.position).add(look);
    camera.lookAt(tip);
    const base = upright ? 72 : 62;
    const wide = base + (kit.reducedMotion ? 0 : Math.max(0, Math.min(1, (player.velocity.length() - 12) / 22)) * 13);
    camera.fov += (wide - camera.fov) * (snap ? 1 : Math.min(1, dt * 5));
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
  };

  /** The small things in the air: trails, steam, sparks, dust. */
  const ambient = (dt: number) => {
    const at = player.position;
    if (player.mode === 'glide' && !over) {
      for (const side of [-1, 1]) {
        if (Math.random() > dt * 45) continue;
        hero.wingTip(side, tip);
        particles.emit({ x: tip.x, y: tip.y, z: tip.z, vx: 0, vy: 0, vz: 0, life: 0.55, size: 0.2, r: 0.3, g: 0.42, b: 0.5 });
      }
    }
    if (player.dashTimer > 0) {
      for (let i = 0; i < 3; i += 1) particles.emit({ x: at.x + (Math.random() - 0.5) * 0.6, y: at.y + 0.3 + Math.random() * 1.4, z: at.z + (Math.random() - 0.5) * 0.6, vx: 0, vy: 0.2, vz: 0, life: 0.4, size: 0.32, r: 1.1, g: 0.65, b: 0.25 });
    }
    for (const draft of drafts) {
      if (Math.hypot(draft.x - camera.position.x, draft.z - camera.position.z) > 120 || Math.random() > dt * 20) continue;
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * draft.radius * 0.7;
      particles.emit({ x: draft.x + Math.cos(a) * r, y: draft.from + 0.3, z: draft.z + Math.sin(a) * r, vx: 0, vy: 9 + Math.random() * 5, vz: 0, life: 2.4, size: 2, r: 0.1, g: 0.12, b: 0.13 });
    }
    if (cranking >= 0 && Math.random() < dt * 40) {
      const generator = machines.generators[cranking];
      particles.emit({ x: generator.x - 1.1 + (Math.random() - 0.5), y: generator.y + 1.3 + (Math.random() - 0.5), z: generator.z + 1.6, vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 2, vz: 1 + Math.random() * 2, life: 0.6, size: 0.13, r: 2.6, g: 1.7, b: 0.6, lift: -9 });
    }
    if (Math.random() < dt * 8) {
      const a = Math.random() * Math.PI * 2;
      const r = 4 + Math.random() * 16;
      particles.emit({ x: at.x + Math.cos(a) * r, y: at.y + Math.random() * 8 - 2, z: at.z + Math.sin(a) * r, vx: 1.2, vy: 0.1, vz: 0.6, life: 4, size: 0.11, r: 0.3, g: 0.36, b: 0.45 });
    }
  };

  /** Everything that moves whether or not a run is being played. */
  const animate = (dt: number) => {
    world += dt;
    hurt = Math.max(0, hurt - dt * 2.4);
    const flat = Math.hypot(player.velocity.x, player.velocity.z);
    const pose: Pose = cranking >= 0 ? 'crank' : player.mode === 'mantle' ? 'zip' : player.mode;
    hero.group.position.copy(player.position);
    hero.group.rotation.y = player.facing;
    const blink = mercy > 0 && !over && !kit.reducedMotion && Math.floor(world * 15) % 2 === 0;
    hero.group.visible = camDistance > 1.6 && !blink;
    hero.scarf.visible = hero.group.visible;
    hero.update(dt, world, {
      pose, run: Math.min(1, flat / RUN_SPEED), rising: player.velocity.y, bank: player.bank, dive: player.dive,
      dash: player.dashTimer > 0 ? 1 : 0, fallen: over && !won && health <= 0,
    });
    lantern.position.set(player.position.x + Math.sin(player.facing) * 0.5, player.position.y + 3.4, player.position.z + Math.cos(player.facing) * 0.5);

    line.visible = player.mode === 'zip';
    if (line.visible) {
      hero.hand(hand);
      tip.copy(player.anchor.hook).sub(hand).multiplyScalar(player.line);
      const length = Math.max(0.05, tip.length());
      line.position.copy(hand);
      line.quaternion.setFromUnitVectors(up, tip.divideScalar(length));
      line.scale.set(1, length, 1);
    }
    ambient(dt);

    const warm = (city.lit[0] + city.lit[1] + city.lit[2]) / 3;
    city.update(dt, world);
    machines.update(dt, world, player.position, particles);
    sky.update(dt, world, player.position, camera, warm);
    kit.renderer.getDrawingBufferSize(sized);
    particles.update(dt, sized.y, camera.fov);

    let hum = 0;
    let running = false;
    for (const generator of machines.generators) {
      const near = Math.max(0, 1 - Math.hypot(generator.x - player.position.x, generator.y - player.position.y, generator.z - player.position.z) / 40);
      if (near > hum) { hum = near; running = generator.running; }
    }
    const danger = over ? 0 : Math.max(0, 1 - balloons.nearest(chest) / 26);
    const rush = over ? 0 : Math.min(1, Math.max(0, player.velocity.length() - 7) / 24);
    sound.update(dt, { lit: warm, rush, hum, running, danger });
  };

  // ---- drawing, with a soft glow on everything bright ----------------------
  let composer: EffectComposer | null = null;
  let composedAt = '';
  const drawn = new THREE.Vector2();
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(drawn);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(drawn.x, drawn.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(drawn.x / 2, drawn.y / 2), 0.42, 0.65, 1.0));
      composer.addPass(new OutputPass());
    }
    const key = `${drawn.x}x${drawn.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(drawn.x, drawn.y); }
    composer.render();
  };

  const distanceTo = (place: { x: number; z: number }): number => Math.hypot(place.x - player.position.x, place.z - player.position.z);

  const readouts = (input: InputState) => {
    const hud = kit.hud;
    const all = lit === DISTRICTS.length;
    hud.objective(all ? 'Reach the Dawn Lamp' : 'Restart the generators');
    hud.meter('health', 'Health', health);
    hud.meter('dash', 'Dash', player.dashReady);
    hud.counter('districts', 'Districts lit', `${lit} / ${DISTRICTS.length}`);
    hud.counter('score', 'Score', String(Math.floor(score)));
    hud.crosshair(!over);

    markers.length = 0;
    // The nearest dark generator is marked in the view; the others show on the compass, and by their beams.
    let first: Marker | null = null;
    for (const generator of machines.generators) {
      if (generator.running) continue;
      const marker: Marker = { x: generator.x, y: generator.y + 4.6, z: generator.z, color: 'rgba(255, 158, 96, 0.98)', quiet: true };
      markers.push(marker);
      if (!first || distanceTo(marker) < distanceTo(first)) first = marker;
    }
    if (first) first.quiet = false;
    if (all) markers.push({ x: machines.lamp.x, y: machines.lamp.y + 6, z: machines.lamp.z, color: 'rgba(255, 222, 140, 1)', urgent: true });
    const at = cranking >= 0 ? cranking : prompted;
    const ring = at >= 0 && !machines.generators[at].running && (cranking >= 0 || machines.generators[at].charge > 0) ? machines.generators[at] : null;
    const aloft = player.mode === 'glide' || player.mode === 'air';
    const over0 = aloft && player.velocity.y < 1 && plan.floor(player.position.x, player.position.z, player.position.y, 0, 0.1) < 0;
    let hook: { x: number; y: number; z: number; pop: boolean } | null = null;
    if (sighted) hook = { x: sighted.position.x, y: sighted.position.y, z: sighted.position.z, pop: true };
    else if (hasTarget) hook = { x: target.hook.x, y: target.hook.y, z: target.hook.z, pop: false };
    drawOverlay(hud.canvas, hud.layout(), {
      camera, markers, playerX: player.position.x, playerZ: player.position.z, health, hurt, hook,
      street: over0 ? Math.max(0, 1 - (player.position.y - STREET) / 15) : 0,
      streetWords: 'Too low: grapple a roof',
      channel: ring ? { x: ring.x, y: ring.y + 3.6, z: ring.z, progress: ring.charge } : null,
      reducedMotion: kit.reducedMotion, time: world,
    });
  };

  /** One tip at a time, each when it first matters. */
  const teach = () => {
    if (taught === 0 && time > 0.4) {
      taught = 1;
      kit.hud.say(`Follow a marker to a generator. ${sentence(press('jump'))} at the edge, then again in the air to open your wing.`, 7);
    } else if (taught === 1 && time > 9) {
      taught = 2;
      kit.hud.say(`To climb, aim at a roof edge until the brackets show, then ${press('primary')}.`, 6);
    } else if (taught === 2 && time > 19) {
      taught = 3;
      kit.hud.say(`Do not touch balloons: aim and ${press('primary')} to pop them. To knock a guard down, ${press('dash')}.`, 6.5);
    }
  };

  const crank = (dt: number, input: InputState) => {
    let near = -1;
    machines.generators.forEach((generator, i) => {
      if (!generator.running && distanceTo(generator) < CRANK_REACH && Math.abs(player.position.y - generator.y) < 1.2 && player.mode === 'ground') near = i;
    });
    if (near >= 0 && near !== prompted) kit.hud.say(`${sentence(press('use'))} to restart the ${DISTRICTS[near]} generator.`, 4);
    prompted = near;
    const was = cranking;
    cranking = near >= 0 && input.held('use') && hurt < 0.5 ? near : -1;
    player.planted = cranking >= 0;
    if (cranking >= 0) {
      const generator = machines.generators[cranking];
      if (was < 0) {
        // The noise brings everyone on the roof, and a balloon for each district already lit.
        crew.alarm(plan.generators[cranking], player.position);
        if (generator.charge < 0.05) for (let i = 0; i <= lit; i += 1) balloons.release(player.position, 4.6 + lit * 0.5, balloonEvents);
      }
      generator.charge = Math.min(1, generator.charge + dt / CRANK_SECONDS);
      player.facing = Math.atan2(generator.x - player.position.x, generator.z - player.position.z);
      if (generator.charge >= 1) { light(cranking); cranking = -1; player.planted = false; }
    }
    sound.crank(cranking >= 0 ? machines.generators[cranking].charge + 0.02 : 0);
  };

  const shoot = (balloon: Balloon) => {
    balloons.pop(balloon);
    popped += 1;
    score += 25;
    sound.play('fire');
    sound.play('pop');
    hero.hand(hand);
    tip.copy(balloon.position).sub(hand);
    for (let i = 0; i < 14; i += 1) particles.emit({ x: hand.x + (tip.x * i) / 14, y: hand.y + (tip.y * i) / 14, z: hand.z + (tip.z * i) / 14, vx: 0, vy: 0, vz: 0, life: 0.25, size: 0.22, r: 1.6, g: 1.1, b: 0.5 });
  };

  const game: Game = {
    scene,
    camera,
    render,
    start() {
      const { start } = plan;
      player.reset(start.x, start.top, start.z - 3);
      time = 0; score = 0; progress = 0; health = 1; mercy = 0; hurt = 0; shake = 0;
      over = false; won = false; lit = 0; downed = 0; popped = 0; glideNow = 0; glideBest = 0;
      cranking = -1; prompted = -1; linger = 0; releaseIn = 20; stepped = 0; arrived = 0; taught = 0; dashWas = true;
      hasTarget = false; sighted = null;
      lingerAt.copy(player.position);
      camYaw = 0;
      camPitch = -0.1;
      city.reset();
      machines.reset();
      balloons.reset();
      crew.reset();
      particles.clear();
      refreshDrafts();
      sound.crank(0);
      placeCamera(1, true);
    },
    update(dt: number, input: InputState) {
      time += dt;
      device = input.device;
      mercy = Math.max(0, mercy - dt);
      arrived = Math.max(0, arrived - dt);
      camYaw -= input.look.x;
      if (player.mode === 'glide') camYaw -= input.move.x * 1.25 * dt;
      camPitch = Math.max(-1.25, Math.min(1.1, camPitch + input.look.y));

      crank(dt, input);

      // What the hook would catch from here. A balloon in the way is taken first.
      const skip = camDistance + 0.6;
      const free = cranking < 0 && player.mode !== 'zip' && player.mode !== 'mantle';
      sighted = free ? balloons.inSight(camera.position, look, skip, GRAPPLE_RANGE) : null;
      hasTarget = free && player.aim(camera.position, look, skip, target);
      if (sighted && input.pressed('primary')) {
        shoot(sighted);
        sighted = null;
        // The shot is spent on the balloon, not on a roof behind it.
        player.update(dt, { move: input.move, look: input.look, device, held: (action) => input.held(action), pressed: (action) => action !== 'primary' && input.pressed(action) }, camYaw, camPitch, null, drafts);
      } else {
        player.update(dt, input, camYaw, camPitch, hasTarget ? target : null, drafts);
      }
      if (player.dashReady >= 1 && !dashWas) sound.play('ready');
      dashWas = player.dashReady >= 1;
      // The wind off the bay holds a glider at the edge of the map.
      player.position.x = Math.max(-EDGE_X, Math.min(EDGE_X, player.position.x));
      player.position.z = Math.max(-EDGE_Z, Math.min(EDGE_Z, player.position.z));

      const flat = Math.hypot(player.velocity.x, player.velocity.z);
      if (player.mode === 'glide') glideNow += flat * dt;
      if (player.mode === 'ground' && flat > 2) {
        stepped += flat * dt;
        if (stepped > 2.1) { stepped = 0; sound.play('step', 0.7); }
      }
      chest.set(player.position.x, player.position.y + 1, player.position.z);

      // Loose balloons: now and then on the move, and one after another for whoever stays put.
      if (player.position.distanceTo(lingerAt) > LINGER_RANGE) { lingerAt.copy(player.position); linger = 0; } else linger += dt;
      const settled = linger > LINGER_SECONDS;
      const gap = 21 - lit * 3;
      releaseIn -= dt * (settled ? gap / LINGER_GAP : 1);
      if (settled) balloons.hurry(6.5);
      if (releaseIn <= 0) {
        releaseIn = gap;
        if (balloons.chasing < 3 + lit) balloons.release(player.position, 4.2 + lit * 0.6, balloonEvents);
      }
      balloons.update(dt, world, chest, balloonEvents);
      quarry.dashing = player.dashTimer > 0;
      quarry.dropping = player.mode === 'air' && player.velocity.y < -5;
      quarry.arriving = arrived > 0 || player.mode === 'mantle';
      crew.update(dt, world, quarry, camera.position, 1 + lit * 0.12, crewEvents);

      placeCamera(dt, false);
      animate(dt);
      teach();

      // How far along the run is: a share for each district, and the way to the next place within it.
      let toNext = Infinity;
      if (lit === DISTRICTS.length) toNext = distanceTo(machines.lamp);
      else for (const generator of machines.generators) if (!generator.running) toNext = Math.min(toNext, distanceTo(generator) * (1 - generator.charge * 0.6));
      progress = Math.max(progress, Math.min(0.99, (lit + Math.max(0, 1 - toNext / 260) * 0.9) / (DISTRICTS.length + 1)));

      if (lit === DISTRICTS.length && distanceTo(machines.lamp) < 5.6 && Math.abs(player.position.y - machines.lamp.y) < 2.5) {
        progress = 1;
        score += 1000 + Math.max(0, Math.round((420 - time) * 3)) + Math.round(health * 400);
        machines.setLamp('burning');
        readouts(input);
        finish(true, 'Dawn over Vesper', 'Three districts lit, and the Dawn Lamp burns on the clouds for the whole city to see.');
        return;
      }
      readouts(input);
      if (player.position.y <= STREET) {
        finish(false, 'Lost to the street', lit === 0 ? 'You fell between the towers before a district was lit. Grapple a roof edge before you drop too low.' : `You fell between the towers with ${lit} of ${DISTRICTS.length} districts lit.`);
      } else if (health <= 0) {
        finish(false, 'The gas got you', lit === 0 ? 'Laughing too hard to stand, and the city is still dark. Keep moving: balloons gather when you stop.' : `Laughing too hard to stand, with ${lit} of ${DISTRICTS.length} districts lit.`);
      }
    },
    idle(dt: number) {
      // Title and end screens: the city stays alive and the camera drifts round the player.
      camYaw += dt * (kit.reducedMotion ? 0.015 : 0.06);
      camPitch += ((won ? 0.14 : -0.1) - camPitch) * Math.min(1, dt * 0.8);
      player.velocity.set(0, 0, 0);
      player.dashTimer = 0;
      if (!over || won) player.mode = 'ground';
      cranking = -1;
      mercy = 0;
      balloons.update(dt, world, null, null);
      crew.update(dt, world, null, camera.position, 1, crewEvents);
      placeCamera(dt, false);
      animate(dt);
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: {
          runSpeed: RUN_SPEED, jumpSpeed: JUMP_SPEED, glideSpeed: GLIDE_SPEED, grappleRange: GRAPPLE_RANGE, dashRecharge: DASH_RECHARGE,
          crankSeconds: CRANK_SECONDS, hitsToFall: Math.ceil(1 / BALLOON_HARM), districtsLit: lit, guardsDowned: downed, balloonsPopped: popped,
        },
      };
    },
  };

  const { start } = plan;
  player.reset(start.x, start.top, start.z - 3);
  camYaw = 0.55;
  placeCamera(1, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Vesper Blackout',
  tagline: 'Bring the lights back, roof by roof',
  briefing: 'Doctor Giggle has cut the power to Vesper and strung laughing-gas balloons across the skyline. Glide and grapple over the rooftops, restart three generators, then reach the Dawn Lamp. Do not touch the balloons, and do not fall.',
  theme: { accent: '#ffc268', ink: '#f1ece0', surface: '#0b1822' },
  actions: { primary: 'Grapple', jump: 'Jump / Glide', dash: 'Dash', use: 'Crank' },
  setup,
};
