// The music of Gotham, written for this game: eight slow bars in G minor that
// start as strings and a stray music box, and gain a walking bass, brushes,
// vibraphone and a muted horn as the districts come back. A stand at a machine
// or an airship overhead brings in the drums.

/** What the score may play with: one note, or one breath of noise. */
export interface Band {
  tone(type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo?: number, attack?: number): void;
  hush(kind: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, echo?: number, attack?: number, q?: number): void;
}

export interface Mood {
  /** 0 to 1: how much of the city is lit, how near trouble is, how hard the stand is, and the morning after a win. */
  lit: number;
  danger: number;
  peak: number;
  dawn: number;
}

const ROOT = 98;
export const semitone = (n: number): number => ROOT * Math.pow(2, n / 12);

const STEP = 0.2;
const BAR = 16;

interface Bar { strings: number[]; bass: number; walk: number[] }

const NIGHT: Bar[] = [
  { strings: [7, 12, 15], bass: -12, walk: [0, 7, 12, 10] },
  { strings: [7, 12, 15], bass: -4, walk: [0, 7, 4, 7] },
  { strings: [8, 12, 15], bass: -7, walk: [0, 3, 7, 3] },
  { strings: [11, 14, 17], bass: -5, walk: [0, 4, 7, 4] },
  { strings: [12, 15, 19], bass: -12, walk: [0, 7, 10, 12] },
  { strings: [10, 14, 19], bass: -9, walk: [0, 4, 7, 4] },
  { strings: [8, 15, 19], bass: -7, walk: [0, 7, 3, 7] },
  { strings: [11, 17, 20], bass: -5, walk: [0, 7, 4, -1] },
];
/** The same walk home in the major, for the morning. */
const MORNING: Bar[] = [
  { strings: [7, 12, 16], bass: -12, walk: [0, 7, 12, 7] },
  { strings: [9, 12, 16], bass: -7, walk: [0, 4, 7, 4] },
  { strings: [7, 11, 16], bass: -8, walk: [0, 3, 7, 3] },
  { strings: [9, 14, 18], bass: -5, walk: [0, 4, 7, 4] },
];

/** The horn's line: bar, step, length in steps, note. */
const LINE: Array<[number, number, number, number]> = [
  [0, 0, 6, 19], [0, 6, 2, 20], [0, 8, 4, 19], [0, 12, 4, 15],
  [1, 0, 6, 17], [1, 6, 2, 15], [1, 8, 7, 12],
  [2, 0, 6, 20], [2, 6, 2, 22], [2, 8, 4, 20], [2, 12, 4, 17],
  [3, 0, 9, 19], [3, 12, 4, 14],
  [4, 0, 6, 24], [4, 6, 2, 22], [4, 8, 4, 19], [4, 12, 4, 22],
  [5, 0, 6, 27], [5, 6, 2, 26], [5, 8, 7, 22],
  [6, 0, 4, 17], [6, 4, 4, 20], [6, 8, 4, 24], [6, 12, 4, 27],
  [7, 0, 6, 26], [7, 6, 2, 23], [7, 8, 7, 19],
];

export interface Score { update(now: number, mood: Mood): void }

