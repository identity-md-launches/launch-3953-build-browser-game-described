// Every sound is made here from oscillators and noise: the wind that rises with
// speed, a slow string-and-bass theme that fills out as districts light up, the
// hum of the generators, and each effect. Everything connects to the kit's
// output, so volume and pause just work.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'jump' | 'land' | 'open' | 'fold' | 'dash' | 'fire' | 'refused' | 'arrive' | 'pop' | 'giggle' | 'loosed' | 'noticed' | 'throw' | 'burst' | 'hurt' | 'down' | 'power' | 'step' | 'ready' | 'win' | 'lose' | 'skim' | 'flash' | 'clang' | 'beat' | 'spotted' | 'rocket' | 'boom' | 'fuse' | 'shot' | 'crash' | 'drop' | 'full' | 'cough';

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
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName, strength?: number): void;
  /** The rising whine while a generator is cranked. 0 stops it. */
  crank(progress: number): void;
}

const ROOT = 98;
const semitone = (n: number): number => ROOT * Math.pow(2, n / 12);
// Six slow chords, each three voices and a bass, in steps from the root.
const CHORDS: number[][] = [[0, 7, 15], [3, 10, 14], [-4, 8, 12], [-2, 5, 14], [0, 8, 15], [-5, 7, 11]];
const BASS = [-12, -9, -16, -14, -12, -17];
const LEAD = [24, 22, 19, 15, 26, 27, 19, 17];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(out);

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
  reverb.connect(wet).connect(out);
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

  // Strings: three voices of two detuned saws, through a filter that opens as the city lights up.
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 420;
  padFilter.Q.value = 0.6;
  const padGain = ctx.createGain();
  padGain.gain.value = 0;
  padFilter.connect(padGain).connect(dry);
  padGain.connect(send);
  const voices: OscillatorNode[][] = CHORDS[0].map((note) => [-7, 7].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = semitone(note);
    osc.detune.value = cents;
    osc.connect(padFilter);
    osc.start();
    return osc;
  }));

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
    osc.connect(gain).connect(dry);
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
    node.connect(filter).connect(gain).connect(dry);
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

  let chord = 0;
  let chordAt = 0;
  let beat = 0;
  let beatAt = 0;
  let clock = 0;

  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      windFilter.frequency.setTargetAtTime(280 + Math.sin(clock * 0.21) * 90 + state.rush * 620, now, 0.15);
      windGain.gain.setTargetAtTime(0.07 + Math.sin(clock * 0.33) * 0.025 + state.rush * 0.32, now, 0.12);
      whistleFilter.frequency.setTargetAtTime(800 + state.rush * 1500, now, 0.15);
      whistleGain.gain.setTargetAtTime(Math.max(0, state.rush - 0.35) * 0.16, now, 0.12);
      padFilter.frequency.setTargetAtTime(380 + state.lit * 1500 + state.danger * 300, now, 0.8);
      padGain.gain.setTargetAtTime(0.034 + state.lit * 0.022, now, 1.2);
      humGain.gain.setTargetAtTime(state.hum * (state.running ? 0.26 : 0.07), now, 0.2);
      humTones.forEach((osc, i) => osc.frequency.setTargetAtTime(humPitch[i] * (state.running ? 1.12 : 1), now, 0.6));

      if (now >= chordAt) {
        chordAt = now + 6.4;
        chord = (chord + 1) % CHORDS.length;
        voices.forEach((pair, v) => pair.forEach((osc) => osc.frequency.setTargetAtTime(semitone(CHORDS[chord][v]), now, 0.7)));
      }
      // The pulse of the run: bass and ticking hats, quicker to fill in when trouble is near.
      const tense = state.danger > 0.25;
      if (beatAt < now - 1) beatAt = now;
      while (beatAt < now + 0.12) {
        const place = beat % 16;
        const root = semitone(BASS[chord]);
        if (place === 0 || place === 6 || place === 10) tone('triangle', root, root, beatAt, 0.42, 0.15, 0.1, 0.012);
        if (tense && (place === 3 || place === 13)) tone('triangle', root * 1.5, root * 1.5, beatAt, 0.24, 0.1, 0.1, 0.01);
        if (place % 4 === 2 || (tense && place % 2 === 1)) hush('highpass', 6800, 6800, beatAt, 0.045, 0.018 + state.danger * 0.02, 0.1, 0.002);
        if (state.lit > 0.2 && (place === 4 || place === 12)) hush('bandpass', 1900, 1500, beatAt, 0.13, 0.05, 0.4, 0.002);
        // The stand: toms and a climbing figure that only play while it lasts.
        if (state.peak > 0.15) {
          if (place % 4 === 0 || place === 7 || place === 11 || place === 14) tone('sine', place % 8 === 0 ? 96 : 128, 48, beatAt, 0.2, 0.2 * state.peak, 0.15, 0.003);
          if (place % 4 === 0) hush('bandpass', 1700, 1200, beatAt, 0.1, 0.07 * state.peak, 0.3, 0.002);
          const climb = semitone(CHORDS[chord][place % 3] + 12 + (place > 7 ? 12 : 0));
          if (place % 2 === 0) tone('sawtooth', climb, climb, beatAt, 0.16, 0.026 * state.peak, 0.4, 0.008);
        }
        // A muted horn line, more of it with each district.
        if (Math.random() < 0.05 + state.lit * 0.17 && place % 2 === 0) {
          const note = semitone(LEAD[(beat * 5 + chord * 3) % LEAD.length] - (state.lit > 0.5 ? 0 : 12));
          tone('triangle', note, note, beatAt, 0.85, 0.028 + state.lit * 0.018, 0.9, 0.05);
        }
        beat += 1;
        beatAt += 0.2;
      }
    },
    crank(progress) {
      const now = ctx.currentTime;
      whineGain.gain.setTargetAtTime(progress > 0 ? 0.05 : 0, now, 0.05);
      whine.frequency.setTargetAtTime(60 + progress * 260 + Math.sin(clock * 22) * 6, now, 0.05);
      whineFilter.frequency.setTargetAtTime(400 + progress * 1800, now, 0.05);
    },
    play(name, strength = 1) {
      const now = ctx.currentTime + 0.004;
      if (name === 'jump') {
        hush('bandpass', 500, 1300, now, 0.14, 0.12, 0.1);
        tone('sine', 190, 300, now, 0.12, 0.06, 0);
      } else if (name === 'step') {
        hush('lowpass', 620 + Math.random() * 260, 200, now, 0.06, 0.09 * strength, 0.05, 0.003);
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
