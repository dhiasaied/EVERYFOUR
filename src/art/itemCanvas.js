import { PAINTERS } from './painters.js';

/** Transparent margin around every cut-out; it carries the soft contact shadow. */
export const PAD = 4;
// These canvases are painted once and uploaded, so keep them out of GPU memory.
const CPU = { willReadFrequently: true };
const FLAT = new Set(['scribble']);

/** Paint one scrapbook item to a canvas. `density` is pixels per page unit. */
export function itemCanvas(item, images, density) {
  const w = Math.ceil(item.w * density), h = Math.ceil(item.h * density), pad = Math.ceil(PAD * density);
  const art = document.createElement('canvas');
  art.width = w; art.height = h;
  const a = art.getContext('2d', CPU);
  a.scale(density, density);
  PAINTERS[item.type]?.(a, item.w, item.h, { ...item, images });

  const out = document.createElement('canvas');
  out.width = w + pad * 2; out.height = h + pad * 2;
  const o = out.getContext('2d', CPU);
  if (!FLAT.has(item.type)) {
    o.shadowColor = 'rgba(24,28,52,.42)';
    o.shadowBlur = 2.1 * density;
    o.shadowOffsetX = -0.7 * density;
    o.shadowOffsetY = 1.0 * density;
  }
  o.drawImage(art, pad, pad);
  return out;
}
