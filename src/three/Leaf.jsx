import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { H, LeafShape, W, leafTurn, pivotFor } from '../book/geometry.js';
import { LEAVES, SIDES } from '../data/album.js';
import { itemTexture } from '../book/textures.js';
import { inkTexture } from '../book/ink.js';
import { motion, wake } from '../lib/motion.js';
import { useStore } from '../lib/store.js';
import CutOut from './CutOut.jsx';

const GX = 48, GY = 6;
const sticksOut = (it) => it.x + it.w / 2 > 102 || it.y - it.h / 2 < -2 || it.y + it.h / 2 > 132;
const NONE = [];

function pageGeometry() {
  const g = new THREE.PlaneGeometry(W, H, GX, GY);
  g.attributes.position.setUsage(THREE.DynamicDrawUsage); g.attributes.normal.setUsage(THREE.DynamicDrawUsage);
  return g;
}

export default function Leaf({ index, paper }) {
  const front = index * 2 + 1, rear = index * 2 + 2;
  const shape = useMemo(() => new LeafShape(), []);
  const geometry = useMemo(pageGeometry, []);
  const cuts = useRef(new Set()), state = useRef({ t: -1, lead: 0 });
  const register = useCallback((c) => { cuts.current.add(c); wake(300); return () => cuts.current.delete(c); }, []);
  const stickers = useStore((s) => s.stickers), strokes = useStore((s) => s.strokes);
  const mine = useMemo(() => [front, rear].map((side) => stickers.filter((k) => k.side === side)), [stickers, front, rear]);
  const inked = useMemo(() => [front, rear].map((side) => strokes.some((k) => k.side === side)), [strokes, front, rear]);
  const inkA = useMemo(() => (inked[0] ? inkTexture(front) : null), [inked, front]);
  const inkB = useMemo(() => (inked[1] ? inkTexture(rear) : null), [inked, rear]);

  useEffect(() => { cuts.current.forEach((c) => { c.stale = true; }); wake(300); }, [stickers]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(() => {
    const t = leafTurn(motion.p, index), st = state.current, moving = t > 0 && t < 1;
    const dirty = t !== st.t || (moving && motion.lead !== st.lead);
    if (dirty) {
      st.t = t; st.lead = motion.lead;
      shape.solve(t, pivotFor(index, LEAVES, t), moving ? motion.lead : 0);
      const pos = geometry.attributes.position.array, nor = geometry.attributes.normal.array;
      let o = 0;
      for (let j = 0; j <= GY; j++) for (let i = 0; i <= GX; i++) {
        const q = shape.sample(i / GX, 1 - j / GY);
        pos[o] = q.x; pos[o + 1] = H / 2 - (j / GY) * H; pos[o + 2] = q.z;
        nor[o] = -Math.sin(q.a); nor[o + 1] = 0; nor[o + 2] = Math.cos(q.a); o += 3;
      }
      geometry.attributes.position.needsUpdate = true; geometry.attributes.normal.needsUpdate = true;
    }
    const rank = moving ? LEAVES + 3 : t === 0 ? LEAVES - index : index + 1;
    const frontShown = t < 1 && (index === 0 ? motion.p > 0 : leafTurn(motion.p, index - 1) > 0);
    const rearShown = t > 0 && (index === LEAVES - 1 || leafTurn(motion.p, index + 1) < 1);
    cuts.current.forEach((c) => c.update(dirty, rank, c.back ? rearShown : frontShown));
  });

  const pieces = (side, back, own, ink) => {
    const base = SIDES[side] || NONE;
    return [
      ...base.map((item, i) => <CutOut key={item.id} item={item} back={back} shape={shape} layer={i} texture={itemTexture(item)} register={register} sticksOut={sticksOut(item)} />),
      ...own.map((item, i) => <CutOut key={item.id} item={item} back={back} shape={shape} layer={base.length + i} texture={itemTexture(item)} register={register} sticksOut={false} />),
      ink && <CutOut key={`ink${side}`} item={INK} back={back} shape={shape} layer={base.length + own.length} texture={ink} register={register} sticksOut={false} />,
    ];
  };

  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow frustumCulled={false}>
        <meshLambertMaterial map={paper.right} shadowSide={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={geometry} receiveShadow frustumCulled={false}>
        <meshLambertMaterial map={paper.left} side={THREE.BackSide} />
      </mesh>
      {pieces(front, false, mine[0], inkA)}
      {pieces(rear, true, mine[1], inkB)}
    </group>
  );
}
const INK = { id: 'ink', x: 50, y: 65, w: 92, h: 122, r: 0 }; // plus the margin = exactly one page
