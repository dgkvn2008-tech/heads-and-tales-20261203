// One runnable check of the rules (node tools/check.mjs): the coin and scoring rules behave as the
// how-to-play panel says, and over many seeded purses the Teller finds a word almost every turn,
// so no tale starts stuck. Prints the Teller's score spread, which sets the star marks.
import assert from 'node:assert/strict';
import { mintPurse, flipCoins, faceOf, backOf, spell } from '../game/src/coins.js';
import { judgeWord } from '../game/src/scoring.js';
import { tellerTale, bestMove } from '../game/src/teller.js';
import { seededRandom } from '../game/src/random.js';
import { isWord, WORDS } from '../game/src/wordbook.js';

// Coins flip when spent: gold (vowel) up becomes silver (consonant) up and back again.
const purse = [
  { gold: 'O', silver: 'S', goldUp: false },
  { gold: 'A', silver: 'T', goldUp: true },
  { gold: 'E', silver: 'R', goldUp: true },
  { gold: 'I', silver: 'N', goldUp: false },
];
assert.equal(purse.map(faceOf).join(''), 'SAEN');
assert.deepEqual(spell(purse, 'sea'), [0, 2, 1]);
assert.equal(spell(purse, 'tea'), null);
const flipped = flipCoins(purse, [0, 2, 1]);
assert.equal(flipped.map(faceOf).join(''), 'OTRN');
assert.equal(backOf(flipped[0]), 'S');

// Scoring: letters x (length - 2), the Turnaround bonus, and readable refusals.
assert.equal(judgeWord(purse, [0, 2, 1], [], []).points, 3);
assert.equal(judgeWord(purse, [0, 2, 1], [0, 1], []).points, 18);
assert.match(judgeWord(purse, [1, 3], [], []).reason, /3\+ letters/);
assert.match(judgeWord(purse, [3, 1, 0], [], ['SEA']).reason, /not in the word book/);
assert.match(judgeWord(purse, [0, 2, 1], [], ['SEA']).reason, /already/);
assert.ok(isWord('cats') && isWord('STONE') && !isWord('glass'.slice(0, 4) + 'ss') && !isWord('xq'));

// Over 300 purses the Teller is rarely stuck; record its totals.
const totals = [];
let stuck = 0;
for (let seed = 1; seed <= 300; seed += 1) {
  const coins = mintPurse(seededRandom(seed));
  if (!bestMove(coins, [], [])) stuck += 1;
  const tale = tellerTale(coins);
  totals.push(tale.total);
}
totals.sort((a, b) => a - b);
const at = (q) => totals[Math.floor(q * (totals.length - 1))];
console.log(`words in book: ${WORDS.size}`);
console.log(`stuck at start: ${stuck}/300`);
console.log(`Teller totals: min ${at(0)} p25 ${at(0.25)} median ${at(0.5)} p75 ${at(0.75)} max ${at(1)}`);
assert.ok(stuck <= 3, 'too many purses start with no word');
console.log('ok');
