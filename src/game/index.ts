// Gotham Blackout: Batman crosses the rooftops of a city that has lost its
// lights. Find the fuses, restart three rooftop generators, one for each
// district, and wind up the Bat-Signal on the last tower.
//
// This file is the rules of the run. The plan of the city is in layout.ts and
// what stands on it in city.ts; the way the player moves is in player.ts and
// the body in hero.ts. What stands in the way is in balloons.ts, crew.ts,
// glare.ts and tide.ts; what each difficulty changes is in rules.ts; the light
// that answers every move is in impact.ts and the words of advice in coach.ts.
// The night itself is in sky.ts and weather.ts, what lives in it in life.ts and
// landmarks.ts, the music in score.ts and every other sound in audio.ts.
//
// How a run goes: Dockside teaches the wing, the hook and the dash. Copperworks
// adds the Glares, a second drummer, and more guards by balloon while the gas
// climbs. Crown Hill has more of everything. Then the Joker's Big Top, over
// the Bat-Signal, which has to be wound under its light.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { Balloons, type Balloon, type BalloonEvents } from './balloons';
import { buildCity } from './city';
import { Coach } from './coach';
import { Crew, type Blow, type CrewEvents, type Hand, type Quarry } from './crew';
import { Footing } from './footing';
import { Fuses, type FuseEvents } from './fuses';
import { Glares, type GlareEvents, type Ship } from './glare';
import { buildGrade, buildMend } from './grade';
import { buildHero, type Pose } from './hero';
import { Impact } from './impact';
import { DISTRICTS, STREET, makePlan } from './layout';
import { buildLife } from './life';
import { buildMachines } from './machines';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { DASH_RECHARGE, GLIDE_SPEED, GRAPPLE_RANGE, JUMP_SPEED, Player, RUN_SPEED, type Anchor, type Updraft } from './player';
import { DIFFICULTY, FLASH_COST, FLASH_KICK, FLASH_RANGE, LAMP_SECONDS, TIDE_TOP, TIDE_WAIT, rulesFor } from './rules';
import { buildSky } from './sky';
import { metalTextures } from './textures';
import { buildTide } from './tide';
import { Trail } from './trail';
import { buildWeather } from './weather';

const CRANK_REACH = 5.2;
const BALLOON_HARM = 0.18;
/** Staying within this of one spot for this long brings the loose balloons. */
const LINGER_RANGE = 13;
const LINGER_SECONDS = 14;
const LINGER_GAP = 9;
const EDGE_X = 168;
const EDGE_Z = 300;
/** How far a hook reaches a lamp or a balloon, which it only has to hit. */
const SHOT_RANGE = 50;
const CHAIN_SECONDS = 6;
/** How far through a crank the next guards come down: at a generator, and at the Bat-Signal. */
const DROPS = [[0.45], [0.25, 0.65], [0.25, 0.65]];
/** How far the Bat-Signal winds before the Big Top jams it, by how many times its own lamp has been hooked. */
const JAMS = [0.34, 0.67];
const LAMP_DROPS = [0.12, 0.45, 0.78];

