// Every sound is made here from oscillators and noise: the wind that rises with
// speed, the rain, the gas, the engines overhead, the city that wakes with the
// lights, the hum of the generators, and each effect, placed left or right of
// the view and quieter with distance. The music is in score.ts. Everything goes
// through one limiter into the kit's output, so volume and pause just work.
import type { Kit } from '../platform/kit/types';
import { createScore, semitone } from './score';

export type SoundName = 'jump' | 'land' | 'open' | 'fold' | 'dash' | 'fire' | 'refused' | 'arrive' | 'pop' | 'giggle' | 'loosed' | 'noticed' | 'throw' | 'burst' | 'hurt' | 'down' | 'power' | 'step' | 'ready' | 'win' | 'lose' | 'skim' | 'flash' | 'clang' | 'beat' | 'spotted' | 'rocket' | 'boom' | 'fuse' | 'shot' | 'crash' | 'drop' | 'full' | 'cough' | 'thunder' | 'flutter' | 'firework';

export interface SoundState {
  /** 0 to 1: how much of the city is lit. */
  lit: number;
  /** 0 to 1: how fast the air is going past. */
  rush: number;
  /** 0 to 1: how near a generator is, and whether it runs. */
  hum: number;
  running: boolean;
  /** 0 to 1: how near trouble is. */
  danger: number;
  /** 0 to 1: a stand at a generator, a Glare on the player, the Big Top. Brings the drums in. */
  peak: number;
  /** 0 to 1: how hard it rains; how near the gas is below; how near an airship's engine is; the morning after a win. */
  rain: number;
  gas: number;
  drone: number;
  dawn: number;
  health: number;
  /** Whether a run is being played. */
  playing: boolean;
}

