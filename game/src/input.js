// Keyboard controls. Letters pick coins, Backspace undoes, Escape clears, Enter tells the word,
// Shift+Enter flips without a word, ? shows the rules, and on the cards Enter / R / N choose.

export function bindKeys(on) {
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key;
    if (on.overlayOpen()) {
      if (key === 'Enter') on.overlay(on.overlayKind() === 'end' ? 'again' : 'start');
      else if (key === 'r' || key === 'R') on.overlay('again');
      else if (key === 'n' || key === 'N') on.overlay('new');
      else if (key === 'Escape' && on.overlayKind() === 'title') on.overlay('start');
      else return;
      e.preventDefault();
      return;
    }
    if (/^[a-zA-Z]$/.test(key)) on.letter(key.toUpperCase());
    else if (key === 'Backspace') on.undo();
    else if (key === 'Escape') on.clear();
    else if (key === 'Enter') (e.shiftKey ? on.flip : on.play)();
    else if (key === '?') on.help();
    else return;
    e.preventDefault();
  });
}
