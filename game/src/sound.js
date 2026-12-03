// Small synthesized sounds (Web Audio, no files): a clink for a picked coin, a run of clinks for a
// told word, a low thud for a refused one. Silent until the first key or click, as browsers require.

let ctx = null;

function tone(freq, start, length, gain = 0.08, type = 'triangle') {
  if (!ctx) return;
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length);
}

export function wakeSound() {
  if (ctx) return;
  try {
    ctx = new AudioContext();
  } catch {
    ctx = null;
  }
}

export const clink = () => { tone(1760, 0, 0.12); tone(2637, 0.01, 0.08, 0.04); };
export const told = (letters) => { for (let k = 0; k < letters; k += 1) tone(1320 + k * 160, k * 0.06, 0.18); };
export const refused = () => tone(150, 0, 0.25, 0.12, 'sine');
