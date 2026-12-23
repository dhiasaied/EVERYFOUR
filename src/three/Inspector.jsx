import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { H, UNIT } from '../book/geometry.js';
import { PAD } from '../art/itemCanvas.js';
import { MODELS } from '../book/models.js';
import { sharpTexture } from '../book/textures.js';
import { motion, reduced, wake } from '../lib/motion.js';
import { useStore } from '../lib/store.js';

const v = new THREE.Vector3(), q = new THREE.Quaternion(), home = new THREE.Vector3(), flat = new THREE.Quaternion(), turn = new THREE.Quaternion(), e = new THREE.Euler();

/** Lifts a cut-out off the page and holds it in front of the reader. Trophy, ball and medal become solid. */
export default function Inspector() {
  const inspect = useStore((s) => s.inspect), [shown, setShown] = useState(null);
  const { camera, size } = useThree(), group = useRef(), veil = useRef(), k = useRef({ v: 0 });

  useEffect(() => {
    if (inspect) setShown(inspect);
    gsap.killTweensOf(k.current);
    gsap.to(k.current, { v: inspect ? 1 : 0, duration: reduced() ? 0.01 : inspect ? 0.75 : 0.45, ease: inspect ? 'power3.out' : 'power2.inOut', onUpdate: wake, onComplete: () => { if (!inspect) { motion.hidden = null; setShown(null); wake(400); } } });
  }, [inspect]);
  useEffect(() => { if (shown) { motion.hidden = shown.item.id; motion.spinX = motion.spinY = 0; wake(500); } }, [shown]);

  const model = useMemo(() => {
    const name = shown?.item.type === 'render' && shown.item.model; if (!name) return null;
    const o = MODELS[name](), s = (shown.item.h * UNIT) / (name === 'ball' ? 1.26 : 1.56);
    o.traverse((m) => { if (m.isMesh) { m.renderOrder = 910; m.material.transparent = true; m.castShadow = false; } });
    const wrap = new THREE.Group(); wrap.add(o); wrap.scale.setScalar(s); return wrap;
  }, [shown]);
  const texture = useMemo(() => (shown && !model ? sharpTexture(shown.item) : null), [shown, model]);
  useEffect(() => () => texture?.dispose(), [texture]);

  useFrame(({ clock }) => {
    const t = k.current.v;
    veil.current.visible = motion.dim > 0.001;
    if (veil.current.visible) { camera.getWorldDirection(v); veil.current.position.copy(camera.position).addScaledVector(v, 1.6); veil.current.quaternion.copy(camera.quaternion); veil.current.material.opacity = motion.dim * 0.93; }
    if (!shown || !group.current) return;
    const { item, from } = shown, tan = Math.tan((camera.fov * Math.PI) / 360), narrow = size.width < 820, d = 3;
    const hh = 2 * d * tan, ww = hh * (size.width / size.height), roomW = ww * (narrow ? 0.82 : 0.46), roomH = hh * (narrow ? 0.5 : 0.74);
    const scale = Math.min(roomW / (item.w * UNIT), roomH / (item.h * UNIT));
    v.set(narrow ? 0 : -ww * 0.14, narrow ? hh * 0.12 : 0, -d).applyMatrix4(camera.matrixWorld);
    home.set(from.x, from.y, 0.18);
    group.current.position.lerpVectors(home, v, t); group.current.position.z += Math.sin(t * Math.PI) * 0.25;
    flat.setFromAxisAngle(v.set(0, 0, 1), (-(item.r || 0) * Math.PI * (1 - t)) / 180);
    const idle = reduced() ? 0 : Math.sin(clock.elapsedTime * 0.8) * 0.07;
    turn.setFromEuler(e.set((motion.spinX || 0) * t, ((motion.spinY || 0) + idle + (model ? clock.elapsedTime * 0.35 * (reduced() ? 0 : 1) : 0)) * t, 0));
    q.copy(flat).slerp(camera.quaternion, t).multiply(turn); group.current.quaternion.copy(q);
    group.current.scale.setScalar(1 + (scale - 1) * t);
    if (inspect) wake(200);
  });

  return (
    <>
      <mesh ref={veil} renderOrder={900} visible={false} onAfterRender={(r) => r.clearDepth()}><planeGeometry args={[20, 20]} /><meshBasicMaterial color="#e9ece6" transparent depthTest={false} depthWrite={false} /></mesh>
      {shown && (
        <group ref={group} position={[0, H * 9, 0]}>
          {model ? <primitive object={model} /> : (
            <mesh renderOrder={910}><planeGeometry args={[(shown.item.w + PAD * 2) * UNIT, (shown.item.h + PAD * 2) * UNIT]} /><meshStandardMaterial map={texture} transparent alphaTest={0.004} roughness={0.45} side={THREE.DoubleSide} depthWrite={false} envMapIntensity={0.7} /></mesh>
          )}
        </group>
      )}
    </>
  );
}
