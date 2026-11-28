# The Last Serving

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/Manhin174/the-last-serving/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/Manhin174/the-last-serving/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

A turn-based Thanksgiving escape for desktop Chrome. Slip out of three kitchens before the farmer catches you. No build, downloads, dependencies or sign-in.

Run `node serve.mjs` in this folder with Node 22.18+ and open http://127.0.0.1:8617/. A plain static server rooted at `game/` works too. The server only binds to the loopback interface.

## How to play

Arrows / WASD step one tile. The mouse selects an adjacent outlined tile. Space or **Shed feather** arms a leap; pick a direction to travel two tiles. Escape or Space cancels the aim. A leap skips the hazard on the intermediate square, but walls block the path and the landing must be safe. The feather left at takeoff diverts the farmer for two beats. A corn cob or a new kitchen restores a single feather. Period or **Wait** lets a beat pass. M toggles sound. Enter on the title starts; click **Run again** or press R on either ending to restart.

The current symbol is the landing forecast: **!** is lethal, **~** safe this beat but live next beat, **=** safe now. A green EXIT leads to the next room or the orchard. The farmer's next beat is shown before you move. The only time that passes is a move or wait. There is no reaction-time penalty for stopping to think. More corn, misdirected pursuit steps, and a shorter escape improve the score. Best score is kept only in your browser.

## Contents and license

The game, lettering layout, illustrations and Web Audio phrases were made specifically for this entry. Fonts are provided by the operating system; no font files are distributed. No external assets, analytics or runtime services. The artwork is rendered from Canvas drawing code, and sound is synthesized on input. Four unedited, browser-captured JPEGs are in `screenshots/`, in cover order. Original work: MIT. The byte-identical make.fun dossier helper is distributed under its original MIT notice. See LICENSE.

## Local hand-in

In PowerShell set `$env:MAKEFUN_OUTPUT_DIR` to a **new empty output folder**, then run `node main.ts`. The program copies the static game and screenshots and writes dossier.json. This performs no submission and requires no wallet or network. The local development and QA evidence are kept outside this publishable tree.
