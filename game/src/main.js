// Boot: pick the purse (today's, ?seed=N, or a random one), scale the 1280x720 board to the
// window, and wire the view, the keys and the sounds to the game.
// ?shot=title|play|turnaround|end stages that scene for a screenshot and sets window.__shotReady.

import { BEST_KEY } from './config.js';
import { createGame, toggleCoin, typeLetter, unpickLast, clearPicked, playWord, flipOnly } from './game.js';
import { createView } from './view.js';
import { bindKeys } from './input.js';
import { dailySeed } from './random.js';
import { stageShot } from './shots.js';
import { wakeSound, clink, told, refused } from './sound.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);

const stage = document.getElementById('stage');
function fit() {
  // A screenshot is taken at exactly 1280x720, so its scene is drawn at 1:1.
  const scale = shot ? 1 : Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fit);
fit();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}
function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage off (a private window): the best lasts this visit only.
  }
}

function purseFor(seed) {
  if (Number.isInteger(seed)) return { seed, label: `#${seed}` };
  const today = dailySeed();
  return { seed: today.seed, label: `daily, ${today.label}` };
}

let purse = purseFor(Number.isInteger(seedParam) ? seedParam : undefined);
let game = createGame(purse.seed, purse.label);
let best = readBest();
let overlay = 'title';

const status = document.getElementById('status');
const view = createView({
  coin: (i) => act(() => { toggleCoin(game, i); clink(); }),
  play: () => act(tell),
  flip: () => act(() => { if (flipOnly(game)) afterTurn(); else refused(); }),
  clear: () => act(() => clearPicked(game)),
  overlay: (what) => choose(what),
});

function act(fn) {
  wakeSound();
  if (overlay) return;
  fn();
  view.draw(game);
}

function tell() {
  const letters = game.picked.length;
  const judged = playWord(game);
  if (!judged.ok) return refused();
  told(letters);
  status.textContent = `${judged.word} for ${judged.points}. Score ${game.score}.`;
  afterTurn();
}

function afterTurn() {
  view.draw(game);
  view.animateFlips(game.justFlipped);
  if (game.over) {
    if (game.score > best) {
      best = game.score;
      saveBest(best);
    }
    overlay = 'end';
    setTimeout(() => view.showEnd(game, best), 700);
  }
}

function choose(what) {
  wakeSound();
  if (what === 'new') {
    purse = { seed: Math.floor(Math.random() * 1e9), label: 'random' };
    purse.label = `#${purse.seed}`;
  }
  if (what === 'new' || what === 'again') game = createGame(purse.seed, purse.label);
  overlay = null;
  view.hideOverlay();
  view.draw(game);
}

bindKeys({
  overlayOpen: () => overlay !== null,
  overlayKind: () => overlay,
  overlay: choose,
  letter: (l) => act(() => (typeLetter(game, l) ? clink() : refused())),
  undo: () => act(() => unpickLast(game)),
  clear: () => act(() => clearPicked(game)),
  play: () => act(tell),
  flip: () => act(() => { if (flipOnly(game)) afterTurn(); else refused(); }),
  help: () => { overlay = 'title'; view.showTitle(game, best); },
});

if (shot) {
  document.body.classList.add('shot');
  const shown = stageShot(shot, game);
  overlay = shown;
  view.draw(game);
  if (shown === 'title') view.showTitle(game, 0);
  if (shown === 'end') view.showEnd(game, game.score);
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
} else {
  view.draw(game);
  view.showTitle(game, best);
}
