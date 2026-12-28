// What the game says to the player: one line at a time, in turn, each tip once
// and worded for whatever the player is holding.
import type { InputState, Kit } from '../platform/kit/types';

export type Taught = 'jump' | 'primary' | 'secondary' | 'use' | 'dash';

const TOUCH: Record<Taught, string> = { jump: 'tap Jump', primary: 'tap Hook', secondary: 'tap Flash', use: 'hold Crank', dash: 'tap Dash' };
const PAD: Record<Taught, string> = { jump: 'press A', primary: 'pull the right trigger', secondary: 'pull the left trigger', use: 'hold X', dash: 'press B' };
const KEYS: Record<Taught, string> = { jump: 'press Space', primary: 'click or press F', secondary: 'right-click or press G', use: 'hold E', dash: 'press Shift' };

export class Coach {
  device: InputState['device'] = 'keyboard';
  private queue: Array<{ text: string; seconds: number }> = [];
  private left = 0;
  private told = new Set<string>();

  constructor(private kit: Kit) {}

  reset(): void {
    this.queue.length = 0;
    this.left = 0;
    this.told.clear();
  }

  how(action: Taught): string {
    return this.device === 'touch' ? TOUCH[action] : this.device === 'gamepad' ? PAD[action] : KEYS[action];
  }

  /** The same, to start a sentence with. */
  How(action: Taught): string {
    const text = this.how(action);
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  /** Waits its turn. Two may wait; an older one gives way. */
  say(text: string, seconds = 5): void {
    if (this.queue.length > 1) this.queue.shift();
    this.queue.push({ text, seconds });
  }

  /** At once, over anything else. */
  now(text: string, seconds = 5): void {
    this.queue.length = 0;
    this.left = seconds;
    this.kit.hud.say(text, seconds);
  }

  /** A tip that is only ever given once in a run. Returns whether it was given. */
  once(id: string, text: string, seconds = 6, urgent = false): boolean {
    if (this.told.has(id)) return false;
    this.told.add(id);
    if (urgent) this.now(text, seconds); else this.say(text, seconds);
    return true;
  }

  update(dt: number): void {
    this.left -= dt;
    if (this.left > 0) return;
    const next = this.queue.shift();
    if (!next) return;
    this.left = next.seconds + 0.25;
    this.kit.hud.say(next.text, next.seconds);
  }
}