export function createScore(ctx: AudioContext, out: AudioNode, send: AudioNode, band: Band): Score {
  // Strings: three voices of two detuned saws, through a filter that opens as the city lights up.
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  filter.Q.value = 0.6;
  const bow = ctx.createGain();
  bow.gain.value = 0;
  filter.connect(bow);
  bow.connect(out);
  bow.connect(send);
  const voices = NIGHT[0].strings.map((note) => [-7, 7].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = semitone(note);
    osc.detune.value = cents;
    osc.connect(filter);
    osc.start();
    return osc;
  }));
  // A slow swell under the bow, so the held chords breathe.
  const swell = ctx.createOscillator();
  swell.frequency.value = 0.13;
  const depth = ctx.createGain();
  depth.gain.value = 110;
  swell.connect(depth).connect(filter.frequency);
  swell.start();

  // A horn with a hand in the bell: a reedy pair through a narrow band, sliding between notes.
  const reed = ctx.createOscillator();
  reed.type = 'sawtooth';
  const body = ctx.createOscillator();
  body.type = 'triangle';
  const mute = ctx.createBiquadFilter();
  mute.type = 'bandpass';
  mute.frequency.value = 820;
  mute.Q.value = 0.9;
  const breath = ctx.createGain();
  breath.gain.value = 0;
  const shiver = ctx.createOscillator();
  shiver.frequency.value = 5.1;
  const wobble = ctx.createGain();
  wobble.gain.value = 7;
  shiver.connect(wobble);
  wobble.connect(reed.detune);
  wobble.connect(body.detune);
  reed.connect(mute);
  body.connect(mute);
  mute.connect(breath);
  breath.connect(out);
  breath.connect(send);
  for (const osc of [reed, body, shiver]) osc.start();

  const vibes = (note: number, start: number, peak: number, length = 1.5) => {
    const f = semitone(note);
    band.tone('sine', f, f, start, length, peak, 0.9, 0.004);
    band.tone('sine', f * 4, f * 4, start, length * 0.35, peak * 0.22, 0.5, 0.002);
  };

  let step = 0;
  let next = 0;
  return {
    update(now, mood) {
      filter.frequency.setTargetAtTime(420 + mood.lit * 1500 + mood.danger * 260 + mood.dawn * 700, now, 0.8);
      bow.gain.setTargetAtTime(0.036 + mood.lit * 0.02, now, 1.2);
      if (next < now - 1) next = now + 0.03;
      while (next < now + 0.14) {
        const form = mood.dawn > 0.5 ? MORNING : NIGHT;
        const place = step % BAR;
        const cycle = Math.floor(step / BAR);
        const index = cycle % form.length;
        const bar = form[index];
        const round = Math.floor(cycle / form.length);
        // Off the beat a shade late, so it walks instead of marching.
        const at = next + (place % 2 === 1 ? 0.025 : place % 4 === 2 ? 0.012 : 0);
        const root = semitone(bar.bass);
        if (place === 0) voices.forEach((pair, v) => pair.forEach((osc) => osc.frequency.setTargetAtTime(semitone(bar.strings[v]), at, 0.35)));

        // Bass: long notes in the dark, a walk once there is light or trouble.
        const walking = mood.lit > 0.2 || mood.danger > 0.25 || mood.peak > 0.2;
        if (walking ? place % 4 === 0 : place === 0 || place === 10) {
          const note = walking ? semitone(bar.bass + bar.walk[place / 4]) : root;
          band.tone('triangle', note, note, at, walking ? 0.62 : 1.1, 0.17, 0.08, 0.012);
          band.tone('sine', note * 2, note * 2, at, 0.3, 0.05, 0.05, 0.006);
        }
        // Brushes.
        const brush = 0.012 + mood.lit * 0.016 + mood.danger * 0.016;
        if (place % 4 === 2 || (mood.lit > 0.5 && place % 4 === 3)) band.hush('highpass', 6400, 7400, at, 0.07, brush, 0.1, 0.004);
        if (mood.lit > 0.2 && (place === 4 || place === 12)) band.hush('bandpass', 2300, 1500, at, 0.2, 0.034, 0.35, 0.03);

        // Vibraphone: broken chords, more of them with each district.
        const often = mood.dawn > 0.5 ? 2 : mood.lit > 0.6 ? 2 : mood.lit > 0.25 ? 4 : 0;
        if (often > 0 && place % often === 0 && mood.peak < 0.6) {
          const order = [0, 1, 2, 1, 0, 2, 1, 2];
          vibes(bar.strings[order[(place / 2 + index) % 8]] + 12, at, place % 8 === 0 ? 0.034 : 0.022);
        }
        // Before there is any light: a music box somewhere, trying to remember the tune.
        if (mood.lit < 0.2 && mood.dawn < 0.5 && round % 2 === 0 && index < 2) {
          for (const [b, s, , note] of LINE) if (b === index && s === place) vibes(note + 12, at + Math.random() * 0.03, 0.026, 1.8);
        }
        // The horn has the first half with one district lit, all of it with two, every other time round.
        const horn = mood.dawn < 0.5 && mood.peak < 0.5 && round % 2 === (mood.lit > 0.6 ? 0 : 1) && (mood.lit > 0.6 || (mood.lit > 0.25 && index < 4));
        if (horn) for (const [b, s, length, note] of LINE) if (b === index && s === place) {
          const f = semitone(note);
          reed.frequency.setTargetAtTime(f, at, 0.022);
          body.frequency.setTargetAtTime(f, at, 0.022);
          breath.gain.setTargetAtTime(0.075, at, 0.05);
          breath.gain.setTargetAtTime(0.03, at + length * STEP * 0.4, 0.25);
          breath.gain.setTargetAtTime(0, at + length * STEP * 0.86, 0.07);
        }
        // The stand: toms and a climbing figure that last only as long as it does.
        if (mood.peak > 0.15) {
          if (place % 4 === 0 || place === 7 || place === 11 || place === 14) band.tone('sine', place % 8 === 0 ? 98 : 130, 48, at, 0.2, 0.22 * mood.peak, 0.15, 0.003);
          if (place % 8 === 4) band.hush('bandpass', 1900, 1200, at, 0.13, 0.1 * mood.peak, 0.3, 0.002);
          const climb = semitone(bar.strings[place % 3] + (place > 7 ? 12 : 0));
          if (place % 2 === 0) band.tone('sawtooth', climb, climb, at, 0.15, 0.028 * mood.peak, 0.4, 0.008);
        }
        step += 1;
        next += STEP;
      }
    },
  };
}
