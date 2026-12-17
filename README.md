# Second Look — a spot-the-difference game

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/yosh1o0/spot-the-difference-game-2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/yosh1o0/spot-the-difference-game-2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two pictures sit side by side, almost identical — except seven details were
quietly altered in the twin. Click each change on either picture to ring it
in green on both. A big counter always shows how many differences are still
hiding, alongside the clock, your score, your misses and three precious
hints.

Four hand-drawn scenes, every pixel painted in code on canvas (no image
assets, no network): **Harbor Dawn**, **Alpine Camp**, **Desert Oasis** and
**Night Observatory**. Wrong clicks cost points, hints cost more, and
finishing fast earns a time bonus.

## Play

Open `game/index.html` in any desktop browser — it plays fully offline — or
serve it locally:

```sh
node serve.ts        # then open http://localhost:8080
```

Mouse/touch to click a change; keys `H` hint, `L` magnifying lens (it zooms
the same spot in both pictures at once), `R` restart, `1`–`4` pick a scene,
`Enter` start/next. Finds in a row earn a streak bonus; a miss breaks it.

## Entry program

`main.ts` (Node 22+) copies `game/` and `screenshots/` to `/output` and
writes `dossier.json` with the vendored make.fun library. Outside the
grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
