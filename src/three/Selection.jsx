import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { H, PAGE_W, UNIT } from '../book/geometry.js';
import { motion } from '../lib/motion.js';
import { useStore } from '../lib/store.js';

const v = new THREE.Vector3();
/** Publishes the screen box of the selected sticker, so the HTML handles can follow it. */
export default function Selection() {
  const last = useRef('');
  const { camera, size } = useThree();
  useFrame(() => {
    const el = document.getElementById('handles'); if (!el) return;
    const { selected, stickers, spread } = useStore.getState(), s = stickers.find((k) => k.id === selected);
    if (!s || Math.abs(motion.p - spread) > 0.01) { if (last.current !== 'off') { el.style.opacity = 0; last.current = 'off'; } return; }
    const left = s.side === 2 * spread - 2, wx = (s.x - (left ? PAGE_W : 0)) * UNIT, wy = H / 2 - s.y * UNIT;
    v.set(wx, wy, 0.13).project(camera); const x = (v.x * 0.5 + 0.5) * size.width, y = (-v.y * 0.5 + 0.5) * size.height;
    v.set(wx + UNIT, wy, 0.13).project(camera); const u = (v.x * 0.5 + 0.5) * size.width - x;
    const css = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${s.r.toFixed(1)}deg)`, w = (s.w * s.scale * u + 14).toFixed(1), h = (s.h * s.scale * u + 14).toFixed(1), key = css + w + h;
    if (key !== last.current) { last.current = key; el.style.transform = css; el.style.setProperty('--w', `${w}px`); el.style.setProperty('--h', `${h}px`); el.style.opacity = 1; }
  });
  return null;
}