export interface Spot { x: number; y: number; z: number }

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** at: where it happens, for its side and its distance. Left out, it is at the player. */
  play(name: SoundName, strength?: number, at?: Spot): void;
  /** Where the ears are, and which way is right. */
  listen(at: Spot, rightX: number, rightZ: number): void;
  /** The rising whine while a generator is cranked. 0 stops it. */
  crank(progress: number): void;
}

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  // One limiter over everything, so a crash on top of thunder on top of drums stays clean.
  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -14;
  limit.knee.value = 10;
  limit.ratio.value = 9;
  limit.attack.value = 0.004;
  limit.release.value = 0.22;
  const master = ctx.createGain();
  master.gain.value = 0.72;
  limit.connect(master).connect(out);
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(limit);
  /** Where the next notes go: straight ahead, or through a panner for something with a place. */
  let place: AudioNode = dry;

  // A generated space: decaying noise.
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.1), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  reverb.connect(wet).connect(limit);
  const send = ctx.createGain();
  send.connect(reverb);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const noiseData = noise.getChannelData(0);
  for (let i = 0; i < noiseData.length; i += 1) noiseData[i] = Math.random() * 2 - 1;
  const noiseLoop = (): AudioBufferSourceNode => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    node.start();
    return node;
  };

  // The wind: a broad band for the height, a whistle on top for speed.
  const windFilter = ctx.createBiquadFilter();
  windFilter.type = 'bandpass';
  windFilter.frequency.value = 320;
  windFilter.Q.value = 0.6;
  const windGain = ctx.createGain();
  windGain.gain.value = 0.08;
  noiseLoop().connect(windFilter).connect(windGain).connect(dry);
  const whistleFilter = ctx.createBiquadFilter();
  whistleFilter.type = 'bandpass';
  whistleFilter.frequency.value = 1100;
  whistleFilter.Q.value = 5;
  const whistleGain = ctx.createGain();
  whistleGain.gain.value = 0;
  noiseLoop().connect(whistleFilter).connect(whistleGain).connect(dry);

  // Rain: a bright wash, and a low patter where it meets the tar.
  const bed = (kind: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    noiseLoop().connect(filter).connect(gain).connect(dry);
    return { gain, filter };
  };
  const wash = bed('highpass', 3600, 0.4);
  const patter = bed('bandpass', 950, 0.8);
  const hiss = bed('bandpass', 5200, 1.6);
  // The city awake: tyres and voices, far down.
  const murmur = bed('lowpass', 260, 0.5);
  // An airship's engine: two flat reeds beating against each other.
  const engine = ctx.createGain();
  engine.gain.value = 0;
  const engineFilter = ctx.createBiquadFilter();
  engineFilter.type = 'lowpass';
  engineFilter.frequency.value = 320;
  engineFilter.connect(engine).connect(dry);
  for (const frequency of [61, 64.5, 122.6]) {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = frequency;
    osc.connect(engineFilter);
    osc.start();
  }

  // The generators: mains hum and its harmonics.
  const humGain = ctx.createGain();
  humGain.gain.value = 0;
  humGain.connect(dry);
  const humPitch = [50, 100, 150.5];
  const humTones = humPitch.map((frequency, i) => {
    const osc = ctx.createOscillator();
    osc.type = i === 0 ? 'sine' : 'triangle';
    osc.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.value = [0.5, 0.35, 0.16][i];
    osc.connect(gain).connect(humGain);
    osc.start();
    return osc;
  });
  const whine = ctx.createOscillator();
  whine.type = 'sawtooth';
  const whineFilter = ctx.createBiquadFilter();
  whineFilter.type = 'lowpass';
  whineFilter.frequency.value = 900;
  const whineGain = ctx.createGain();
  whineGain.gain.value = 0;
  whine.connect(whineFilter).connect(whineGain).connect(dry);
  whineGain.connect(send);
  whine.start();

  const finishNote = (gain: GainNode, echo: number) => {
    if (echo <= 0) return;
    const share = ctx.createGain();
    share.gain.value = echo;
    gain.connect(share).connect(send);
  };
  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo = 0.3, attack = 0.008) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(place);
    finishNote(gain, echo);
    osc.start(start);
    osc.stop(start + length + 0.05);
  };
  const hush = (kind: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, echo = 0.2, attack = 0.01, q = 0.8) => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, start + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    node.connect(filter).connect(gain).connect(place);
    finishNote(gain, echo);
    node.start(start, Math.random());
    node.stop(start + length + 0.05);
  };
  // Gas-drunk laughter: a voice that hops down a scale, and never quite in tune.
  const giggle = (start: number, pitch: number, peak: number) => {
    for (let i = 0; i < 6; i += 1) {
      const p = pitch * (1 - i * 0.06) * (1 + (Math.random() - 0.5) * 0.05);
      tone('sawtooth', p * 1.25, p * 0.86, start + i * 0.105, 0.09, peak * (1 - i * 0.1), 0.5, 0.012);
      tone('sine', p * 2.5, p * 1.9, start + i * 0.105, 0.08, peak * 0.6, 0.4, 0.01);
    }
  };

  const score = createScore(ctx, dry, send, { tone, hush });
  const ears = { x: 0, y: 0, z: 0, rightX: 1, rightZ: 0 };
  let clock = 0;
  let drip = 1;
  let pulse = 0;
  let far = 12;

  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      windFilter.frequency.setTargetAtTime(280 + Math.sin(clock * 0.21) * 90 + state.rush * 620, now, 0.15);
      windGain.gain.setTargetAtTime(0.07 + Math.sin(clock * 0.33) * 0.025 + state.rush * 0.32, now, 0.12);
      whistleFilter.frequency.setTargetAtTime(800 + state.rush * 1500, now, 0.15);
      whistleGain.gain.setTargetAtTime(Math.max(0, state.rush - 0.35) * 0.16, now, 0.12);
      humGain.gain.setTargetAtTime(state.hum * (state.running ? 0.26 : 0.07), now, 0.2);
      humTones.forEach((osc, i) => osc.frequency.setTargetAtTime(humPitch[i] * (state.running ? 1.12 : 1), now, 0.6));

      wash.gain.gain.setTargetAtTime(state.rain * (0.05 + Math.sin(clock * 0.4) * 0.008), now, 0.5);
      patter.gain.gain.setTargetAtTime(state.rain * 0.06, now, 0.5);
      hiss.gain.gain.setTargetAtTime(state.gas * state.gas * 0.06, now, 0.3);
      murmur.gain.gain.setTargetAtTime(state.lit * (0.12 + Math.sin(clock * 0.27) * 0.03), now, 0.8);
      engine.gain.setTargetAtTime(Math.max(0, state.drone) * 0.16 * (0.85 + Math.sin(clock * 7) * 0.15), now, 0.15);

      place = dry;
      // Gutters, dripping.
      drip -= dt;
      if (drip <= 0) {
        drip = 0.15 + Math.random() * 0.9;
        if (state.rain > 0.1 || Math.random() < 0.15) { const f = 900 + Math.random() * 1500; tone('sine', f, f * 1.5, now, 0.06, 0.012 + Math.random() * 0.012, 0.9, 0.003); }
      }
      // Now and then something a long way off: a ferry on the bay, or a tram bell once there is power.
      far -= dt;
      if (far <= 0) {
        far = 17 + Math.random() * 18;
        if (state.lit > 0.4 && Math.random() < 0.6) [0, 0.34].forEach((wait) => tone('sine', 1318, 1312, now + wait, 0.9, 0.018, 1, 0.003));
        else [0, 0.02].forEach((wait, i) => tone('sawtooth', 73 + i * 37, 72 + i * 36.5, now + wait, 2.6, 0.03, 1, 0.5));
      }
      // A heart, when there is not much left of it.
      if (state.playing && state.health < 0.34) {
        pulse -= dt;
        if (pulse <= 0) { pulse = 0.62 + state.health; tone('sine', 62, 40, now, 0.14, 0.34, 0, 0.006); tone('sine', 56, 38, now + 0.17, 0.13, 0.22, 0, 0.006); }
      } else pulse = 0;
      score.update(now, state);
    },
    crank(progress) {
      const now = ctx.currentTime;
      whineGain.gain.setTargetAtTime(progress > 0 ? 0.05 : 0, now, 0.05);
      whine.frequency.setTargetAtTime(60 + progress * 260 + Math.sin(clock * 22) * 6, now, 0.05);
      whineFilter.frequency.setTargetAtTime(400 + progress * 1800, now, 0.05);
    },
    listen(at, rightX, rightZ) { ears.x = at.x; ears.y = at.y; ears.z = at.z; ears.rightX = rightX; ears.rightZ = rightZ; },
    play(name, strength = 1, at) {
      const now = ctx.currentTime + 0.004;
      place = dry;
      if (at) {
        const dx = at.x - ears.x;
        const dz = at.z - ears.z;
        const away = Math.hypot(dx, at.y - ears.y, dz);
        const side = ctx.createStereoPanner();
        side.pan.value = away < 1 ? 0 : Math.max(-0.85, Math.min(0.85, ((dx * ears.rightX + dz * ears.rightZ) / away) * Math.min(1, away / 8)));
        const level = ctx.createGain();
        // Full within reach of the camera, half at about thirty metres.
        level.gain.value = 1 / (1 + Math.pow(Math.max(0, away - 9) / 22, 1.4));
        level.connect(side).connect(dry);
        place = level;
      }
      if (name === 'jump') {
        hush('bandpass', 500, 1300, now, 0.14, 0.12, 0.1);
        tone('sine', 190, 300, now, 0.12, 0.06, 0);
      } else if (name === 'step') {
        hush('lowpass', 620 + Math.random() * 260, 200, now, 0.06, 0.13 * strength, 0.05, 0.003);
        // Wet boots.
        hush('bandpass', 2600 + Math.random() * 900, 1700, now + 0.012, 0.05, 0.05 * strength, 0.1, 0.006, 1.2);
      } else if (name === 'land') {
        tone('sine', 110, 42, now, 0.2, 0.1 + 0.28 * strength, 0.1);
        hush('lowpass', 900, 160, now, 0.18, 0.1 + 0.25 * strength, 0.15, 0.004);
      } else if (name === 'open') {
        hush('bandpass', 300, 1500, now, 0.26, 0.4, 0.25, 0.03, 0.9);
        tone('triangle', 150, 240, now + 0.05, 0.18, 0.09, 0.2);
        hush('lowpass', 420, 120, now + 0.14, 0.12, 0.35, 0.2, 0.004);
      } else if (name === 'fold') {
        hush('bandpass', 1300, 300, now, 0.18, 0.24, 0.15, 0.02);
      } else if (name === 'dash') {
        hush('bandpass', 420, 2900, now, 0.24, 0.42, 0.2, 0.015, 1.2);
        tone('sine', 240, 90, now, 0.2, 0.12, 0.1);
      } else if (name === 'fire') {
        hush('highpass', 2400, 5200, now, 0.09, 0.24, 0.3, 0.002);
        tone('square', 760, 220, now, 0.1, 0.06, 0.3, 0.002);
        tone('triangle', 1450, 1380, now + 0.1, 0.32, 0.12, 0.8, 0.002);
        hush('bandpass', 700, 1900, now + 0.1, 0.5, 0.14, 0.2, 0.05, 3);
      } else if (name === 'refused') {
        tone('square', 180, 130, now, 0.09, 0.05, 0);
      } else if (name === 'arrive') {
        tone('sine', 150, 60, now, 0.14, 0.2, 0.1);
        tone('triangle', 900, 700, now, 0.09, 0.07, 0.4, 0.002);
      } else if (name === 'pop') {
        hush('bandpass', 1500, 400, now, 0.12, 0.7, 0.4, 0.001, 0.5);
        tone('square', 420, 90, now, 0.08, 0.16, 0.3, 0.001);
        hush('highpass', 3000, 5200, now + 0.05, 0.9, 0.09, 0.3, 0.06);
      } else if (name === 'giggle') {
        giggle(now + 0.06, 330, 0.05);
      } else if (name === 'loosed') {
        giggle(now, 520, 0.022);
      } else if (name === 'noticed') {
        tone('square', 280, 420, now, 0.14, 0.1, 0.4, 0.01);
        tone('square', 420, 400, now + 0.15, 0.2, 0.1, 0.4, 0.01);
      } else if (name === 'throw') {
        hush('bandpass', 900, 500, now, 0.18, 0.18, 0.1, 0.05, 1.4);
      } else if (name === 'burst') {
        tone('triangle', 1250, 700, now, 0.1, 0.16, 0.4, 0.001);
        hush('highpass', 1600, 4200, now, 0.7, 0.22, 0.3, 0.01);
      } else if (name === 'hurt') {
        tone('sawtooth', 170, 55, now, 0.25, 0.26, 0.2);
        hush('lowpass', 700, 150, now, 0.26, 0.5, 0.2, 0.003);
      } else if (name === 'down') {
        tone('sine', 130, 38, now, 0.24, 0.5, 0.2, 0.003);
        hush('lowpass', 1500, 200, now, 0.16, 0.5, 0.2, 0.002);
        tone('triangle', 620, 300, now + 0.03, 0.22, 0.1, 0.5, 0.003);
      } else if (name === 'power') {
        tone('sine', 44, 88, now, 1.7, 0.5, 0.2, 0.1);
        hush('lowpass', 260, 2600, now, 1.5, 0.3, 0.5, 0.5);
        [0, 7, 12, 15, 19, 24].forEach((n, i) => tone('sawtooth', semitone(n + 12), semitone(n + 12), now + 0.3 + i * 0.12, 1.9, 0.045, 1, 0.03));
        [24, 31, 36].forEach((n, i) => tone('triangle', semitone(n), semitone(n), now + 1.1 + i * 0.1, 2.2, 0.06, 1, 0.01));
      } else if (name === 'ready') {
        tone('sine', semitone(31), semitone(31), now, 0.16, 0.035, 0.4);
      } else if (name === 'skim') {
        hush('bandpass', 700, 3200, now, 0.22, 0.34, 0.25, 0.05, 2.2);
        [19, 26].forEach((n, i) => tone('triangle', semitone(n + 12), semitone(n + 12), now + i * 0.06, 0.24, 0.07 * strength, 0.6, 0.004));
      } else if (name === 'flash') {
        hush('highpass', 900, 6400, now, 0.5, 0.6, 0.6, 0.003);
        tone('sine', 1700, 120, now, 0.42, 0.3, 0.6, 0.002);
        [24, 31, 38].forEach((n, i) => tone('triangle', semitone(n + 12), semitone(n + 12), now + i * 0.025, 0.7, 0.06, 1, 0.003));
      } else if (name === 'clang') {
        [410, 633, 1010, 1490].forEach((f, i) => tone('triangle', f, f * 0.985, now, 0.55 - i * 0.09, 0.15, 0.7, 0.001));
        hush('bandpass', 2600, 1500, now, 0.1, 0.5, 0.3, 0.001);
      } else if (name === 'beat') {
        tone('sine', 105, 34, now, 0.5, 0.62, 0.4, 0.003);
        hush('lowpass', 900, 120, now, 0.24, 0.5, 0.4, 0.002);
      } else if (name === 'spotted') {
        [0, 0.16, 0.32].forEach((wait) => { tone('square', 620, 640, now + wait, 0.11, 0.1, 0.5, 0.004); tone('square', 466, 470, now + wait, 0.11, 0.08, 0.5, 0.004); });
      } else if (name === 'rocket') {
        tone('sine', 620, 2300, now, 0.75, 0.1, 0.4, 0.03);
        hush('bandpass', 900, 2600, now, 0.6, 0.24, 0.2, 0.02, 1.6);
      } else if (name === 'boom') {
        tone('sine', 150, 36, now, 0.45, 0.42 * strength, 0.3, 0.002);
        hush('lowpass', 2600, 220, now, 0.5, 0.6 * strength, 0.5, 0.002);
        for (let i = 0; i < 5; i += 1) hush('highpass', 4200, 6000, now + 0.12 + Math.random() * 0.5, 0.05, 0.12, 0.4, 0.001);
      } else if (name === 'fuse') {
        [12, 19, 24, 31].forEach((n, i) => tone('triangle', semitone(n + 12), semitone(n + 12), now + i * 0.07, 0.6, 0.11, 0.8, 0.004));
        tone('sine', 98, 98, now, 0.5, 0.16, 0.3, 0.02);
      } else if (name === 'shot') {
        hush('highpass', 2400, 5200, now, 0.09, 0.26, 0.3, 0.002);
        [880, 1320, 2210].forEach((f, i) => tone('triangle', f, f * 0.7, now + 0.06, 0.36 - i * 0.07, 0.12, 0.6, 0.001));
        hush('highpass', 3600, 2400, now + 0.06, 0.45, 0.32, 0.5, 0.002);
      } else if (name === 'crash') {
        tone('sine', 120, 24, now, 1.4, 0.66, 0.5, 0.004);
        hush('lowpass', 3200, 120, now, 1.5, 0.85, 0.7, 0.006);
        hush('bandpass', 900, 300, now + 0.2, 1.1, 0.35, 0.6, 0.05);
      } else if (name === 'drop') {
        tone('sine', 1250, 560, now, 0.7, 0.08, 0.5, 0.02);
        giggle(now + 0.25, 420, 0.03);
      } else if (name === 'full') {
        [24, 28, 31].forEach((n, i) => tone('sine', semitone(n + 12), semitone(n + 12), now + i * 0.05, 0.4, 0.06, 0.6, 0.004));
      } else if (name === 'cough') {
        hush('bandpass', 520, 260, now, 0.16, 0.42, 0.2, 0.01, 1.6);
        hush('bandpass', 460, 220, now + 0.2, 0.18, 0.36, 0.2, 0.01, 1.6);
      } else if (name === 'thunder') {
        hush('lowpass', 170, 60, now, 3.4, 0.75 * strength, 0.7, 0.25, 0.4);
        hush('lowpass', 420, 90, now + 0.12, 1.1, 0.34 * strength, 0.6, 0.05, 0.4);
        for (let i = 0; i < 4; i += 1) hush('lowpass', 240, 70, now + 0.5 + Math.random() * 1.7, 0.7, 0.32 * strength, 0.7, 0.1, 0.5);
      } else if (name === 'flutter') {
        for (let i = 0; i < 15; i += 1) hush('bandpass', 900 + Math.random() * 900, 600, now + i * 0.055 + Math.random() * 0.03, 0.045, 0.2 * (1 - i / 17), 0.25, 0.008, 1.1);
        for (let i = 0; i < 3; i += 1) tone('sine', 430 + Math.random() * 60, 350, now + 0.1 + i * 0.2, 0.13, 0.03, 0.3, 0.02);
      } else if (name === 'firework') {
        tone('sine', 120, 40, now, 0.5, 0.3 * strength, 0.6, 0.004);
        hush('lowpass', 1800, 200, now, 0.6, 0.34 * strength, 0.8, 0.004);
        for (let i = 0; i < 9; i += 1) hush('highpass', 5200, 7400, now + 0.25 + Math.random() * 0.8, 0.04, 0.09 * strength, 0.5, 0.001);
      } else if (name === 'win') {
        [0, 4, 7, 12, 16, 19, 24, 28].forEach((n, i) => tone('triangle', semitone(n + 12), semitone(n + 12), now + i * 0.13, 2.6, 0.11, 1, 0.02));
        [0, 7, 12, 16].forEach((n) => tone('sawtooth', semitone(n), semitone(n), now + 1.1, 3.6, 0.05, 1, 0.35));
        hush('lowpass', 200, 3200, now, 2.2, 0.26, 0.5, 1.2);
      } else {
        [12, 11, 8, 3, 0].forEach((n, i) => tone('triangle', semitone(n), semitone(n - 0.4), now + i * 0.28, 1.6, 0.13, 0.9, 0.03));
        giggle(now + 1.5, 260, 0.05);
      }
    },
  };
}
