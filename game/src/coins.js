// The purse: nine two-faced letter coins. Every coin has a vowel on its gold face and a consonant
// on its silver face. Spelling a word spends the coins it uses, and a spent coin flips over, so the
// letters you play now decide the letters you hold next turn.

import { PURSE_SIZE, VOWEL_POOL, CONSONANT_POOL, LETTER_VALUE } from './config.js';

/** A fresh purse of PURSE_SIZE coins from `random`, with three or four gold (vowel) faces up. */
export function mintPurse(random) {
  const coins = [];
  const goldUp = 3 + Math.floor(random() * 2);
  for (let i = 0; i < PURSE_SIZE; i += 1) {
    coins.push({
      gold: VOWEL_POOL[Math.floor(random() * VOWEL_POOL.length)],
      silver: CONSONANT_POOL[Math.floor(random() * CONSONANT_POOL.length)],
      goldUp: i < goldUp,
    });
  }
  // Shuffle so the gold faces are not all at the left.
  for (let i = coins.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [coins[i], coins[j]] = [coins[j], coins[i]];
  }
  return coins;
}

/** The letter a coin shows face up. */
export const faceOf = (coin) => (coin.goldUp ? coin.gold : coin.silver);
/** The letter hidden on a coin's other side: what it becomes once spent. */
export const backOf = (coin) => (coin.goldUp ? coin.silver : coin.gold);
/** The points a letter is worth. */
export const valueOf = (letter) => LETTER_VALUE[letter] ?? 1;

/** A copy of `coins` with the coins at `indices` turned over. */
export function flipCoins(coins, indices) {
  return coins.map((coin, i) => (indices.includes(i) ? { ...coin, goldUp: !coin.goldUp } : coin));
}

/**
 * The coins (indices, in letter order) that spell `word` from the faces up, taking the leftmost free
 * coin for each letter; null when the purse cannot spell it.
 */
export function spell(coins, word) {
  const used = [];
  for (const letter of word.toUpperCase()) {
    const i = coins.findIndex((coin, k) => !used.includes(k) && faceOf(coin) === letter);
    if (i < 0) return null;
    used.push(i);
  }
  return used;
}
