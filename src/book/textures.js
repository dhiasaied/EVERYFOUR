import * as THREE from 'three';
import { itemCanvas } from '../art/itemCanvas.js';
import { seeded } from '../art/palette.js';
import { SIDES } from '../data/album.js';
import { QUALITY } from '../lib/device.js';
import { MODELS } from './models.js';

export const images = {};
const cache = new Map();
let gl = null, blank;

function finish(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (gl) gl.initTexture(t);
  return t;
}
const keyOf = ({ id, x, y, r, scale, side, user, layer, name, title, note, ...look }) => JSON.stringify(look) + (user || !id ? '' : id);

/** Texture for a cut-out. Identical stickers share one. */
export function itemTexture(item) {
  const key = keyOf(item);
  if (!cache.has(key)) {
    const texture = new THREE.CanvasTexture(blank ??= document.createElement('canvas'));
    texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8;
    texture.userData.paint = () => {
      texture.userData.paint = null;
      texture.image = itemCanvas(item, images, QUALITY.density);
      texture.dispose(); texture.needsUpdate = true;
      gl?.initTexture(texture);
    };
    cache.set(key, texture);
  }
  return cache.get(key);
}
/** Paints a cut-out if the background queue has not reached it yet. */
export const ensurePainted = (texture) => texture.userData.paint?.();
export const sharpTexture = (item) => finish(itemCanvas(item, images, QUALITY.inspect));

const thumbs = new Map();
export function stickerThumb(def) {
  if (!thumbs.has(def.name)) thumbs.set(def.name, itemCanvas(def, images, 4).toDataURL());
  return thumbs.get(def.name);
}

const loadImage = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(`Could not load ${src}`)); i.src = src; });
const pause = () => new Promise((r) => setTimeout(r));

/** Loads fonts and photographs and paints the first pages; the rest is painted quietly afterwards. */
export async function prepare(renderer, onProgress) {
  gl = renderer;
  const fonts = ['Anton', '"Alfa Slab One"', '"Reenie Beanie"', '"Archivo Variable"', '700 1em "Old Standard TT"', '"Old Standard TT"'];
  const all = SIDES.flatMap((s) => s || []);
  const names = [...new Set(all.filter((i) => i.img).map((i) => i.img))];
  const models = Object.keys(MODELS);
  const sticksOut = (i) => i.x + i.w / 2 > 102 || i.y - i.h / 2 < -2 || i.y + i.h / 2 > 132;
  const first = all.filter((i) => sticksOut(i) || parseInt(i.id, 10) <= 3), later = all.filter((i) => !first.includes(i));
  const total = names.length + models.length + first.length; let done = 0;
  const tick = () => onProgress(++done / total);
  await Promise.all([
    ...fonts.map((f) => document.fonts.load(/\d/.test(f) ? f.replace('1em', '20px') : `20px ${f}`, 'AÉé–’')),
    ...names.map((n) => loadImage(`${import.meta.env.BASE_URL}photos/${n}.webp`).then((i) => { images[n] = i; tick(); })),
    ...models.map((n) => loadImage(`${import.meta.env.BASE_URL}photos/${n}.webp`).then((i) => { images[`model:${n}`] = i; tick(); })),
  ]);
  for (const item of first) { ensurePainted(itemTexture(item)); tick(); await pause(); }
  return async function paintRest() {
    const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 250 }) : setTimeout(r, 30)));
    for (const item of later) { await idle(); ensurePainted(itemTexture(item)); }
  };
}

/* ---- book materials ---- */
const make = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d', { willReadFrequently: true }), w, h); return c; };
export function pageTexture(left) {
  const rnd = seeded(left ? 'left' : 'right');
  return finish(make(300, 390, (x, w, h) => {
    x.fillStyle = '#fdfdfb'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '120,110,90'},${rnd() * 0.05})`; x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1); }
    [[34, 0.05], [18, 0.07], [8, 0.1]].forEach(([k, a]) => { x.fillStyle = `rgba(40,44,70,${a})`; x.fillRect(left ? w - k : 0, 0, k, h); });
  }));
}
export function corduroy() {
  const rnd = seeded('cord');
  const rib = (x, w, h, light) => { const n = 34, s = h / n; for (let i = 0; i < n; i++) { const g = x.createLinearGradient(0, i * s, 0, (i + 1) * s); light(g); x.fillStyle = g; x.fillRect(0, i * s, w, s + 1); } };
  const map = finish(make(768, 1024, (x, w, h) => {
    x.fillStyle = '#2f60bb'; x.fillRect(0, 0, w, h); for (let i = 0; i < 34; i++) { x.fillStyle = '#1f4391'; x.fillRect(0, (i * h) / 34, w, (h / 34) * 0.28); }
    for (let i = 0; i < 26000; i++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '160,195,255' : '10,25,70'},${rnd() * 0.16})`; x.fillRect(rnd() * w, rnd() * h, 1, 2 + rnd() * 6); }
  }));
  const bump = new THREE.CanvasTexture(make(64, 1024, (x, w, h) => rib(x, w, h, (g) => { g.addColorStop(0, '#000'); g.addColorStop(0.5, '#fff'); g.addColorStop(1, '#000'); })));
  return { map, bump };
}
export function pitchTexture() {
  const rnd = seeded('pitch');
  return finish(make(1040, 1360, (x, w, h) => {
    const bands = 12; for (let i = 0; i < bands; i++) { x.fillStyle = i % 2 ? '#3f9a22' : '#54b42c'; x.fillRect(0, (i * h) / bands, w, h / bands + 1); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '180,235,90' : '10,60,10'},${rnd() * 0.12})`; x.beginPath(); x.arc(rnd() * w, rnd() * h, 2 + rnd() * 9, 0, 7); x.fill(); }
    x.strokeStyle = '#fbfff4'; x.lineWidth = 13; x.lineJoin = 'round'; const m = 78, W = w - m * 2, H = h - m * 2; x.strokeRect(m, m, W, H); x.beginPath(); x.moveTo(m, h / 2); x.lineTo(w - m, h / 2); x.stroke(); x.beginPath(); x.arc(w / 2, h / 2, 165, 0, 7); x.stroke();
    x.fillStyle = '#fbfff4'; const dot = (a, b) => { x.beginPath(); x.arc(a, b, 11, 0, 7); x.fill(); }; dot(w / 2, h / 2);
    [0, 1].forEach((b) => { x.save(); if (b) { x.translate(w, h); x.rotate(Math.PI); } x.strokeRect(w * 0.24, m, w * 0.52, 190); x.strokeRect(w * 0.36, m, w * 0.28, 74); dot(w / 2, m + 132); x.beginPath(); x.arc(w / 2, m + 132, 104, Math.PI * 0.19, Math.PI * 0.81); x.stroke(); [[m, m, 0], [w - m, m, Math.PI / 2]].forEach(([a, c, r]) => { x.beginPath(); x.arc(a, c, 30, r, r + Math.PI / 2); x.stroke(); }); x.restore(); });
  }));
}
/** R: strand height, G: shade. Tiled. */
export function strandTexture() {
  const n = 256, d = new Uint8Array(n * n * 4), rnd = seeded('strand');
  for (let i = 0; i < n * n; i++) { d[i * 4] = Math.pow(rnd(), 0.75) * 255; d[i * 4 + 1] = rnd() * 255; d[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
