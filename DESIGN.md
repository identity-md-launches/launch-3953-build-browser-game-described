# Design: Vesper Blackout

A 3D rooftop game. A night courier glides and grapples across a blacked-out city, finds the fuses for
one generator in each of three districts, restarts them, and winds up the Dawn Lamp on the last tower.

This is an original game with its own name, characters, city and look. The brief asked for a film and
comic hero's world; none of its characters, names or emblems are used. What is kept is the play it
described: gliding, grappling, three generators, gas balloons, torch patrols, and the ways to lose.

- **Wren**, the player: a courier for the city grid, with a flying cap, goggles, a teal jacket, a long
  marigold scarf and a striped kite wing.
- **Vesper**, the city: brick and pale stone towers with water tanks, on a dark bay.
- **The crew** of Doctor Giggle, a fairground gas-man who is named but never seen: tailcoats and brass
  breathing masks, with torches.
- **The drummer**, one of the crew: big, in night blue and ivory with a plumed cap, behind a bass drum.
- **The Glares**, small striped airships with a searchlight, and **the Big Top**, a red one nearly three
  times the size.
- **The Dawn Lamp**, the goal: a searchlight that throws a half sun over waves onto the clouds.

## How it plays

| Mechanic | What it does | What it touches |
| --- | --- | --- |
| Glide and hook | Cross the gaps; climb to a roof edge; pop, shoot down or put out what is in the air | Everything |
| Fuses | A generator needs 3 (Dockside) or 4 (Copperworks, Crown Hill). Some hang under two balloons, some are on a drummer's back | Balloons, drummers, steam vents |
| Spark | Earned by near misses, pops, knockdowns and clean catches | Pays for a flash |
| Flash | Half the Spark. Stuns guards, pops balloons, blinds a Glare, bursts fireworks, and kicks on a machine being cranked | Every opponent, the crank |
| Crank | Holds the player in place while guards come down by balloon | Turns movement into a stand |
| Gas tide | Climbs in the streets from 40 seconds, up to 13 metres. Drains health. A lit district pushes it back 4.5 metres | Fall height, time |

| Opponent | Behaviour | Answer |
| --- | --- | --- |
| Torch guard | Sees along a torch beam; chases, throws cans, swings | Dash, drop, fast glide or arriving hook |
| Drummer | Hears all round, turns slowly. The drum stops a dash from the front; the beat runs out as a ring | Jump the ring; get behind, drop on him, or stun him |
| Glare | Hunts from above over any roof. Held in the beam, the player is spotted and fireworks follow | Break the line of sight, outrun it, hook its lamp twice, or lure the fireworks into guards |
| Big Top | Guards the Dawn Lamp and jams it at 34% and 67% until its light is hooked | Four hooks bring it down, and the lamp winds twice as fast |
| Balloons | Tied across the gaps; loose ones drift after the player, faster for whoever lingers | Pop them, or pass close for Spark |

**The run.** Dockside teaches the wing, hook and drummer. Copperworks adds the Glare, a second drummer
and the gas. Crown Hill brings two Glares and larger drops. The Big Top over the Dawn Lamp is the peak.

**Difficulty**, from `src/game/rules.ts`:

| | Normal | Easy | Hard |
| --- | --- | --- | --- |
| Damage | 1 | 0.62 | 1.3 |
| Speed of the crew and Glares | 1 | 0.75 | 1.3 |
| Gas, metres a minute | 5 | 3 | 7 |
| Spark earned | 1 | 1.4 | 0.85 |
| Crank seconds | 17 | 13 | 18 |
| Seconds in a beam before being spotted | 0.8 | 1.3 | 0.5 |
| Glares by district | 0, 1, 2 | 0, 1, 1 | 1, 1, 2 |
| Drum beats in a row | 1 | 1 | 2 |
| Score | 1 | 0.75 | 1.5 |

## Principles in the source

- **Dark means undone, light means done.** Windows, signs, bulbs and street lamps wait for power.
  When a generator starts, light runs outward from it (`src/game/city.ts`, `powered`).
