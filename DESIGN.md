# Design: Gotham Blackout

A 3D rooftop game. Batman glides and grapples across a blacked-out Gotham, finds the fuses for one
generator in each of three districts, restarts them, and winds up the Bat-Signal on the last tower.

The names are the creator's: Gotham, Batman, the Joker and the Bat-Signal. The template allows existing
characters (TEMPLATE_RULES.md). Every model, texture and sound is made in code for this game. The hero,
the bat emblem and the Signal are this game's own procedural art, and the game copies no existing game.

- **Batman**, the player: a slate-grey suit, a black cowl with two pointed ears and pale eye slits, a
  gold belt with a line-reel, a dark bat emblem on the chest, a cape that trails behind, and a ribbed
  glider wing with a scalloped bat's edge that folds into the back (`src/game/hero.ts`).
- **Gotham**, the city: brick and pale stone towers with water tanks, on a dark bay.
- **The Joker's goons**: a fairground crew in tailcoats and brass breathing masks, with torches. The
  Joker is named but never seen; his laughing-gas balloons and airships carry his work.
- **The drummer**, one of the crew: big, in night blue and ivory with a plumed cap, behind a bass drum.
- **The Glares**, small striped airships with a searchlight, and **the Big Top**, the Joker's red one,
  nearly three times the size.
- **The Bat-Signal**, the goal: a great searchlight that throws a dark bat in a bright disc onto the
  clouds (`signalTexture` in `src/game/textures.ts`, the same outline as the chest emblem).
- **Three landmarks**, one for each district, asleep until its power is back: the great wheel at
  Dockside, the three smoking stacks of the Copperworks, and the clock on Crown Hill.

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
| Big Top | Guards the Bat-Signal and jams it at 34% and 67%. Each hook on its searchlight lifts the next jam at once, and the objective and a notice say to go back to winding | Four hooks bring it down, and the Signal winds twice as fast |
| Balloons | Tied across the gaps; loose ones drift after the player, faster for whoever lingers | Pop them, or pass close for Spark |

**The run.** Dockside teaches the wing, hook and drummer. Copperworks adds the Glare, a second drummer
and the gas. Crown Hill brings two Glares and larger drops. The Big Top over the Bat-Signal is the peak.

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

## The night, and how it changes

The run has one arc, and the picture and the sound both follow it (`warm` in `src/game/index.ts`).

| | Blackout | Each district lit | The win |
| --- | --- | --- | --- |
| Weather (`weather.ts`) | Rain, splashes, far lightning with late thunder | Rain thins, gone by the third | Clear |
| Sky and fog (`sky.ts`) | Cold blue, heavy cloud | Stars, a warm horizon | Dawn, and the Bat-Signal on the clouds |
| City (`city.ts`, `landmarks.ts`) | Dark windows, a few candles | Windows, signs, bulbs and its landmark | Fireworks |
| Street (`life.ts`) | Stalled cars, a few blinking | Traffic with headlights | The same |
| Music (`score.ts`) | Strings and a stray music box | Walking bass, brushes, vibraphone, horn | The same walk in the major |

A run ends in a short scene before the end screen: 4.2 seconds of the Signal and fireworks for a win, 1.3
seconds of the fall when health runs out. Reaching the street ends it at once. The loss screen names what
took the last of the health: a gas balloon or the gas in the street ("The gas got you"), a guard's torch
("A guard got you"), or a drummer's shockwave, a thrown can or a firework ("You ran out of health"),
each with advice for that hazard.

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
- **Light is soft at its edges.** Goal beams, torches and searchlights thin towards their sides and close
  to the eye (`src/game/beams.ts`), so none reads as a solid post.
- **Nothing floats.** Everyone on a roof has a dark patch underfoot at every quality, and a player in the
  air has a ring on the roof below to land by (`src/game/footing.ts`).

## Materials and light

- One moon with shadows that follow the player, a hemisphere light, and a few lights lent to whatever is
  nearest: the generator, two torches, one searchlight, the player's lantern and the last blow.
- `scene.environment` is a small night sky made in code. All 428 lit meshes have a generated colour or
  relief texture, and 401 have relief.
- Drawing: scene, a mend for invalid pixels, bloom, tone mapping, then a grade (`src/game/grade.ts`) that
  cools shadows, warms lights, adds slight grain, and drains colour when health is low.

## Sound

All of it is made from oscillators and noise, through one limiter into `kit.audio.out`.

- **Bed:** wind that rises with speed, rain, gas hiss, airship engines, generator hum, the lit city's murmur,
  drips, and a ferry horn or tram bell far off. A heartbeat below a third of health.
- **Music:** an original eight-bar piece in G minor (`src/game/score.ts`). Drums come in for a stand.
- **Effects:** 37, one for each event. Those with a place are panned and fade with distance.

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
| Bat-Signal marker | `rgba(255, 222, 140, 1)` |
| Grapple bracket | `rgba(122, 240, 220, 1)` over a dark outline |
| Balloon bracket | `rgba(255, 138, 120, 1)` over a dark outline |
| Street warning | `#fff3e2` on `rgba(120, 22, 16, 0.92)` |

