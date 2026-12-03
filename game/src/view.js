// Draws a game onto the page: header, tale list, word tray, purse, preview and overlays.
// It reads the game and never changes it; clicks are handed back through the `on` callbacks.

import { TURNS, MIN_WORD } from './config.js';
import { faceOf, backOf, valueOf } from './coins.js';
import { judgePicked, previewFaces, verdict } from './game.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** HTML for one coin showing `letter`, its hidden side `back`. */
function coinHtml(letter, back, gold, extra = '') {
  return `<span class="face">${letter}</span><span class="back">&#8635; ${back}</span><span class="val">${valueOf(letter)}</span>${extra}`;
}

/** The coin face shown on the title card's demo. */
function demoCoin(letter, back, gold) {
  return `<div class="coin ${gold ? 'goldside' : 'silverside'}">${coinHtml(letter, back, gold)}</div>`;
}

export function createView(on) {
  const purse = $('purse');
  const coinEls = [];

  function ensureCoins(count) {
    while (coinEls.length < count) {
      const i = coinEls.length;
      const el = document.createElement('button');
      el.className = 'coin';
      el.addEventListener('click', () => on.coin(i));
      purse.append(el);
      coinEls.push(el);
    }
  }

  $('play-btn').addEventListener('click', () => on.play());
  $('flip-btn').addEventListener('click', () => on.flip());
  $('clear-btn').addEventListener('click', () => on.clear());
  $('tray').addEventListener('click', (e) => {
    const slot = e.target.closest('.slot');
    if (slot) on.coin(Number(slot.dataset.coin));
  });

  function drawHeader(game) {
    $('turn-count').textContent = `${Math.min(game.turn + 1, TURNS)} / ${TURNS}`;
    $('pips').innerHTML = Array.from({ length: TURNS }, (_, t) => `<li class="${t < game.turn ? 'done' : t === game.turn ? 'now' : ''}"></li>`).join('');
    $('score').textContent = game.score;
    $('teller').textContent = game.teller.total;
    const pace = game.teller.pace[game.turn];
    const ahead = game.score - pace;
    $('pace').innerHTML = game.turn === 0 ? 'plays this same purse' : `at turn ${game.turn}: ${pace} <b class="${ahead >= 0 ? 'up' : 'down'}">${ahead >= 0 ? '+' : ''}${ahead}</b>`;
  }

  function drawTale(game) {
    const rows = game.tale.map((t, k) => {
      const latest = k === game.tale.length - 1 ? ' latest' : '';
      if (!t.word) return `<li class="pass${latest}"><span class="w">flipped ${t.flips}</span><span class="p">0</span></li>`;
      const tag = t.turnaround ? '<span class="tag">TURN</span>' : '';
      return `<li class="${latest}"><span><span class="w">${t.word}</span><span class="n">${t.letters}&times;${t.mult}</span>${tag}</span><span class="p">+${t.points}</span></li>`;
    });
    for (let k = game.tale.length; k < TURNS; k += 1) rows.push(`<li class="empty"><span>${k + 1}.</span><span></span></li>`);
    $('tale-list').innerHTML = rows.join('');
    $('purse-name').textContent = `Purse: ${game.label}`;
  }

  function drawTray(game) {
    const judged = judgePicked(game);
    const tray = $('tray');
    tray.className = `tray${game.picked.length >= MIN_WORD ? (judged.ok ? ' ok' : ' bad') : ''}`;
    tray.innerHTML = game.picked.length
      ? game.picked.map((i) => `<span class="slot" data-coin="${i}">${faceOf(game.coins[i])}</span>`).join('')
      : `<span class="hint">${game.over ? 'The tale is told.' : 'Type or click coins to spell a word'}</span>`;
    let judge = '';
    if (judged.ok) {
      const ta = judged.turnaround ? ` <span class="ta">+ Turnaround ${judged.turnaround}</span>` : '';
      judge = `${judged.word.length} letters: ${judged.letters} pts &times; ${judged.mult}${ta} = <span class="pts">${judged.points}</span>`;
    } else if (game.picked.length >= MIN_WORD) judge = `<span class="no">${esc(judged.reason)}</span>`;
    $('judge').innerHTML = judge;
  }

  function drawPurse(game) {
    ensureCoins(game.coins.length);
    game.coins.forEach((coin, i) => {
      const el = coinEls[i];
      const order = game.picked.indexOf(i);
      el.className = `coin ${coin.goldUp ? 'goldside' : 'silverside'}${order >= 0 ? ' picked' : ''}${game.fresh.includes(i) && !game.over ? ' fresh' : ''}`;
      el.dataset.order = order + 1;
      el.innerHTML = coinHtml(faceOf(coin), backOf(coin), coin.goldUp);
      el.setAttribute('aria-label', `Coin ${faceOf(coin)}, other side ${backOf(coin)}${order >= 0 ? ', picked' : ''}`);
    });
    const next = previewFaces(game);
    $('preview').innerHTML = next
      .map((letter, i) => {
        const changed = game.picked.includes(i);
        const gold = changed ? !game.coins[i].goldUp : game.coins[i].goldUp;
        return `<span class="mini ${gold ? 'goldside' : 'silverside'}${changed ? ' changed' : ''}">${letter}</span>`;
      })
      .join('');
  }

  /** Spin the coins that just changed face. */
  function animateFlips(indices) {
    for (const i of indices) {
      const el = coinEls[i];
      if (!el) continue;
      el.classList.remove('flipping');
      void el.offsetWidth;
      el.classList.add('flipping');
    }
  }

  function drawMessage(game) {
    const m = $('message');
    m.className = `message ${game.message.kind}`;
    m.textContent = game.message.text;
  }

  function showTitle(game, best) {
    const o = $('overlay');
    o.hidden = false;
    o.innerHTML = `<div class="card">
      <h2>Heads <em>&amp;</em> Tales</h2>
      <p class="sub">A word game where every letter is a coin with another letter on its back.</p>
      <div class="demo">
        ${demoCoin('T', 'O', false)}${demoCoin('A', 'R', true)}${demoCoin('N', 'E', false)}
        <span class="arrow">&rarr;</span><span class="cap">spell <b>TAN</b>: the spent coins flip over and now spell <b>ORE</b></span><span class="arrow">&rarr;</span>
        ${demoCoin('O', 'T', true)}${demoCoin('R', 'A', false)}${demoCoin('E', 'N', true)}
      </div>
      <ol>
        <li>Spell words from the nine coin faces. <b>Spent coins flip</b>: gold vowels turn to silver consonants and back.</li>
        <li>Each word scores its letter values &times; (length &minus; 2). <b>Turnaround +15</b> if you spend every coin your last word flipped.</li>
        <li>Ten turns to tell your tale. Plan your flips and beat the <b>Teller</b>, who plays this same purse greedily: <b>${game.teller.total}</b> points.</li>
      </ol>
      <p class="best-line">Type letters or click coins &middot; Backspace undo &middot; Enter to tell &middot; Shift+Enter flips without a word${best ? ` &middot; your best: ${best}` : ''}</p>
      <div class="go"><button class="primary" data-act="start">Open the purse <kbd>Enter</kbd></button><button data-act="new">Random purse <kbd>N</kbd></button></div>
    </div>`;
    bindOverlay(o);
  }

  function showEnd(game, best) {
    const o = $('overlay');
    const v = verdict(game);
    const stars = [0, 1, 2].map((k) => `<span class="${k < v.stars ? '' : 'off'}">&#9733;</span>`).join('');
    const mine = game.tale.map((t) => (t.word ? `${t.word} ${t.points}` : 'flip')).join(' &middot; ');
    const bestWord = game.tale.filter((t) => t.word).sort((a, b) => b.points - a.points)[0];
    o.hidden = false;
    o.innerHTML = `<div class="card">
      <h2>The tale is told</h2>
      <div class="stars">${stars}</div>
      <p class="sub">${v.line}${bestWord ? ` Best word: <b>${bestWord.word}</b> for ${bestWord.points}.` : ''}</p>
      <div class="final"><div class="you"><span class="label">You</span><b>${game.score}</b></div><div class="them"><span class="label">Teller</span><b>${game.teller.total}</b></div></div>
      <div class="versus"><div><h4>Your tale</h4><p>${mine}</p></div><div><h4>The Teller's tale</h4><p>${game.teller.words.join(' &middot; ')}</p></div></div>
      <p class="best-line">One star: 70% of the Teller &middot; two: beat it &middot; three: beat it by 20%. Your best: ${best}</p>
      <div class="go"><button class="primary" data-act="again">Same purse again <kbd>R</kbd></button><button data-act="new">New purse <kbd>N</kbd></button></div>
    </div>`;
    bindOverlay(o);
  }

  function bindOverlay(o) {
    o.querySelectorAll('button[data-act]').forEach((b) => b.addEventListener('click', () => on.overlay(b.dataset.act)));
  }

  function hideOverlay() {
    $('overlay').hidden = true;
  }

  function draw(game) {
    drawHeader(game);
    drawTale(game);
    drawTray(game);
    drawPurse(game);
    drawMessage(game);
  }

  return { draw, animateFlips, showTitle, showEnd, hideOverlay };
}
