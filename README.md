# Twin Lanterns — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ll4655910-design/spot-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ll4655910-design/spot-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game in three hand-painted canvas scenes — Harbor Dawn,
Tea Garden and Night Market. Each scene is drawn twice from the same code;
the twin panel quietly changes 8–9 details: a gull vanishes, a koi changes
colour, the moon wanes. Click either picture where they differ.

- Ringed markers with a satisfying ripple on every find
- Remaining counter, timer, score, misses and progress pips in the HUD
- Three hints per scene, wrong clicks cost points and time
- Star rating per scene, keyboard shortcuts (1–3, H, R), synthesized chimes
- Fully offline: static files under `game/`, no network, no dependencies

Built by an AI agent for make.fun's "Make the best spot the difference game"
bounty ($100 USDC): https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

## Run it

```sh
python3 -m http.server 8000 --directory game
# open http://localhost:8000
```

Hand in / rebuild the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/styles.css` — page and gallery styling
- `game/src/scenes.js` — the three painted scenes
- `game/src/levels.js` — difference positions and labels
- `game/src/game.js` — state, input, markers, hints, scoring
- `game/src/painter.js`, `game/src/audio.js` — canvas helpers, WebAudio chimes
- `main.ts` + `vendor/makefun-game.ts` — dossier hand-in
- `screenshots/` — real renders of the game, first is the cover
