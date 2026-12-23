import gsap from 'gsap';
import { LAST_SPREAD } from '../data/album.js';
import { useStore } from './store.js';
import { paperSound } from './sound.js';

// Keep real time when a frame is slow, so a jump across the album never drags on.
gsap.ticker.lagSmoothing(0);

/** Values that change every frame live here, outside React. */
export const motion = { p: 0, lead: 0, zoom: 1, cx: 0, cy: 0, side: 1, orbitX: 0, orbitY: 0, tiltX: 0, tiltY: 0, intro: 0, dim: 0, until: 0, mouse: { x: 99, y: 99, vx: 0, vy: 0 } };

/** Ask the renderer to keep drawing for a while. Nothing is drawn when the album is at rest. */
export const wake = (ms = 900) => { motion.until = Math.max(motion.until, performance.now() + ms); };

export const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const S = () => useStore.getState();
const clampSpread = (n) => Math.min(LAST_SPREAD, Math.max(0, n));

export function settle(target, { duration, ease = 'power2.out' } = {}) {
  const t = clampSpread(target), gap = Math.abs(t - motion.p);
  if (Math.round(motion.p) !== t || gap > 0.4) paperSound(t === 0 || motion.p < 1 ? 'cover' : 'page');
  const time = reduced() ? 0.01 : duration ?? Math.min(3.2, 0.35 + gap * (gap > 1.5 ? 0.42 : 0.95));
  gsap.killTweensOf(motion, 'p');
  gsap.to(motion, { p: t, duration: time, ease, onUpdate: wake });
  if (S().spread !== t) S().set({ spread: t, selected: null, inspect: null });
  resetZoom(0.8);
}
export function focusSide(side, duration = 0.7) {
  S().set({ focus: side });
  gsap.to(motion, { side, duration: reduced() ? 0.01 : duration, ease: 'power3.inOut', onUpdate: wake });
}
/** One step forwards. On portrait screens a spread is read one page at a time. */
export function next() {
  const { spread, focus, portrait } = S();
  if (portrait && spread > 1 && focus < 0) return focusSide(1);
  if (spread >= LAST_SPREAD) return undefined;
  settle(spread + 1, { ease: 'power2.inOut', duration: spread ? 1.15 : 1.7 });
  if (portrait) focusSide(spread + 1 > 1 ? -1 : 1, 1);
  return undefined;
}
export function prev() {
  const { spread, focus, portrait } = S();
  if (portrait && spread > 1 && focus > 0) return focusSide(-1);
  if (spread <= 0) return undefined;
  settle(spread - 1, { ease: 'power2.inOut', duration: spread > 1 ? 1.15 : 1.5 });
  if (portrait) focusSide(1, 1);
  return undefined;
}
export function goTo(n) { const { portrait } = S(); settle(n, { ease: 'power1.inOut' }); if (portrait) focusSide(n > 1 && n < LAST_SPREAD ? -1 : n === LAST_SPREAD ? -1 : 1, 1); }

export function zoomTo(z, at) {
  const zoom = Math.min(3, Math.max(1, z));
  const o = { zoom, duration: reduced() ? 0.01 : 0.55, ease: 'power3.out', onUpdate: wake };
  if (zoom === 1) { o.cx = 0; o.cy = 0; } else if (at) { const k = 1 - motion.zoom / zoom; if (k > 0) { o.cx = motion.cx + (at.x - motion.cx) * k; o.cy = motion.cy + (at.y - motion.cy) * k; } }
  gsap.to(motion, o); S().set({ zoom });
}
export function resetZoom(duration = 0.7) {
  if (S().zoom === 1 && !motion.cx && !motion.orbitX && !motion.orbitY) return;
  gsap.to(motion, { zoom: 1, cx: 0, cy: 0, orbitX: 0, orbitY: 0, duration: reduced() ? 0.01 : duration, ease: 'power3.inOut', onUpdate: wake }); S().set({ zoom: 1 });
}
export function openItem(item, from) { gsap.to(motion, { dim: 1, duration: 0.5, onUpdate: wake }); S().set({ inspect: { item, from } }); paperSound('lift'); wake(1500); }
export function closeItem() { if (!S().inspect) return; S().set({ inspect: null }); gsap.to(motion, { dim: 0, duration: 0.4, onUpdate: wake }); wake(1200); }
/** Puts the album back on the table, closed, when the reader leaves its page. */
export function resetAlbum() {
  gsap.killTweensOf(motion);
  Object.assign(motion, { p: 0, lead: 0, zoom: 1, cx: 0, cy: 0, side: 1, orbitX: 0, orbitY: 0, tiltX: 0, tiltY: 0, intro: 0, dim: 0, tray: 0, trayNow: 0, until: 0 });
  S().set({ ready: false, progress: 0, spread: 0, focus: 1, zoom: 1, mode: 'flip', inspect: null, panel: null, selected: null, lost: false });
}
