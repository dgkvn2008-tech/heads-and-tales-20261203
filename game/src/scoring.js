// How a word is judged and scored. Pure functions: the game, the Teller and the tests share them.

import { MIN_WORD, TURNAROUND_BONUS, lengthMultiplier } from './config.js';
import { faceOf, valueOf } from './coins.js';
import { isWord } from './wordbook.js';

/**
 * Judge the coins `picked` (indices, in order) from `coins`. `fresh` lists the coins the last word
 * flipped; `told` the words already in the tale. Returns { word, ok, reason, letters, base, mult,
 * turnaround, points }: ok false with a reason a player can read when the word cannot be played.
 */
export function judgeWord(coins, picked, fresh, told) {
  const word = picked.map((i) => faceOf(coins[i])).join('');
  const letters = picked.reduce((sum, i) => sum + valueOf(faceOf(coins[i])), 0);
  const mult = lengthMultiplier(word.length);
  const turnaround = fresh.length > 0 && fresh.every((i) => picked.includes(i)) ? TURNAROUND_BONUS : 0;
  const result = { word, ok: false, reason: '', letters, mult, turnaround, points: 0 };
  if (word.length < MIN_WORD) result.reason = word.length === 0 ? 'Pick coins to spell a word' : `Words need ${MIN_WORD}+ letters`;
  else if (!isWord(word)) result.reason = `${word} is not in the word book`;
  else if (told.includes(word)) result.reason = `${word} is already in your tale`;
  else {
    result.ok = true;
    result.points = letters * mult + turnaround;
  }
  return result;
}
