import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { TITLES } from '../data/cups.js';
import { NATIONS } from '../data/nations.js';
import { trophyModel } from '../book/models.js';
import { reducedMotion } from '../lib/reveal.js';
import View, { Daylight } from './View.jsx';

const W = 1.16, H = 0.62, X = (i) => (i - (TITLES.length - 1) / 2) * W;
const dress = (code) => { const n = NATIONS[code]; return n.shirt === '#ffffff' ? { bg: '#ffffff', ink: '#12211a' } : { bg: n.shirt, ink: n.ink === n.shirt ? '#12211a' : n.ink }; };

function yearFace(year, { bg, ink }) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 144; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, 256, 144); x.fillStyle = ink; x.font = '84px Anton'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(year), 128, 78);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function Stack({ title, i, on, rise, onPick }) {
  const ref = useRef(), look = dress(title.code), faces = useMemo(() => title.years.map((y) => yearFace(y, look)), [title]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => faces.forEach((f) => f.dispose()), [faces]);
  useFrame(() => { ref.current.children.forEach((m, k) => { const t = Math.min(1, Math.max(0, rise.v * 1.8 - k * 0.12 - i * 0.05)), e = 1 - (1 - t) ** 3; m.position.y = H * (k + 0.5) + (1 - e) * 5; m.visible = t > 0; }); ref.current.position.z += ((on ? 0.45 : 0) - ref.current.position.z) * 1; });
  return (
    <group ref={ref} position-x={X(i)} onClick={(e) => { e.stopPropagation(); if (e.delta < 6) onPick(title.code); }} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
      {title.years.map((y, k) => <mesh key={y}><boxGeometry args={[W * 0.86, H * 0.95, 0.86]} />{[0, 1, 2, 3, 4, 5].map((s) => <meshLambertMaterial key={s} attach={`material-${s}`} color={s === 4 ? '#fff' : look.bg} map={s === 4 ? faces[k] : null} />)}</mesh>)}
    </group>
  );
}
function Scene({ code, onPick }) {
  const { invalidate, size, camera, gl } = useThree(), rise = useMemo(() => ({ v: 0, x: 0, y: 0, turn: 0 }), []), cup = useRef(), model = useMemo(() => { const m = trophyModel(); m.traverse((o) => { if (o.isMesh && o.material.metalness) o.material = new THREE.MeshLambertMaterial({ color: '#ffc928', side: THREE.DoubleSide }); else if (o.isMesh) o.material = new THREE.MeshLambertMaterial({ color: '#0f7b3e' }); }); return m; }, []);
  const i = TITLES.findIndex((t) => t.code === code), first = useRef(true);
  useEffect(() => { const tw = gsap.to(rise, { v: 1, duration: reducedMotion() ? 0.01 : 1.8, ease: 'none', onUpdate: invalidate }); return () => tw.kill(); }, [invalidate, rise]);
  useEffect(() => { const x = X(i), y = TITLES[i].years.length * H; const tw = gsap.to(rise, { x, y, duration: first.current || reducedMotion() ? 0.01 : 0.7, ease: 'power3.inOut', onUpdate: invalidate }); first.current = false; return () => tw.kill(); }, [i, invalidate, rise]);
  useEffect(() => { const el = gl.domElement; const move = (e) => { if (e.pointerType !== 'mouse') return; const b = el.getBoundingClientRect(); gsap.to(rise, { turn: ((e.clientX - b.left) / b.width - 0.5) * 0.4, duration: 0.6, onUpdate: invalidate }); }; el.addEventListener('pointermove', move); return () => { el.removeEventListener('pointermove', move); document.body.style.cursor = ''; }; }, [gl, invalidate, rise]);
  useFrame(() => {
    const aspect = size.width / size.height, tan = Math.tan((camera.fov * Math.PI) / 360), d = Math.max(5.0 / (2 * tan), (TITLES.length * W + 0.9) / (2 * tan * aspect)) + 0.6;
    camera.position.set(Math.sin(rise.turn) * d, 2.5 + d * 0.13, Math.cos(rise.turn) * d); camera.lookAt(0, 2.08, 0);
    const show = Math.max(0, rise.v * 1.6 - 0.6); cup.current.visible = show > 0; cup.current.position.set(rise.x, rise.y + 0.56 + (1 - Math.min(1, show)) * 2.4, 0.45); cup.current.rotation.y = rise.x * 0.8;
  }, -1);
  return (
    <>
      <Daylight />
      <mesh rotation-x={-Math.PI / 2} position-y={-0.01}><planeGeometry args={[TITLES.length * W + 1, 2.6]} /><meshBasicMaterial color="#0f7b3e" /></mesh>
      {TITLES.map((t, k) => <Stack key={t.code} title={t} i={k} on={t.code === code} rise={rise} onPick={onPick} />)}
      <group ref={cup} scale={0.78}><primitive object={model} /></group>
    </>
  );
}
/** One block for each title, stacked by country, with a cup on the chosen one. */
export default function Titles({ code, onPick }) {
  return <View className="titles3d" camera={{ fov: 15, position: [0, 3, 24] }} label="World Cup titles as stacked blocks: one block for each win"><Scene code={code} onPick={onPick} /></View>;
}
