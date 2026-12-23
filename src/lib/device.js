const coarse = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
const small = typeof innerWidth !== 'undefined' && Math.min(innerWidth, innerHeight) < 700;
const lowMemory = typeof navigator !== 'undefined' && (navigator.deviceMemory || 8) <= 4;

/** Quality is picked once, at load. */
export const QUALITY = coarse && (small || lowMemory)
  ? { density: 5.5, dpr: [1, 1.75], shadow: 1024, turf: 10, inspect: 12 }
  : { density: 8, dpr: [1, 1.75], shadow: 2048, turf: 18, inspect: 18 };
export const isTouch = coarse;
