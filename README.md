# Frostline Curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/yuyun8p/frostline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/yuyun8p/frostline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A complete top-down curling game in one static HTML file: you (red) against
the CPU (blue) over 4 ends, 8 stones each per end, with the hammer, real
curling scoring, spin curl that grows as the stone slows, elastic stone
collisions, guards, freezes and takeouts — and sweeping that polishes the
ice in front of your stone so it runs farther and curls less.

The CPU reads the house: it draws to the button when it is behind, guards
its counting stone when it is ahead, freezes onto your shot stone, and
throws takeout weight when you are sitting shot.

## How to play

- **Aim** with the mouse; the dotted line previews the curl and the dashed
  circle shows where the stone should stop.
- **A / D** (or ← / →) choose curl direction. **W / S** set a preset power,
  **ENTER** throws it. Or **hold mouse / SPACE** to charge the power meter
  and release to deliver.
- While your stone slides, **hold SPACE, hold the mouse, or wiggle the
  mouse** to sweep. The brush trail on the ice shows where you swept.
- **R** restart, **P** pause, **M** mute, **H** help. Touch works too:
  touch to aim and charge, release to throw.

Scoring is the real thing: the team with the stone closest to the button
scores one point for each of its stones closer than the opponent's best.
The team that does not score keeps the hammer (last stone of the end).
Stones that fail to cross the far hog line are removed.

## Run it

Open `game/index.html` in a desktop browser — no build step, no network
requests, everything (art, sound) is generated in code. Or serve the folder:

```sh
python3 -m http.server -d game 8080
# then open http://localhost:8080
```

The make.fun entry program copies `game/` and `screenshots/` to the output
directory and writes the dossier:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Features

- Pebbled ice sheet seen from above: house, hog/tee/back lines, hacks,
  boards, brush trails on polished ice.
- Granite stones with rotating handles, contact shadows and highlights;
  counting stones ringed in gold.
- Physics: ice friction, spin curl, elastic collisions with momentum
  transfer, hog-line violations, stones out of play.
- Synthesised WebAudio sound: stone rumble, granite clicks, sweeping,
  end chimes. No audio files.
- Deterministic screenshot scenes via `?shot=aim|slide|house|score&seed=1`,
  rendered by the game's own code.
