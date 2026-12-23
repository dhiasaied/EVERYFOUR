import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { H, PAGE_H, PAGE_W, UNIT, W, hitItem, sidesAt, toPage } from '../book/geometry.js';
import { paintInk } from '../book/ink.js';
import { LAST_SPREAD, SIDES } from '../data/album.js';
import { closeItem, motion, next, openItem, prev, settle, wake, zoomTo } from '../lib/motion.js';
import { paperSound } from '../lib/sound.js';
import { useStore } from '../lib/store.js';

const S = () => useStore.getState();
const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.12), hit = new THREE.Vector3(), ndc = new THREE.Vector2();
const settled = () => Math.abs(motion.p - S().spread) < 0.004;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Every gesture on the book: pull, flip, lift, comb, stick, draw, tilt, pinch and scroll. */
export default function usePointer() {
  const { camera, gl } = useThree();
  useEffect(() => {
    const el = gl.domElement, fingers = new Map();
    let g = null, pinch = null, wheelTimer = 0;

    const world = (ev) => {
      const b = el.getBoundingClientRect(); ndc.set(((ev.clientX - b.left) / b.width) * 2 - 1, -((ev.clientY - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(plane, hit) ? { x: hit.x, y: hit.y } : { x: 99, y: 99 };
    };
    const onBook = (w) => Math.abs(w.y) < H / 2 + 0.1 && (S().spread === 0 ? w.x > -0.1 && w.x < W + 0.4 : Math.abs(w.x) < W + 0.4);
    const place = (w) => {
      const { left, right } = sidesAt(S().spread), p = toPage(w.x, w.y), side = p.half === 'right' ? right : left;
      return side && side < SIDES.length ? { ...p, side } : null;
    };
    const itemAt = (w) => {
      if (!settled()) return null;
      // cut-outs that stick out of the page still belong to the page they are glued to
      const { left, right } = sidesAt(S().spread), half = w.x >= 0 ? 'right' : 'left', side = half === 'right' ? right : left;
      if (!side || side >= SIDES.length) return null;
      const px = half === 'right' ? w.x / UNIT : PAGE_W + w.x / UNIT, py = PAGE_H / 2 - w.y / UNIT;
      const own = hitItem(S().stickers.filter((k) => k.side === side), px, py);
      return own || hitItem((SIDES[side] || []).filter((i) => i.type !== 'sheet'), px, py);
    };
    const cursor = (c) => { if (el.style.cursor !== c) el.style.cursor = c; };

    const down = (ev) => {
      if (ev.button) return;
      el.setPointerCapture(ev.pointerId); fingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      const w = world(ev), { mode, tool, inspect, spread, pen, zoom } = S();
      if (fingers.size === 2) { const [a, b] = [...fingers.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: motion.zoom, cx: motion.cx, cy: motion.cy, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, at: w }; if (g?.kind === 'flip') settle(spread); g = null; return; }
      g = { kind: 'press', sx: ev.clientX, sy: ev.clientY, x: ev.clientX, y: ev.clientY, w, spread, t: performance.now(), vx: 0 };
      if (inspect) { g.kind = 'spin'; return; }
      if (mode === 'look') { g.kind = zoom > 1 && !ev.shiftKey ? 'pan' : 'orbit'; cursor('grabbing'); return; }
      if (mode === 'decorate' && settled()) {
        const p = place(w);
        if (tool === 'pen' && p) { g.kind = 'ink'; g.stroke = { side: p.side, pen, size: 0.9, pts: [p.px, p.py] }; return; }
        const own = p && hitItem(S().stickers.filter((k) => k.side === p.side), p.px, p.py, 1);
        if (own) { S().snapshot(); S().raise(own.id); S().set({ selected: own.id }); g.kind = 'stick'; g.id = own.id; g.dx = own.x - p.px; g.dy = own.y - p.py; paperSound('lift'); cursor('grabbing'); } else S().set({ selected: null });
      }
      wake();
    };

    const move = (ev) => {
      const w = world(ev), m = motion.mouse; m.vx = m.vx * 0.6 + (w.x - m.x > 5 || m.x > 50 ? 0 : (w.x - m.x) * 14); m.vy = m.vy * 0.6 + (m.y > 50 ? 0 : (w.y - m.y) * 14); m.x = w.x; m.y = w.y;
      if (S().spread === 0) wake(700);
      if (fingers.has(ev.pointerId)) fingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pinch && fingers.size === 2) {
        const [a, b] = [...fingers.values()], z = clamp((pinch.z * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d, 1, 3), k = 1 - pinch.z / z, px = perPixel();
        motion.zoom = z; motion.cx = z === 1 ? 0 : clamp(pinch.cx + (pinch.at.x - pinch.cx) * Math.max(0, k) - ((a.x + b.x) / 2 - pinch.mx) * px, -W, W); motion.cy = z === 1 ? 0 : clamp(pinch.cy + (pinch.at.y - pinch.cy) * Math.max(0, k) + ((a.y + b.y) / 2 - pinch.my) * px, -H / 2, H / 2); S().set({ zoom: z }); wake(); return;
      }
      if (!g) { hover(w); return; }
      const dx = ev.clientX - g.sx, dy = ev.clientY - g.sy, sx = ev.clientX - g.x, sy = ev.clientY - g.y; g.vx = g.vx * 0.7 + sx * 0.3; g.x = ev.clientX; g.y = ev.clientY;
      if (g.kind === 'spin') { g.moved = g.moved || Math.hypot(dx, dy) > 6; motion.spinY = (motion.spinY || 0) + sx * 0.008; motion.spinX = clamp((motion.spinX || 0) + sy * 0.006, -0.9, 0.9); wake(); return; }
      if (g.kind === 'orbit') { motion.orbitX = clamp(motion.orbitX - sx * 0.004, -0.8, 0.8); motion.orbitY = clamp(motion.orbitY + sy * 0.004 * -1, -0.7, 0.95); wake(); return; }
      if (g.kind === 'pan') { const k = perPixel(); motion.cx = clamp(motion.cx - sx * k, -W, W); motion.cy = clamp(motion.cy + sy * k, -H / 2, H / 2); wake(); return; }
      if (g.kind === 'ink') { const p = place(w); if (p && p.side === g.stroke.side) { const q = g.stroke.pts; if (Math.hypot(p.px - q[q.length - 2], p.py - q[q.length - 1]) > 0.5) { q.push(+p.px.toFixed(1), +p.py.toFixed(1)); paintInk(g.stroke.side, g.stroke); wake(); } } return; }
      if (g.kind === 'stick') { const p = place(w); if (p) S().patchSticker(g.id, { side: p.side, x: clamp(p.px + g.dx, 2, 98), y: clamp(p.py + g.dy, 2, 128) }, false); wake(); return; }
      if (g.kind === 'press' && Math.hypot(dx, dy) > 7) {
        if (!onBook(g.w)) { g.kind = 'idle'; return; }
        if (S().portrait && g.spread > 0) { g.kind = 'swipe'; return; }
        const forward = g.spread === 0 || (g.w.x > 0 && !(g.spread >= LAST_SPREAD)); if (forward ? g.spread >= LAST_SPREAD : g.spread <= 0) { g.kind = 'idle'; return; }
        g.kind = 'flip'; g.dir = forward ? 1 : -1; g.reach = Math.max(0.5, Math.abs(g.w.x)); motion.lead = clamp(-g.w.y / (H * 0.3), -1, 1); motion.hover = null; cursor('grabbing'); settle(g.spread, { duration: 0.01 });
      }
      if (g.kind === 'flip') { const t = clamp(((g.w.x - w.x) * g.dir) / (2 * g.reach), 0, 0.999); g.to = g.spread + t * g.dir; follow(); }
    };
    const perPixel = () => (2 * camera.position.length() * Math.tan((camera.fov * Math.PI) / 360)) / el.clientHeight;
    let chasing = false;
    const follow = () => { if (chasing) return; chasing = true; const step = () => { if (!g || g.kind !== 'flip') { chasing = false; return; } motion.p += (g.to - motion.p) * 0.28; wake(); requestAnimationFrame(step); }; step(); };

    const up = (ev) => {
      fingers.delete(ev.pointerId); if (pinch) { if (fingers.size < 2) { pinch = null; if (motion.zoom < 1.06) zoomTo(1); } g = null; return; }
      if (!g) return; const it = g; g = null; const quick = performance.now() - it.t < 450;
      if (it.kind === 'spin') { if (!it.moved && quick) closeItem(); return; }
      if (it.kind === 'ink') { S().addStroke(it.stroke); return; }
      if (it.kind === 'stick') { paperSound('stick'); cursor('grab'); return; }
      if (it.kind === 'swipe') { const d = ev.clientX - it.sx; if (Math.abs(d) > 40) (d < 0 ? next : prev)(); return; }
      if (it.kind === 'flip') { const t = Math.abs(it.to - it.spread), flick = -it.vx * it.dir > 3; settle(t > 0.34 || (flick && t > 0.04) ? it.spread + it.dir : it.spread, { duration: 0.75 }); cursor('grab'); return; }
      if (it.kind === 'press' && ev.type === 'pointerup') {
        if (!onBook(it.w)) return;
        if (it.spread === 0) { next(); return; }
        if (S().mode === 'decorate') return;
        const item = itemAt(it.w);
        if (item && !item.user) { motion.hover = null; openItem(item, { x: it.w.x >= 0 ? item.x * UNIT : (item.x - PAGE_W) * UNIT, y: H / 2 - item.y * UNIT }); return; }
        (it.w.x > 0 ? next : prev)();
      }
    };
    const hover = (w) => {
      const { mode, inspect, spread, tool } = S();
      if (inspect) { cursor('grab'); return; }
      let id = null, c = 'default';
      if (mode === 'look') c = 'grab';
      else if (onBook(w)) { c = 'grab'; if (mode === 'decorate' && tool === 'pen' && spread) c = 'crosshair'; else if (spread) { const it = itemAt(w); if (it && mode === 'flip' && !it.user) { id = it.id; c = 'pointer'; } } }
      cursor(c); if (motion.hover !== id) { motion.hover = id; wake(600); }
    };
    const wheel = (ev) => {
      ev.preventDefault(); const { inspect, mode, spread } = S(); if (inspect) return;
      if (ev.ctrlKey || mode === 'look') { zoomTo(motion.zoom * Math.exp(-ev.deltaY * (ev.ctrlKey ? 0.008 : 0.0016)), world(ev)); return; }
      const d = clamp(ev.deltaMode ? ev.deltaY * 30 : ev.deltaY, -140, 140); motion.lead = 0.4;
      const to = clamp((motion.wheelTo ?? spread) + d * 0.0016, Math.max(0, spread - 1), Math.min(LAST_SPREAD, spread + 1)); motion.wheelTo = to;
      gsapScrub(to); clearTimeout(wheelTimer); wheelTimer = setTimeout(() => { const q = motion.wheelTo - spread; motion.wheelTo = undefined; settle(Math.abs(q) > 0.16 ? spread + Math.sign(q) : spread, { duration: 0.8 }); }, 170);
    };
    let scrubbing = false;
    const gsapScrub = () => { if (scrubbing) return; scrubbing = true; const step = () => { if (motion.wheelTo === undefined) { scrubbing = false; return; } motion.p += (motion.wheelTo - motion.p) * 0.16; wake(); requestAnimationFrame(step); }; step(); };
    const leave = () => { motion.mouse.x = motion.mouse.y = 99; if (motion.hover) { motion.hover = null; wake(500); } };
    const tilt = (ev) => { if (ev.pointerType !== 'mouse') return; const x = ev.clientX / innerWidth - 0.5, y = ev.clientY / innerHeight - 0.5; motion.tiltX += (x * 0.05 - motion.tiltX) * 0.25; motion.tiltY += (-y * 0.04 - motion.tiltY) * 0.25; wake(150); };

    motion.pick = (ev) => { const w = world(ev); return settled() && Math.abs(w.x) < W && Math.abs(w.y) < H / 2 ? place(w) : null; };

    const on = [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['pointerleave', leave]];
    on.forEach(([n, f]) => el.addEventListener(n, f)); el.addEventListener('wheel', wheel, { passive: false }); addEventListener('pointermove', tilt);
    return () => { on.forEach(([n, f]) => el.removeEventListener(n, f)); el.removeEventListener('wheel', wheel); removeEventListener('pointermove', tilt); clearTimeout(wheelTimer); };
  }, [camera, gl]);
}
