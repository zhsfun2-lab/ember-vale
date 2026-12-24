# Ember Vale — Lantern Courier

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/zhsfun2-lab/ember-vale/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/zhsfun2-lab/ember-vale/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

An original open-world game in a single static HTML file. The vale's six
great lanterns have gone dark: walk the old roads, ride Bramble the horse,
follow the golden quest route, talk to the villagers, gather ember shards,
scatter road slimes with your lantern pulse, and relight every landmark —
Lantern Town, Windmill Hill, Pinewatch Tower, Crystal Lake, Sunspire Ruins
and the Ember Shrine — before the festival bell.

## Play

Open `game/index.html` in a desktop browser. No build step, no network,
no dependencies: everything (art, world, sound-free ambience, quests) is
drawn and simulated by the one file.

## Controls

| Input | Action |
| --- | --- |
| W A S D / Arrow keys | Walk anywhere in the valley |
| Mouse click | Walk to the clicked spot |
| Shift | Sprint on foot, gallop on horseback |
| E | Talk to villagers; light a landmark lantern up close |
| F | Mount / dismount Bramble the horse |
| J / Space | Lantern pulse (scatters slimes) |
| M | Full world map: landmarks, roads, quest route |
| H | Help overlay |

## The world

- One continuous 3600 × 2400 valley: pine forest, meadow, desert ruins,
  a river with a wooden bridge, and Crystal Lake with a dock and boat.
- Six named landmarks joined by curved roads, each with its own building,
  villager, name plate and great lantern to relight.
- A six-quest chain with a tracker, distance readout, golden route line,
  live minimap and a full-screen map.
- Horse riding, sprint stamina, health, coins, 14 ember shards, moon
  herbs, wandering slimes, NPC villagers, a day/night cycle with dawn,
  dusk, fireflies and drifting cloud shadows.
- A festival ending screen with journey stats, then free roam.

Demo scenes for screenshots: `game/index.html#town`, `#ride`, `#lake`,
`#map`.

## Entry layout

- `game/index.html` — the complete game (entrypoint for players).
- `screenshots/` — four real 1280 × 720 renders of the game.
- `main.ts` — make.fun entrypoint: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`.
- `LICENSE` — MIT.

## Licence

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
