import * as THREE from 'three';
import { useStore } from '../lib/store.js';
import { PENS } from '../data/stickers.js';
import { PAGE_H, PAGE_W } from './geometry.js';

const K = 7, sheets = new Map();
function draw(x, { pts, pen, size }) {
  x.strokeStyle = PENS[pen]?.color || PENS[0].color; x.lineWidth = size * K; x.lineCap = x.lineJoin = 'round'; x.globalAlpha = 0.92;
  x.beginPath(); x.moveTo(pts[0] * K, pts[1] * K);
  if (pts.length < 6) x.lineTo(pts[pts.length - 2] * K + 0.1, pts[pts.length - 1] * K);
  for (let i = 2; i < pts.length - 2; i += 2) x.quadraticCurveTo(pts[i] * K, pts[i + 1] * K, ((pts[i] + pts[i + 2]) / 2) * K, ((pts[i + 1] + pts[i + 3]) / 2) * K);
  x.stroke();
}
/** One transparent canvas per page side, redrawn from the saved strokes. */
export function inkTexture(side) {
  if (!sheets.has(side)) {
    const c = document.createElement('canvas'); c.width = PAGE_W * K; c.height = PAGE_H * K;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    sheets.set(side, { c, t });
  }
  paintInk(side);
  return sheets.get(side).t;
}
export function paintInk(side, live) {
  const s = sheets.get(side); if (!s) return;
  const x = s.c.getContext('2d'); x.clearRect(0, 0, s.c.width, s.c.height);
  useStore.getState().strokes.filter((k) => k.side === side).forEach((k) => draw(x, k));
  if (live) draw(x, live);
  s.t.needsUpdate = true;
}
