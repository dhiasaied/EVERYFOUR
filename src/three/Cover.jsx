import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BOARD, H, LEAF_GAP, W, coverTurn } from '../book/geometry.js';
import { LEAVES } from '../data/album.js';
import { corduroy } from '../book/textures.js';
import { motion } from '../lib/motion.js';
import Turf from './Turf.jsx';
import KeyBall from './KeyBall.jsx';

export const COVER_W = W + 0.09, COVER_H = H + 0.13;
const TOP = (LEAVES + 1) * LEAF_GAP + 0.055;
const ease = (t) => t * t * (3 - 2 * t);

/** The two boards: corduroy inside, turf outside, a football on a ring in the centre circle. */
export default function Cover() {
  const front = useRef(), spine = useRef();
  const cord = useMemo(corduroy, []);
  useFrame(() => {
    const t = coverTurn(motion.p), a = Math.PI * ease(t);
    front.current.rotation.y = -a;
    front.current.position.z = TOP * (1 - ease(t));
    const h = (TOP + BOARD) * (1 - ease(t)) + BOARD;
    spine.current.scale.z = h; spine.current.position.z = h / 2 - BOARD;
  });
  const lining = <meshLambertMaterial map={cord.map} bumpMap={cord.bump} bumpScale={2.2} />;
  const board = <meshLambertMaterial color="#2f7a1c" />;
  return (
    <group>
      <group ref={front}>
        <mesh position={[COVER_W / 2, 0, BOARD / 2]} castShadow receiveShadow><boxGeometry args={[COVER_W, COVER_H, BOARD]} />{board}</mesh>
        <mesh position={[COVER_W / 2 - 0.008, 0, -0.002]} rotation-y={Math.PI} receiveShadow><planeGeometry args={[COVER_W - 0.014, COVER_H - 0.024]} />{lining}</mesh>
        <Turf width={COVER_W} height={COVER_H} base={BOARD} />
        <Turf width={COVER_W} height={COVER_H} base={0.004} plain />
        <KeyBall base={BOARD} />
      </group>
      <group>
        <mesh position={[COVER_W / 2, 0, -BOARD / 2]} castShadow receiveShadow><boxGeometry args={[COVER_W, COVER_H, BOARD]} />{board}</mesh>
        <mesh position={[COVER_W / 2 - 0.008, 0, 0.002]} receiveShadow><planeGeometry args={[COVER_W - 0.014, COVER_H - 0.024]} />{lining}</mesh>
        <group position={[0, 0, 0]} scale-z={-1}><Turf width={COVER_W} height={COVER_H} base={0.004} plain /></group>
      </group>
      <mesh ref={spine} position-x={-0.012}><boxGeometry args={[0.05, COVER_H, 1]} /><meshLambertMaterial color="#2f7a1c" /></mesh>
    </group>
  );
}
