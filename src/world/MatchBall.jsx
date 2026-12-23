import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ICO, footballMaps } from '../book/models.js';
import { reducedMotion } from '../lib/reveal.js';
import View, { Daylight } from './View.jsx';

const V = (...a) => new THREE.Vector3(...a).normalize(), TET = [V(1, 1, 1), V(-1, -1, 1), V(-1, 1, -1), V(1, -1, -1)], AXES = [V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0), V(0, 0, 1), V(0, 0, -1)];
const nearest = (list, d) => { let a = -1, b = -1, n = 0; list.forEach((v, i) => { const k = d.dot(v); if (k > a) { b = a; a = k; n = i; } else if (k > b) b = k; }); return [a, b, n]; };
const WHITE = [246, 246, 242], INK = [18, 33, 26], rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/* Each pattern answers one question: which colour does the ball have in direction d? Simplified from the real designs. */
const PATTERNS = {
  leather: (c) => { const a = rgb(c), seam = a.map((v) => v * 0.45); return (d) => { const [m, , n] = nearest(AXES, d), ax = n >> 1, u = [d.y, d.z, d.x][ax] / m, w = [d.z, d.x, d.y][ax] / m; if (Math.max(Math.abs(u), Math.abs(w)) > 0.965) return seam; return Math.abs(Math.abs(u) - 0.33) < 0.022 ? seam : a; }; },
  tango: (c) => { const a = rgb(c); return (d) => { const [m, s] = nearest(ICO, d); if (m > 0.858) return m < 0.872 ? a : WHITE; return m - s < 0.05 ? WHITE : a; }; },
  fevernova: (c) => { const a = rgb(c), red = rgb('#c8202f'); return (d) => { const [, s] = nearest(TET, d); return s < -0.12 ? red : s < 0.1 ? a : s < 0.13 ? INK : WHITE; }; },
  propeller: (c) => { const a = rgb(c), gold = rgb('#c99a35'); return (d) => { const [m, s] = nearest(AXES, d); if (m > 0.86 && s > 0.3) return gold; if (s > 0.42 && m - s > 0.12) return a; return WHITE; }; },
  rounds: (c) => { const a = rgb(c); return (d) => { const [, s] = nearest(TET, d); return s < 0.02 ? WHITE : s < 0.07 ? INK : s < 0.17 ? a : WHITE; }; },
  ribbons: () => { const set = ['#e63b2e', '#2457d6', '#1f8a5b'].map(rgb); return (d) => { const t = [Math.abs(d.x + 0.35 * Math.sin(3 * d.y)), Math.abs(d.y + 0.35 * Math.sin(3 * d.z)), Math.abs(d.z + 0.35 * Math.sin(3 * d.x))]; const i = t.indexOf(Math.min(...t)); return t[i] < 0.11 ? set[i] : t[i] < 0.13 ? INK : WHITE; }; },
  shards: () => { const set = ['#2457d6', '#e63b2e', '#ffc928'].map(rgb); return (d) => { const [m, s, n] = nearest(ICO, d); return m - s > 0.03 && m - s < 0.2 && m < 0.95 ? set[n % 3] : WHITE; }; },
  waves: () => { const set = ['#e63b2e', '#0f7b3e', '#2457d6', '#12211a'].map(rgb); return (d) => { const k = V(d.x + 0.3 * Math.sin(2.6 * d.y), d.y + 0.3 * Math.sin(2.6 * d.z), d.z + 0.3 * Math.sin(2.6 * d.x)); const [m, s, n] = nearest(TET, k); return m - s < 0.05 ? WHITE : m < 0.9 ? set[n] : WHITE; }; },
};
function skin(style, colour) {
  if (style === 'telstar') return { map: footballMaps().map };
  const w = 1024, h = 512, f = PATTERNS[style](colour), data = new Uint8ClampedArray(w * h * 4), d = new THREE.Vector3();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = ((x + 0.5) / w) * Math.PI * 2, t = ((y + 0.5) / h) * Math.PI; d.set(-Math.cos(a) * Math.sin(t), Math.cos(t), Math.sin(a) * Math.sin(t)); const c = f(d), i = (y * w + x) * 4; data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2]; data[i + 3] = 255; }
  const full = document.createElement('canvas'); full.width = w; full.height = h; full.getContext('2d').putImageData(new ImageData(data, w, h), 0, 0);
  // painted large and reduced, so the edges come out smooth
  const canvas = document.createElement('canvas'); canvas.width = w * 0.75; canvas.height = h * 0.75; const x2 = canvas.getContext('2d'); x2.imageSmoothingQuality = 'high'; x2.drawImage(full, 0, 0, canvas.width, canvas.height);
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.RepeatWrapping; map.anisotropy = 4; map.userData.own = true;
  return { map };
}
function Ball({ look }) {
  const ref = useRef(), { gl, invalidate } = useThree(), spin = useRef({ vx: 0.35, vy: 0, held: false }), maps = useMemo(() => skin(look.style, look.color), [look]);
  useEffect(() => () => { if (maps.map.userData.own) maps.map.dispose(); }, [maps]);
  useEffect(() => {
    const el = gl.domElement, s = spin.current; let last = null; if (reducedMotion()) s.vx = 0;
    const down = (e) => { last = [e.clientX, e.clientY]; s.held = true; el.setPointerCapture(e.pointerId); };
    const move = (e) => { if (!last) return; const dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; s.vx = dx * 0.6; s.vy = dy * 0.6; ref.current.rotation.y += dx * 0.011; ref.current.rotation.x = Math.max(-1.2, Math.min(1.2, ref.current.rotation.x + dy * 0.011)); invalidate(); };
    const up = () => { last = null; s.held = false; invalidate(); };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); invalidate();
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
  }, [gl, invalidate]);
  useFrame((_, dt) => { const s = spin.current, t = Math.min(dt, 0.05); if (s.held) return; ref.current.rotation.y += s.vx * t; ref.current.rotation.x += s.vy * t * 0.4; s.vx *= Math.exp(-t * 0.9); s.vy *= Math.exp(-t * 3); if (Math.abs(s.vx) > 0.01 || Math.abs(s.vy) > 0.01) invalidate(); });
  return <mesh ref={ref} rotation={[0.35, -0.6, 0.08]}><sphereGeometry args={[1, 64, 40]} /><meshStandardMaterial {...maps} roughness={0.75} /></mesh>;
}
/** A simplified model of the match ball. Drag to turn it. */
export default function MatchBall({ look, year }) {
  return <View className="match-ball" camera={{ position: [0, 0, 4.4], fov: 30 }} label={`A simplified 3D model of the ${year} match ball, ${look.name}`}><Daylight /><Ball key={look.name} look={look} /></View>;
}
