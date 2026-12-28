# Design: Vesper Blackout

A 3D rooftop game. A night courier glides and grapples across a blacked-out city, restarts one
generator in each of three districts, and reaches the Dawn Lamp on the last tower.

This is an original game with its own name, characters, city and look. The brief asked for a film and
comic hero's world; none of its characters, names or emblems are used. What is kept is the play it
described: gliding, grappling, three generators, gas balloons, torch patrols, and the ways to lose.

- **Wren**, the player: a courier for the city grid, with a flying cap, goggles, a teal jacket, a long
  marigold scarf and a striped kite wing.
- **Vesper**, the city: brick and pale stone towers with water tanks, on a dark bay.
- **The crew** of Doctor Giggle, a fairground gas-man who is named but never seen: tailcoats and brass
  breathing masks, with torches.
- **The Dawn Lamp**, the goal: a searchlight that throws a half sun over waves onto the clouds.

## Principles in the source

- **Dark means undone, light means done.** Windows, signs, bulbs and street lamps wait for power.
  When a generator starts, light runs outward from it (`src/game/city.ts`, `powered`).
- **Amber is the way forward.** Objective beams, markers, compass pips and the crank ring share it.
- **Teal is what the hook can catch, coral is danger.** The two brackets also differ in shape, so
  colour is never the only cue.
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
| Dawn Lamp marker | `rgba(255, 222, 140, 1)` |
| Grapple bracket | `rgba(122, 240, 220, 1)` over a dark outline |
| Balloon bracket | `rgba(255, 138, 120, 1)` over a dark outline |
| Street warning | `#fff3e2` on `rgba(120, 22, 16, 0.92)` |

World: fog `#1b3346` warming towards `#4a3a3a`; moonlight `#bcd2f2`; Wren in teal `#2b8c8a` with a
marigold scarf `#f0a53a`; the crew in wine `#8a3f52` with brass `#e2b75a`.

## Typography

The kit sets the type of its own screens and read-outs. The game draws only short labels on the HUD
canvas, in the system sans: 12px at weight 600 for the compass and distances, 17px at weight 700 for
the street warning. Rooftop signs are part of the world and use bold Georgia.

## Components

- **Kit read-outs:** objective; Health and Dash meters; Districts lit and Score counters; notices.
- **Compass:** a strip with one pip for each remaining objective.
- **Objective marker:** a diamond with a distance, or an arrow at the edge of the view. Only the
  nearest dark generator gets one; the others show on the compass and by their beams.
- **Hook bracket:** square corners on a roof edge, a broken circle on a balloon.
- **Crank ring:** fills over the generator while it is cranked, and keeps its progress if you let go.
- **Street warning:** appears in the last 15 metres above the street with no roof below.

Tips appear one at a time in the first 20 seconds, worded for the device in use.

## Responsive behaviour

The overlay is placed every frame from `kit.hud.layout()`, through `src/game/hudroom.ts`.

| View | Compass | Markers |
| --- | --- | --- |
| Wide | Top centre | Whole view, above the bottom read-outs |
| Upright phone | Under the objective and pause button | Inside the free area, stepping clear of each other |
| Phone on its side | Between objective and pause, or below if too narrow | Beside the action buttons |

An upright view uses a wider lens (72 degrees instead of 62) and a camera closer to the shoulder.

## Motion and quality

- Reduced motion removes camera shake, speed zoom, wing flutter, blinking and pulsing, and slows the
  title camera.
- Low quality turns off bloom, thins the mist and particles, and brings the fog closer.

## Validation

Checked on 28 December 2026 with headless Chromium on a busy machine that has no graphics card. The
README covers installing, previewing and rebuilding.

**Build.** `npm run build`: source check clean (16 files) and the build succeeded. `npx tsc --noEmit`:
no errors.

**Rules of the run.** Bots played the game code at 60 steps a second through `InputState`, with a
stand-in kit:

| Test | Result |
| --- | --- |
| Do nothing | Lost at 66 seconds: six balloon hits, about nine seconds apart |
| Walk off a roof into a gap (earlier tower heights) | Lost to the street in 2.5 seconds |
| Grapple from roof to roof | Won in 1:52 with three districts lit; progress never went down |
| Mostly glide | Two districts lit, longest glide 120 m, then lost to gas |

**The export**, driven through the kit's own screens at 390 x 844 and 844 x 390 with touch: title,
settings, Play, moving with the stick, falling, end screen, Play again. No page errors or failed
files. At 960 x 540 with a keyboard: title, settings, Play, pause and controls. For these runs, WebGL
drawing was stubbed in the test browser, so they show the screens, HUD and input, not the 3D view.

**Rendered frames** of the start, a glide, guards, a generator, lit districts and the Dawn Lamp were
looked at separately at 960 x 540, on medium quality, during development.

**Design review probe** (`taste.mjs`, 320, 390 and 1440 wide, WebGL drawing stubbed): 15 of 16 passed.
`chrome` failed because the title panel has both a border and a shadow. That panel belongs to the
protected `src/platform/shell.css`.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: Play has focus with a visible ring, Enter starts a run, reduced motion is honoured in the source. Not checked: screen reader, native zoom, a physical phone |
| Layout | Checked at 390 and 844 in play, and 320, 390 and 1440 on the title. No overlap or sideways scroll seen |
| Writing | Checked: tips name the action for the device; end screens say what went wrong |
| Typography | Checked in the overlay and by the probe |
| Colours | Title contrast passed the probe. Contrast over the moving 3D view was not measured |
| UI | Checked: brackets, markers, ring and warning in the source; brackets, markers and ring also rendered |

Findings fixed:

- **Medium:** three objective markers overlapped in the view. Only the nearest is drawn there now
  (`readouts` in `src/game/index.ts`).
- **Medium:** torch cones and lamps washed out the picture up close (`src/game/crew.ts`,
  `src/game/machines.ts`).
- **Medium:** textures were painted on graphics-backed canvases and read back, which slowed the start
  (`context` in `src/game/textures.ts`).
- **Low:** edge arrows touched their distance labels (`src/game/overlay.ts`); unlit signs read as
  black slabs (`src/game/city.ts`).

### Limits

- Frame rate was not measured on real graphics hardware. The scene draws about 140 to 230 calls and
  300,000 to 380,000 triangles a frame, counting shadows and bloom.
- Sound runs without errors, but nobody has listened to it.
- A controller was not tested. It reaches the game through the same `InputState`.
- The bot aims perfectly. How long a person takes to win has not been timed.
- `index.html` in the source is protected, so its description, icon and share tags were added to
  `dist/index.html` after the build. A rebuild leaves them out. The share image is inline SVG, because
  no asset files are allowed; many sites will not show it.
