import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { feature } from 'topojson-client';
import atlas from 'world-atlas/countries-110m.json';
import { CUPS } from '../data/cups.js';
import { reducedMotion } from '../lib/reveal.js';
import { football } from '../book/models.js';
import { PLACES, atlasName } from './places.js';
import View, { Daylight } from './View.jsx';

const COUNTRIES = feature(atlas, atlas.objects.countries).features, HOSTS = new Set(CUPS.flatMap((c) => c.hosts.map(atlasName)));
const spot = ([lat, lon], r = 1) => { const a = (lat * Math.PI) / 180, b = (lon * Math.PI) / 180; return new THREE.Vector3(Math.cos(a) * Math.sin(b) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(b) * r); };

function paint(ctx, now) {
  const w = ctx.canvas.width, h = ctx.canvas.height;
  ctx.fillStyle = '#2457d6'; ctx.fillRect(0, 0, w, h); ctx.lineJoin = 'round';
  const draw = (f, fill) => {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates; ctx.beginPath();
    polys.forEach((poly) => poly.forEach((ring) => {
      // countries that cross the date line are drawn twice, once on each side
      const xs = []; let turn = 0; ring.forEach(([lon], i) => { if (i) { const d = lon - ring[i - 1][0]; if (d > 180) turn -= 360; else if (d < -180) turn += 360; } xs.push(lon + turn); });
      const over = Math.min(...xs) < -180 ? [0, 360] : Math.max(...xs) > 180 ? [0, -360] : [0];
      over.forEach((o) => { ring.forEach(([, lat], i) => { const x = ((xs[i] + o + 180) / 360) * w, y = ((90 - lat) / 180) * h; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.closePath(); });
    }));
    ctx.fillStyle = fill; ctx.fill('evenodd'); ctx.strokeStyle = '#12211a'; ctx.lineWidth = 1.2; ctx.stroke();
  };
  COUNTRIES.forEach((f) => { const n = f.properties.name; if (!HOSTS.has(n)) draw(f, '#f4f6f0'); });
  COUNTRIES.forEach((f) => { const n = f.properties.name; if (HOSTS.has(n)) draw(f, now.has(n) ? '#e63b2e' : '#ffc928'); });
}

function Earth({ year, onPick }) {
  const { gl, invalidate, size, camera } = useThree(), group = useRef(), ball = useRef(), arc = useRef(), view = useRef({ lon: -70, lat: -20, p: 1 }), model = useMemo(() => football(0.045), []);
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; t.offset.x = 0; return t; }, []);
  useEffect(() => () => map.dispose(), [map]);
  const cup = CUPS.find((c) => c.year === year), i = CUPS.indexOf(cup), from = i ? PLACES[CUPS[i - 1].year] : null, to = PLACES[year];
  const path = useMemo(() => {
    if (!from) return null; const a = spot(from), b = spot(to), ang = a.angleTo(b); if (ang < 0.01) return null; const lift = 0.05 + ang * 0.14;
    return new THREE.CatmullRomCurve3(Array.from({ length: 33 }, (_, k) => { const t = k / 32, s = Math.sin(ang); return a.clone().multiplyScalar(Math.sin((1 - t) * ang) / s).add(b.clone().multiplyScalar(Math.sin(t * ang) / s)).normalize().multiplyScalar(1.012 + Math.sin(t * Math.PI) * lift); }));
  }, [from, to]);
  useEffect(() => {
    paint(map.image.getContext('2d'), new Set(cup.hosts.map(atlasName))); map.needsUpdate = true;
    const v = view.current, quick = reducedMotion(); let lon = to[1]; while (lon - v.lon > 180) lon -= 360; while (lon - v.lon < -180) lon += 360;
    v.p = path ? 0 : 1; const tw = gsap.to(v, { lon, lat: to[0] * 0.75, p: 1, duration: quick ? 0.01 : 1.5, ease: 'power2.inOut', onUpdate: invalidate }); return () => tw.kill();
  }, [cup, invalidate, map, path, to]);
  useEffect(() => {
    const el = gl.domElement; let last = null;
    const down = (e) => { last = [e.clientX, e.clientY]; };
    const move = (e) => { if (!last) return; const v = view.current, k = 150 / Math.min(size.width, size.height); gsap.killTweensOf(v); v.p = 1; v.lon -= (e.clientX - last[0]) * k; v.lat = Math.max(-75, Math.min(75, v.lat + (e.clientY - last[1]) * (e.pointerType === 'mouse' ? k : 0))); last = [e.clientX, e.clientY]; invalidate(); };
    const up = () => { last = null; };
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    return () => { el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); document.body.style.cursor = ''; };
  }, [gl, invalidate, size]);
  const tube = useMemo(() => (path ? new THREE.TubeGeometry(path, 60, 0.009, 6) : null), [path]);
  useEffect(() => () => tube?.dispose(), [tube]);
  useFrame(() => {
    const v = view.current; group.current.rotation.set((v.lat * Math.PI) / 180, (-v.lon * Math.PI) / 180, 0, 'XYZ');
    camera.position.set(0, 0, Math.max(4.15, 4.15 / Math.min(1.2, size.width / size.height))); camera.lookAt(0, 0, 0);
    if (arc.current && tube) tube.setDrawRange(0, Math.floor((v.p * tube.index.count) / 3) * 3);
    ball.current.position.copy(path ? path.getPoint(v.p) : spot(to, 1.012)).multiplyScalar(1.045); model.rotation.z = v.p * 14;
  }, -1);
  const pins = useMemo(() => { const seen = new Map(); CUPS.forEach((c) => { const k = c.year === 1990 ? 1934 : c.year === 1998 ? 1938 : c.year === 1986 ? 1970 : c.year === 2014 ? 1950 : c.year; if (!seen.has(k)) seen.set(k, [k]); else seen.get(k).push(c.year); }); return [...seen.entries()]; }, []);
  return (
    <group ref={group}>
      <mesh rotation-y={-Math.PI / 2}><sphereGeometry args={[1, 72, 48]} /><meshBasicMaterial map={map} /></mesh>
      {pins.map(([k, years]) => { const at = spot(PLACES[k], 1.03), on = years.includes(year); return <mesh key={k} position={at} onClick={(e) => { e.stopPropagation(); if (e.delta < 6) onPick(years[(years.indexOf(year) + 1) % years.length]); }} onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}><sphereGeometry args={[on ? 0.012 : 0.026, 16, 12]} /><meshBasicMaterial color={on ? '#ffffff' : '#12211a'} /></mesh>; })}
      {tube && <mesh ref={arc} geometry={tube}><meshBasicMaterial color="#12211a" /></mesh>}
      <group ref={ball}><primitive object={model} /></group>
    </group>
  );
}
/** The world, with the ball travelling from the last host to the chosen one. */
export default function Globe({ year, onPick }) {
  return <View className="globe" camera={{ fov: 32, position: [0, 0, 4.2] }} label={`A globe showing the host of the ${year} World Cup`}><Daylight /><Earth year={year} onPick={onPick} /></View>;
}