- **Amber is the way forward.** Objective beams, markers, compass pips and the crank ring share it.
- **Teal is what the hook can catch, coral is danger.** The two brackets also differ in shape, so
  colour is never the only cue.
- **Gold is a fuse, green is gas.** Fuses have a gold beam, marker and halo.
- **Every action is answered in light** (`src/game/impact.ts`): a ring, one real light that jumps to the
  place, and a rising word. Heavy blows also hold the world for a few hundredths of a second.
- **Pale stone marks an edge you can stand on.** Every roof has a light coping.

## Colour

Kit screens and read-outs, from `theme` in `src/game/index.ts`:

| Token | Value | Use |
| --- | --- | --- |
| accent | `#ffc268` | Meters, objective bar, title dot |
| ink | `#f1ece0` | Text on the dark view |
| surface | `#0b1822` | Dark base behind the kit's screens |

Overlay, from `src/game/overlay.ts` and the markers in `src/game/index.ts`:

| Role | Value |
| --- | --- |
| Generator marker | `rgba(255, 158, 96, 0.98)` |
| Fuse marker | `rgba(255, 208, 104, 1)` |
| Glare on the compass; being spotted | `rgba(255, 138, 120, 1)` |
| Beam closing on the player | `rgba(255, 232, 170, 0.95)` |
| Rising words | `#ffdf9a`, or `#ffb0a0` for a refusal, over a dark outline |
| Dawn Lamp marker | `rgba(255, 222, 140, 1)` |
| Grapple bracket | `rgba(122, 240, 220, 1)` over a dark outline |
| Balloon bracket | `rgba(255, 138, 120, 1)` over a dark outline |
| Street warning | `#fff3e2` on `rgba(120, 22, 16, 0.92)` |

World: fog `#1b3346` warming towards `#4a3a3a`; moonlight `#bcd2f2`; Wren in teal `#2b8c8a` with a
marigold scarf `#f0a53a`; the crew in wine `#8a3f52` with brass `#e2b75a`.

## Typography

The kit sets the type of its own screens and read-outs. The game draws only short labels on the HUD
canvas, in the system sans: 12px at weight 600 for the compass and distances, 17px at weight 700 for
warnings and rising words. Rooftop signs are part of the world and use bold Georgia.

## Components

- **Kit read-outs:** objective; Health, Spark and Dash meters, plus the Big Top while it flies; Districts
  lit, Fuses and Score counters; notices.
- **Compass:** a strip with one pip for each remaining objective.
- **Objective marker:** a diamond with a distance, or an arrow at the edge of the view. Only the
  nearest fuse, or the generator once it can be cranked, gets one; the rest show on the compass.
- **Hook bracket:** square corners on a roof edge, a broken circle on anything that
  can be shot: a balloon, a lit searchlight, a guard on his way down.
- **Crank ring:** fills over the generator while it is cranked, and keeps its progress if you let go.
- **Warning:** one line for falling too low, standing in gas, or being spotted.
- **Spotted ring:** closes round the crosshair as a beam holds the player.
- **Blow marker:** an arc on the side the last hit came from.
- **Rising words:** the move, its points and the chain, up to five times.

Tips come one at a time through `src/game/coach.ts`, each once a run, when it first matters, worded for
the device in use.

## Responsive behaviour

The overlay is placed every frame from `kit.hud.layout()`, through `src/game/hudroom.ts`.

| View | Compass | Markers |
| --- | --- | --- |
| Wide | Top centre | Whole view, above the bottom read-outs |
| Upright phone | Under the objective and pause button | Inside the free area, stepping clear of each other |
| Phone on its side | Between objective and pause, or below if too narrow | Beside the action buttons |

Action names are one short word each, because the kit sets its phone meters beside a button grid of a
fixed width.

An upright view uses a wider lens (72 degrees instead of 62) and a camera closer to the shoulder.

## Motion and quality

