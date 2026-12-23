import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { posterCanvas } from '../art/posters.js';
import { football } from '../book/models.js';
import { seeded } from '../art/palette.js';
import { reducedMotion } from '../lib/reveal.js';
import { SLOTS } from './slots.js';
import View, { Daylight } from './View.jsx';

const GAP = 2.35, R = 0.27, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), LAST = SLOTS.length - 1;
const CROWD = ['#e63b2e', '#ffc928', '#ffffff', '#2457d6', '#9fd3f2', '#f0803a', '#1fa35a'], SKIN = ['#f0c29a', '#c98a5b', '#8a5432', '#5b3520'];

function Board({ slot, i, at, onPick }) {
  const ref = useRef(), face = useRef(), shade = useRef(), invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let live = true;
    if (!slot.cup) return undefined;
    posterCanvas(slot.year).then((canvas) => {
      if (!live || !face.current) return;
      const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      face.current.map = t; face.current.color.set('#fff'); face.current.needsUpdate = true; invalidate();
    }).catch((e) => console.error(e));
    return () => { live = false; face.current?.map?.dispose(); };
  }, [invalidate, slot]);
  useFrame(() => {
    const d = i - at.t, f = Math.max(0, 1 - Math.abs(d)), g = ref.current;
    g.visible = Math.abs(d) < 7; if (!g.visible) return;
    g.position.z = f * 0.75; g.scale.setScalar(1 + f * 0.16); g.rotation.y = clamp(-d * 0.09, -0.34, 0.34) * (1 - f); g.rotation.x = -0.05 * (1 - f);
    shade.current.scale.x = 1 + f * 0.1;
  });
  const colour = slot.cup ? '#dfe8dc' : '#c5d1c7';
  return (
    <group ref={ref} position={[i * GAP, 0, 0]}>
      <mesh position={[0, 1.44, 0]} onClick={(e) => { e.stopPropagation(); if (e.delta < 6) onPick(i); }} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
        <boxGeometry args={[1.66, 2.3, 0.09]} />
        {[0, 1, 2, 3].map((k) => <meshBasicMaterial key={k} attach={`material-${k}`} color={k < 2 ? '#0a1611' : '#24382d'} />)}
        <meshBasicMaterial ref={face} attach="material-4" color={colour} /><meshBasicMaterial attach="material-5" color="#0a1611" />
      </mesh>
      <mesh position={[0, 1.44, -0.012]}><boxGeometry args={[1.8, 2.44, 0.08]} /><meshBasicMaterial color="#ffffff" /></mesh>
      {[-0.6, 0.6].map((x) => <mesh key={x} position={[x, 0.16, -0.02]}><boxGeometry args={[0.07, 0.34, 0.07]} /><meshBasicMaterial color="#12211a" /></mesh>)}
      <mesh ref={shade} position={[0.24, 0.012, -0.12]} rotation-x={-Math.PI / 2}><planeGeometry args={[1.75, 0.55]} /><meshBasicMaterial color="#0a5a2d" /></mesh>
    </group>
  );
}

/** A few hundred supporters who rise as the ball rolls past. */
function Crowd({ at }) {
  const bodies = useRef(), heads = useRef();
  const fans = useMemo(() => { const rnd = seeded('crowd'), list = []; for (let row = 0; row < 4; row++) for (let k = 0; k < 150; k++) if (rnd() > 0.1) list.push({ x: -9 + k * 0.5 + (row % 2) * 0.25 + rnd() * 0.12, y: 0.75 + row * 0.42, z: -3.3 - row * 0.55, j: rnd(), c: CROWD[Math.floor(rnd() * CROWD.length)], s: SKIN[Math.floor(rnd() * SKIN.length)] }); return list; }, []);
  useEffect(() => { const c = new THREE.Color(); fans.forEach((f, i) => { bodies.current.setColorAt(i, c.set(f.c)); heads.current.setColorAt(i, c.set(f.s)); }); bodies.current.instanceColor.needsUpdate = true; heads.current.instanceColor.needsUpdate = true; }, [fans]);
  const m = useMemo(() => new THREE.Matrix4(), []);
  useFrame(() => {
    const x = at.t * GAP;
    fans.forEach((f, i) => { const near = Math.max(0, 1 - Math.abs(f.x - x) / 2.6), up = near * near * (0.22 + f.j * 0.2); m.makeTranslation(f.x, f.y + up, f.z); bodies.current.setMatrixAt(i, m); m.makeTranslation(f.x, f.y + 0.32 + up, f.z); heads.current.setMatrixAt(i, m); });
    bodies.current.instanceMatrix.needsUpdate = true; heads.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={bodies} args={[undefined, undefined, fans.length]} frustumCulled={false}><capsuleGeometry args={[0.16, 0.24, 3, 8]} /><meshBasicMaterial /></instancedMesh>
      <instancedMesh ref={heads} args={[undefined, undefined, fans.length]} frustumCulled={false}><sphereGeometry args={[0.12, 10, 8]} /><meshBasicMaterial /></instancedMesh>
      {[0, 1, 2, 3].map((row) => <mesh key={row} position={[28, 0.22 + row * 0.42, -3.3 - row * 0.55]}><boxGeometry args={[78, 0.42 + 0.02, 0.56]} /><meshBasicMaterial color={row % 2 ? '#1c3b2b' : '#12211a'} /></mesh>)}
      <mesh position={[28, 1.05, -5.6]}><boxGeometry args={[78, 2.5, 0.2]} /><meshBasicMaterial color="#12211a" /></mesh>
    </>
  );
}

function Pitch() {
  return (
    <group rotation-x={-Math.PI / 2}>
      <mesh position={[28, 0, -0.01]}><planeGeometry args={[120, 60]} /><meshBasicMaterial color="#0f7b3e" /></mesh>
      {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[-8 + i * GAP * 2, -10, 0]}><planeGeometry args={[GAP, 25]} /><meshBasicMaterial color="#13894a" /></mesh>)}
      <mesh position={[28, -1.28, 0.004]}><planeGeometry args={[78, 0.09]} /><meshBasicMaterial color="#fff" /></mesh>
      <mesh position={[-1.9, -6, 0.004]}><planeGeometry args={[0.09, 9.4]} /><meshBasicMaterial color="#fff" /></mesh>
      <mesh position={[-1.9, -1.28, 0.004]}><ringGeometry args={[0.8, 0.88, 32, 1, -Math.PI / 2, Math.PI / 2]} /><meshBasicMaterial color="#fff" /></mesh>
    </group>
  );
}
function CornerFlag() {
  return <group position={[-1.9, 0, 1.28]}><mesh position-y={0.8}><cylinderGeometry args={[0.028, 0.028, 1.6, 8]} /><meshBasicMaterial color="#ffc928" /></mesh><mesh position={[0.27, 1.4, 0]}><boxGeometry args={[0.5, 0.36, 0.02]} /><meshBasicMaterial color="#e63b2e" /></mesh></group>;
}

