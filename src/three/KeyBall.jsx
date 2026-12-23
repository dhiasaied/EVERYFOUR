import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { W } from '../book/geometry.js';
import { football } from '../book/models.js';
import { motion, wake } from '../lib/motion.js';

const R = 0.135, ROPE = 0.35;

/** The key-ring football: a damped pendulum that reacts to the pointer and to the cover being pulled. */
export default function KeyBall({ base }) {
  const arm = useRef(), group = useRef(), sim = useRef({ a: 0.5, v: 0, p: 0 });
  const ball = useMemo(() => football(R), []);
  useFrame((_, delta) => {
    const s = sim.current, dt = Math.min(delta, 1 / 30);
    group.current.visible = motion.p < 0.7;
    if (!group.current.visible) return;
    const bx = W / 2 + Math.sin(s.a) * ROPE, by = -Math.cos(s.a) * ROPE, dx = bx - motion.mouse.x, dy = by - motion.mouse.y, d = Math.hypot(dx, dy);
    const push = d < R * 1.7 ? (motion.mouse.vx * Math.cos(s.a) + motion.mouse.vy * Math.sin(s.a)) * 5 : 0;
    s.v += (-13 * Math.sin(s.a) + push - ((motion.p - s.p) / dt) * 5) * dt; s.v *= Math.exp(-dt * 1.1); s.a = THREE.MathUtils.clamp(s.a + s.v * dt, -1.5, 1.5); s.p = motion.p;
    arm.current.rotation.z = s.a; ball.rotation.y = 0.35 + s.a * 1.6;
    if (Math.abs(s.v) + Math.abs(s.a) > 0.004) wake(200);
  });
  const steel = <meshStandardMaterial color="#c9ced6" metalness={1} roughness={0.25} />;
  return (
    <group ref={group} position={[W / 2 + 0.03, 0, base + 0.04]}>
      <group ref={arm}>
        <mesh position={[0, -0.07, 0.03]} castShadow><torusGeometry args={[0.075, 0.009, 12, 40]} />{steel}</mesh>
        {[0, 1, 2].map((i) => <mesh key={i} position={[0, -0.158 - i * 0.026, 0.04 + i * 0.03]} rotation={[0.5, i % 2 ? Math.PI / 2 : 0, 0]} castShadow><torusGeometry args={[0.017, 0.005, 8, 20]} />{steel}</mesh>)}
        <primitive object={ball} position={[0, -ROPE, R]} />
      </group>
    </group>
  );
}