- Reduced motion removes camera shake, the hold on a blow, the screen flash, speed zoom, wing flutter, blinking and pulsing, and slows the
  title camera.
- Low quality turns off bloom, thins the mist and particles, and brings the fog closer.

## Validation

Stage 2, checked on 27 December 2026 with headless Chromium on a machine with no graphics card. The
README covers installing, running and rebuilding.

**Build.** `npm run build`: source check clean (23 files) and the build succeeded. `npx tsc --noEmit`:
no errors.

**Runs.** Bots played the game code at 60 steps a second through `InputState`, with a stand-in kit and
no drawing. "Sharp" turns and aims almost at once. "Slower" turns at 2.6 radians a second, waits 0.9
seconds between hooks, and only shoots a Glare when the Dawn Lamp is jammed.

| Bot | Wins | Time of the wins |
| --- | --- | --- |
| Slower, Easy | 6 of 8 | 3:31 to 4:16 |
| Slower, Normal | 2 of 8 | 3:24 and 3:36 |
| Sharp, Normal | 7 of 9 | 2:57 to 3:31 |
| Sharp, Hard | 5 of 9 | 3:00 to 3:38 |
| Does nothing: Normal, Easy, Hard | 0 | Lost at 66, 93 and 41 seconds |

Progress never went down. Four runs in a row on one page, at different difficulties, each started
clean. A full run with reduced motion on high quality was won without errors.

**The export**, through the kit's own screens at 1000 x 560 with a keyboard and at 390 x 844 and 844 x
390 with touch: title, settings, difficulty, Play, every action button, a fall, the end screen and
Play again. Pause and controls were opened on the desktop size. No page errors, no failed files, no
sideways scroll. Drawing was skipped between screenshots to keep pace.

**Rendered frames** at 960 x 540 and 390 x 844, medium quality: start, glide, drummer, flash, guards by
balloon, being spotted, a Glare falling, the gas, the Big Top, a jam and the ending.

**Design review probe** (`taste.mjs`, 320, 390 and 1440 wide, drawing skipped): 15 of 16 passed.
`chrome` failed because the title panel has both a border and a shadow. That panel belongs to the
protected `src/platform/shell.css`.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: Play has a visible focus ring; reduced motion; brackets and warnings differ in shape or words as well as colour. Not checked: screen reader, native zoom, a physical phone |
| Layout | Measured in play at 390 and 844 with touch, and on the title at 320, 390 and 1440 |
| Writing | Checked: tips name the control for the device; end screens say what went wrong and what to try |
| Typography | Checked in the overlay source and by the probe |
| Colours | Title contrast passed the probe. Contrast over the moving 3D view was not measured |
| UI | Checked in source and in rendered frames |

Findings fixed in this stage:

- **High:** a flash whited out the whole view (`src/game/impact.ts`, `src/game/overlay.ts`).
- **High:** fuses over the vents hung too steeply to aim at from the vent's own roof
  (`src/game/layout.ts`).
- **Medium:** a long "Jump / Glide" label pushed the phone's buttons over the meters
  (`src/game/index.ts`).
- **Medium:** guards and fireworks all struck at once at a crank; they take turns now
  (`src/game/crew.ts`, `src/game/glare.ts`).
- **Medium:** a searchlight beam washed out the view from inside, and fallen guards could fill the
  camera (`src/game/glare.ts`, `src/game/crew.ts`).
- **Low:** the third difficulty button was cut off at 320 wide (`src/game/rules.ts`).

### Limits

- Frame rate was not measured on real graphics hardware. The scene draws about 150 to 250 calls and
  320,000 to 405,000 triangles a frame, counting shadows and bloom.
- No person has timed a run or judged the difficulty. The figures above are from bots.
- Sound runs without errors, but nobody has listened to it.
- A controller was not tested. It reaches the game through the same `InputState`.
- `index.html` in the source is protected, so its description, icon and share tags were added to
  `dist/index.html` after the build. A rebuild leaves them out. The share image is inline SVG, because
  no asset files are allowed; many sites will not show it.
