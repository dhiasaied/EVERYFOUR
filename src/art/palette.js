export const INK = '#1b1d22';
export const PAPER = '#fbfaf6';
export const RED = '#d8232f';
export const BLUE = '#2456b8';
export const GREEN = '#0d7a46';
export const YELLOW = '#f5cf1f';
export const GOLD = '#c99a35';

/** Small seeded generator, so every reload tears the paper the same way. */
export function seeded(seed) {
  let a = 2166136261;
  for (const c of String(seed)) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
