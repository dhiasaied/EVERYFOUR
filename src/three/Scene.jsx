import { useEffect, useMemo, useRef, useState } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { Environment } from '@react-three/drei/core/Environment.js';
import { Lightformer } from '@react-three/drei/core/Lightformer.js';
import { BOARD } from '../book/geometry.js';
import { MODELS } from '../book/models.js';
import { pageTexture, prepare } from '../book/textures.js';
import { LEAVES } from '../data/album.js';
import { QUALITY } from '../lib/device.js';
import { motion, reduced, wake } from '../lib/motion.js';
import { useStore } from '../lib/store.js';
import CameraRig from './CameraRig.jsx';
import Cover from './Cover.jsx';
import Inspector from './Inspector.jsx';
import Leaf from './Leaf.jsx';
import Selection from './Selection.jsx';
import usePointer from './usePointer.js';

/** Soft boxes for the steel ring, the ball and the gold cup. Rendered once. */
function Reflections() {
  return (
    <Environment resolution={128} frames={1} environmentIntensity={1}>
      <color attach="background" args={['#8f979c']} />
      <Lightformer form="rect" intensity={5} position={[2, 4, 3]} scale={[4, 2, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={3} position={[-5, 1, 2]} scale={[1.2, 5, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={2} color="#ffe2b0" position={[4, -2, 2]} scale={[2, 3, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={0.05} color="#30261a" position={[0, -5, 1]} scale={[8, 3, 1]} target={[0, 0, 0]} />
    </Environment>
  );
}

function Lights() {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#cfd6e0', 1.28]} />
      <directionalLight position={[2.6, 3.4, 6.2]} intensity={2.16} color="#fffaf0" castShadow shadow-mapSize={[QUALITY.shadow, QUALITY.shadow]} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-radius={3.5}>
        <orthographicCamera attach="shadow-camera" args={[-2.7, 2.7, 2.2, -2.2, 1, 13]} />
      </directionalLight>
    </>
  );
}

/** Compiles every shader in parallel behind the loader, then reveals the album. */
function useCurtain(group) {
  const { gl, scene, camera, invalidate } = useThree();
  useEffect(() => {
    let live = true;
    group.current.visible = false;
    gl.compileAsync(scene, camera).then(() => {
      if (!live) return;
      group.current.visible = true; invalidate();
      // let two complete frames through before the loader goes
      setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        useStore.getState().set({ ready: true });
        gsap.to(motion, { intro: 1, duration: reduced() ? 0.01 : 1.8, ease: 'power3.out', onUpdate: wake });
        warmModels(gl, scene, camera);
      })), 60);
    });
    return () => { live = false; };
  }, [camera, gl, group, invalidate, scene]);
}
/** The solid cup, ball and medal are first needed on a tap, so their shaders are prepared quietly. */
function warmModels(gl, scene, camera) {
  const g = new THREE.Group();
  Object.values(MODELS).forEach((make) => { const o = make(); o.traverse((m) => { if (m.isMesh) m.material.transparent = true; }); g.add(o); });
  gl.compileAsync(g, camera, scene);
}

function Album() {
  const group = useRef();
  const paper = useMemo(() => ({ right: pageTexture(false), left: pageTexture(true) }), []);
  usePointer();
  useCurtain(group);
  return (
    <group ref={group}>
      <Cover />
      {Array.from({ length: LEAVES }, (_, i) => <Leaf key={i} index={i} paper={paper} />)}
      <Inspector />
      <Selection />
    </group>
  );
}

/** Draws only while something moves. */
function Pulse() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { const tick = () => { if (performance.now() < motion.until) invalidate(); }; gsap.ticker.add(tick); return () => gsap.ticker.remove(tick); }, [invalidate]);
  return null;
}

export default function Scene() {
  const gl = useThree((s) => s.gl), [painted, setPainted] = useState(false);
  useEffect(() => {
    let live = true; 
    prepare(gl, (progress) => live && useStore.getState().set({ progress })).then((paintRest) => {
      if (!live) return;
      setPainted(true); wake(2000);
      const stop = useStore.subscribe((s) => { if (s.ready) { stop(); paintRest(); } });
    }).catch((error) => { console.error(error); useStore.getState().set({ lost: 'load' }); });
    const lost = (e) => { e.preventDefault(); useStore.getState().set({ lost: 'context' }); };
    gl.domElement.addEventListener('webglcontextlost', lost);
    return () => { live = false; gl.domElement.removeEventListener('webglcontextlost', lost); };
  }, [gl]);
  return (
    <>
      <color attach="background" args={['#f4f6f0']} />
      <CameraRig /><Lights /><Reflections /><Pulse />
      <mesh position-z={-BOARD - 0.045} receiveShadow><planeGeometry args={[40, 40]} /><shadowMaterial opacity={0.2} color="#1c2440" /></mesh>
      {painted && <><Album /></>}
    </>
  );
}
