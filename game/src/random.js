// Seeded randomness, so a seed always mints the same purse. The daily seed is the date (UTC),
// so everyone gets the same purse on the same day.

/** A random() in [0, 1) from a 32-bit seed (mulberry32). */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Today's seed, e.g. 20261203, and its label, e.g. "3 Dec 2026". */
export function dailySeed(date = new Date()) {
  const seed = date.getUTCFullYear() * 10000 + (date.getUTCMonth() + 1) * 100 + date.getUTCDate();
  const label = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  return { seed, label };
}