function World({ at, index, onIndex, onOpen, count }) {
  const { gl, invalidate, camera, size } = useThree(), ball = useRef(), shade = useRef(), state = useRef({ index });
  const model = useMemo(() => football(R), []);
  state.current.index = index;
  useEffect(() => { const slow = reducedMotion(); const tw = gsap.to(at, { t: index, duration: slow ? 0.01 : Math.min(2.4, 0.55 + Math.abs(index - at.t) * 0.16), ease: 'power3.out', onUpdate: invalidate }); return () => tw.kill(); }, [at, index, invalidate]);
  useEffect(() => {
    const el = gl.domElement; let g = null;
    const down = (e) => { if (e.button) return; g = { x: e.clientX, t: at.t, moved: false }; };
    const move = (e) => { if (!g) return; const dx = e.clientX - g.x; if (!g.moved && Math.abs(dx) < 6) return; if (!g.moved) { g.moved = true; gsap.killTweensOf(at); el.setPointerCapture?.(e.pointerId); } at.t = clamp(g.t - dx / (size.width / count.current), -0.4, LAST + 0.4); invalidate(); };
    const up = () => { if (!g) return; const n = clamp(Math.round(at.t), 0, LAST), moved = g.moved; g = null; if (!moved) return; if (n !== state.current.index) onIndex(n); else gsap.to(at, { t: n, duration: 0.4, ease: 'power3.out', onUpdate: invalidate }); };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); document.body.style.cursor = ''; };
  }, [at, count, gl, invalidate, onIndex, size.width]);
  useFrame(() => {
    const x = at.t * GAP, aspect = size.width / size.height, tan = Math.tan((camera.fov * Math.PI) / 360);
    // the focused board fills just over half of the picture, whatever its shape
    const wide = Math.max(3.1, aspect > 1.1 ? 0 : 3.1), dist = Math.max(2.95 / (0.6 * 2 * tan), wide / (2 * tan * aspect)) + 0.8;
    const seen = 2 * tan * dist; count.current = (seen * aspect) / GAP;
    camera.position.set(x, 1.5 + seen * 0.13, dist); camera.lookAt(x, 1.5 + seen * 0.075, 0); camera.updateMatrixWorld();
    const bx = x - 1.18; ball.current.position.set(bx, R, 1.62); model.rotation.set(0.5, 0.35, -bx / R); shade.current.position.set(bx + 0.12, 0.014, 1.6);
  }, -1);
  const pick = (i) => (i === Math.round(at.t) ? onOpen(i) : onIndex(i));
  return (
    <>
      <Daylight /><Pitch /><Crowd at={at} /><CornerFlag />
      {SLOTS.map((s, i) => <Board key={s.year} slot={s} i={i} at={at} onPick={pick} />)}
      <group ref={ball}><primitive object={model} /></group>
      <mesh ref={shade} rotation-x={-Math.PI / 2} scale={[1.25, 0.6, 1]}><circleGeometry args={[R, 24]} /><meshBasicMaterial color="#0a5a2d" /></mesh>
    </>
  );
}

/** Every tournament as a board along the touchline, with a ball rolling from one to the next. */
export default function Touchline({ index, onIndex, onOpen }) {
  const at = useMemo(() => ({ t: reducedMotion() ? index : index - 1.4 }), []), count = useRef(6); // eslint-disable-line react-hooks/exhaustive-deps
  return <View className="touchline" camera={{ position: [0, 2, 9] }} label="A row of poster boards beside a pitch, one for each World Cup"><World at={at} index={index} onIndex={onIndex} onOpen={onOpen} count={count} /></View>;
}
