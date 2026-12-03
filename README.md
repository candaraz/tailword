# TAILWORD

[![Competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/candaraz/tailword/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/candaraz/tailword/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Every word's tail becomes the next word's head.** A 60-second word-chain game for desktop Chrome — no install, no network.

The game deals an opening word (say GARDEN). Type a word that **starts with the last letter** of the word before it (GARDEN ends in N, so NIGHT works), and that word's tail sets the next letter. Every accepted word pays **10 points per letter** and puts **+2 seconds** back on the clock.

**The twist — the Golden Tail:** one letter is golden each round. End a word on the golden letter and it pays **double points** and gives back **+5 seconds**, so the word you reach for changes on every turn.

Words must come from the game's own built-in list, be at least 3 letters, and cannot repeat inside a round. A rejected word shakes the input and names the broken rule — wrong first letter, unknown word, repeat, or too short.

## Play it

```
node serve.ts          # then open http://localhost:8080
```

Type a word, press ENTER (or click ADD). One round lasts 60 seconds; the round-end screen shows the final score, a rank title, and the whole chain.

## Hand-in

```
node main.ts           # copies game/ + screenshots/ to the output dir and writes dossier.json
```

## Layout

- `game/` — the whole game: `index.html`, `styles.css`, and ES modules in `game/src/` (word list, chain rules, scoring, round state, sounds, rendering, wiring)
- `screenshots/` — real captures of the play, golden-moment, how-to-play and round-end screens
- `shots.json` — the deterministic `?shot=` scenes the screenshots were captured from
- `vendor/makefun-game.ts` — the vendored make.fun dossier library

MIT licensed — see `LICENSE`.