World: fog `#1b3346` warming towards `#4a3a3a`; moonlight `#bcd2f2`; Batman in slate `#5a606c` and
`#2c3039`, cowl, gloves and boots `#16181e`, belt `#d6a835`, eye slits `#e8f0ff`, cape `#3a4050` over
cloth `#2a2e38`; the Signal's disc `#fff6d8` to `#ffe39a`; the crew in wine `#8a3f52` with brass `#e2b75a`.

## Typography

The kit sets the type of its own screens and read-outs. The game draws only short labels on the HUD
canvas, in the system sans: 12px at weight 600 for the compass and distances, 17px at weight 700 for
warnings and rising words. Rooftop signs are part of the world and use bold Georgia.

## Components

- **Kit read-outs:** objective; Health, Spark and Dash meters, plus the Big Top while it flies; Districts
  lit, Fuses and Score counters; notices.
- **Compass:** a strip with one pip for each remaining objective. In a narrow wide view it shrinks beside a
  long objective, or drops below it.
- **Objective marker:** a diamond with a distance, or an arrow at the edge of the view. Only the
  nearest fuse, or the generator once it can be cranked, gets one; the rest show on the compass.
- **Hook bracket:** square corners on a roof edge, a broken circle on anything that
  can be shot: a balloon, a lit searchlight, a guard on his way down.
- **Crank ring:** fills over the generator or the Signal while it is cranked, and keeps its progress if you
  let go. Its centre is held inside `layout.free` with room for its 22.5 px outer edge plus 6 px, so it
  never lands on a kit button or leaves the view; behind the camera it sits at the foot of the free area.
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
| Wide | Top centre, clear of the objective | Whole view, above the bottom read-outs |
| Upright phone | Under the objective and pause button | Inside the free area, stepping clear of each other |
| Phone on its side | Between objective and pause, or below if too narrow | Beside the action buttons |

Action names are one short word each, because the kit sets its phone meters beside a button grid of a
fixed width.

Rising words stay inside `layout.free` in every view.

An upright view uses a wider lens (72 degrees instead of 62) and a camera closer to the shoulder.

## Motion and quality

- **Reduced motion** removes camera shake, the hold on a blow, the screen flash, speed zoom, colour fringe,
  wing flutter, blinking, pulsing and the opening camera move. Lightning becomes one slow, faint glow with
  no fork, and fireworks come less often.
- **Low quality** turns off bloom, the grade and shadows, thins rain, mist, birds, cars and particles, and
  brings the fog closer. Contact patches get darker and lamps keep a painted halo, so it still reads.
- **Medium** uses 2 samples a pixel and a 1024 moon shadow map; high uses 4 and 2048. Changing Quality in
  Settings rebuilds the post-processing chain (disposing the old targets) and reallocates the shadow map.
- Render targets are exactly `renderer.getDrawingBufferSize()`: the composer scales the size it is given by
  the pixel ratio it captured, so it is given the buffer divided by that ratio.
- Reduce motion is read every frame, so turning it on in Settings dims the flash shell, halo, rings and
  impact light at once, as when it is on from the start.

## Validation

### This revision (28 December 2026)

Changes: the story uses the creator's names (Gotham Blackout, Batman, the Joker, the Bat-Signal), with a
new procedural hero and Signal. The other fixes cover composer target size, the crank ring's placement,
quality changes mid-visit, live Reduce motion, loss advice by hazard, and the Big Top jam clearing on a hit.

- `npx tsc --noEmit -p .`: no errors. `npm run build`: source check clean (31 files), build succeeded.
  `dist/index.html` share tags were re-added after the build (see Limits).
- Composer sizing, run in Node on three's own `EffectComposer` with a stub renderer: drawing buffers
  780 x 1688 at ratio 2, 585 x 1266 at 1.5 and 1280 x 720 at 1 each gave render targets of exactly that size.
