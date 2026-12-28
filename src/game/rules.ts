// The numbers that shape a run, and what each difficulty does to them. Nothing
// here draws or moves: index.ts reads it at the start of every run.

export interface Rules {
  id: string;
  /** Multiplies every loss of health. */
  harm: number;
  /** How quickly the crew and the Glares notice, chase and strike again. */
  temper: number;
  /** Metres a minute the gas climbs in the streets. */
  tide: number;
  /** Multiplies the Spark every move earns. */
  spark: number;
  /** Health given back by a lit district. */
  mend: number;
  /** Seconds of cranking a generator takes. */
  crank: number;
  /** Seconds in a Glare's beam before it has you. */
  lock: number;
  /** Glares over each district, and guards in each drop. */
  glares: number[];
  drops: number[];
  /** Drum beats in a row. */
  beats: number;
  /** Multiplies the score. */
  worth: number;
}

const STANDARD: Rules = { id: 'standard', harm: 1, temper: 1, tide: 5, spark: 1, mend: 0.5, crank: 17, lock: 0.8, glares: [0, 1, 2], drops: [1, 1, 2, 2], beats: 1, worth: 1 };
const GENTLE: Rules = { id: 'gentle', harm: 0.62, temper: 0.75, tide: 3, spark: 1.4, mend: 0.7, crank: 13, lock: 1.3, glares: [0, 1, 1], drops: [1, 1, 1, 1], beats: 1, worth: 0.75 };
const FIERCE: Rules = { id: 'fierce', harm: 1.3, temper: 1.3, tide: 7, spark: 0.85, mend: 0.35, crank: 18, lock: 0.5, glares: [1, 1, 2], drops: [1, 2, 2, 3], beats: 2, worth: 1.5 };

export const DIFFICULTY = {
  id: 'difficulty',
  label: 'Difficulty',
  choices: [{ id: 'standard', label: 'Normal' }, { id: 'gentle', label: 'Easy' }, { id: 'fierce', label: 'Hard' }],
};

export function rulesFor(choice: string | undefined): Rules {
  return choice === 'gentle' ? GENTLE : choice === 'fierce' ? FIERCE : STANDARD;
}

/** The highest the gas ever stands: under every roof, over most terraces. */
export const TIDE_TOP = 13;
/** Seconds before the gas starts to climb. */
export const TIDE_WAIT = 40;
export const LAMP_SECONDS = 36;
export const FLASH_COST = 0.5;
export const FLASH_RANGE = 15;
/** What a flash adds to a crank being turned. */
export const FLASH_KICK = 0.12;