/** Whatever last took health. */
type Cause = Blow | 'balloon' | 'gas' | 'firework';
type Mark = { kind: 'balloon'; balloon: Balloon } | { kind: 'ship'; ship: Ship } | { kind: 'hand'; hand: Hand };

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
  const fuses = new Fuses(kit, scene, plan, particles);
  const balloons = new Balloons(kit, scene, plan, particles, fuses.all.map((fuse) => fuse.position));
  const crew = new Crew(kit, scene, plan, particles);
  const hero = buildHero(kit);
  scene.add(hero.group, hero.scarf);
  const glares = new Glares(kit, scene, plan, particles);
  const tide = buildTide(kit, scene);
  const impact = new Impact(kit, scene);
  const coach = new Coach(kit);
  const sound = createSound(kit);
  const weather = buildWeather(kit, scene, plan, particles);
  const life = buildLife(kit, scene, plan);
  const footing = new Footing(kit, scene);
  const grade = buildGrade();
  const tips = [-1, 1].map(() => new Trail(kit, scene, new THREE.Color(0.7, 1.0, 1.25), 0.085, 0.75));
  const wake = new Trail(kit, scene, new THREE.Color(1.25, 0.55, 0.16), 0.5, 0.4);

  // A small light that goes where the player goes, so the figure always reads against the dark.
  const lantern = new THREE.PointLight(0xffc98a, 6, 15, 1.7);
  scene.add(lantern);
  const lineMaterial = new THREE.MeshStandardMaterial({ map: metalTextures(kit, 5).map, color: 0xffe2a8, roughness: 0.4, emissive: 0xffc86a, emissiveIntensity: 1.6 });
  const line = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 6).translate(0, 0.5, 0), lineMaterial);
  line.visible = false;
  line.frustumCulled = false;
  scene.add(line);

  // Warm air rises from the vents, and from each district's generator roof once it runs.
  const drafts: Updraft[] = [];
  const refreshDrafts = () => {
    drafts.length = 0;
    for (const tower of plan.vents) drafts.push({ x: tower.x, z: tower.z, from: tower.top, to: tower.top + 34, radius: 5.4 });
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
  let dashWas = true;
  let hasTarget = false;
  let sighted: Mark | null = null;
  let rules = rulesFor(undefined);
  let spark = 0;
  let flashed = 0;
  let flashRest = 0;
  let shotRest = 0;
  let crouch = 0;
  let freeze = 0;
  let chain = 0;
  let chainLeft = 0;
  let skims = 0;
  let ships = 0;
  let gas = 0;
  let gassed = 0;
  let cough = 0;
  let drops = 0;
  let glareIn = 0;
  let spottedFor = 0;
  let bossSent = false;
  let bossDown = false;
  let winding = false;
  let atLamp = false;
  let beenAtLamp = false;
  let jammed = false;
  /** What took health last, so the end screen gives the right advice. */
  let lastBlow: Cause = 'gas';
  let turnedAway = -1;
  let peak = 0;
  /** The morning after a win, 0 to 1, and the wait before the next firework over it. */
  let dawn = 0;
  let wonAt = 0;
  let salute = 1.2;
  /** The last moment of a run, played out before the end screen: how long is left of it, and what it will say. */
  let ending: { left: number; win: boolean; title: string; reason: string } | null = null;
  const air = { rain: 1, bolt: 0, dawn: 0 };
  const burstAt = new THREE.Vector3();
  const hurtFrom = new THREE.Vector3();
  const spot = new THREE.Vector3();
  const lampHome = new THREE.Vector3(plan.lamp.x, plan.lamp.top, plan.lamp.z);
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

  /** A blow lands: the world holds its breath for a moment. */
  const hold = (seconds: number) => { if (!kit.reducedMotion) freeze = Math.max(freeze, seconds); };
  const jolt = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };

  const player = new Player(plan, {
    jumped() {
      sound.play('jump');
      spot.copy(player.position).setY(player.position.y + 0.1);
      impact.ring(spot, 0x9fc4d8, 1.6, 0.3, 0.45);
    },
    landed(speed) {
      const strength = Math.min(1, speed / 26);
      sound.play('land', strength);
      jolt(strength * 0.16);
      crouch = Math.max(crouch, strength);
      spot.copy(player.position).setY(player.position.y + 0.1);
      if (strength > 0.3) impact.ring(spot, 0xbcd2e2, 1.5 + strength * 3, 0.4, 0.5);
      const { x, y, z } = player.position;
      for (let i = 0; i < 6 + strength * 18; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const v = 2 + strength * 3;
        particles.emit({ x, y: y + 0.15, z, vx: Math.cos(a) * v, vy: 0.5, vz: Math.sin(a) * v, life: 0.7, size: 0.7, r: 0.1, g: 0.12, b: 0.15, drag: 3 });
      }
    },
    opened() {
      sound.play('open');
      spot.copy(player.position).setY(player.position.y + 1.4);
      impact.ring(spot, 0xffce8a, 3.2, 0.3, 0.5, camera.quaternion);
    },
    folded() { sound.play('fold'); glideBest = Math.max(glideBest, glideNow); glideNow = 0; },
    dashed() {
      sound.play('dash');
      spot.copy(player.position).setY(player.position.y + 1);
      impact.ring(spot, 0xffa552, 2.4, 0.28, 0.8, camera.quaternion);
      impact.glow(spot, 0xffa552, 60, 9);
    },
    fired() {
      sound.play('fire');
      impact.ring(player.anchor.hook, 0x7af0dc, 1.6, 0.35, 0.9, camera.quaternion);
      impact.glow(player.anchor.hook, 0x7af0dc, 50, 7);
    },
    refused() { sound.play('refused'); },
    arrived() {
      sound.play('arrive');
      arrived = 0.22;
      crouch = 0.8;
      spot.copy(player.position).setY(player.position.y + 0.1);
      impact.ring(spot, 0xffce8a, 3, 0.35, 0.7);
      particles.burst(player.position.x, player.position.y + 0.2, player.position.z, 10, 3, 0.4, 0.14, 1.4, 1, 0.5, -5);
    },
  });

  const earn = (amount: number) => {
    const was = spark;
    spark = Math.min(1, spark + amount * rules.spark);
    if (was < FLASH_COST && spark >= FLASH_COST) {
      sound.play('full');
      impact.say('Flash ready', chest.x, chest.y + 2.2, chest.z);
      coach.once('flash', `Spark for a flash. ${coach.How('secondary')}: it stuns guards, pops balloons and blinds a Glare.`, 6.5);
    }
  };

  /** Points for a move, worth more while moves follow each other. */
  const reward = (points: number, words: string, at: THREE.Vector3) => {
    chain += 1;
    chainLeft = CHAIN_SECONDS;
    const times = Math.min(5, 1 + Math.floor((chain - 1) / 2));
    const worth = Math.round(points * times * rules.worth);
    score += worth;
    impact.say(times > 1 ? `${words} +${worth} (x${times})` : `${words} +${worth}`, at.x, at.y, at.z);
  };

  const harm = (amount: number, fromX: number, fromZ: number, push: number, cause: Cause) => {
    if (over || mercy > 0) return;
    lastBlow = cause;
    health = Math.max(0, health - amount * rules.harm);
    if (health < 0.005) health = 0;
    mercy = 1.2;
    hurt = 1;
    chain = 0;
    hurtFrom.set(fromX, 0, fromZ);
    jolt(0.3);
    hold(0.06);
    crouch = 0.7;
    sound.play('hurt');
    impact.glow(chest, 0xff5a3c, 120, 7);
    const d = Math.hypot(player.position.x - fromX, player.position.z - fromZ) || 1;
    if (player.mode === 'ground' || player.mode === 'air') {
      player.velocity.x += ((player.position.x - fromX) / d) * push;
      player.velocity.z += ((player.position.z - fromZ) / d) * push;
    }
  };

  const popGlow = (balloon: Balloon) => {
    impact.glow(balloon.position, balloon.loose ? 0xff7a5a : 0xffe07a, 130, 8);
    impact.ring(balloon.position, balloon.loose ? 0xff8a6a : 0xffe58a, 3.6, 0.35, 0.9, camera.quaternion);
  };
  const balloonEvents: BalloonEvents = {
    touched(balloon) {
      sound.play('pop', 1, balloon.position);
      sound.play('giggle', 1, balloon.position);
      life.startle(balloon.position, 16);
      popGlow(balloon);
      harm(BALLOON_HARM, balloon.position.x, balloon.position.z, 3, 'balloon');
    },
    loosed() { sound.play('loosed'); },
    skimmed(balloon, near) {
      skims += 1;
      sound.play('skim', 0.6 + near * 0.6, balloon.position);
      impact.glow(balloon.position, 0x9fe8ff, 60, 8);
      reward(20 + Math.round(near * 6) * 5, near > 0.7 ? 'Hair\'s breadth' : 'Near miss', balloon.position);
      earn(0.12 + near * 0.12);
      coach.once('skim', 'Flying close past a balloon earns Spark. So does knocking guards down.', 5);
    },
  };
  const DOWNED: Record<string, string> = { dash: 'Knocked flat', drop: 'From above', hook: 'Hooked in', glide: 'Fly-by', dazed: 'Out cold', blast: 'Own fireworks', shot: 'Shot down' };
  const crewEvents: CrewEvents = {
    hurt(amount, from, cause) { if (player.dashTimer <= 0) harm(amount, from.x, from.z, 7, cause); },
    noticed(at) { sound.play('noticed', 1, at); },
    threw() { sound.play('throw'); },
    burst(at) { sound.play('burst', 1, at); impact.glow(at, 0x7dffa0, 60, 7); },
    beat(at) { sound.play('beat', 1, at); life.startle(at, 18); jolt(at.distanceTo(player.position) < 16 ? 0.14 : 0); impact.glow(spot.set(at.x, at.y + 0.6, at.z), 0xffa070, 90, 7); },
    clanged(at) {
      sound.play('clang', 1, at);
      hold(0.05);
      jolt(0.16);
      player.dashTimer = 0;
      const d = Math.hypot(player.position.x - at.x, player.position.z - at.z) || 1;
      player.velocity.set(((player.position.x - at.x) / d) * 11, 0, ((player.position.z - at.z) / d) * 11);
      impact.glow(at, 0xffe2a0, 160, 9);
      impact.ring(at, 0xffe2a0, 2.8, 0.3, 1, camera.quaternion);
      particles.burst(at.x, at.y, at.z, 18, 8, 0.4, 0.14, 2.6, 2, 1, -9);
      impact.say('Blocked: get behind', at.x, at.y + 1.6, at.z, 'bad');
    },
    downed(hand, how) {
      downed += 1;
      spot.set(hand.position.x, hand.position.y + 1.3, hand.position.z);
      reward(hand.drummer ? 150 : 75, DOWNED[how], spot);
      earn(hand.drummer ? 0.3 : 0.2);
      // Going at them pays: a little health back for each.
      if (health > 0) health = Math.min(1, health + (hand.drummer ? 0.08 : 0.04));
      sound.play('down', 1, spot);
      hold(hand.drummer ? 0.09 : 0.06);
      jolt(0.18);
      impact.glow(spot, 0xffc27a, 150, 8);
      impact.ring(spot, 0xffd9a0, hand.drummer ? 5 : 3.6, 0.35, 0.9, camera.quaternion);
      particles.burst(spot.x, spot.y, spot.z, hand.drummer ? 40 : 22, 7, 0.5, 0.2, 2, 1.4, 0.6, -6);
    },
  };
  const glareEvents: GlareEvents = {
    spotted(ship) {
      sound.play('spotted', 1, ship.position);
      spottedFor = 2.2;
      crew.stir(player.position);
      coach.once('spotted', `A Glare has you. Put a wall between you, outrun it, or aim at its lamp and ${coach.how('primary')}.`, 6.5, true);
    },
    fired(at) { sound.play('rocket', 1, at); },
    boomed(at) {
      const away = at.distanceTo(chest);
      sound.play('boom', 1, at);
      life.startle(at, 24);
      impact.glow(at, 0xffa050, 150, 6);
      impact.ring(at, 0xffc080, 6, 0.4, 1, camera.quaternion);
      jolt(Math.max(0, 0.3 - away * 0.02));
      if (away < 2.7 && player.dashTimer <= 0) harm(0.13, at.x, at.z, 8, 'firework');
      crew.blast(at, 3.4, crewEvents);
      balloons.popNear(at, 3.4);
    },
    shed(at) { sound.play('giggle', 0.8, at); balloons.release(player.position, 5.4, balloonEvents, at); },
    crashed(ship) {
      sound.play('crash', 1, ship.position);
      life.startle(ship.position, 40);
      impact.glow(ship.position, 0xff9a4a, 1200, 2.4);
      impact.ring(ship.position, 0xffb070, 16 * ship.size, 0.9, 1);
      jolt(0.5);
      crew.blast(ship.position, 6 * ship.size, crewEvents);
    },
  };
  const fuseEvents: FuseEvents = {
    taken(fuse, clean) {
      balloons.free(fuse.index);
      sound.play('fuse');
      impact.glow(fuse.position, 0xffc050, 80, 4);
      impact.ring(fuse.position, 0xffd070, 3, 0.5, 0.8, camera.quaternion);
      particles.burst(fuse.position.x, fuse.position.y, fuse.position.z, 40, 9, 0.9, 0.2, 2.6, 1.7, 0.6, -3);
      health = Math.min(1, health + 0.06);
      reward(clean ? 250 : 120, clean ? 'Clean catch' : 'Fuse', fuse.position);
      earn(clean ? 0.35 : 0.12);
      const left = fuses.needed(fuse.district) - fuses.held(fuse.district);
      const name = DISTRICTS[fuse.district];
      if (fuse.district !== lit) coach.say(`A fuse for ${name}, for later.`, 3.5);
      else if (left === 0) coach.now(`That is every fuse for ${name}. Take them to its generator, under the amber beam.`, 5.5);
      else if (fuse.index === 0) coach.now(`A drummer has the next one. Jump his beat. His drum stops a dash: ${coach.how('dash')} from behind, or drop on him.`, 7.5);
      else coach.say(`${left} more for ${name}.`, 3);
    },
    dropped(fuse) { impact.glow(fuse.position, 0xffc050, 140, 4); },
  };
  const quarry: Quarry = { position: player.position, velocity: player.velocity, dashing: false, dropping: false, arriving: false, diving: false, grounded: true };

  const finish = (win: boolean, title: string, reason: string) => {
    if (over) return;
    over = true;
    won = win;
    sound.crank(0);
    if (!win) sound.play('lose');
    glideBest = Math.max(glideBest, glideNow);
    let timed = clock(time);
    if (win) {
      // The quickest win at each difficulty is kept.
      const key = `quickest-${rules.id}`;
      const before = kit.store.get(key);
      const quickest = typeof before === 'number' && before > 0 ? before : Infinity;
      if (time < quickest) { kit.store.set(key, Math.round(time)); timed += quickest < Infinity ? ' (new best)' : ''; } else timed += ` (best ${clock(quickest)})`;
    }
    kit.end({
      won: win,
      title,
      reason,
      results: [
        { label: 'Time', value: timed },
        { label: 'Districts lit', value: `${lit}/${DISTRICTS.length}` },
        { label: 'Guards knocked down', value: String(downed) },
        { label: 'Glares brought down', value: String(ships) },
        { label: 'Near misses', value: String(skims) },
        { label: 'Longest glide', value: `${Math.round(glideBest)} m` },
      ],
    });
  };

  /** Lets the last moment be seen first. */
  const close = (win: boolean, title: string, reason: string, seconds: number) => {
    if (over || ending) return;
    ending = { left: seconds, win, title, reason };
    won = win;
    cranking = -1;
    winding = false;
    sound.crank(0);
    kit.hud.crosshair(false);
    kit.hud.say('');
    kit.hud.objective('');
    if (win) sound.play('win');
  };

  const light = (index: number) => {
    const generator = machines.generators[index];
    generator.running = true;
    generator.charge = 1;
    drops = 0;
    glares.dismiss();
    glareIn = 7;
    gas = Math.max(0, gas - 4.5);
    crew.blast(spot.set(generator.x, generator.y, generator.z), 16, crewEvents);
    impact.glow(spot.set(generator.x, generator.y + 4, generator.z), 0xffd890, 900, 1.6);
    impact.ring(spot, 0xffd890, 40, 1.3, 1);
    hold(0.12);
    city.power(index);
    lit += 1;
    score += Math.round((500 + Math.max(0, Math.round(300 - time))) * rules.worth);
    health = Math.min(1, health + rules.mend);
    refreshDrafts();
    sound.play('power');
    life.startle(spot.set(generator.x, generator.y, generator.z), 45);
    jolt(0.35);
    particles.burst(generator.x, generator.y + 3, generator.z, 90, 14, 1.4, 0.24, 2.4, 1.7, 0.7, -3);
    releaseIn = Math.max(releaseIn, 9);
    linger = 0;
    if (lit === DISTRICTS.length) {
      machines.setLamp('ready');
      coach.now('The whole city is lit. Now for the Bat-Signal, on the tall north tower.', 6);
    } else {
      coach.now(`${DISTRICTS[index]} is lit, and its fans push the gas back. ${DISTRICTS[lit]} needs ${fuses.needed(lit)} fuses.`, 5.5);
      coach.once('steam', 'Glide into the steam over a vent and it lifts you. The next fuse hangs in one.', 5.5);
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

  /** Fireworks of the city's own, over the roofs, once it is won. */
  const celebrate = (dt: number) => {
    // The camera turns to the light on the clouds, and sways, so the end screen never hides it for long.
    const sway = kit.reducedMotion ? 0.42 : Math.sin((world - wonAt) * 0.16 + 0.75) * 0.62;
    let off = Math.PI + sway - camYaw;
    while (off > Math.PI) off -= Math.PI * 2;
    while (off < -Math.PI) off += Math.PI * 2;
    camYaw += off * Math.min(1, dt * 1.4);
    camPitch += (0.27 - camPitch) * Math.min(1, dt * 1.1);
    salute -= dt;
    if (salute > 0) return;
    salute = (kit.reducedMotion ? 1.6 : 0.55) + Math.random() * 0.8;
    const a = camYaw + Math.PI + (Math.random() - 0.5) * 1.5;
    const far = 48 + Math.random() * 34;
    burstAt.set(camera.position.x + Math.sin(a) * far, camera.position.y + 13 + Math.random() * 17, camera.position.z + Math.cos(a) * far);
    const [r, g, b] = [[2.4, 1.0, 0.12], [0.12, 1.7, 1.3], [2.4, 0.26, 0.3], [1.0, 0.42, 2.3]][Math.floor(Math.random() * 4)];
    particles.burst(burstAt.x, burstAt.y, burstAt.z, 130, 23, 2, 1.25, r, g, b, -5);
    particles.burst(burstAt.x, burstAt.y, burstAt.z, 24, 9, 1.3, 0.9, 2, 1.7, 1.2, -3);
    if (!kit.reducedMotion) impact.glow(burstAt, 0xffd9a0, 500, 3);
    sound.play('firework', 0.8, burstAt);
  };

  /** The small things in the air: trails, steam, sparks, dust. */
  const ambient = (dt: number) => {
    const at = player.position;
    if (player.mode === 'glide' && !over) {
      for (const side of [-1, 1]) {
        // Rain breaking off the wing.
        if (Math.random() > dt * 14 * weather.rain) continue;
        hero.wingTip(side, tip);
        particles.emit({ x: tip.x, y: tip.y, z: tip.z, vx: (Math.random() - 0.5) * 2, vy: 0.4, vz: (Math.random() - 0.5) * 2, life: 0.4, size: 0.1, r: 0.4, g: 0.52, b: 0.62, lift: -9 });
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
    if ((cranking >= 0 || winding) && Math.random() < dt * 40) {
      const generator = winding ? machines.lamp : machines.generators[cranking];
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
    flashed = Math.max(0, flashed - dt * 2.6);
    crouch = Math.max(0, crouch - dt * 4.5);
    impact.update(dt, camera);
    if (scene.fog) tide.update(dt, world, gas, player.position, scene.fog.color);
    const flat = Math.hypot(player.velocity.x, player.velocity.z);
    const pose: Pose = cranking >= 0 || winding ? 'crank' : player.mode === 'mantle' ? 'zip' : player.mode;
    hero.group.position.copy(player.position);
    hero.group.rotation.y = player.facing;
    const blink = mercy > 0 && !over && !kit.reducedMotion && Math.floor(world * 15) % 2 === 0;
    hero.group.visible = camDistance > 1.6 && !blink;
    hero.scarf.visible = hero.group.visible;
    hero.update(dt, world, {
      pose, run: Math.min(1, flat / RUN_SPEED), rising: player.velocity.y, bank: player.bank, dive: player.dive,
      dash: player.dashTimer > 0 ? 1 : 0, fallen: (over || ending !== null) && !won && health <= 0, flash: flashed, crouch,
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
    const flying = player.mode === 'glide' && !over;
    const pace = player.velocity.length();
    tips.forEach((trail, i) => trail.update(dt, flying ? hero.wingTip(i === 0 ? -1 : 1, tip) : null, camera.position, Math.min(1, 0.25 + pace / 26)));
    wake.update(dt, player.dashTimer > 0 || (player.mode === 'zip' && player.line >= 1) ? tip.copy(player.position).setY(player.position.y + 0.95) : null, camera.position, 0.6);

    const warm = (city.lit[0] + city.lit[1] + city.lit[2]) / 3;
    city.update(dt, world, camera);
    machines.update(dt, world, player.position, particles);
    // The rain thins with every district lit, and is gone by the third.
    weather.update(dt, Math.max(0, 1 - warm * 1.15), player.position, player.velocity, camera, () => sound.play('thunder', 0.55 + Math.random() * 0.35));
    dawn += ((won ? 0.72 : 0) - dawn) * Math.min(1, dt * (won ? 0.3 : 4));
    air.rain = weather.rain;
    air.bolt = weather.bolt;
    air.dawn = dawn;
    sky.update(dt, world, player.position, camera, warm, air);
    life.update(dt, world, player.position, city.lit, over ? null : (at) => sound.play('flutter', 1, at));
    footing.begin();
    const under = plan.floor(player.position.x, player.position.z, player.position.y + 0.3, 0, 0);
    const drop = under > 0 ? player.position.y - under : -1;
    if (under > 0 && drop < 24) footing.add(player.position.x, under, player.position.z, 0.72 + drop * 0.03);
    crew.feet((x, y, z, radius) => footing.add(x, y, z, radius));
    footing.finish(player.position.x, under, player.position.z, over ? -1 : drop);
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
    const stand = over ? 0 : winding ? 1 : cranking >= 0 ? 0.85 : glares.boss ? 0.8 : glares.locked ? 0.6 : 0;
    peak += (stand - peak) * Math.min(1, dt * (stand > peak ? 3 : 0.7));
    sound.listen(camera.position, Math.cos(camYaw), -Math.sin(camYaw));
    sound.update(dt, {
      lit: warm, rush, hum, running, danger, peak, rain: weather.rain, drone: glares.drone(chest), dawn, health, playing: !over && !ending && time > 0,
      gas: tide.level > 0.5 ? Math.max(0, 1 - (player.position.y - tide.level) / 14) : 0,
    });
    grade.set(over ? 0 : Math.max(0, 0.4 - health) * 2 + (kit.reducedMotion ? 0 : hurt * 0.3), kit.reducedMotion ? 0 : rush, world);
  };

  // ---- drawing, with a soft glow on everything bright ----------------------
  let composer: EffectComposer | null = null;
  /** The passes this game made for the composer, disposed with it. The grade pass lives on. */
  let ownPasses: Array<{ dispose(): void }> = [];
  /** The renderer's pixel ratio when the composer was made: it multiplies every size it is given by this. */
  let composedRatio = 1;
  let composedTier = '';
  let composedAt = '';
  const drawn = new THREE.Vector2();
  const dropComposer = () => {
    if (!composer) return;
    for (const pass of ownPasses) pass.dispose();
    composer.dispose();
    composer = null;
    ownPasses = [];
    composedAt = '';
  };
  const render = (renderer: THREE.WebGLRenderer) => {
    // A change of quality in Settings rebuilds the chain at the new tier's sampling, or drops it.
    if (kit.quality !== composedTier) { dropComposer(); composedTier = kit.quality; }
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(drawn);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(drawn.x, drawn.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 2 }));
      composedRatio = renderer.getPixelRatio() || 1;
      const scenePass = new RenderPass(scene, camera);
      const mend = buildMend();
      const bloom = new UnrealBloomPass(new THREE.Vector2(drawn.x / 2, drawn.y / 2), 0.46, 0.7, 1.0);
      const output = new OutputPass();
      ownPasses = [scenePass, mend, bloom, output];
      composer.addPass(scenePass);
      composer.addPass(mend);
      composer.addPass(bloom);
      composer.addPass(output);
      composer.addPass(grade.pass);
    }
    // Every target is exactly the drawing buffer: the composer scales what it is given by its own ratio.
    const key = `${drawn.x}x${drawn.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(drawn.x / composedRatio, drawn.y / composedRatio); }
    composer.render();
  };

  const distanceTo = (place: { x: number; z: number }): number => Math.hypot(place.x - player.position.x, place.z - player.position.z);

  const readouts = (input: InputState) => {
    const hud = kit.hud;
    const all = lit === DISTRICTS.length;
    const need = all ? 0 : fuses.needed(lit);
    const have = all ? 0 : fuses.held(lit);
    hud.objective(all ? (jammed ? 'Hook the Big Top searchlight' : beenAtLamp ? 'Wind the Bat-Signal' : 'Reach the Bat-Signal') : have < need ? `${DISTRICTS[lit]}: find the fuses` : `${DISTRICTS[lit]}: restart the generator`);
    hud.meter('health', 'Health', health);
    hud.meter('spark', 'Spark', spark);
    hud.meter('dash', 'Dash', player.dashReady);
    hud.meter('boss', 'Big Top', glares.boss ? glares.boss.hearts / 4 : null);
    hud.counter('districts', 'Districts lit', `${lit} / ${DISTRICTS.length}`);
    hud.counter('fuses', 'Fuses', all ? null : `${have} / ${need}`);
    hud.counter('score', 'Score', String(Math.floor(score)));
    hud.crosshair(!over);

    markers.length = 0;
    // The nearest thing to fetch is marked in the view; the others show on the compass, and by their beams.
    let first: Marker | null = null;
    if (!all && have >= need) {
      const generator = machines.generators[lit];
      first = { x: generator.x, y: generator.y + 4.6, z: generator.z, color: 'rgba(255, 158, 96, 0.98)', quiet: true };
      markers.push(first);
    } else for (const fuse of fuses.all) {
      if (fuse.district !== lit || fuse.state === 'held' || fuse.state === 'reeling') continue;
      const marker: Marker = { x: fuse.position.x, y: fuse.position.y + 1.8, z: fuse.position.z, color: 'rgba(255, 208, 104, 1)', quiet: true };
      markers.push(marker);
      if (!first || distanceTo(marker) < distanceTo(first)) first = marker;
    }
    if (first) first.quiet = false;
    for (const ship of glares.ships) if (ship.state === 'hunting') markers.push({ x: ship.position.x, y: ship.position.y, z: ship.position.z, color: 'rgba(255, 138, 120, 1)', quiet: true });
    if (all) markers.push({ x: machines.lamp.x, y: machines.lamp.y + 6, z: machines.lamp.z, color: 'rgba(255, 222, 140, 1)', urgent: true });
    const at = cranking >= 0 ? cranking : prompted;
    const lampRing = winding || (atLamp && machines.lamp.charge > 0);
    const ring = lampRing ? machines.lamp : at >= 0 && !machines.generators[at].running && (cranking >= 0 || machines.generators[at].charge > 0) ? machines.generators[at] : null;
    const aloft = player.mode === 'glide' || player.mode === 'air';
    const over0 = aloft && player.velocity.y < 1 && plan.floor(player.position.x, player.position.z, player.position.y, 0, 0.1) < 0;
    const low = over0 ? Math.max(0, 1 - (player.position.y - Math.max(STREET, tide.level)) / 15) : 0;
    let hook: { x: number; y: number; z: number; pop: boolean } | null = null;
    if (sighted) {
      const seen = sighted.kind === 'balloon' ? sighted.balloon.position : sighted.kind === 'ship' ? sighted.ship.lamp : sighted.hand.chest;
      hook = { x: seen.x, y: seen.y, z: seen.z, pop: true };
    }
    else if (hasTarget) hook = { x: target.hook.x, y: target.hook.y, z: target.hook.z, pop: false };
    drawOverlay(hud.canvas, hud.layout(), {
      camera, markers, playerX: player.position.x, playerZ: player.position.z, health, hurt, hurtX: hurtFrom.x, hurtZ: hurtFrom.z, hook,
      lock: glares.lock, locked: glares.locked, words: impact.words, gassed, flash: flashed,
      street: gassed > 0.1 ? 1 : low > 0.02 ? low : spottedFor > 0 ? Math.min(1, spottedFor) : 0,
      streetWords: gassed > 0.1 ? 'In the gas: climb out' : low > 0.02 ? 'Too low: grapple a roof' : 'Spotted: break the beam',
      channel: ring ? { x: ring.x, y: ring.y + (lampRing ? 5.6 : 3.6), z: ring.z, progress: ring.charge } : null,
      reducedMotion: kit.reducedMotion, time: world,
    });
  };

  /** Tips for the opening, each when it first matters. The rest are given by what happens. */
  const teach = () => {
    if (time > 0.4) coach.once('start', `Fly to the gold beam. ${coach.How('jump')} at the edge, then again in the air to open your wing.`, 6.5, true);
    if (fuses.all[0].state === 'waiting' && player.position.distanceTo(fuses.all[0].position) < 46) coach.once('fuse', `Fly through the fuse, under its balloons. Or aim at them and ${coach.how('primary')} to pop both.`, 6.5);
    if (time > 17) coach.once('climb', `To climb, aim at a roof edge until the brackets show, then ${coach.how('primary')}.`, 5.5);
    if (gas > 0.8) coach.once('gas', 'Laughing gas is filling the streets, and it climbs. Lighting a district pushes it back.', 5.5);
  };

  const flash = () => {
    if (flashRest > 0) return;
    if (spark < FLASH_COST) {
      flashRest = 0.4;
      sound.play('refused');
      impact.say('Not enough Spark', chest.x, chest.y + 1.6, chest.z, 'bad');
      return;
    }
    spark -= FLASH_COST;
    flashRest = 0.7;
    flashed = 1;
    sound.play('flash');
    jolt(0.12);
    impact.flash(chest, FLASH_RANGE);
    spot.copy(player.position).setY(player.position.y + 0.15);
    impact.ring(spot, 0xbfe9ff, FLASH_RANGE, 0.5, 1);
    particles.burst(chest.x, chest.y, chest.z, 60, 17, 0.7, 0.2, 1.6, 2, 2.6, -2);
    const stunned = crew.dazzle(player.position, FLASH_RANGE, 4);
    const burst = balloons.popNear(chest, FLASH_RANGE * 0.8);
    const blind = glares.dazzle(player.position, 46, 5);
    glares.douse(chest, FLASH_RANGE);
    popped += burst;
    if (burst > 0) sound.play('pop');
    if (stunned + burst + blind > 0) reward(15 * (stunned + burst + blind), 'Flash', chest);
    // Beside a machine being wound, the same flash kicks it on.
    if (cranking >= 0 || winding) {
      const machine = winding ? machines.lamp : machines.generators[cranking];
      if (!jammed) machine.charge = Math.min(0.999, machine.charge + (winding ? FLASH_KICK * 0.4 : FLASH_KICK));
      impact.say(jammed ? 'Still jammed' : 'Kicked on', machine.x, machine.y + 5, machine.z);
    }
  };

  const crank = (dt: number, input: InputState) => {
    const grounded = player.mode === 'ground';
    const beside = (place: { x: number; y: number; z: number }): boolean => grounded && distanceTo(place) < CRANK_REACH && Math.abs(player.position.y - place.y) < 1.2;
    let near = -1;
    let wrong = -1;
    machines.generators.forEach((generator, i) => {
      generator.wanted = i === lit;
      if (generator.running || !beside(generator)) return;
      if (i === lit && fuses.held(i) >= fuses.needed(i)) near = i; else wrong = i;
    });
    if (wrong >= 0 && wrong !== turnedAway) {
      const short = fuses.needed(wrong) - fuses.held(wrong);
      coach.now(wrong !== lit ? `The current runs north: light ${DISTRICTS[lit]} first.` : `This one is missing ${short} ${short === 1 ? 'fuse' : 'fuses'}. Follow the gold beams.`, 4);
    }
    turnedAway = wrong;
    if (near >= 0 && near !== prompted) coach.once(`crank${near}`, `${coach.How('use')} to restart the ${DISTRICTS[near]} generator. The noise will bring them.`, 4, true);
    prompted = near;
    const ready = lit === DISTRICTS.length;
    const wasAt = atLamp;
    atLamp = ready && beside(machines.lamp);
    if (atLamp) beenAtLamp = true;
    if (atLamp && !wasAt) coach.once('lamp', `${coach.How('use')} to wind the Bat-Signal. Bring the Big Top down and it winds twice as fast.`, 7, true);
    const was = cranking >= 0 || winding;
    const turning = input.held('use') && hurt < 0.5;
    cranking = near >= 0 && turning ? near : -1;
    winding = atLamp && turning;
    player.planted = cranking >= 0 || winding;
    if (cranking >= 0 || winding) {
      const machine = winding ? machines.lamp : machines.generators[cranking];
      const tower = winding ? plan.lamp : plan.generators[cranking];
      if (!was) {
        // The noise brings everyone on the roof, and a balloon for each district already lit.
        crew.alarm(tower, player.position);
        if (machine.charge < 0.02) for (let i = 0; i <= Math.min(2, lit); i += 1) balloons.release(player.position, 4.6 + lit * 0.5, balloonEvents);
      }
      const seconds = winding ? LAMP_SECONDS / (bossDown ? 2 : 1) : rules.crank;
      // The Big Top's light holds the lamp's gears until it has been put out once, and then once more.
      const boss = glares.boss;
      const most = winding && boss ? JAMS[4 - boss.hearts] ?? 1 : 1;
      if (machine.charge < most) machine.charge = Math.min(most, machine.charge + dt / seconds);
      const stuck = machine.charge >= most && most < 1;
      if (stuck && !jammed) {
        sound.play('clang');
        jolt(0.15);
        impact.say('Jammed', machine.x, machine.y + 5, machine.z, 'bad');
        coach.now(`The Big Top has jammed the Signal. Aim at its searchlight and ${coach.how('primary')} to free it.`, 6);
      }
      jammed = stuck;
      const steps = winding ? LAMP_DROPS : DROPS[cranking];
      if (drops < steps.length && machine.charge >= steps[drops]) {
        drops += 1;
        if (crew.drop(tower, rules.drops[lit], player.position) > 0) {
          sound.play('drop');
          coach.once('drop', `Guards, coming down by balloon. Keep cranking, and flash: it stuns them and kicks the machine on.`, 6, true);
        }
      }
      player.facing = Math.atan2(machine.x - player.position.x, machine.z - player.position.z);
      if (cranking >= 0 && machine.charge >= 1) { light(cranking); cranking = -1; player.planted = false; }
    }
    sound.crank(winding ? machines.lamp.charge + 0.02 : cranking >= 0 ? machines.generators[cranking].charge + 0.02 : 0);
  };

  /** The nearest thing in the air a hook would go through. */
  const markInSight = (skip: number): Mark | null => {
    let mark: Mark | null = null;
    let nearest = Infinity;
    const balloon = balloons.inSight(camera.position, look, skip, SHOT_RANGE);
    if (balloon) { mark = { kind: 'balloon', balloon }; nearest = balloon.position.distanceTo(camera.position); }
    const ship = glares.inSight(camera.position, look, skip, SHOT_RANGE + 4);
    if (ship && ship.distance < nearest) { mark = { kind: 'ship', ship: ship.ship }; nearest = ship.distance; }
    const hand = crew.inSight(camera.position, look, skip, SHOT_RANGE);
    if (hand && hand.distance < nearest) mark = { kind: 'hand', hand: hand.hand };
    return mark;
  };

  const shoot = (mark: Mark) => {
    shotRest = 0.28;
    sound.play('fire');
    const at = mark.kind === 'balloon' ? mark.balloon.position : mark.kind === 'ship' ? mark.ship.lamp : mark.hand.chest;
    hero.hand(hand);
    tip.copy(at).sub(hand);
    for (let i = 0; i < 18; i += 1) particles.emit({ x: hand.x + (tip.x * i) / 18, y: hand.y + (tip.y * i) / 18, z: hand.z + (tip.z * i) / 18, vx: 0, vy: 0, vz: 0, life: 0.28, size: 0.24, r: 1.6, g: 1.1, b: 0.5 });
    if (mark.kind === 'balloon') {
      balloons.pop(mark.balloon);
      popped += 1;
      sound.play('pop');
      popGlow(mark.balloon);
      reward(25, 'Pop', mark.balloon.position);
      earn(0.07);
    } else if (mark.kind === 'hand') {
      sound.play('pop');
      impact.ring(at, 0xff8a6a, 4, 0.35, 0.9, camera.quaternion);
      crew.shoot(mark.hand, crewEvents);
    } else {
      const { ship } = mark;
      sound.play('shot');
      hold(0.07);
      jolt(0.12);
      impact.glow(ship.lamp, 0xfff0c0, 420, 6);
      impact.ring(ship.lamp, 0xfff0c0, 4 * ship.size, 0.4, 1, camera.quaternion);
      const last = glares.strike(ship);
      // A hit that lifts the jam says so at once, so the player goes back to winding.
      if (ship.boss && jammed && machines.lamp.charge < (JAMS[4 - ship.hearts] ?? 1)) {
        jammed = false;
        impact.say('Freed', machines.lamp.x, machines.lamp.y + 5, machines.lamp.z);
        coach.now(`The Signal is free. ${coach.How('use')} to finish winding.`, 5);
      }
      reward(last ? (ship.boss ? 800 : 250) : 80, last ? (ship.boss ? 'Big Top down' : 'Glare down') : 'Lamp out', ship.lamp);
      earn(last ? 0.4 : 0.15);
      if (!last) return;
      ships += 1;
      if (ship.boss) { bossDown = true; coach.now('The Big Top is down. The Bat-Signal winds twice as fast now.', 5); }
      else glareIn = 34;
    }
  };

  /** What is hunting the player from above, and when it is sent. */
  const hunt = (dt: number) => {
    if (lit === DISTRICTS.length) {
      if (!bossSent && distanceTo(machines.lamp) < 105) {
        bossSent = true;
        glares.send(1, true, lampHome);
        if (rules.id === 'fierce') glares.send(1, false, player.position);
        sound.play('spotted');
        coach.now('The Joker\'s Big Top, over the Bat-Signal. Hook its searchlight twice to free the Signal, or wind under fire.', 6.5);
      }
    } else {
      glareIn -= dt;
      const want = rules.glares[lit];
      if (glareIn <= 0 && glares.flying < want) {
        glareIn = 34;
        glares.send(want - glares.flying, false, player.position);
        coach.once('glare', `A Glare: an airship with a searchlight. Stay out of the beam, or hook its lamp twice to bring it down.`, 6.5);
      }
    }
    glares.update(dt, world, chest, lampHome, rules.temper * (1 + lit * 0.06), rules.lock, camera.position, glareEvents);
  };

  /** The gas in the streets: it climbs, and it chokes whoever is down in it. */
  const breathe = (dt: number) => {
    if (time > TIDE_WAIT) gas = Math.min(TIDE_TOP, gas + (rules.tide / 60) * dt);
    const inside = tide.level > 0.5 && player.position.y < tide.level + 0.2;
    gassed += ((inside ? 1 : 0) - gassed) * Math.min(1, dt * (inside ? 6 : 2.5));
    if (!inside) return;
    health = Math.max(0, health - 0.13 * rules.harm * dt);
    lastBlow = 'gas';
    cough -= dt;
    if (cough <= 0) { cough = 1.3; sound.play('cough'); }
  };

  /** One step of the moment between the last act and the end screen. */
  const conclude = (step: number) => {
    if (!ending) return;
    const { win, title, reason } = ending;
    // A fall is drawn out; a win runs at full speed.
    const dt = win ? step : step * 0.45;
    player.velocity.multiplyScalar(Math.max(0, 1 - dt * 5));
    if (player.mode !== 'ground') {
      const floor = plan.floor(player.position.x, player.position.z, player.position.y + 0.1, 0.2, 0.1);
      player.position.y = Math.max(floor > 0 ? floor : STREET, player.position.y - dt * 9);
      if (player.position.y <= Math.max(floor, STREET) + 0.05) player.mode = 'ground';
    }
    mercy = 0;
    if (win) celebrate(step);
    balloons.update(dt, world, null, null);
    crew.update(dt, world, null, camera.position, 1, crewEvents);
    fuses.update(dt, world, null, lit, camera, (index) => balloons.holding(index), (index) => crew.carrier(index), null);
    glares.update(dt, world, null, lampHome, 1, 1, camera.position, null);
    placeCamera(dt, false);
    animate(dt);
    clearOverlay(kit.hud.canvas);
    kit.hud.meter('health', 'Health', health);
    ending.left -= step;
    if (ending.left > 0) return;
    ending = null;
    finish(win, title, reason);
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      rules = rulesFor(options.difficulty);
      crew.beats = rules.beats;
      const { start } = plan;
      player.reset(start.x, start.top, start.z - 3);
      time = 0; score = 0; progress = 0; health = 1; mercy = 0; hurt = 0; shake = 0;
      over = false; won = false; lit = 0; downed = 0; popped = 0; glideNow = 0; glideBest = 0;
      cranking = -1; prompted = -1; linger = 0; releaseIn = 20; stepped = 0; arrived = 0; dashWas = true;
      spark = 0; flashed = 0; flashRest = 0; shotRest = 0; crouch = 0; freeze = 0; chain = 0; chainLeft = 0; skims = 0; ships = 0;
      gas = 0; gassed = 0; cough = 0; drops = 0; glareIn = 25; spottedFor = 0; bossSent = false; bossDown = false; winding = false; atLamp = false; beenAtLamp = false; jammed = false; lastBlow = 'gas'; turnedAway = -1; peak = 0;
      hasTarget = false; sighted = null;
      lingerAt.copy(player.position);
      camYaw = 0;
      camPitch = -0.1;
      city.reset();
      machines.reset();
      balloons.reset();
      crew.reset();
      fuses.reset();
      glares.reset();
      tide.reset();
      impact.clear();
      coach.reset();
      weather.reset();
      life.reset();
      for (const trail of [...tips, wake]) trail.clear();
      dawn = 0;
      salute = 1.2;
      ending = null;
      particles.clear();
      refreshDrafts();
      sound.crank(0);
      placeCamera(1, true);
      // The run opens a little way back, and closes in behind the player.
      if (!kit.reducedMotion) { camSettled = 13; camDistance = 13; }
    },
    update(step: number, input: InputState) {
      if (ending) { conclude(step); return; }
      time += step;
      // Held for a few hundredths of a second when a blow lands.
      const dt = freeze > 0 ? step * 0.1 : step;
      freeze = Math.max(0, freeze - step);
      coach.device = input.device;
      coach.update(step);
      flashRest = Math.max(0, flashRest - dt);
      shotRest = Math.max(0, shotRest - dt);
      spottedFor = Math.max(0, spottedFor - dt);
      chainLeft -= dt;
      if (chainLeft <= 0) chain = 0;
      mercy = Math.max(0, mercy - dt);
      arrived = Math.max(0, arrived - dt);
      camYaw -= input.look.x;
      if (player.mode === 'glide') camYaw -= input.move.x * 1.25 * dt;
      camPitch = Math.max(-1.25, Math.min(1.1, camPitch + input.look.y));

      crank(dt, input);

      if (input.pressed('secondary')) flash();

      // What the hook would catch from here. A thing in the air is taken first, even with a hand on the crank.
      const skip = camDistance + 0.6;
      const loose = player.mode !== 'zip' && player.mode !== 'mantle';
      const free = loose && !player.planted;
      sighted = loose ? markInSight(skip) : null;
      hasTarget = free && player.aim(camera.position, look, skip, target);
      if (sighted && input.pressed('primary')) {
        if (shotRest <= 0) shoot(sighted);
        sighted = null;
        // The shot is spent on the balloon, not on a roof behind it.
        player.update(dt, { move: input.move, look: input.look, device: input.device, held: (action) => input.held(action), pressed: (action) => action !== 'primary' && input.pressed(action) }, camYaw, camPitch, null, drafts);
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
      const speed = player.velocity.length();
      balloons.fast = player.mode !== 'ground' && speed > 10;
      balloons.update(dt, world, chest, balloonEvents);
      fuses.update(dt, world, chest, lit, camera, (index) => balloons.holding(index), (index) => crew.carrier(index), fuseEvents);
      hunt(dt);
      breathe(dt);
      quarry.grounded = player.mode === 'ground';
      quarry.diving = player.mode === 'glide' && speed > 13;
      quarry.dashing = player.dashTimer > 0;
      quarry.dropping = player.mode === 'air' && player.velocity.y < -5;
      quarry.arriving = arrived > 0 || player.mode === 'mantle';
      crew.update(dt, world, quarry, camera.position, rules.temper * (1 + lit * 0.12), crewEvents);

      placeCamera(dt, false);
      animate(dt);
      teach();

      // How far along the run is: a share for each fuse and each machine, and the way to the next thing within it.
      let done = 0;
      let next = 0;
      for (let i = 0; i < DISTRICTS.length; i += 1) done += Math.min(i < lit ? 9 : i === lit ? 9 : 0, fuses.held(i)) + (i < lit ? 1.5 : 0);
      if (lit === DISTRICTS.length) next = Math.max(0, 1 - distanceTo(machines.lamp) / 260) * 0.6 + machines.lamp.charge * 1.8;
      else if (fuses.held(lit) >= fuses.needed(lit)) next = Math.max(0, 1 - distanceTo(machines.generators[lit]) / 260) * 0.3 + machines.generators[lit].charge * 1.1;
      else {
        let toNext = 260;
        for (const fuse of fuses.all) if (fuse.district === lit && fuse.state !== 'held') toNext = Math.min(toNext, distanceTo(fuse.position));
        next = Math.max(0, 1 - toNext / 260) * 0.7;
      }
      progress = Math.max(progress, Math.min(0.99, (done + next) / (fuses.all.length + DISTRICTS.length * 1.5 + 2.5)));

      if (machines.lamp.charge >= 1) {
        progress = 1;
        crew.blast(lampHome, 30, crewEvents);
        score += Math.round((1000 + Math.max(0, Math.round((480 - time) * 3)) + Math.round(health * 400)) * rules.worth);
        machines.setLamp('burning');
        glares.dismiss();
        impact.glow(spot.set(machines.lamp.x, machines.lamp.y + 5, machines.lamp.z), 0xffe0a0, 520, 0.9);
        impact.ring(spot, 0xffe0a0, 60, 1.8, 1);
        readouts(input);
        wonAt = world;
        close(true, 'Gotham is lit', bossDown ? 'Three districts lit, the Joker\'s Big Top brought down, and the Bat-Signal burns on the clouds.' : 'Three districts lit, and the Bat-Signal burns on the clouds for the whole city to see.', 4.2);
        return;
      }
      readouts(input);
      if (player.position.y <= STREET) {
        finish(false, 'Lost to the street', lit === 0 ? 'You fell between the towers. Aim at a roof edge and use the hook before you drop too low.' : `You fell between the towers with ${lit} of ${DISTRICTS.length} districts lit.`);
      } else if (health <= 0) {
        const tally = lit === 0 ? 'and the city is still dark.' : `with ${lit} of ${DISTRICTS.length} districts lit.`;
        if (lastBlow === 'balloon' || lastBlow === 'gas') {
          close(false, 'The gas got you', lastBlow === 'balloon' ? `A gas balloon finished you, ${tally} Balloons gather when you stop: keep moving, or hook them first.` : `The laughing gas in the street finished you, ${tally} Stay high and grapple out of it.`, 1.3);
          sound.play('giggle');
        } else if (lastBlow === 'torch') {
          close(false, 'A guard got you', `A torch strike ended the run, ${tally} Dash away when a guard raises a torch.`, 1.3);
        } else {
          close(false, 'You ran out of health', `${lastBlow === 'drum' ? 'A drummer\'s shockwave' : lastBlow === 'can' ? 'A thrown gas can' : 'A firework'} took the last of it, ${tally} Keep moving and flash to stun guards.`, 1.3);
        }
      }
    },
    idle(dt: number) {
      // Title and end screens: the city stays alive and the camera drifts round the player.
      if (!won) {
        camYaw += dt * (kit.reducedMotion ? 0.015 : 0.06);
        camPitch += (-0.1 - camPitch) * Math.min(1, dt * 0.8);
      }
      player.velocity.set(0, 0, 0);
      player.dashTimer = 0;
      if (!over || won) player.mode = 'ground';
      cranking = -1;
      winding = false;
      gassed = 0;
      mercy = 0;
      balloons.update(dt, world, null, null);
      crew.update(dt, world, null, camera.position, 1, crewEvents);
      fuses.update(dt, world, null, over ? lit : 0, camera, (index) => balloons.holding(index), (index) => crew.carrier(index), null);
      glares.update(dt, world, null, over ? player.position : lampHome, 1, 1, camera.position, null);
      placeCamera(dt, false);
      if (won) celebrate(dt);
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
          crankSeconds: rules.crank, hitsToFall: Math.ceil(1 / (BALLOON_HARM * rules.harm)), districtsLit: lit, guardsDowned: downed, balloonsPopped: popped,
          spark: Math.round(spark * 100) / 100, flashRange: FLASH_RANGE, fusesHeld: fuses.all.filter((fuse) => fuse.state === 'held').length, gasLevel: Math.round(tide.level * 10) / 10, glaresDowned: ships, nearMisses: skims,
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
  title: 'Gotham Blackout',
  tagline: 'Bring the lights back, roof by roof',
  briefing: 'The Joker has blacked out Gotham and tied laughing-gas balloons across its skyline. As Batman, glide and grapple to each district\'s fuses, restart its rooftop generator, then reach and light the Bat-Signal. Dodge the balloons and the torch-carrying goons, and do not fall.',
  theme: { accent: '#ffc268', ink: '#f1ece0', surface: '#0b1822' },
  actions: { primary: 'Hook', secondary: 'Flash', jump: 'Jump', dash: 'Dash', use: 'Crank' },
  options: [DIFFICULTY],
  setup,
};
