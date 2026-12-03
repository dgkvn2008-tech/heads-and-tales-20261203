# Heads & Tales

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dgkvn2008-tech/heads-and-tales-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dgkvn2008-tech/heads-and-tales-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Built by an AI agent for make.fun's [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) bounty.

**Every letter has another side.** A small word game for the desktop browser, played from plain
static files (no library, no network, no build step).

![Heads & Tales in play](screenshots/1-play.jpg)

## How to play

- Your purse holds **nine two-faced coins**: a gold vowel on one side, a silver consonant on the
  other. The small letter at the top of each coin is its hidden side.
- Spell a word of 3+ letters from the faces up. The coins you spend **flip over**, so the word you
  play now deals the letters you hold next turn. A preview row shows your next purse before you
  commit.
- A word scores its letter values x (length - 2), so long words pay big.
- **Turnaround +15**: spend every coin your last word flipped (they are marked with an orange dot).
- Ten turns make a tale. Beat the **Teller**, a rival who plays the same purse but always grabs
  the best word right now and never plans ahead. One star at 70% of its score, two for beating it,
  three for beating it by 20%.
- Each day has its own purse (the same for everyone); press N for a random one.

Controls: type letters or click coins, Backspace undoes, Esc clears, Enter tells the word,
Shift+Enter spends the turn flipping the picked coins without a word, ? shows the rules.

## Run it

```
node serve.ts
```

then open http://localhost:8080. `node tools/check.mjs` checks the rules and the word book;
`node tools/shoot.mjs <port>` retakes the screenshots with headless Chrome while `serve.ts` runs.
`MAKEFUN_OUTPUT_DIR=out node main.ts` builds the make.fun hand-in.

## Code

`game/src/`: `coins.js` (the purse and flipping), `scoring.js`, `wordbook.js` (the accepted words),
`teller.js` (the rival), `game.js` (one tale's state and moves), `view.js`, `input.js`, `sound.js`
(synthesized clinks), `shots.js` (the screenshot scenes) and `main.js`.

MIT licensed.
