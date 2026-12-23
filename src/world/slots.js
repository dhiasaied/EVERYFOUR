import { CUPS } from '../data/cups.js';
/** Every fourth year from 1930, with the two tournaments the war took. */
export const SLOTS = Array.from({ length: 25 }, (_, i) => { const year = 1930 + i * 4; return { year, cup: CUPS.find((c) => c.year === year) || null }; });
export const slotOf = (year) => (year - 1930) / 4;
