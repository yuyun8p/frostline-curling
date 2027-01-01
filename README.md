# Frostline Curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/yuyun8p/frostline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/yuyun8p/frostline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A complete top-down curling game in a single HTML file. You play **red**
against a CPU skip in **blue** over 4 ends, 8 stones per team per end.
Draw to the button, hide behind guards, smash takeouts, and sweep your
stone home — with real curling scoring and the hammer changing hands
exactly like the real sport.

## How to play

- **Aim** — move the mouse (or ← / →). The dotted line previews the
  stone's curling path and where it will come to rest.
- **Curl** — `A` curls left, `D` curls right (or click the curl pills).
- **Deliver** — hold the mouse button or `SPACE` to charge the power
  meter, release to throw. `W` / `S` set a preset power, `ENTER`
  throws at the preset. The meter is zoned: HOG / DRAW / HIT / TAKEOUT.
- **Sweep** — while your stone slides, hold `SPACE` (or the mouse
  button) or wiggle the mouse. Sweeping reduces friction and curl, so
  the stone travels further and straighter. Watch the brushes and the
  polished trail on the ice.
- **Scoring** — after all 16 stones, the team with the stone closest to
  the button scores one point for every stone nearer than the
  opponent's best. The team that scores gives up the hammer; a blank
  end keeps it. Stones that stop short of the far hog line without
  touching anything, or leave the sheet, are removed.
- `P` pause · `M` mute · `R` restart · `H` help.

The CPU reads the house: it draws when the house is open, throws
takeouts at your counting stone, and puts up guards to protect its own.

## Run it

No build step, no dependencies, no network requests — everything
(graphics, physics, synthesised sound) lives in `game/index.html`.

```sh
# either open the file directly
open game/index.html

# or serve it statically
python3 -m http.server --directory game 8000
# then visit http://localhost:8000
```

Deterministic showcase scenes are available for screenshots:
`game/index.html?shot=aim|slide|house|score&seed=1`.

## Features

- Pebbled-ice sheet with hog/tee/back lines, hack, boards and a
  blue-white-red house, all drawn on canvas at 1280×800 (responsive).
- Granite stones with rotating team handles, contact shadows and spin.
- Physics: ice friction, spin-driven curl that grows as the stone
  slows, near-elastic stone collisions with momentum transfer, guards,
  takeouts, hog-line and out-of-play removal.
- Sweeping with animated brushes, sparkle trail and real effect on
  friction and curl.
- Full match structure: 4 ends, hammer, per-end scoreboard, end
  banners, match result and instant restart.
- CPU opponent that chooses draws, guards and takeouts with
  human-like error.
- Synthesised WebAudio sound: stone rumble, granite clicks, broom
  swish and scoring chimes. No audio files.
- Keyboard and mouse (plus basic touch) controls.

## License

MIT — see [LICENSE](LICENSE).
