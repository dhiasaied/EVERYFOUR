import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { H, PAGE_H, PAGE_W, UNIT } from '../book/geometry.js';
import { PAD } from '../art/itemCanvas.js';
import { ensurePainted } from '../book/textures.js';
import { motion } from '../lib/motion.js';

const LIFT = 0.003, STEP = 0.0009;

/** Rewrites the grid so the cut-out lies on the leaf, whatever shape the leaf has. */
function drape(mesh, item, shape, back, layer, raise) {
  const { gx, gy } = mesh.userData, g = mesh.geometry, pos = g.attributes.position.array, nor = g.attributes.normal.array;
  const k = (item.scale || 1) * (1 + raise * 0.05), a = ((item.r || 0) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const bw = (item.w + PAD * 2) * k, bh = (item.h + PAD * 2) * k, side = back ? -1 : 1, lift = LIFT + Math.min(layer, 9) * STEP + raise * 0.045;
  let o = 0;
  for (let j = 0; j <= gy; j++) for (let i = 0; i <= gx; i++) {
    const lx = (i / gx - 0.5) * bw, ly = (j / gy - 0.5) * bh;
    const px = item.x + lx * ca - ly * sa, py = item.y + lx * sa + ly * ca;
    const s = (back ? PAGE_W - px : px) / PAGE_W, q = shape.sample(Math.max(s, 0), 1 - py / PAGE_H);
    const nx = -Math.sin(q.a) * side, nz = Math.cos(q.a) * side;
    pos[o] = q.x + nx * lift; pos[o + 1] = H / 2 - py * UNIT; pos[o + 2] = q.z + nz * lift;
    nor[o] = nx; nor[o + 1] = 0; nor[o + 2] = nz; o += 3;
  }
  g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
}

function grid(gx, gy) {
  const g = new THREE.PlaneGeometry(1, 1, gx, gy);
  g.attributes.position.setUsage(THREE.DynamicDrawUsage); g.attributes.normal.setUsage(THREE.DynamicDrawUsage);
  return g;
}

/** One printed piece glued to a leaf. The leaf calls `update` on it whenever the paper moves. */
export default function CutOut({ item, back, shape, layer, texture, register, sticksOut }) {
  const ref = useRef();
  const latest = useRef({ item, layer }); latest.current = { item, layer };
  const gx = Math.max(2, Math.round((item.w / PAGE_W) * 26)), gy = Math.max(1, Math.round((item.h / PAGE_H) * 7));
  const geometry = useMemo(() => grid(gx, gy), [gx, gy]);
  const depth = useMemo(() => (sticksOut ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: texture, alphaTest: 0.7 }) : null), [sticksOut, texture]);

  useEffect(() => {
    let raise = 0;
    const cut = {
      back, sticksOut,
      get id() { return latest.current.item.id; },
      update(dirty, rank, shown) {
        const mesh = ref.current; if (!mesh) return;
        const it = latest.current.item, target = motion.hover === it.id ? 1 : 0, was = raise;
        raise += (target - raise) * 0.2; if (Math.abs(target - raise) < 0.004) raise = target;
        mesh.visible = (shown || sticksOut) && motion.hidden !== it.id;
        if (mesh.visible && texture.userData.paint) ensurePainted(texture);
        mesh.renderOrder = 10 + rank * 40 + latest.current.layer + (raise > 0.02 ? 25 : 0);
        if (mesh.visible && (dirty || raise !== was || cut.stale)) { drape(mesh, it, shape, back, latest.current.layer, raise); cut.stale = false; }
      },
      stale: true,
    };
    const off = register(cut);
    return () => { off(); };
  }, [back, register, shape, sticksOut, texture]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh ref={ref} geometry={geometry} frustumCulled={false} receiveShadow castShadow={sticksOut} customDepthMaterial={depth || undefined} userData={{ gx, gy }}>
      <meshLambertMaterial map={texture} transparent depthWrite={false} side={THREE.DoubleSide} alphaTest={0.004} />
    </mesh>
  );
}
