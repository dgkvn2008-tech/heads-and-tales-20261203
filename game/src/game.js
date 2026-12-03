// One tale of Heads & Tales: the purse, the turn, the score and the words told so far, and the
// moves a player makes. It knows nothing of the page: view.js draws it, input.js drives it.

import { TURNS } from './config.js';
import { mintPurse, flipCoins, faceOf } from './coins.js';
import { judgeWord } from './scoring.js';
import { tellerTale } from './teller.js';
import { seededRandom } from './random.js';

/** A new tale on the purse minted from `seed`. */
export function createGame(seed, label) {
  const start = mintPurse(seededRandom(seed));
  const game = {
    seed,
    label,
    start,
    coins: start,
    turn: 0,
    score: 0,
    tale: [],
    picked: [],
    fresh: [],
    message: { text: 'Spell a word from the faces up. Spent coins flip over.', kind: 'info' },
    over: false,
    teller: tellerTale(start),
    /** Coins that changed face on the last move (for the flip animation). */
    justFlipped: [],
  };
  return game;
}

/** The judgement of the coins picked so far. */
export const judgePicked = (game) => judgeWord(game.coins, game.picked, game.fresh, game.tale.map((t) => t.word));

/** The faces the purse would show after spending the picked coins. */
export const previewFaces = (game) => flipCoins(game.coins, game.picked).map(faceOf);

/** Pick coin `i`, or put it back if it is already picked. */
export function toggleCoin(game, i) {
  if (game.over) return;
  game.picked = game.picked.includes(i) ? game.picked.filter((k) => k !== i) : [...game.picked, i];
}

/** Pick the leftmost free coin showing `letter`; false when none does. */
export function typeLetter(game, letter) {
  if (game.over) return false;
  const i = game.coins.findIndex((coin, k) => !game.picked.includes(k) && faceOf(coin) === letter);
  if (i < 0) {
    game.message = { text: `No free coin shows ${letter}`, kind: 'bad' };
    return false;
  }
  game.picked = [...game.picked, i];
  return true;
}

export function unpickLast(game) {
  game.picked = game.picked.slice(0, -1);
}

export function clearPicked(game) {
  game.picked = [];
}

/** Play the picked coins as a word. Returns the judgement (ok false: nothing changed but the message). */
export function playWord(game) {
  const judged = judgePicked(game);
  if (game.over) return judged;
  if (!judged.ok) {
    game.message = { text: judged.reason, kind: 'bad' };
    return judged;
  }
  game.tale.push({ word: judged.word, points: judged.points, letters: judged.letters, mult: judged.mult, turnaround: judged.turnaround });
  game.score += judged.points;
  const bonus = judged.turnaround ? ` + Turnaround ${judged.turnaround}` : '';
  game.message = { text: `${judged.word}: ${judged.letters} x ${judged.mult}${bonus} = +${judged.points}`, kind: 'good' };
  endTurn(game);
  return judged;
}

/** Spend the turn flipping the picked coins without telling a word (for a purse that has gone sour). */
export function flipOnly(game) {
  if (game.over) return false;
  if (game.picked.length === 0) {
    game.message = { text: 'Pick the coins to flip first', kind: 'bad' };
    return false;
  }
  game.tale.push({ word: '', points: 0, flips: game.picked.length });
  game.message = { text: `Flipped ${game.picked.length} coin${game.picked.length === 1 ? '' : 's'}: no word this turn`, kind: 'info' };
  endTurn(game);
  return true;
}

function endTurn(game) {
  game.coins = flipCoins(game.coins, game.picked);
  game.justFlipped = game.picked;
  game.fresh = game.picked;
  game.picked = [];
  game.turn += 1;
  if (game.turn >= TURNS) game.over = true;
}

/** The end verdict: stars 0-3 against the Teller's total, and a line to show. */
export function verdict(game) {
  const target = game.teller.total;
  const stars = game.score >= Math.round(target * 1.2) ? 3 : game.score > target ? 2 : game.score >= Math.round(target * 0.7) ? 1 : 0;
  const diff = game.score - target;
  const line = diff > 0 ? `You out-told the Teller by ${diff}!` : diff === 0 ? 'A dead heat with the Teller.' : `The Teller wins by ${-diff}.`;
  return { stars, line };
}
