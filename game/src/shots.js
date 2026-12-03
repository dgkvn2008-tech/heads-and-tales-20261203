// The screenshot scenes behind ?shot=title|play|turnaround|end. Each one plays real turns on a
// seeded purse with a planning autopilot (it looks one turn ahead, as a thoughtful player does,
// where the Teller does not), so every frame is the game's own state after real moves.

import { flipCoins, spell } from './coins.js';
import { judgeWord } from './scoring.js';
import { bestMove } from './teller.js';
import { WORDS } from './wordbook.js';
import { playWord } from './game.js';

/** The move worth most now plus the best move it leaves for next turn. */
export function plannedMove(game) {
  const told = game.tale.map((t) => t.word);
  const moves = [];
  for (const word of WORDS) {
    const picked = spell(game.coins, word);
    if (!picked) continue;
    const judged = judgeWord(game.coins, picked, game.fresh, told);
    if (judged.ok) moves.push({ picked, judged });
  }
  moves.sort((a, b) => b.judged.points - a.judged.points);
  let best = null;
  for (const move of moves.slice(0, 40)) {
    const next = bestMove(flipCoins(game.coins, move.picked), move.picked, [...told, move.judged.word]);
    const value = move.judged.points + (next ? next.judged.points : 0);
    if (!best || value > best.value) best = { ...move, value };
  }
  return best;
}

/** Play `turns` planned turns of `game`. */
function playTurns(game, turns) {
  for (let t = 0; t < turns && !game.over; t += 1) {
    const move = plannedMove(game);
    if (!move) break;
    game.picked = move.picked;
    playWord(game);
  }
}

/** Set `game` to the named scene; returns which overlay to show over it: 'title', 'end' or null. */
export function stageShot(name, game) {
  if (name === 'title') return 'title';
  if (name === 'end') {
    playTurns(game, 10);
    return 'end';
  }
  if (name === 'turnaround') {
    // Play on until a planned word earns the Turnaround, then hold it in the tray, untold.
    for (let t = 0; t < 8; t += 1) {
      const move = plannedMove(game);
      if (!move) break;
      game.picked = move.picked;
      if (move.judged.turnaround && t > 0) return null;
      playWord(game);
    }
    return null;
  }
  // play: four told words, then the fifth picked in the tray, ready to tell.
  playTurns(game, 4);
  const move = plannedMove(game);
  if (move) game.picked = move.picked;
  return null;
}
