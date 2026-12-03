// Every rule number of Heads & Tales in one place.

/** Coins in the purse. */
export const PURSE_SIZE = 9;
/** Turns in one tale. */
export const TURNS = 10;
/** Shortest word the game takes. */
export const MIN_WORD = 3;

/** Gold faces are vowels, drawn from this pool (repeats make a letter more common). */
export const VOWEL_POOL = 'EEEEAAAIIIOOOU';
/** Silver faces are consonants, drawn from this pool. */
export const CONSONANT_POOL = 'RRRSSSTTTNNNLLLDDCCMMPPHHBGGFWYKVZXJ';

/** What each letter is worth: plain letters 1, scarcer ones more. */
export const LETTER_VALUE = {
  A: 1, E: 1, I: 1, O: 1, U: 2,
  R: 1, S: 1, T: 1, N: 1, L: 1,
  D: 2, C: 2, M: 2, G: 2,
  P: 3, H: 3, B: 3, F: 3, W: 3, Y: 3,
  K: 4, V: 4,
  J: 7, X: 7, Z: 8,
};

/** A word scores its letters' sum times (length - 2): 3 letters x1, 5 letters x3, 7 letters x5. */
export const lengthMultiplier = (length) => Math.max(1, length - 2);

/**
 * The Turnaround: a word that spends every coin showing the face you were dealt by your last word
 * (each coin that flipped last turn) earns this bonus on top.
 */
export const TURNAROUND_BONUS = 15;

/** Where the best final score lives between visits (this browser only). */
export const BEST_KEY = 'heads-and-tales.best';