- Crank ring, run in Node on `drawOverlay` with a recording canvas and hand-built layouts for 390 x 844,
  844 x 390 and 1280 x 720 (not the kit's measured ones): 4,000 random camera turns per view, including
  looking away from the machine. All 24,000 ring strokes stayed inside `layout.free` with their full
  outer edge, and none touched the pause or action buttons.
- **Not run this revision:** Playwright's Chromium was killed by this machine's sandbox (SIGSYS) at launch,
  so the export was not played in a browser. Nothing in the hero's new look, the Signal, the frame rate or
  the overlay was seen rendered. The design review probe (`taste.mjs`) also needs that browser and was not
  run. The loss wording, the jam clearing and the live Reduce motion were checked by reading the code, not
  by play. The results below are from the previous round's build.

### Previous round

Stage 3, checked on 28 December 2026 with headless Chromium on a machine with no graphics card. The
README covers installing, running and rebuilding.

**Build.** `npm run build`: source check clean (31 files) and the build succeeded. `npx tsc --noEmit`:
no errors.

**Full runs.** A bot played the game code through `InputState`, at 30 steps a second, with a stand-in kit
and no drawing. It hooks from roof to roof and hardly glides, so it is slower than a player.

| Bot | Result |
| --- | --- |
| Normal, 6 runs | 2 won (6:21 and 6:51), 2 lost, 2 unfinished when stopped at 7:00 (one at 89%, one with two districts lit) |
| Normal, reduced motion, high quality, 2 runs | 2 won (5:22 and 5:32) |
| Easy, 5 runs | None finished in 7:00; the best had three districts lit |
| Hard, 3 runs | 3 lost, the best with three districts lit |
| Does nothing: Normal, Easy, Hard | Lost at 68, 95 and 41 seconds |

Progress never went down. Play tuning is unchanged from stage 2, whose faster bots won on every difficulty.

**The export**, through the kit's own screens: keyboard and mouse at 1280 x 720, a simulated controller at
1280 x 720, touch at 390 x 844 and 844 x 390. Settings, Play, movement, every action and pause worked. No
page errors, no failed files, no request outside the page, no sideways scroll.

**Overlay.** Every label drawn on the HUD canvas was compared with the kit's own pieces in the page, in
opening play and in forced late states: cranking, the Big Top with four meters, standing in gas, the
finale. After the fixes below, none overlapped or left the view.

**Sound**, rendered offline and measured: the bed never fell below -26 dB RMS in any second, each effect was
rendered on its own, and the loudest pile-up peaked at 0.84, so nothing clips.

**Cost.** 195 to 290 draw calls and 415,000 to 440,000 triangles a frame at high quality, counting shadows
and bloom. One step of play takes about 0.2 ms.

**Design review probe** (`taste.mjs`, 320, 390 and 1440 wide, with drawing calls skipped because software
rendering at 1440 was too slow): 15 of 16 passed. `chrome` failed because the title panel has both a
border and a shadow. That panel belongs to the protected `src/platform/shell.css`.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: Play has a visible focus ring; reduced motion; brackets and warnings differ in shape or words as well as colour. Not checked: screen reader, native zoom, a physical phone |
| Layout | Label positions measured in play at 1280, 960, 844 and 390; title at 320, 390 and 1440 |
| Writing | Checked: tips name the control for the device; end screens say what went wrong and what to try |
| Typography | Checked in the overlay source and by the probe |
| Colours | Title contrast passed the probe. Contrast over the moving 3D view was not measured |
| UI | Checked in source and in rendered frames |

Findings fixed in this revision (from an outside review; each confirmed in the source first):

- **High:** the title, briefing, hero and goal used made-up names in place of the creator's Gotham,
  Batman, the Joker and the Bat-Signal (`src/game/index.ts:1156`, `src/game/hero.ts`, `src/game/textures.ts`).
- **High:** post-processing targets were the drawing buffer times the pixel ratio, four times the pixels
  at DPR 2 (`src/game/index.ts:676`).
- **High:** the crank ring could land on Flash or Pause, or leave the view (`src/game/overlay.ts:384`).
- **Medium:** Settings to Medium kept 4x sampling and the 2048 shadow map (`src/game/index.ts:657`,
  `src/game/sky.ts:120`).
- **Medium:** Reduce motion turned on in Settings did not dim the flash (`src/game/impact.ts:28`).
- **Medium:** a torch knockout was blamed on the gas (`src/game/index.ts:1106`).
- **Medium:** after a hook freed the Signal, the objective still said to hook the searchlight
  (`src/game/index.ts:880`).

Findings fixed in the previous round:

- **High:** rising words could cover the objective in a wide view (`src/game/overlay.ts:348`).
- **High:** a single invalid pixel on a roof seen edge on was spread by bloom into a white wash over a third
  of the view (`src/game/grade.ts:35`).
- **High:** the compass covered a long objective in a window about 960 wide (`src/game/overlay.ts:129`).
- **Medium:** the Spark meter's "flash ready" label never changed, because the kit reads a label once. A
  rising word says it now (`src/game/index.ts:251`).
- **Medium:** a win or loss cut straight to the end screen (`src/game/index.ts:423`).
- **Medium:** bulbs, the lamp's beam and dash trails filled the view close to the camera
  (`src/game/city.ts:38`, `src/game/machines.ts:133`, `src/game/trail.ts:9`).
- **Low:** "3 of 3" wrapped on the end screen of a phone on its side (`src/game/index.ts:413`).

### Limits

- Frame rate was not measured on real graphics hardware, so 30 frames a second is expected, not proven.
- No person has timed a run, judged the difficulty or listened to the sound.
- The controller was simulated in the browser, not a physical one.
- `index.html` in the source is protected, so its description, icon and share tags were added to
  `dist/index.html` after the build. A rebuild leaves them out. The share image is inline SVG, because
  no asset files are allowed; many sites will not show it.
