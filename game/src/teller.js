// The Teller: the rival who plays the same purse beside you. Each turn it plays the single best
// scoring word it can spell right now and never thinks ahead, so a player who plans the flips can
// beat it. Its total is the score to beat.

import { TURNS } from './config.js';
import { flipCoins, spell } from './coins.js';
import { judgeWord } from './scoring.js';
import { WORDS } from './wordbook.js';

/** The best word playable now as { picked, judged }, or null when no book word can be spelled. */
export function bestMove(coins, fresh, told) {
  let best = null;
  for (const word of WORDS) {
    if (word.length > coins.length) continue;
    const picked = spell(coins, word);
    if (!picked) continue;
    const judged = judgeWord(coins, picked, fresh, told);
    if (judged.ok && (!best || judged.points > best.judged.points)) best = { picked, judged };
  }
  return best;
}

/** The Teller's whole tale from `coins`: { words, total, pace } (pace[t]: its total after t turns). A turn with no word is a pass. */
export function tellerTale(coins) {
  const words = [];
  let total = 0;
  let fresh = [];
  const pace = [0];
  for (let turn = 0; turn < TURNS; turn += 1) {
    const move = bestMove(coins, fresh, words);
    if (!move) {
      fresh = [];
      pace.push(total);
      continue;
    }
    words.push(move.judged.word);
    total += move.judged.points;
    coins = flipCoins(coins, move.picked);
    fresh = move.picked;
    pace.push(total);
  }
  return { words, total, pace };
}
